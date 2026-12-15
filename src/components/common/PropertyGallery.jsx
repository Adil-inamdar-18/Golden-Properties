import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useRef } from 'react'
import { gsap, useGSAP } from '../../animations/gsapConfig'

export default function PropertyGallery({ images, title = 'Property gallery' }) {
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const imageRef = useRef(null)
  const safeImages = images?.length ? images : []
  useEffect(() => setActive(0), [images])
  useGSAP(() => {
    if (!imageRef.current || !safeImages.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo(imageRef.current,
      { opacity: 0, scale: 1.035, clipPath: 'inset(5% 0 5% 0)' },
      { opacity: 1, scale: 1, clipPath: 'inset(0% 0 0% 0)', duration: 0.6, ease: 'power3.out', clearProps: 'opacity,transform,clipPath' },
    )
  }, { scope: imageRef, dependencies: [active, safeImages[active]], revertOnUpdate: true })

  if (!safeImages.length) return null
  const previous = () => setActive((current) => (current - 1 + safeImages.length) % safeImages.length)
  const next = () => setActive((current) => (current + 1) % safeImages.length)

  return (
    <>
      <div className="overflow-hidden rounded-2xl" data-reveal>
        <div className="relative h-[360px] overflow-hidden md:h-[520px]">
          <img ref={imageRef} key={safeImages[active]} src={safeImages[active]} alt={`${title} view ${active + 1}`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <button type="button" onClick={() => setLightbox(true)} className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#102440] shadow-lg" aria-label="Open fullscreen gallery"><Maximize2 size={18} /></button>
          <button type="button" onClick={previous} className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#102440] shadow-lg" aria-label="Previous image"><ChevronLeft /></button>
          <button type="button" onClick={next} className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#102440] shadow-lg" aria-label="Next image"><ChevronRight /></button>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-3">{safeImages.slice(0, 4).map((image, index) => <button type="button" key={image} onClick={() => setActive(index)} className={`h-20 overflow-hidden rounded-lg border-2 transition md:h-28 ${active === index ? 'border-[#C9A044]' : 'border-transparent opacity-70'}`}><img src={image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" /></button>)}</div>
      </div>
      {lightbox && <div className="gallery-enter fixed inset-0 z-[90] flex items-center justify-center bg-[#0A192B]/95 p-4" role="dialog" aria-modal="true" aria-label="Fullscreen property gallery"><button type="button" onClick={() => setLightbox(false)} className="absolute right-5 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#102440]" aria-label="Close gallery"><X /></button><img src={safeImages[active]} alt={`${title} fullscreen view`} className="max-h-[86vh] max-w-full rounded-lg object-contain" /><button type="button" onClick={previous} className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#102440]" aria-label="Previous image"><ChevronLeft /></button><button type="button" onClick={next} className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#102440]" aria-label="Next image"><ChevronRight /></button></div>}
    </>
  )
}
