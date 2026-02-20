import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const trainers = [
  {
    name: 'Marcus Steel',
    specialization: 'Strength & Conditioning',
    experience: '12 years',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80',
    certifications: 'NASM-CPT, CSCS'
  },
  {
    name: 'Jessica Rivera',
    specialization: 'Weight Loss & Nutrition',
    experience: '8 years',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80',
    certifications: 'ACE-CPT, Precision Nutrition'
  },
  {
    name: 'Alex Chen',
    specialization: 'Athletic Performance',
    experience: '10 years',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
    certifications: 'NSCA-CSCS, FMS'
  }
]

const Trainers = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="trainers" className="section-padding bg-dark-light" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Meet Your <span className="text-primary">Elite Trainers</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Certified professionals dedicated to your success. Every trainer is hand-picked and proven.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card group hover:shadow-[0_0_30px_rgba(57,255,20,0.2)] hover:-translate-y-2 transition-all duration-300"
            >
              <div className="relative overflow-hidden rounded-lg mb-6">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-2xl font-bold">{trainer.name}</h3>
                  <p className="text-primary font-semibold">{trainer.specialization}</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-primary">📅</span>
                  <span className="text-gray-300">{trainer.experience} experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-primary">🏅</span>
                  <span className="text-gray-300">{trainer.certifications}</span>
                </div>
              </div>

              <button 
                onClick={() => {
                  alert(`📅 Booking session with ${trainer.name}\n\nSpecialization: ${trainer.specialization}\nExperience: ${trainer.experience}\n\nIn a real application, this would:\n✓ Open booking calendar\n✓ Show available time slots\n✓ Process booking payment\n✓ Send confirmation\n\nContact us to set up your first session!`)
                }}
                className="btn-secondary w-full"
              >
                Book Session
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Trainers
