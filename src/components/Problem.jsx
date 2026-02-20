import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const problems = [
  {
    icon: '😔',
    title: 'No Motivation',
    description: 'You start strong but lose steam after a few weeks. Without accountability, it\'s easy to skip workouts.'
  },
  {
    icon: '🍔',
    title: 'No Proper Diet Plan',
    description: 'You work out hard but eat wrong. Without nutrition guidance, you sabotage your own progress.'
  },
  {
    icon: '📉',
    title: 'No Visible Results',
    description: 'Months pass and you look the same. Generic programs don\'t work because your body is unique.'
  },
  {
    icon: '❌',
    title: 'No Accountability',
    description: 'Nobody checks on you. Nobody pushes you. You\'re alone in this journey and it shows.'
  }
]

const Problem = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="section-padding bg-dark-light" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Still Struggling With Your <span className="text-primary">Fitness Goals?</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            You're not alone. Most people fail because they lack the right system, support, and strategy.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card text-center group"
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                {problem.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{problem.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-2xl font-bold text-gray-300">
            Sound familiar? <span className="text-primary">It's time to change that.</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Problem
