import React from 'react'
import { motion } from 'framer-motion'
import { Flame, Star, Leaf, Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const exploreCategories = [
  { name: 'Spicy Thai', icon: <Flame className="w-6 h-6 text-red-400" />, desc: 'Feel the burn with authentic Thai heat' },
  { name: 'Healthy Greens', icon: <Leaf className="w-6 h-6 text-emerald-400" />, desc: 'Nutritious & delicious' },
  { name: 'Comfort Italian', icon: <Star className="w-6 h-6 text-yellow-400" />, desc: 'Pasta, pizza, and amore' },
  { name: 'Sweet Tooth', icon: <Heart className="w-6 h-6 text-pink-400" />, desc: 'Desserts worth melting for' }
]

const Explore = () => {
  const navigate = useNavigate()

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen pt-24 px-6 relative z-10 flex flex-col items-center"
    >
      <div className="w-full max-w-6xl">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">Explore Cuisines</h1>
        <p className="text-secondary max-w-xl mb-12">Discover new flavor profiles and culinary dimensions powered by AI intelligence.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {exploreCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
              onClick={() => navigate('/chat')}
              className="glass-panel p-8 rounded-3xl cursor-pointer group hover:bg-white/5 transition-all"
            >
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{category.name}</h3>
              <p className="text-secondary text-sm">{category.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default Explore
