# Food Recommendation System

> An advanced food recommendation system demonstrating similarity search and conversational AI using RAG (Retrieval-Augmented Generation)

## Overview

This project builds an intelligent food recommendation system with three increasingly sophisticated components:

1. **Interactive Search** - Vector-based semantic search through a food dataset
2. **Advanced Search** - Filtered search with dietary and cuisine constraints
3. **RAG Chatbot** - Full conversational AI providing intelligent recommendations powered by LLMs

The system uses **ChromaDB** for vector storage and retrieval, and can integrate with **Google Gemini API** or **IBM Watsonx AI** for natural language responses.

## Features

✨ **Semantic Search** - Find similar foods using embeddings  
🔍 **Advanced Filtering** - Filter by calories, cuisine type, dietary restrictions  
🤖 **RAG Chatbot** - Conversational interface with contextual recommendations  
⚡ **Real-time Updates** - Instantly reflect changes in the food dataset  
📊 **Rich Dataset** - Comprehensive food data with nutritional information  

## Prerequisites

Before you begin, ensure you have:

- **Python 3.9+** installed on your system
- **Git** installed
- **API Keys**:
  - Google Gemini API key (get one at [ai.google.dev](https://ai.google.dev/))
  - OR IBM Watsonx API credentials (optional, for IBM models)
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

### Option 1: Interactive Search (Simple Vector Search)

```bash
cd backend
python interactive_search.py
```

**What it does:**
- Takes a user query and converts it to a vector
- Finds the most similar items in ChromaDB
- Displays raw database results

### Option 2: Advanced Search (Filtered Search)

```bash
cd backend
python advanced_search.py
```

**What it does:**
- Combines similarity search with metadata filters
- Filter by calories, cuisine type, dietary restrictions
- Returns filtered results matching both semantic and hard constraints

### Option 3: Enhanced RAG Chatbot (Full AI Assistant)

```bash
cd backend
python enhanced_rag_chatbot.py
```

**What it does:**
- Uses an LLM (Gemini/IBM Granite) to understand user queries
- Retrieves relevant foods from ChromaDB
- Generates natural language recommendations
- Supports comparison mode (comparing two food sets)

### Option 4: API Server (Backend REST API)

```bash
cd backend
python api_server.py
```

Starts a Flask/FastAPI server for frontend integration (runs on `http://localhost:5000`)

### Option 5: Frontend (React UI)

```bash
cd frontend
npm run dev
```

Starts the Vite development server (runs on `http://localhost:5173`)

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

### The Three Pillars of RAG

**1. Retrieval (The "R")**
- `interactive_search.py` or `advanced_search.py` query ChromaDB
- Finds the top N foods matching the user's query
- Pulls exact ingredients and descriptions from the database

**2. Augmentation (The "A")**
- The retrieved food data is formatted into context
- Combined with the user's original question into a single prompt
- Example: "Based on these menu items [DATA], answer this question: [USER QUERY]"

**3. Generation (The "G")**
- The LLM (Gemini/IBM Granite) reads the augmented prompt
- Generates a natural, contextual response
- Ensures accuracy by only using provided data (no hallucinations)

### Component Comparison

| Feature | Interactive | Advanced | RAG Chatbot |
|---------|------------|----------|------------|
| Search Engine | ChromaDB Vectors | ChromaDB + Filters | ChromaDB + LLM |
| Response Type | Raw Data | Filtered Data | Natural Language |
| Reasoning | None | Boolean Logic | Contextual Reasoning |
| Use Case | Discovery | Specific Queries | Conversational |

### Why RAG?

- **Cost-effective**: No expensive model training needed
- **Accurate**: Reduces AI hallucinations by grounding responses in data
- **Real-time**: Changes to the dataset are instantly reflected
- **Flexible**: Easy to swap datasets or LLM providers

## Configuration Files

### Backend Dependencies

See [backend/requirements.txt](backend/requirements.txt):

REASONING BEHIND RAG:
- numpy - Numerical computing
- scipy - Scientific computing
- chromadb - Vector database for embeddings
- sentence-transformers - Text embedding models
- ibm-watsonx-ai - IBM's AI services (optional)
- google-generativeai - Google Gemini API integration
- flask - Web framework for API
- flask-cors - CORS support for API

### Frontend Dependencies

See [frontend/package.json](frontend/package.json):

- React 18.2+ - UI library
- Vite - Build tool and dev server
- Tailwind CSS - UI styling
- Framer Motion - Animations
- React Router - Page navigation

## Troubleshooting

### Issue: `ModuleNotFoundError: No module named 'chromadb'`
**Solution:** Ensure virtual environment is activated and dependencies are installed:
```bash
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r backend/requirements.txt
```

### Issue: `GEMINI_API_KEY not found`
**Solution:** Make sure `.env` file exists in the project root with your API key:
```bash
# Copy the example
cp .env.example .env
# Edit .env and add your actual key
```

### Issue: ChromaDB database errors
**Solution:** Delete the ChromaDB cache and reinitialize:
```bash
rm -rf backend/chroma_data  # or delete chroma_data folder on Windows
python enhanced_rag_chatbot.py  # Will reinitialize on first run
```

### Issue: API server won't start
**Solution:** Check that port 5000 is not in use:
```bash
# Kill any process using port 5000
# Windows: netstat -ano | findstr :5000
# macOS/Linux: lsof -i :5000
```

## Development

### Adding New Foods to Dataset

Edit [backend/FoodDataSet.json](backend/FoodDataSet.json) and add entries with:
- `name` - Food name
- `description` - Food description
- `ingredients` - Ingredient list
- `cuisine` - Cuisine type
- `calories` - Calorie count
- `dietary_tags` - Tags (vegetarian, vegan, gluten-free, etc.)

Restart the chatbot to pick up changes.

### Customizing the LLM Model

In [backend/enhanced_rag_chatbot.py](backend/enhanced_rag_chatbot.py), modify the model initialization:

```python
# Change from gemini-pro to other models
model = genai.GenerativeModel('gemini-pro')
```

Available models: `gemini-pro`, `gemini-pro-vision`, or IBM models if configured.

## Performance Tips

- **Reduce dataset size** for faster searches during development
- **Limit retrieval results** (top N foods) to speed up LLM processing
- **Cache embeddings** in ChromaDB to avoid recomputing them
- **Use smaller embedding models** if performance is critical

## Common Workflow

```bash
# 1. Activate virtual environment
source venv/bin/activate

# 2. Start the chatbot
cd backend
python enhanced_rag_chatbot.py

# 3. (Optional) Start API server in another terminal
python api_server.py

# 4. (Optional) Start frontend
cd frontend
npm run dev
```

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support & Questions

- Check existing issues and documentation
- Create a new GitHub issue for bugs or feature requests
- For API-related questions, consult the provider's documentation:
  - [Google Gemini API Docs](https://ai.google.dev/docs)
  - [ChromaDB Documentation](https://docs.trychroma.com)

## Acknowledgments

- Built with ChromaDB for vector storage
- Powered by Google Gemini API and IBM Watsonx AI
- Uses sentence-transformers for embeddings
- Frontend built with React and Vite

---

**Happy recommending! 🍜**

