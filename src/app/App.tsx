import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { Preloader } from './components/Preloader'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { Playground } from './pages/Playground'
import { Work } from './pages/Work'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    let timer: number | undefined
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      let attempts = 0
      const scrollToTarget = () => {
        const target = document.getElementById(id)
        if (target) {
          timer = window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 50)
          return
        }
        // The previous page may still be playing its exit animation, so the
        // target can mount a moment after the location changes.
        if (attempts++ < 25) timer = window.setTimeout(scrollToTarget, 80)
      }
      scrollToTarget()
    } else {
      window.scrollTo({ top: 0 })
    }
    return () => {
      if (timer) window.clearTimeout(timer)
    }
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="work/:slug" element={<Work />} />
          <Route path="playground" element={<Playground />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Preloader />
      <ScrollManager />
      <Nav />
      <Pages />
      <Footer />
    </BrowserRouter>
  )
}
