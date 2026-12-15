import { Outlet, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../animations/gsapConfig'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import FloatingContact from '../components/common/FloatingContact'
import SitePreloader from '../components/common/SitePreloader'

export default function MainLayout() {
  const { pathname, hash } = useLocation()
  const contentRef = useRef(null)

  useEffect(() => {
    const scrollFrame = window.requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(hash.slice(1))
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    })
    return () => window.cancelAnimationFrame(scrollFrame)
  }, [pathname, hash])

  useGSAP(() => {
    const root = contentRef.current
    if (!root) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = window.matchMedia('(max-width: 767px)').matches
    const compact = window.matchMedia('(max-width: 1023px)').matches
    const revealElements = gsap.utils.toArray('[data-reveal]', root)
    const staggerGroups = gsap.utils.toArray('[data-stagger]', root)
    const imageElements = gsap.utils.toArray('[data-image-reveal]', root)

    if (reducedMotion) {
      gsap.set([...revealElements, ...staggerGroups.flatMap((group) => Array.from(group.children)), ...imageElements], {
        clearProps: 'opacity,transform,clipPath',
      })
      return undefined
    }

    revealElements.forEach((element) => {
      const direction = element.dataset.reveal
      const horizontalOffset = direction === 'left' ? -24 : direction === 'right' ? 24 : 0
      gsap.fromTo(element,
        { opacity: 0, x: horizontalOffset, y: horizontalOffset ? 0 : mobile ? 14 : 22 },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: mobile ? 0.52 : compact ? 0.62 : 0.72,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        },
      )
    })

    staggerGroups.forEach((group) => {
      const children = Array.from(group.children)
      if (!children.length) return
      gsap.fromTo(children,
        { opacity: 0, y: mobile ? 12 : 18 },
        {
          opacity: 1,
          y: 0,
          duration: mobile ? 0.44 : compact ? 0.52 : 0.6,
          stagger: mobile ? 0.045 : compact ? 0.055 : 0.075,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: group, start: 'top 88%', once: true },
        },
      )
    })

    imageElements.forEach((image) => {
      gsap.fromTo(image,
        compact
          ? { opacity: 0.7, scale: 1.025 }
          : { opacity: 0.75, scale: 1.045, clipPath: 'inset(0 0 100% 0)' },
        {
          opacity: 1,
          scale: 1,
          clipPath: 'inset(0 0 0 0)',
          duration: compact ? 0.68 : 1,
          ease: 'power3.out',
          clearProps: 'opacity,transform,clipPath',
          scrollTrigger: { trigger: image, start: 'top 88%', once: true },
        },
      )
    })

    const refresh = () => ScrollTrigger.refresh()
    const pendingImages = Array.from(root.querySelectorAll('img')).filter((image) => !image.complete)
    pendingImages.forEach((image) => image.addEventListener('load', refresh, { once: true }))
    const refreshFrame = window.requestAnimationFrame(refresh)

    return () => {
      window.cancelAnimationFrame(refreshFrame)
      pendingImages.forEach((image) => image.removeEventListener('load', refresh))
    }
  }, { scope: contentRef, dependencies: [pathname], revertOnUpdate: true })

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#1C2736]">
      <SitePreloader />
      <Navbar />
      <main ref={contentRef} key={pathname} className={pathname === '/' ? '' : 'pt-[78px]'}><Outlet /></main>
      <Footer />
      <FloatingContact />
    </div>
  )
}
