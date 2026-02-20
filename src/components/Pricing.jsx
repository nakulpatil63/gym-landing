import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const plans = [
  {
    name: 'Basic',
    price: '$49',
    period: '/month',
    popular: false,
    features: [
      'Access to gym equipment',
      'Basic workout plan',
      'Locker room access',
      'Mobile app access',
      'Community support'
    ]
  },
  {
    name: 'Pro',
    price: '$99',
    period: '/month',
    popular: true,
    features: [
      'Everything in Basic',
      'AI Personalized workout plan',
      'Custom diet plan',
      'Progress tracking dashboard',
      '24/7 trainer support',
      'Supplement guidance',
      'Group classes included'
    ]
  },
  {
    name: 'Elite',
    price: '$199',
    period: '/month',
    popular: false,
    features: [
      'Everything in Pro',
      '1-on-1 personal training (8 sessions/month)',
      'Body composition analysis',
      'Recovery & massage therapy',
      'Priority booking',
      'Nutrition consultation',
      'VIP locker room'
    ]
  }
]

const Pricing = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="pricing" className="section-padding bg-black" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Choose Your <span className="text-primary">Transformation Plan</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            All plans include a 7-day money-back guarantee. No contracts. Cancel anytime.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative glass-card ${
                plan.popular ? 'border-2 border-primary scale-105 shadow-[0_0_40px_rgba(57,255,20,0.3)]' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-black px-6 py-1 rounded-full text-sm font-bold">
                  MOST POPULAR
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-black text-primary">{plan.price}</span>
                  <span className="text-gray-400 ml-2">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-primary text-xl flex-shrink-0">✓</span>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => {
                  alert(`🎉 Great choice! You selected the ${plan.name} plan.\n\nIn a real application, this would:\n✓ Open a payment form\n✓ Process membership signup\n✓ Send confirmation email\n\nFor now, scroll down to see more features!`)
                  setTimeout(() => {
                    document.getElementById('trainers')?.scrollIntoView({ behavior: 'smooth' })
                  }, 500)
                }}
                className={plan.popular ? 'btn-primary w-full' : 'btn-secondary w-full'}
              >
                Join Now
              </button>

              {plan.popular && (
                <div className="mt-4 text-center">
                  <span className="text-primary text-sm font-bold animate-pulse">
                    🔥 Limited Offer - Save 20%
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400">
            Need a custom plan? <a href="#contact" className="text-primary hover:underline font-semibold">Contact us</a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Pricing
