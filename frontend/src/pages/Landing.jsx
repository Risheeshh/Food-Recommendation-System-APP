import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, ChefHat, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Landing = () => {
  const navigate = useNavigate()

  const floatingVariants = {
    animate: {
      y: [0, -15, 0],
      rotate: [-1, 2, -1],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex flex-col items-center justify-center pt-24 pb-8 px-6 text-center relative overflow-hidden z-10"
    >

      {/* Immersive Tag */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8 backdrop-blur-md cursor-default"
      >
        <Sparkles className="w-4 h-4 text-accent" />
        <span className="text-sm font-medium tracking-wide text-white/80 uppercase">Powered by Google Gemini</span>
      </motion.div>

      {/* Cinematic Heading */}
      <motion.h1
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 max-w-5xl bg-clip-text text-transparent bg-gradient-to-b from-white via-white/90 to-white/40 leading-tight"
      >
        Discover the Perfect Meal
        <br /> with AI
      </motion.h1>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-lg md:text-xl text-secondary max-w-2xl font-light leading-relaxed mb-12"
      >
        Experience food intelligence. Tell us what you're craving, and let our advanced AI explore culinary dimensions to find your exact match.
      </motion.p>

      {/* Primary Action Button */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="flex flex-col sm:flex-row gap-6 z-20"
      >
        <button
          onClick={() => navigate('/chat')}
          className="group relative px-8 py-4 bg-white text-black rounded-full font-medium text-lg overflow-hidden flex items-center gap-3 transition-transform hover:scale-[1.02]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white via-gray-200 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <span className="relative z-10">Start Exploring</span>
          <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>

      {/* Floating Elements / Chips */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div variants={floatingVariants} animate="animate" style={{ animationDelay: '0s' }} className="absolute top-[20%] left-[10%] lg:left-[20%] bg-card border border-white/10 backdrop-blur-xl px-5 py-3 rounded-2xl flex items-center gap-3 shadow-2xl">
          <div className="bg-orange-500/20 p-2 rounded-full"><ChefHat className="w-4 h-4 text-orange-400" /></div>
          <span className="text-sm font-medium">Spicy Italian</span>
        </motion.div>

        <motion.div variants={floatingVariants} animate="animate" style={{ animationDelay: '1s' }} className="absolute md:top-[60%] top-[70%] left-[5%] lg:left-[15%] bg-card border border-white/10 backdrop-blur-xl px-5 py-3 rounded-2xl flex items-center gap-3 shadow-2xl">
          <div className="bg-green-500/20 p-2 rounded-full"><Search className="w-4 h-4 text-green-400" /></div>
          <span className="text-sm font-medium">Under 400 Cal</span>
        </motion.div>

        <motion.div variants={floatingVariants} animate="animate" style={{ animationDelay: '2s' }} className="absolute top-[25%] right-[5%] lg:right-[15%] bg-card border border-white/10 backdrop-blur-xl px-5 py-3 rounded-2xl flex items-center gap-3 shadow-2xl hidden md:flex">
          <div className="bg-blue-500/20 p-2 rounded-full"><Sparkles className="w-4 h-4 text-blue-400" /></div>
          <span className="text-sm font-medium">High Protein Breakfast</span>
        </motion.div>
      </div>

    </motion.div>
  )
}

export default Landing

