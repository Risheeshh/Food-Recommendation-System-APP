# Food Recommendation System

> An advanced food recommendation system demonstrating similarity search and conversational AI using RAG (Retrieval-Augmented Generation)

## Overview

This project builds an intelligent food recommendation system with three increasingly sophisticated components:

1. **Interactive Search** - Vector-based semantic search through a food dataset
2. **Advanced Search** - Filtered search with dietary and cuisine constraints
3. **RAG Chatbot** - Full conversational AI providing intelligent recommendations powered by LLMs

The system uses **ChromaDB** for vector storage and retrieval, and can integrate with **Google Gemini API** or **IBM Watsonx AI** for natural language responses.

## Features

Semantic Search - Find similar foods using embeddings and vector similarity  
Advanced Filtering - Filter by calories, cuisine type, dietary restrictions  
RAG Chatbot - Conversational interface powered by Google Gemini for contextual recommendations  
Real-time Updates - Instantly reflect changes in the food dataset without retraining  
Rich Dataset - Comprehensive food data with nutritional information and cooking methods  
Interactive Web UI - React-based frontend with fluid animations and responsive design  
Save and Bookmark - Persist your favorite food recommendations locally  
Search History - Track your previous searches and recommendations  

## Prerequisites

Before you begin, ensure you have:

- **Python 3.9+** installed on your system
- **Git** installed
- **Node.js 16+** installed (for frontend development)
- **API Keys**:
  - Google Gemini API key (get one at [ai.google.dev](https://ai.google.dev/))
- A terminal/command prompt (PowerShell, cmd, or bash)

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/Food-Recommendation-System.git
cd Food-Recommendation-System
```

### 2. Create a Python Virtual Environment

**Windows (PowerShell/cmd):**
```bash
python -m venv venv
venv\Scripts\activate
```

**macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 4. Set Up Environment Variables

Create a `.env` file in the project root (copy from `.env.example`):

```bash
# Windows
copy .env.example .env

# macOS/Linux
cp .env.example .env
```

Then edit `.env` and add your API key:

```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

### 5. Install Frontend Dependencies (Optional, for UI)

```bash
cd frontend
npm install
```

## Running the System

### Option 1: Interactive Search (CLI Vector Search)

```bash
cd backend
python interactive_search.py
```

This script provides a pure semantic search interface through command line. The system takes a user query and converts it into a vector embedding using the all-MiniLM-L6-v2 sentence transformer model. It then queries ChromaDB to find the most similar food items based on cosine similarity. The script displays raw database results including food names, descriptions, cuisine types, calories, and similarity match scores with rich formatting and suggestions for related searches.

### Option 2: Advanced Search (Filtered Semantic Search)

```bash
cd backend
python advanced_search.py
```

This option combines vector similarity with metadata filtering to provide more constrained results. Users can filter by multiple criteria such as calories, cuisine type, and dietary restrictions while maintaining semantic relevance to their query. The system uses ChromaDB's where clause functionality to apply both similarity and hard constraints simultaneously.

### Option 3: Enhanced RAG Chatbot (Full AI-Powered Assistant)

```bash
cd backend
python enhanced_rag_chatbot.py
```

This is the most advanced and comprehensive implementation. The system follows the complete RAG architecture:

1. Retrieval: The script queries ChromaDB to find the top 3 most relevant food items based on semantic similarity to the user query.
2. Context Building: Retrieved food data is formatted into structured context including food names, descriptions, cuisine types, calorie information, key ingredients, health benefits, cooking methods, and taste profiles.
3. Augmentation: The user's original query is combined with the retrieved context into a detailed prompt sent to Google Gemini's gemini-2.5-flash model.
4. Generation: The LLM generates a natural, conversational response that acknowledges the request, recommends specific food items, explains why they match the query, and includes relevant details in a friendly tone.

This approach ensures that the AI recommendations are grounded in actual database data, eliminating hallucinations and providing accurate, contextual responses.

### Option 4: API Server (Backend REST API for Frontend Integration)

```bash
cd backend
python api_server.py
```

Starts a Flask API server that powers the React frontend. The API server performs the entire RAG pipeline on demand when the frontend makes requests. It initializes food data and ChromaDB collections on startup, then provides REST endpoints for:

- /api/status - Returns server status and initialization state
- /api/chat - Accepts POST requests with user queries and returns AI-generated recommendations

The server uses CORS to allow requests from the frontend running on localhost:5173. When a query is received, the API server executes the full RAG flow: searching ChromaDB for relevant foods, preparing context, sending an augmented prompt to Google Gemini, and returning both the AI response and recommendation structured data.

### Option 5: React Frontend (Interactive Web Interface)

```bash
cd frontend
npm install
npm run dev
```

Starts the Vite development server running on http://localhost:5173. This modern React application provides an interactive web-based interface for the food recommendation system.

The frontend includes five main pages:

Landing Page - Welcome screen introducing the food recommendation system with navigation options.

Chat Interface - The primary interaction point where users can converse with the AI chatbot. Features a chat bubble interface showing user queries and bot responses with typing indicators. The interface manages conversation history and streaming responses from the backend API.

Explore Page - Browse and discover food items from the dataset. Displays recommendation cards with rich information including food names, descriptions, cuisine types, calorie counts, cooking methods, and taste profiles. Each card shows match scores and allows users to save favorites.

Saved Foods Page - View previously bookmarked food items. Users can manage their saved foods collection, which persists in local storage between sessions.

Dish Detail Page - Comprehensive view of a single food item with full details including ingredients, comprehensive descriptions, nutritional information, and health benefits.

Frontend Technologies and Features:

- Animated Chat Bubbles: Messages use Framer Motion for smooth entrance animations with distinct styling for user and bot messages.
- Fluid Background: An animated SVG-based background provides a visually engaging backdrop without affecting readability.
- Responsive Design: Tailwind CSS provides a fully responsive layout that works seamlessly on mobile, tablet, and desktop.
- Icon Integration: Lucide React icons enhance the visual presentation throughout the interface.
- Save Functionality: Users can bookmark foods using the heart icon on recommendation cards. Saved items are stored in browser local storage.
- Match Score Display: Recommendations show percentage match scores calculated from ChromaDB similarity rankings.

## Project Structure

```
Food-Recommendation-System/
├── backend/
│   ├── api_server.py              # REST API for frontend
│   ├── enhanced_rag_chatbot.py     # RAG chatbot with LLM
│   ├── interactive_search.py       # Simple semantic search
│   ├── advanced_search.py          # Filtered search (not shown but available)
│   ├── shared_functions.py         # ChromaDB and utility functions
│   ├── FoodDataSet.json            # Food database
│   ├── requirements.txt            # Python dependencies
│   └── requirements_api.txt        # API-specific dependencies
├── frontend/
│   ├── src/
│   │   ├── components/             # React components
│   │   ├── hooks/                  # Custom React hooks
│   │   ├── pages/                  # Page components
│   │   ├── App.jsx                 # Main app component
│   │   └── main.jsx                # Entry point
│   ├── package.json                # Node dependencies
│   ├── vite.config.js              # Vite configuration
│   └── tailwind.config.js          # Tailwind CSS config
├── .env.example                    # Environment variables template
├── .gitignore                      # Git ignore rules
└── README.md                       # This file
```

## How RAG Works in This Project

The system implements a complete Retrieval-Augmented Generation pipeline that combines ChromaDB vector search with Google Gemini's natural language capabilities to provide accurate, context-aware food recommendations. This approach ensures responses are always grounded in actual menu data while benefiting from advanced language understanding.

### The Four-Step RAG Architecture

**Step 1: Retrieval**

When a user enters a query, the system converts it into a vector embedding using the all-MiniLM-L6-v2 sentence transformer model. This embedding is compared against all food items in ChromaDB using cosine similarity. The system retrieves the top N most similar items from the database, ensuring only relevant foods are considered for recommendation.

**Step 2: Context Building**

The retrieved food items are not passed directly to the LLM. Instead, the prepare_context_for_llm function in enhanced_rag_chatbot.py formats them into a structured, human-readable context. This includes each food's name, detailed description, cuisine type, calorie count, key ingredients, health benefits, cooking method, and taste profile, along with the similarity score percentage. The context is organized sequentially to make it easy for the language model to parse.

**Step 3: Augmentation**

The original user query and the structured food context are combined into a carefully crafted prompt that is sent to Google Gemini 2.5 Flash model. The prompt explicitly instructs the model to recommend 2-3 specific items from the retrieved options, explain why they match the query, include relevant nutritional and preparation details, and maintain a friendly conversational tone. This augmentation ensures the model has all necessary information to provide accurate recommendations without needing to rely on its training data or risk hallucinating non-existent foods.

**Step 4: Generation**

Google Gemini reads the augmented prompt containing both the user's request and the food database context. It generates a natural language response that directly addresses the user's needs. Because the model is constrained to only use provided data and explicitly instructed to reference specific items from the context, responses are always accurate and traceable to the actual database.

### Why This RAG Approach?

This implementation demonstrates three key advantages over traditional AI approaches:

Cost-Effective: Instead of training or fine-tuning a custom model on food data, we leverage existing embedding models and LLM APIs, substantially reducing development and operational costs.

Hallucination-Free: By grounding the LLM's responses in actual database entries, the system eliminates the problem of AI generating plausible-sounding but false food recommendations.

Real-Time Database Awareness: If a food item's description, calories, or ingredients are updated in the JSON dataset, the next query immediately reflects these changes. There is no model retraining lag between data updates and system behavior.

### Component Architecture

The system is organized into three complementary modules:

shared_functions.py handles all ChromaDB operations including vector collection creation, food data loading, embedding generation, and similarity searches. This module is reused across all search modes.

enhanced_rag_chatbot.py implements the complete RAG pipeline for the CLI interface. It orchestrates retrieval, context preparation, prompt augmentation, and response generation from Google Gemini.

api_server.py wraps the RAG pipeline in a Flask REST API, allowing the React frontend to access the same functionality through HTTP endpoints.

### Component Comparison

| Feature | Interactive | Advanced | RAG Chatbot | Frontend |
|---------|------------|----------|------------|----------|
| Search Method | Vector Similarity | Vector + Filters | Vector + LLM | Vector + LLM via API |
| Response Type | Raw Data | Filtered Data | Natural Language | Formatted ChatUI |
| Context Awareness | None | Boolean Logic | Full LLM Reasoning | Full LLM Reasoning |
| User Experience | CLI List | CLI List | CLI Conversation | Web Chat Interface |
| Backend | ChromaDB | ChromaDB | ChromaDB + Gemini | ChromaDB + Gemini |
| Best For | Exploration | Specific Needs | Conversations | General Users |

## Configuration and Dependencies

### Backend Dependencies

The backend requires specific Python packages for the RAG system to function. See [backend/requirements.txt](backend/requirements.txt) for the full list:

- numpy - Numerical computing and array operations
- scipy - Scientific computing utilities
- chromadb - Vector database for managing embeddings and semantic search
- sentence-transformers - Converts text to vector embeddings using pre-trained language models
- google-generativeai - Official Python client for Google Gemini API
- flask - Lightweight web framework for building REST APIs
- flask-cors - Enables Cross-Origin Resource Sharing for frontend integration

The system uses sentence-transformers' all-MiniLM-L6-v2 model for generating embeddings. This model converts food descriptions, names, and ingredients into 384-dimensional vectors that ChromaDB indexes and searches. The embedding model is automatically downloaded on first use and cached locally.

Google Gemini is the primary LLM, specifically using the gemini-2.5-flash model for response generation. This model offers a good balance of speed and quality, making it suitable for real-time chat interactions.

### Frontend Dependencies

See [frontend/package.json](frontend/package.json) for complete web application dependencies:

- React 18.2+ - Core UI library for building component-based interfaces
- Vite - Modern frontend build tool and development server with Hot Module Replacement
- Tailwind CSS - Utility-first CSS framework for responsive styling
- Framer Motion - Animation library for smooth, declarative motion in React components
- React Router DOM - Client-side routing for multi-page navigation
- Lucide React - Icon library providing consistent, customizable SVG icons throughout the UI

### Environment Configuration

Application behavior is controlled through environment variables defined in the .env file. See .env.example for the template:

GEMINI_API_KEY - Your Google Gemini API authentication token. Required for all LLM functionality. Without this key, the RAG chatbot cannot generate responses. The key is loaded at application startup and used for all subsequent API calls to Google Gemini.

## Troubleshooting

### Issue: ModuleNotFoundError: No module named 'chromadb'
Solution: Ensure virtual environment is activated and dependencies properly installed:
```bash
# Activate virtual environment
source venv/bin/activate  # macOS/Linux
# or
venv\Scripts\activate     # Windows

# Install all dependencies
pip install -r backend/requirements.txt
```

### Issue: GEMINI_API_KEY not found
Solution: Make sure .env file exists in the project root directory with your actual API key:
```bash
# Copy the example file
cp .env.example .env    # macOS/Linux
copy .env.example .env  # Windows

# Edit .env and add your actual Gemini API key
GEMINI_API_KEY=your_actual_key_here
```

### Issue: Failed to initialize google-genai
Solution: If the Google Gemini API fails to initialize, verify that:
- Your API key is valid and not revoked
- The google-generativeai package is installed: `pip install google-generativeai`
- You have internet connectivity to reach the Gemini API
- Your API key has proper permissions in Google Cloud Console

### Issue: ChromaDB database errors
Solution: If ChromaDB reports corrupted or missing data, reinitialize the vector database:
```bash
# Delete the local ChromaDB storage
rm -rf backend/chroma_data     # macOS/Linux
rmdir /s backend\chroma_data   # Windows

# Run the chatbot to recreate the database
python backend/enhanced_rag_chatbot.py  # Will reinitialize on first run
```

### Issue: API server won't start or port 5000 is in use
Solution: Check if another process is using port 5000:
```bash
# Windows
netstat -ano | findstr :5000

# macOS/Linux
lsof -i :5000

# Kill the process and restart the server
```

### Issue: Frontend won't connect to API server
Solution: Verify that:
- Backend API server is running on http://localhost:5000
- Frontend development server is running on http://localhost:5173
- CORS is properly configured in api_server.py
- Network requests are not blocked by a firewall
- Check browser console (F12) for detailed error messages

### Issue: Slow search results or API timeouts
Solution: If queries take too long to process:
- Reduce the dataset size in FoodDataSet.json for testing
- Limit the number of retrieved results: modify `n_results=3` in api_server.py
- Ensure ChromaDB collection is properly populated: check console output during startup
- Try with a simpler query first to test basic functionality

## Development and Customization

### Understanding the Data Structure

The FoodDataSet.json contains an array of food objects. Each food item should include:

- food_id - Unique identifier for the food item
- food_name - Display name of the food
- food_description - Detailed description of the dish
- food_ingredients - Array of ingredient names
- cuisine_type - Category such as Italian, Thai, Mexican, etc.
- food_calories_per_serving - Numeric calorie count
- food_health_benefits - Health benefits or dietary notes
- cooking_method - Preparation method such as baked, fried, grilled, etc.
- taste_profile - Comma-separated taste descriptors like sweet, savory, spicy, etc.

When adding new foods to the dataset, ensure all fields are populated consistently so that embeddings capture complete information and search results are rich and informative.

### Modifying the LLM Model

The system currently uses Google Gemini 2.5 Flash for response generation. To use a different Gemini model:

Edit backend/enhanced_rag_chatbot.py and locate the generate_llm_rag_response function:
```python
# Change the model parameter
ai_response_obj = gemini_client.models.generate_content(
    model='gemini-2.0-pro',  # Change to gemini-2.0-pro, gemini-pro-vision, etc.
    contents=prompt,
)
```

Available Gemini models include gemini-2.5-flash, gemini-2.0-pro, and gemini-pro-vision depending on your API tier and use case.

### Adjusting Retrieval Results and Prompt Style

In api_server.py and enhanced_rag_chatbot.py, you can customize:

- Number of results retrieved: Change `n_results=3` to retrieve more or fewer items
- System prompt: Modify the prompt template before sending to Gemini to change the LLM's behavior, tone, or instructions
- Context formatting: Adjust prepare_context_for_llm to include or exclude specific food attributes

### Customizing Frontend Components

The React frontend is fully modular and customizable:

- Chat component (pages/Chat.jsx) handles conversation state and API communication
- RecommendationCard (components/RecommendationCard.jsx) displays individual food items
- Styling is managed through Tailwind CSS classes, easy to modify for different color schemes or layouts
- Framer Motion controls animations and transitions throughout the UI

### Embedding Model Considerations

The system uses the all-MiniLM-L6-v2 embedding model from sentence-transformers. This lightweight model is fast and well-suited for food descriptions. To use a different model:

Edit shared_functions.py in the create_similarity_search_collection function:
```python
sentence_transformer_ef = embedding_functions.SentenceTransformerEmbeddingFunction(
    model_name="all-mpnet-base-v2"  # Switch to a different sentence-transformers model
)
```

Note that changing embedding models requires recreating the ChromaDB collections, as different models produce incompatible vector dimensions.

## Performance Optimization

Several strategies can improve system responsiveness:

Reduce Dataset Size - For initial development and testing, create a smaller FoodDataSet.json with 50-100 items instead of the full dataset. This accelerates embedding generation and ChromaDB indexing.

Limit Retrieval Results - Reducing the number of retrieved items from `n_results=5` to `n_results=3` speeds up context building and LLM processing. Fewer items means smaller prompts and faster API responses.

Cache Embeddings - ChromaDB caches embeddings in the chroma_data directory. Subsequent searches reuse these cached embeddings without recomputing them, reducing latency significantly.

Use Smaller Embedding Models - The all-MiniLM-L6-v2 model is already lightweight. It provides good speed-to-quality trade-off for food descriptions.

Frontend Optimization - The React build process with Vite automatically optimizes bundle size. Running `npm run build` creates a production build suitable for deployment.

Database Indexing - ChromaDB automatically creates HNSW (Hierarchical Navigable Small World) indices for vector search acceleration. Larger datasets benefit from this indexing strategy.

## Complete Workflow: Setup to Chat

This section walks through a complete setup from installation to having a working chat interface.

```bash
# Step 1: Clone and navigate to project
git clone https://github.com/yourusername/Food-Recommendation-System.git
cd Food-Recommendation-System

# Step 2: Set up Python environment
python -m venv venv
source venv/bin/activate        # macOS/Linux
# or
venv\Scripts\activate           # Windows

# Step 3: Install Python dependencies
cd backend
pip install -r requirements.txt
cd ..

# Step 4: Configure API keys
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY from https://ai.google.dev/

# Step 5: Install Node dependencies (in new terminal/tab)
cd frontend
npm install
cd ..

# Step 6: Start backend API server
cd backend
python api_server.py
# Server will start on http://localhost:5000

# Step 7: Start frontend development server (in new terminal/tab)
cd frontend
npm run dev
# Frontend will open at http://localhost:5173

# Step 8: Open browser and navigate to http://localhost:5173
# Start typing food queries in the chat interface
```

After completing these steps, you can:
- Chat with the AI about food recommendations
- Save your favorite foods
- Browse the explore page to discover items
- View detailed information for each food item

## API Endpoints Reference

When the api_server.py is running, the following endpoints are available:

GET /api/status
Returns server health and initialization status. Useful for checking if the backend is ready.

Response:
```json
{
  "status": "running",
  "bot_ready": true,
  "items_loaded": 250
}
```

POST /api/chat
Accepts a user query and returns AI-generated recommendations.

Request Body:
```json
{
  "query": "I'm looking for something light and healthy"
}
```

Response:
```json
{
  "response_text": "Based on your preferences for something light and healthy, I recommend...",
  "recommendations": [
    {
      "food_name": "Grilled Salmon Salad",
      "cuisine_type": "Mediterranean",
      "food_calories_per_serving": 280,
      "similarity_score": 0.89
    }
  ]
}
```

The API server automatically manages ChromaDB collections and Gemini API communication, allowing the frontend to access RAG functionality through simple HTTP calls.

## Contributing

Contributions are welcome! The project can be extended in many ways including adding new embedding models, integrating additional LLMs, expanding the dataset, or improving the frontend UI.

To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature-name`)
3. Make your changes
4. Commit with clear messages (`git commit -m 'Add description of changes'`)
5. Push to your branch (`git push origin feature/your-feature-name`)
6. Open a Pull Request describing your changes and improvements

Please ensure your code follows the existing project structure and includes appropriate documentation for new functionality.

## License

This project is licensed under the MIT License. See the LICENSE file in the repository for complete terms and conditions.

## Support and Questions

For issues, questions, or suggestions:

- Check existing GitHub issues to see if your question has been answered
- Review the Troubleshooting section in this README for common problems
- Create a new GitHub issue with a clear description of the problem and steps to reproduce
- Include relevant error messages, command output, and system information

For API-specific questions and documentation:
- Google Gemini API Documentation: https://ai.google.dev/docs
- ChromaDB Documentation: https://docs.trychroma.com
- Sentence Transformers Documentation: https://www.sbert.net/

## Project Acknowledgments

This food recommendation system was built using excellent open-source tools and services:

- ChromaDB for vector database functionality and semantic search
- Google Gemini API for state-of-the-art language model capabilities
- Sentence Transformers for efficient text embedding generation
- React and Vite for modern web application development
- Tailwind CSS for utility-first styling and responsive design
- Framer Motion for smooth, production-quality animations
- Flask for lightweight REST API implementation
- The open-source Python scientific computing stack (NumPy, SciPy)

---

For the latest updates and documentation, visit the GitHub repository.

