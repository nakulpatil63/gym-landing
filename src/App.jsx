import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import Transformations from './components/Transformations'
import Pricing from './components/Pricing'
import Trainers from './components/Trainers'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Transformations />
      <Pricing />
      <Trainers />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
