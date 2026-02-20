import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setMobileMenuOpen(false)
    }
  }

  const handleCTA = () => {
    scrollToSection('pricing')
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button 
          onClick={() => scrollToSection('home')}
          className="text-2xl font-black cursor-pointer hover:opacity-80 transition-opacity"
        >
          <span className="text-primary">ELITE</span>
          <span className="text-white">FIT</span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('home')} className="hover:text-primary transition-colors">Home</button>
          <button onClick={() => scrollToSection('solutions')} className="hover:text-primary transition-colors">Features</button>
          <button onClick={() => scrollToSection('transformations')} className="hover:text-primary transition-colors">Results</button>
          <button onClick={() => scrollToSection('pricing')} className="hover:text-primary transition-colors">Pricing</button>
          <button onClick={() => scrollToSection('trainers')} className="hover:text-primary transition-colors">Trainers</button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white text-2xl"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

        <button onClick={handleCTA} className="hidden md:block btn-primary text-sm md:text-base">
          Start Free Trial
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black/95 backdrop-blur-lg border-t border-white/10"
        >
          <div className="flex flex-col px-6 py-4 gap-4">
            <button onClick={() => scrollToSection('home')} className="text-left hover:text-primary transition-colors">Home</button>
            <button onClick={() => scrollToSection('solutions')} className="text-left hover:text-primary transition-colors">Features</button>
            <button onClick={() => scrollToSection('transformations')} className="text-left hover:text-primary transition-colors">Results</button>
            <button onClick={() => scrollToSection('pricing')} className="text-left hover:text-primary transition-colors">Pricing</button>
            <button onClick={() => scrollToSection('trainers')} className="text-left hover:text-primary transition-colors">Trainers</button>
            <button onClick={handleCTA} className="btn-primary w-full">
              Start Free Trial
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}

export default Navbar
