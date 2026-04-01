import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, Flame, Clock, Tag, Utensils, Heart } from 'lucide-react'
import { useSavedFoods } from '../hooks/useSavedFoods'

const DishDetail = () => {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { isSaved, toggleSave } = useSavedFoods()
  const [saved, setSaved] = useState(false)
  
  // Retrieve the food object passed via router state, or fallback if accessed directly
  const food = location.state?.food

  useEffect(() => {
    if (food) setSaved(isSaved(food.food_id))
  }, [isSaved, food])

  const handleSave = () => {
    toggleSave(food)
    setSaved(!saved)
  }
  
  if (!food) {
    return (
      <div className="min-h-screen pt-32 px-6 flex flex-col items-center">
        <h2 className="text-2xl mb-4">Dish not found.</h2>
        <button onClick={() => navigate('/chat')} className="btn-secondary flex items-center gap-2"><ArrowLeft className="w-4 h-4" /> Back to Chat</button>
      </div>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen pt-24 pb-12 px-6 relative z-10 flex justify-center"
    >
      <div className="w-full max-w-5xl">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-secondary hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back
        </button>

        <div className="flex flex-col md:flex-row gap-10">
          {/* Abstract Image Block */}
          <div className="w-full md:w-1/3 aspect-[4/5] rounded-[2rem] bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex flex-col justify-center items-center shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] opacity-40 mix-blend-overlay"></div>
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-8xl group-hover:scale-110 transition-transform duration-700"
            >
              🥘
            </motion.div>
            <div className="mt-6 text-sm uppercase tracking-[0.3em] text-white/40 font-bold">{food.cuisine_type}</div>
          </div>

          {/* Details Block */}
          <div className="flex-1 space-y-8">
            <div>
              <div className="flex justify-between items-start">
                 <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white leading-tight">{food.food_name}</h1>
                 <button onClick={handleSave} className="p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/10">
                   <Heart className={`w-6 h-6 transition-colors ${saved ? 'text-red-400 fill-red-400' : 'text-gray-400'}`} />
                 </button>
              </div>
              <p className="text-xl text-gray-400 font-light leading-relaxed">{food.food_description}</p>
            </div>

            <div className="flex flex-wrap gap-3">
               <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-3">
                  <div className="p-2 bg-orange-500/20 rounded-xl"><Flame className="w-5 h-5 text-orange-400" /></div>
                  <div>
                    <div className="text-xs text-secondary uppercase font-semibold">Calories</div>
                    <div className="font-bold">{food.food_calories_per_serving}</div>
                  </div>
               </div>
               <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/20 rounded-xl"><Utensils className="w-5 h-5 text-emerald-400" /></div>
                  <div>
                    <div className="text-xs text-secondary uppercase font-semibold">Source</div>
                    <div className="font-bold">{food.cuisine_type}</div>
                  </div>
               </div>
               <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-3">
                  <div className="p-2 bg-blue-500/20 rounded-xl"><Clock className="w-5 h-5 text-blue-400" /></div>
                  <div>
                    <div className="text-xs text-secondary uppercase font-semibold">Method</div>
                    <div className="font-bold">{food.cooking_method || 'Prepared'}</div>
                  </div>
               </div>
            </div>

            {/* Nutrition & Ingredients */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              <div>
                <h3 className="text-sm uppercase tracking-widest text-secondary font-bold mb-4 flex items-center gap-2"><Tag className="w-4 h-4"/> Ingredients</h3>
                <ul className="space-y-2">
                  {food.food_ingredients?.map((ing, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent/50"></div>
                      {ing}
                    </li>
                  ))}
                </ul>
              </div>
              
              {food.food_nutritional_factors && (
                <div>
                   <h3 className="text-sm uppercase tracking-widest text-secondary font-bold mb-4">Nutritional Focus</h3>
                   <div className="space-y-3">
                     {Object.entries(food.food_nutritional_factors).map(([key, val], idx) => (
                       <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-2">
                         <span className="capitalize text-gray-400">{key}</span>
                         <span className="font-medium text-white">{val}</span>
                       </div>
                     ))}
                   </div>
                </div>
              )}
            </div>

            {food.food_health_benefits && (
              <div className="p-6 glass-panel rounded-2xl bg-gradient-to-r from-emerald-500/5 to-transparent border-l-4 border-l-emerald-500/40 mt-6 text-emerald-100/80">
                <span className="font-bold text-emerald-400 mb-1 block">Health Benefit</span>
                {food.food_health_benefits}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default DishDetail
