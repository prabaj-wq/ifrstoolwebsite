import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import WaterRipple from './components/WaterRipple'
import MouseGlow from './components/MouseGlow'
import Home from './pages/Home'
import Features from './pages/Features'
import Modules from './pages/Modules'
import WhoWeServe from './pages/WhoWeServe'
import Pricing from './pages/Pricing'
import Comparison from './pages/Comparison'
import Architecture from './pages/Architecture'
import Contact from './pages/Contact'
import Integrations from './pages/Integrations'
import IFRS16Solution from './pages/solutions/IFRS16Solution'
import ConsolidationSolution from './pages/solutions/ConsolidationSolution'
import IAS36Solution from './pages/solutions/IAS36Solution'
import PPAIS3Solution from './pages/solutions/PPAIS3Solution'
import AISolution from './pages/solutions/AISolution'
import OSDesktopSolution from './pages/solutions/OSDesktopSolution'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0a0f1a] bg-grid relative">
        <div className="fixed inset-0 bg-radial-large pointer-events-none" />
        <MouseGlow />
        <WaterRipple />
        <ScrollToTop />
        <Navbar />
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/modules" element={<Modules />} />
            <Route path="/integrations" element={<Integrations />} />
            <Route path="/who-we-serve" element={<WhoWeServe />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/comparison" element={<Comparison />} />
            <Route path="/architecture" element={<Architecture />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/solutions/ifrs16" element={<IFRS16Solution />} />
            <Route path="/solutions/consolidation" element={<ConsolidationSolution />} />
            <Route path="/solutions/ppa" element={<PPAIS3Solution />} />
            <Route path="/solutions/ias36" element={<IAS36Solution />} />
            <Route path="/solutions/ai" element={<AISolution />} />
            <Route path="/solutions/os-desktop" element={<OSDesktopSolution />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
