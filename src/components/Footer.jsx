const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <div className="text-2xl font-black mb-4">
              <span className="text-primary">ELITE</span>
              <span className="text-white">FIT</span>
            </div>
            <p className="text-gray-400 text-sm">
              Transform your body and life with personalized training and expert guidance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('solutions')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  Features
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('transformations')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  Results
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  Pricing
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📧 info@elitefit.com</li>
              <li>📞 (555) 123-4567</li>
              <li>📍 123 Fitness St, City</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold mb-4">Stay Updated</h4>
            <p className="text-sm text-gray-400 mb-4">Get fitness tips and exclusive offers.</p>
            <form 
              onSubmit={(e) => {
                e.preventDefault()
                const email = e.target.email.value
                if (email) {
                  alert(`✅ Thanks for subscribing!\n\nEmail: ${email}\n\nYou'll receive:\n• Weekly fitness tips\n• Exclusive member offers\n• Transformation stories\n• Nutrition guides`)
                  e.target.reset()
                }
              }}
              className="flex gap-2"
            >
              <input
                type="email"
                name="email"
                placeholder="Your email"
                required
                className="bg-white/10 border border-white/20 rounded px-4 py-2 text-sm flex-1 focus:outline-none focus:border-primary"
              />
              <button 
                type="submit"
                className="bg-primary text-black px-4 py-2 rounded font-bold text-sm hover:bg-primary/90 transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Social & Legal */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-6">
            <button 
              onClick={() => alert('Privacy Policy\n\nThis would show the full privacy policy in a real application.')}
              className="text-gray-400 hover:text-primary transition-colors"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => alert('Terms & Conditions\n\nThis would show the full terms and conditions in a real application.')}
              className="text-gray-400 hover:text-primary transition-colors"
            >
              Terms & Conditions
            </button>
          </div>
          
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-primary transition-colors" title="Facebook">📘</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-primary transition-colors" title="Instagram">📷</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-primary transition-colors" title="Twitter">🐦</a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-primary transition-colors" title="YouTube">▶️</a>
          </div>
        </div>

        <div className="text-center mt-8 text-sm text-gray-500">
          © 2024 EliteFit. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
