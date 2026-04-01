import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, User } from 'lucide-react'

const ChatBubble = ({ message }) => {
  const isBot = message.sender === 'bot'
  const isTyping = message.isTyping

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`flex w-full mb-8 ${isBot ? 'justify-start' : 'justify-end'}`}
    >
      <div className={`flex max-w-[85%] md:max-w-[75%] gap-4 ${isBot ? '' : 'flex-row-reverse'}`}>
        
        {/* Avatar */}
        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border ${isBot ? 'bg-black border-white/20' : 'bg-white/10 border-transparent backdrop-blur-md'}`}>
          {isBot ? <Sparkles className="w-5 h-5 text-accent" /> : <User className="w-5 h-5 text-white/80" />}
        </div>
        
        {/* Bubble */}
        <div className={`relative px-6 py-4 text-[15px] leading-relaxed 
          ${isBot 
            ? 'glass-panel rounded-2xl rounded-tl-sm text-gray-200' 
            : 'bg-white text-black font-medium rounded-2xl rounded-tr-sm shadow-[0_0_30px_rgba(255,255,255,0.1)]'
          }`}
        >
          {isTyping ? (
             <div className="flex h-6 justify-center items-center space-x-2">
                 <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
                 <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
                 <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
             </div>
          ) : (
            <div className="whitespace-pre-wrap">{message.text}</div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default ChatBubble
