import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Features from './pages/Features'
import Modules from './pages/Modules'
import WhoWeServe from './pages/WhoWeServe'
import Pricing from './pages/Pricing'
import Comparison from './pages/Comparison'
import Architecture from './pages/Architecture'
import Contact from './pages/Contact'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0a0f1a] bg-grid relative">
        <div className="fixed inset-0 bg-radial-large pointer-events-none" />
        <Navbar />
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/modules" element={<Modules />} />
            <Route path="/who-we-serve" element={<WhoWeServe />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/comparison" element={<Comparison />} />
            <Route path="/architecture" element={<Architecture />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
