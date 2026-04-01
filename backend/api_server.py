from flask import Flask, request, jsonify
from flask_cors import CORS
import sys
import os
from dotenv import load_dotenv

load_dotenv()

# Set up Gemini Client securely without modifying the original chatbot
try:
    from google import genai
    gemini_client = genai.Client(api_key=os.environ.get("GEMINI_API_KEY"))
    google_genai_available = True
except Exception as e:
    print(f"Failed to initialize google-genai: {e}")
    gemini_client = None
    google_genai_available = False

# Add the backend directory to path if needed for imports
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Import the existing chatbot and shared functions
try:
    import enhanced_rag_chatbot as chatbot
    from shared_functions import perform_similarity_search
    
    # Pre-initialize data once globally upon server startup
    print("Initializing Food Database and Vector Collection...")
    chatbot.food_items = chatbot.load_food_data('./FoodDataSet.json')
    
    # Re-using the logic from main() to setup ChromaDB collection
    global_collection = chatbot.create_similarity_search_collection(
        "api_rag_food_chatbot",
        {'description': 'API RAG chatbot collection'}
    )
    chatbot.populate_similarity_collection(global_collection, chatbot.food_items)
    print("✅ API Server Initialization Complete")
    
except Exception as e:
    print(f"❌ Initialization Error: {e}")
    sys.exit(1)


app = Flask(__name__)
# Enable CORS for the frontend port 5173
CORS(app, resources={r"/api/*": {"origins": "*"}})

@app.route('/api/status', methods=['GET'])
def status():
    return jsonify({"status": "running", "bot_ready": True, "items_loaded": len(chatbot.food_items)})

@app.route('/api/chat', methods=['POST'])
def chat():
    """
    Handles user queries from the frontend, fetches top matches, 
    generates AI response, and enriches recommendations.
    """
    data = request.json
    if not data or 'query' not in data:
        return jsonify({"error": "No query provided"}), 400
        
    query = data['query']
    print(f"\n🔍 API received query: '{query}'")
    
    # 1. Fetch search results from ChromaDB collection via shared functions
    search_results = perform_similarity_search(global_collection, query, n_results=3)
    
    if not search_results:
        return jsonify({
            "response_text": "I couldn't find any food items matching your request. Try describing what you're in the mood for with different words!",
            "recommendations": []
        })

    # 2. Get AI Response using Gemini integration
    print("🧠 Generating AI response via Gemini...")
    
    if google_genai_available:
        context = chatbot.prepare_context_for_llm(query, search_results)
        prompt = f'''You are a helpful food recommendation assistant. A user is asking for food recommendations, and I've retrieved relevant options from a food database.

User Query: "{query}"

Retrieved Food Information:
{context}

Please provide a helpful, short response that:
1. Acknowledges the user's request
2. Recommends 2-3 specific food items from the retrieved options
3. Explains why these recommendations match their request
4. Includes relevant details like cuisine type, calories, or health benefits
5. Uses a friendly, conversational tone
6. Keeps the response concise but informative

Response:'''
        try:
            ai_response_obj = gemini_client.models.generate_content(
                model='gemini-2.5-flash',
                contents=prompt,
            )
            ai_response = ai_response_obj.text
        except Exception as e:
            print(f"Gemini API Error: {e}, falling back to original logic.")
            ai_response = chatbot.generate_llm_rag_response(query, search_results)
    else:
        ai_response = chatbot.generate_llm_rag_response(query, search_results)
    
    # 3. Enrich the search results with the full objects from FoodDataSet.json
    #    The search_results only have basic metadatas, frontend needs rich data.
    enriched_recommendations = []
    
    # Create a lookup map for faster mapping
    food_map = {str(item.get('food_id')): item for item in chatbot.food_items}
    
    for result in search_results:
        f_id = str(result['food_id'])
        # Depending on how unique IDs were created in populate_similarity_collection (e.g. 1_1), 
        # let's try mapping the base ID properly
        base_id = f_id.split('_')[0] if '_' in f_id else f_id
        
        full_food_obj = food_map.get(base_id)
        if full_food_obj:
            # Inject similarity score into the object
            enriched_obj = dict(full_food_obj)
            enriched_obj['match_score'] = round(result['similarity_score'] * 100, 1)
            enriched_recommendations.append(enriched_obj)
        else:
            # Fallback to the partial result
            result['match_score'] = round(result['similarity_score'] * 100, 1)
            enriched_recommendations.append(result)
            
    # Return perfectly parsed payload to the frontend
    return jsonify({
        "response_text": ai_response,
        "recommendations": enriched_recommendations
    })

if __name__ == '__main__':
    # Run the API server on port 5000
    app.run(host='0.0.0.0', port=5000, debug=False)
