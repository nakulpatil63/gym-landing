import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const solutions = [
  {
    icon: '🤖',
    title: 'AI Personalized Workout Plan',
    description: 'Custom routines designed for your body type, goals, and fitness level. No generic templates.'
  },
  {
    icon: '🥗',
    title: 'Custom Diet Plan',
    description: 'Macro-optimized meal plans that fuel your workouts and accelerate fat loss or muscle gain.'
  },
  {
    icon: '📊',
    title: 'Progress Tracking Dashboard',
    description: 'Real-time analytics showing your strength gains, body composition changes, and workout consistency.'
  },
  {
    icon: '💪',
    title: 'Expert Trainer Support',
    description: '24/7 access to certified trainers who answer questions, adjust plans, and keep you accountable.'
  },
  {
    icon: '💊',
    title: 'Supplement Guidance',
    description: 'Science-backed recommendations on what supplements actually work for your specific goals.'
  }
]

const Solution = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="solutions" className="section-padding bg-black" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Here's How We Help You <span className="text-primary">Win</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A complete system designed to eliminate guesswork and guarantee results.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card group hover:shadow-[0_0_30px_rgba(57,255,20,0.3)] cursor-pointer"
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                {solution.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                {solution.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {solution.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <button 
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary text-lg"
          >
            Get Started Now
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Solution
