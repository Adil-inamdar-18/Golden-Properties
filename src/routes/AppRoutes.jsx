import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useRef } from 'react'
import { gsap, useGSAP } from '../animations/gsapConfig'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import Properties from '../pages/Properties'
import PropertyDetails from '../pages/PropertyDetails'
import About from '../pages/About'
import Services from '../pages/Services'
import Contact from '../pages/Contact'
import Media from '../pages/Media'
import Loans from '../pages/Loans'
import LoanDetails from '../pages/LoanDetails'
import { Link } from 'react-router-dom'

export default function AppRoutes() {
  const location = useLocation()
  const pageRef = useRef(null)
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo(pageRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'opacity,transform' },
    )
  }, { scope: pageRef, dependencies: [location.pathname], revertOnUpdate: true })
  return (
    <div ref={pageRef} key={location.pathname}>
        <Routes location={location}>
          <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="properties" element={<Properties />} />
        <Route path="our-properties" element={<Navigate to="/properties" replace />} />
        <Route path="properties/:id" element={<PropertyDetails />} />
        <Route path="loans" element={<Loans />} />
        <Route path="loans/:slug" element={<LoanDetails />} />
        <Route path="about" element={<About />} />
        <Route path="our-story" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="media" element={<Media />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={
          <div className="flex min-h-[520px] items-center justify-center bg-[#F7F8FA] px-5 text-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-[#C9A044]">404</p>
              <h1 className="mt-3 text-4xl font-bold text-[#102440]">Page not found</h1>
              <Link to="/" className="mt-6 inline-block rounded-md bg-[#C9A044] px-6 py-3 text-sm font-bold text-white">Back to Home</Link>
            </div>
          </div>
        } />
          </Route>
        </Routes>
    </div>
  )
}
