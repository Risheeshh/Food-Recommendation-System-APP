import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Flame, Clock, Tag, Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useSavedFoods } from '../hooks/useSavedFoods'

const RecommendationCard = ({ food, index }) => {
  const navigate = useNavigate()
  const { isSaved, toggleSave } = useSavedFoods()
  const [saved, setSaved] = useState(false)

  // Sync state cleanly when hook resolves
  useEffect(() => {
    setSaved(isSaved(food.food_id))
  }, [isSaved, food.food_id])

  const handleSave = (e) => {
    e.stopPropagation() // Prevent triggering card navigate
    toggleSave(food)
    setSaved(!saved)
  }

  return (
    <motion.div
      onClick={() => navigate(`/dish/${food.food_id || food.food_name.replace(/\s+/g, '-').toLowerCase()}`, { state: { food } })}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 * index, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel rounded-3xl overflow-hidden hover:scale-[1.01] transition-all duration-300 w-full flex flex-col md:flex-row gap-6 p-6 md:p-8 cursor-pointer group"
    >
      {/* Graphic / abstract representation (since no images) */}
      <div className="w-full md:w-48 h-48 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 border border-white/5 flex flex-col items-center justify-center shrink-0 p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] opacity-40 mix-blend-overlay"></div>
        <div className="text-5xl mb-3 opacity-80">🍽️</div>
        <div className="text-xs text-secondary font-medium uppercase tracking-widest text-center">{food.cuisine_type || 'Culinary'}</div>
      </div>

      <div className="flex-1 space-y-4">
        <div className="flex justify-between items-start gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-bold tracking-tight text-white mb-1 group-hover:text-accent transition-colors">{food.food_name}</h3>
              <button 
                onClick={handleSave} 
                className="p-1.5 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/10"
              >
                <Heart className={`w-4 h-4 transition-colors ${saved ? 'text-red-400 fill-red-400' : 'text-gray-400'}`} />
              </button>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xl">{food.food_description}</p>
          </div>
          {food.match_score && (
            <div className="px-3 py-1 bg-accent/10 border border-accent/20 text-accent rounded-full text-xs font-bold shrink-0">
              {food.match_score}% Match
            </div>
          )}
        </div>

        {/* Badges/Tags */}
        <div className="flex flex-wrap gap-2 pt-1">
          {food.food_calories_per_serving && (
             <span className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 font-medium whitespace-nowrap">
               <Flame className="w-3 h-3 text-orange-400" />
               {food.food_calories_per_serving} Cal
             </span>
          )}
          {food.cooking_method && (
            <span className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 font-medium whitespace-nowrap">
               <Clock className="w-3 h-3 text-blue-400" />
               {food.cooking_method}
            </span>
          )}
          {food.taste_profile && (
             <span className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 font-medium whitespace-nowrap">
               <Tag className="w-3 h-3 text-emerald-400" />
               {food.taste_profile.split(',')[0]}
             </span>
          )}
        </div>

        {/* Rich Ingredients details */}
        {food.food_ingredients && food.food_ingredients.length > 0 && (
          <div className="pt-3 border-t border-white/5">
            <h4 className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">Key Ingredients</h4>
            <div className="flex flex-wrap gap-1.5">
              {food.food_ingredients.slice(0, 5).map((ing, i) => (
                <span key={i} className="text-xs text-gray-400 bg-white/5 px-2 py-0.5 rounded-md">
                  {ing}
                </span>
              ))}
              {food.food_ingredients.length > 5 && (
                <span className="text-xs text-gray-500 px-2 py-0.5">+{food.food_ingredients.length - 5} more</span>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default RecommendationCard
