import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Solutions from './pages/Solutions'
import Industries from './pages/Industries'
import Portfolio from './pages/Portfolio'
import About from './pages/About'
import Contact from './pages/Contact'
import Landing from './pages/Landing'
import NotFound from './pages/NotFound'
import Insights from './pages/Insights'
import ArticlePage from './pages/ArticlePage'
import { WhatsAppButton } from './components/WhatsAppButton'
import { applySeo, getSeo } from './seo/seo'

function RouteEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    applySeo(getSeo(pathname))
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <div className="overflow-hidden bg-mist font-sans text-ink">
      <RouteEffects />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/solutions/:slug" element={<Landing kind="solutions" />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/industries/:slug" element={<Landing kind="industries" />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/insights/:slug" element={<ArticlePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <WhatsAppButton />
    </div>
  )
}
