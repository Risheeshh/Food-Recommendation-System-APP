import React from 'react'
import { motion } from 'framer-motion'
import { BookmarkMinus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useSavedFoods } from '../hooks/useSavedFoods'
import RecommendationCard from '../components/RecommendationCard'

const Saved = () => {
  const navigate = useNavigate()
  const { savedFoods } = useSavedFoods()

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen pt-24 px-6 relative z-10 flex flex-col items-center"
    >
      <div className="w-full max-w-6xl">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">Saved Dishes</h1>
        <p className="text-secondary max-w-xl mb-12">Your personal vault of AI-curated recipes and dishes.</p>
        
        {savedFoods && savedFoods.length > 0 ? (
          <div className="flex flex-col gap-6">
            {savedFoods.map((food, i) => (
              <RecommendationCard key={food.food_id || i} food={food} index={i} />
            ))}
          </div>
        ) : (
          <div className="glass-panel text-center py-20 rounded-3xl flex flex-col items-center">
              <BookmarkMinus className="w-12 h-12 text-white/20 mb-4" />
              <h3 className="text-xl font-medium mb-4 text-white/60">No saved items yet</h3>
              <button 
                onClick={() => navigate('/chat')}
                className="text-sm font-medium text-accent hover:text-white transition-colors border border-accent/30 hover:bg-accent/10 px-6 py-2 rounded-full"
              >
                Start Chatting to Discover
              </button>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default Saved
