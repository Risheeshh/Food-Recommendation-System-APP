import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Hexagon } from 'lucide-react'

const Navbar = () => {
  const location = useLocation()

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 w-full z-50 bg-background/50 backdrop-blur-xl border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Hexagon className="w-6 h-6 text-accent group-hover:rotate-12 transition-transform" />
          <span className="font-bold tracking-widest uppercase text-sm">AI Food</span>
        </Link>
        <div className="flex space-x-8">
          {[
            { name: 'Chat', path: '/chat' },
            { name: 'Explore', path: '/explore' },
            { name: 'Saved', path: '/saved' }
          ].map((item) => {
             const isActive = location.pathname === item.path
             return (
               <Link 
                 key={item.name} 
                 to={item.path} 
                 className={`text-sm font-medium transition-colors relative ${isActive ? 'text-white' : 'text-secondary hover:text-white'}`}
               >
                 {item.name}
                 {isActive && (
                   <motion.div 
                     layoutId="navbar-indicator"
                     className="absolute -bottom-[22px] left-0 right-0 h-0.5 bg-accent"
                   />
                 )}
               </Link>
             )
          })}
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar
