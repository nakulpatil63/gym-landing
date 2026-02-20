import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const transformations = [
  {
    name: 'Mike Johnson',
    result: 'Lost 45 lbs in 4 months',
    quote: 'I finally found a program that works. The accountability changed everything.',
    rating: 5,
    before: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80',
    after: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80'
  },
  {
    name: 'Sarah Williams',
    result: 'Gained 12 lbs muscle',
    quote: 'The custom diet plan was a game-changer. I\'ve never felt stronger.',
    rating: 5,
    before: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80',
    after: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80'
  },
  {
    name: 'David Chen',
    result: 'Transformed in 6 months',
    quote: 'Best investment I ever made. The trainers pushed me beyond my limits.',
    rating: 5,
    before: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
    after: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80'
  },
  {
    name: 'Emily Rodriguez',
    result: 'Lost 30 lbs, gained confidence',
    quote: 'This isn\'t just about fitness. It changed my entire lifestyle.',
    rating: 5,
    before: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80',
    after: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80'
  },
  {
    name: 'James Miller',
    result: 'Shredded in 3 months',
    quote: 'The progress tracking kept me motivated every single day.',
    rating: 5,
    before: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=400&q=80',
    after: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=400&q=80'
  },
  {
    name: 'Lisa Anderson',
    result: 'Complete body transformation',
    quote: 'I tried everything before this. Nothing worked until EliteFit.',
    rating: 5,
    before: 'https://images.unsplash.com/photo-1550345332-09e3ac987658?w=400&q=80',
    after: 'https://images.unsplash.com/photo-1550345332-09e3ac987658?w=400&q=80'
  }
]

const Transformations = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="transformations" className="section-padding bg-dark-light" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Real People. <span className="text-primary">Real Results.</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Join 500+ members who transformed their bodies and lives with EliteFit.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {transformations.map((transformation, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card group"
            >
              {/* Before/After Images */}
              <div className="relative overflow-hidden rounded-lg mb-4 h-64">
                <img
                  src={transformation.after}
                  alt={`${transformation.name} transformation`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-primary text-black px-3 py-1 rounded-full text-sm font-bold">
                  AFTER
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-2">
                {[...Array(transformation.rating)].map((_, i) => (
                  <span key={i} className="text-primary text-xl">★</span>
                ))}
              </div>

              {/* Name & Result */}
              <h3 className="text-xl font-bold mb-2">{transformation.name}</h3>
              <p className="text-primary font-semibold mb-3">{transformation.result}</p>

              {/* Quote */}
              <p className="text-gray-400 italic text-sm leading-relaxed">
                "{transformation.quote}"
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-2xl font-bold mb-6">
            Your transformation starts today. <span className="text-primary">Are you ready?</span>
          </p>
          <button 
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary text-lg"
          >
            Join Now
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Transformations
