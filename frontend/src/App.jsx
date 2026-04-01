import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import FluidBackground from './components/FluidBackground'
import Landing from './pages/Landing'
import Chat from './pages/Chat'
import Explore from './pages/Explore'
import Saved from './pages/Saved'
import DishDetail from './pages/DishDetail'
import Navbar from './components/Navbar'

function App() {
  const location = useLocation()

  return (
    <div className="relative min-h-screen w-full bg-background text-primary selection:bg-accent/40 selection:text-white">
      {/* Immersive fluid moving backdrop */}
      <FluidBackground />
      
      {/* Route transitions */}
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Landing />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/dish/:id" element={<DishDetail />} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App
