import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Utensils, Loader2 } from 'lucide-react'
import ChatBubble from '../components/ChatBubble'
import RecommendationCard from '../components/RecommendationCard'

const Chat = () => {
  const [messages, setMessages] = useState(() => {
    const saved = sessionStorage.getItem('ai_food_chat');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 1,
        sender: 'bot',
        text: "Hello! I'm your AI food assistant. What kind of food are you looking for today? \n\nYou can say things like:\n• 'I want something spicy and healthy for dinner'\n• 'What Italian dishes do you recommend under 400 calories?'",
        recommendations: []
      }
    ]
  })
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [error, setError] = useState(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  useEffect(() => {
    sessionStorage.setItem('ai_food_chat', JSON.stringify(messages))
  }, [messages])

  const handleSend = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = { id: Date.now(), sender: 'user', text: input.trim() }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)
    setError(null)

    try {
      // API call to the backend wrapper
      const response = await fetch('http://127.0.0.1:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userMessage.text })
      })

      if (!response.ok) {
        throw new Error('Failed to communicate with the AI server.')
      }

      const data = await response.json()
      
      const botMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        text: data.response_text,
        recommendations: data.recommendations || []
      }
      
      setMessages(prev => [...prev, botMessage])
    } catch (err) {
      console.error(err)
      setError("Sorry, I couldn't reach the backend server. Is the API server running on port 5000?")
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'bot',
        text: "I'm having trouble connecting to the brain right now. Please make sure the backend API is running.",
        recommendations: []
      }])
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="h-screen flex text-white overflow-hidden relative z-10 pt-16"
    >
      {/* Sidebar (Optional - visually premium) */}
      <div className="hidden lg:flex w-72 flex-col glass-panel border-l-0 border-y-0 border-r border-white/10 p-6 z-20">
        <div className="flex items-center gap-3 mb-10 mt-4">
          <div className="p-2 bg-white rounded-xl"><Utensils className="w-5 h-5 text-black" /></div>
          <span className="font-bold tracking-widest text-lg uppercase bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">AI Kitchen</span>
        </div>
        
        <div className="text-xs uppercase tracking-widest text-white/40 font-semibold mb-4">Suggestions</div>
        <div className="space-y-3">
           {['Spicy Italian', 'Under 400 Cal', 'High Protein'].map((filter, i) => (
             <button 
                key={i} 
                onClick={() => setInput(`I want ${filter.toLowerCase()} food`)}
                className="w-full text-left px-4 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm transition-colors border border-transparent hover:border-white/10"
             >
               {filter}
             </button>
           ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col items-center relative z-20">
        {/* Header */}
        <div className="w-full max-w-4xl px-4 md:px-8 py-6 flex items-center justify-between z-30 shrink-0">
           <div>
             <h2 className="text-xl font-bold tracking-tight">AI Sommelier</h2>
           </div>
           {error && <div className="text-xs text-red-400 px-3 py-1 bg-red-400/10 rounded-full border border-red-400/20">{error}</div>}
        </div>

        {/* Messages */}
        <div 
          ref={scrollRef}
          className="flex-1 w-full max-w-5xl px-4 md:px-8 overflow-y-auto pb-40 scroll-smooth flex flex-col relative z-20"
        >
          <AnimatePresence>
            {messages.map((msg) => (
              <div key={msg.id} className="w-full mb-6">
                <ChatBubble message={msg} />
                
                {/* Render Recommendation Cards right after the bot's message */}
                {msg.sender === 'bot' && msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="flex flex-col gap-4 mt-2 ml-14 w-[calc(100%-3.5rem)]">
                    {msg.recommendations.map((food, i) => (
                      <RecommendationCard key={food.food_id || i} food={food} index={i} />
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            {isTyping && (
               <ChatBubble message={{ sender: 'bot', isTyping: true }} />
            )}
          </AnimatePresence>
        </div>

        {/* Input Area (Sticky Bottom) */}
        <div className="absolute bottom-0 w-full bg-gradient-to-t from-background via-background/90 to-transparent pt-10 pb-8 px-4 flex justify-center z-30">
          <form 
            onSubmit={handleSend}
            className="w-full max-w-3xl relative flex items-center"
          >
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe what you're craving..."
              className="w-full glass-input rounded-full py-4 pl-6 pr-14 text-white text-base shadow-2xl disabled:opacity-50"
              disabled={isTyping}
            />
            <button 
              type="submit"
              disabled={!input.trim() || isTyping}
              className="absolute right-2 p-3 bg-white text-black rounded-full hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100"
            >
              {isTyping ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5 ml-0.5" />}
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  )
}

export default Chat
