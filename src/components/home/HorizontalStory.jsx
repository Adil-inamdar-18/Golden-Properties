import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../animations/gsapConfig'
import { properties } from '../../data/properties'


export default function HorizontalStory() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  useGSAP(() => {
    const mobile = window.matchMedia('(max-width: 767px)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (mobile || reduced) return
    const track = trackRef.current
    if (!track) return
    gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: () => `+=${track.scrollWidth}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="overflow-hidden bg-[#FAF9F6] py-16 md:h-screen md:py-0">
      <div className="px-5 md:absolute md:left-8 md:top-10 md:px-0"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C9A044]">Property Stories</p><h2 className="mt-3 max-w-xl font-[Georgia,serif] text-4xl text-[#102440] md:text-5xl">Find The Space That Fits Your Lifestyle.</h2></div>
      <div ref={trackRef} className="mt-8 flex flex-col gap-5 px-5 md:mt-0 md:h-screen md:flex-row md:items-end md:gap-7 md:px-[8vw] md:pb-16">{properties.map((property, index) => (
        <article key={property.id} className="group relative h-[430px] shrink-0 overflow-hidden md:h-[58vh] md:w-[58vw]">
          <img src={property.image} alt={property.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091728]/90 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 text-white"><span className="text-xs font-bold text-[#C9A044]">0{index + 1}</span><h3 className="mt-2 text-2xl font-bold">{property.name}</h3><p className="mt-2 text-sm text-slate-200">{property.location} · {property.type}</p></div>
        </article>
      ))}</div>
    </section>
  )
}
