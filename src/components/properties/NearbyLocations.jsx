import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'
import { nearbyLocationsByCity } from '../../data/nearbyLocations'
import { createWhatsAppUrl } from '../../utils/whatsapp'

export default function NearbyLocations({ location, destinations = nearbyLocationsByCity[location] || [] }) {
  const [activeIndex, setActiveIndex] = useState()
  const carouselRef = useRef(null)
  const scrollTimeoutRef = useRef(null)
  const activeDestination = destinations[activeIndex]

  useEffect(() => () => window.clearTimeout(scrollTimeoutRef.current), [])
  useEffect(() => {
    setActiveIndex(0)
    carouselRef.current?.scrollTo({ left: 0 })
  }, [location])

  const goToSlide = (nextIndex) => {
    const boundedIndex = Math.min(Math.max(nextIndex, 0), destinations.length - 1)
    const carousel = carouselRef.current
    const slide = carousel?.children[boundedIndex]
    if (!carousel || !slide) return

    setActiveIndex(boundedIndex)
    const slideLeft = slide.getBoundingClientRect().left - carousel.getBoundingClientRect().left + carousel.scrollLeft
    carousel.scrollTo({ left: slideLeft, behavior: 'smooth' })
  }

  const syncActiveSlide = () => {
    window.clearTimeout(scrollTimeoutRef.current)
    scrollTimeoutRef.current = window.setTimeout(() => {
      const carousel = carouselRef.current
      if (!carousel) return

      const carouselLeft = carousel.getBoundingClientRect().left
      let closestIndex = 0
      let closestDistance = Number.POSITIVE_INFINITY

      Array.from(carousel.children).forEach((slide, index) => {
        const slideLeft = slide.getBoundingClientRect().left - carouselLeft + carousel.scrollLeft
        const distance = Math.abs(slideLeft - carousel.scrollLeft)
        if (distance < closestDistance) {
          closestDistance = distance
          closestIndex = index
        }
      })

      setActiveIndex(closestIndex)
    }, 100)
  }

  if (!activeDestination) {
    return (
      <section className="bg-[#102440] py-14 text-white md:py-20" aria-label="Nearby locations">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8C6F2]">Explore the area</p>
          <h2 className="mt-3 font-[Georgia,serif] text-3xl text-[#F4EEFF] sm:text-4xl">Nearby Locations</h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-[#D8C6F2]">Nearby highlights for {location || 'this area'} will be added soon. Contact us for verified location information.</p>
          <a href={createWhatsAppUrl(`Hello, I would like to know more about properties near ${location || 'this area'}.`)} target="_blank" rel="noreferrer" className="nearby-enquire-button mt-6 inline-flex min-h-10 items-center justify-center rounded-full bg-[#966BFC] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#A984FF]">Enquire Now</a>
        </div>
      </section>
    )
  }
  const hasTravelTime = Number.isFinite(activeDestination.minutes)

  return (
    <section className="nearby-locations-section overflow-hidden bg-[#102440] py-14 mt-0 text-white md:py-20" aria-label="Nearby locations">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8C6F2]">Explore {location || 'the area'}</p>
          <h2 className="mt-3 font-[Georgia,serif] text-3xl text-[#F4EEFF] sm:text-4xl">Nearby Locations</h2>
        </div>

        <div className="grid items-center gap-8 md:grid-cols-[.78fr_1.22fr] md:gap-6 lg:grid-cols-[.9fr_1.1fr] lg:gap-10">
          <div key={activeDestination.name} className="nearby-content-enter min-w-0 md:pr-3 lg:pr-8">
            <div className="flex items-start gap-3 sm:gap-5">
              <span className="font-[Georgia,serif] text-7xl font-semibold leading-[.9] tracking-tight text-white sm:text-8xl lg:text-[112px]">{hasTravelTime ? activeDestination.minutes : '—'}</span>
              <span className="pt-2 text-xs font-medium uppercase tracking-[0.18em] text-[#D8C6F2] sm:pt-4 sm:text-sm">{hasTravelTime ? 'Minutes' : 'Travel time'}</span>
            </div>
            <div className="my-7 h-px w-full bg-white/25 sm:my-9" />
            <p className="font-[Georgia,serif] text-2xl leading-tight text-[#F4EEFF] sm:text-3xl lg:text-4xl">to {activeDestination.name}</p>
            {activeDestination.description && <p className="mt-4 max-w-md text-sm leading-6 text-[#D8C6F2] sm:text-base">{activeDestination.description}</p>}
            <p className="mt-3 max-w-md text-xs leading-5 text-[#C9B6E7]">Estimated drive from the city centre; actual time varies by property address and traffic.</p>
            {activeDestination.mapUrl && <a href={activeDestination.mapUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white/90 underline decoration-white/35 underline-offset-4 transition hover:text-white hover:decoration-white"><MapPin size={16} /> View on map</a>}
          </div>

          <div ref={carouselRef} className="nearby-carousel flex min-w-0 snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth" onScroll={syncActiveSlide} aria-label="Nearby destination images">
            {destinations.map((destination, index) => (
              <article key={destination.name} className="group relative h-[300px] min-w-[88%] snap-start overflow-hidden rounded-xl bg-[#241542] sm:h-[360px] lg:h-[450px]" aria-label={`${destination.name}${Number.isFinite(destination.minutes) ? `, ${destination.minutes} minutes` : ''}`} aria-current={index === activeIndex ? 'true' : undefined}>
                <img src={destination.image} alt={destination.name} loading={index === 0 ? 'eager' : 'lazy'} className={`nearby-destination-image h-full w-full object-cover ${index === activeIndex ? 'is-active' : ''}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B0A32]/35 via-transparent to-transparent" />
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col-reverse items-center justify-between gap-6 border-t border-white/15 pt-6 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
            <span className="text-sm text-[#E4D9F4]">Interested to know more?</span>
            <a href={createWhatsAppUrl(`Hello, I would like to know more about properties near ${location || 'this area'}.`)} target="_blank" rel="noreferrer" className="nearby-enquire-button inline-flex min-h-10 items-center justify-center rounded-full bg-[#966BFC] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#A984FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Enquire Now</a>
          </div>

          <div className="flex items-center gap-4">
            <span className="min-w-10 text-center text-sm font-medium tabular-nums text-[#E4D9F4]" aria-live="polite">{activeIndex + 1}/{destinations.length}</span>
            <button type="button" onClick={() => goToSlide(activeIndex - 1)} disabled={activeIndex === 0} aria-label="Previous nearby location" className="nearby-arrow-button flex h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white transition hover:border-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"><ArrowLeft size={19} /></button>
            <button type="button" onClick={() => goToSlide(activeIndex + 1)} disabled={activeIndex === destinations.length - 1} aria-label="Next nearby location" className="nearby-arrow-button flex h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white transition hover:border-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"><ArrowRight size={19} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
