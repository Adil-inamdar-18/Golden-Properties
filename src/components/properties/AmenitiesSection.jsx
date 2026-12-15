import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { propertyAmenities } from '../../data/propertyAmenities'

export default function AmenitiesSection({ amenities = propertyAmenities }) {
  const carouselRef = useRef(null)
  const [canScrollPrevious, setCanScrollPrevious] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [revealedAmenity, setRevealedAmenity] = useState(null)

  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel) return undefined

    const updateScrollButtons = () => {
      setCanScrollPrevious(carousel.scrollLeft > 1)
      setCanScrollNext(carousel.scrollLeft + carousel.clientWidth < carousel.scrollWidth - 1)
    }

    updateScrollButtons()
    carousel.addEventListener('scroll', updateScrollButtons, { passive: true })
    window.addEventListener('resize', updateScrollButtons)
    return () => {
      carousel.removeEventListener('scroll', updateScrollButtons)
      window.removeEventListener('resize', updateScrollButtons)
    }
  }, [])

  const scrollCarousel = (direction) => {
    const carousel = carouselRef.current
    const firstSlide = carousel?.querySelector('[data-amenity-slide]')
    if (!carousel || !firstSlide) return

    const gap = Number.parseFloat(window.getComputedStyle(carousel).columnGap) || 0
    carousel.scrollBy({ left: direction * (firstSlide.getBoundingClientRect().width + gap), behavior: 'smooth' })
  }

  return (
    <section className="amenities-section bg-[#102440] py-14 text-white md:py-20" aria-labelledby="amenities-title">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-8">
        <div className="mb-7 flex items-center justify-between gap-5">
          <h2 id="amenities-title" className="font-[Georgia,serif] text-3xl text-white sm:text-4xl" data-reveal>Amenities</h2>
          <div className="flex shrink-0 gap-3">
            <button type="button" onClick={() => scrollCarousel(-1)} disabled={!canScrollPrevious} aria-label="Previous amenities" className="amenities-arrow flex h-11 w-11 items-center justify-center rounded-full border border-white/50 text-white transition hover:border-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"><ArrowLeft size={19} /></button>
            <button type="button" onClick={() => scrollCarousel(1)} disabled={!canScrollNext} aria-label="Next amenities" className="amenities-arrow flex h-11 w-11 items-center justify-center rounded-full border border-white/50 text-white transition hover:border-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"><ArrowRight size={19} /></button>
          </div>
        </div>

        <div ref={carouselRef} className="amenities-carousel flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2" aria-label="Property amenities">
          {amenities.map((amenity, index) => (
            <button
              key={amenity.id}
              type="button"
              data-amenity-slide
              data-reveal
              style={{ '--amenity-order': index }}
              className={`amenity-slide group relative shrink-0 snap-start overflow-hidden bg-[#0A192B] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${revealedAmenity === amenity.id ? 'is-revealed' : ''}`}
              onClick={() => {
                if (window.matchMedia('(hover: none)').matches) {
                  setRevealedAmenity((current) => current === amenity.id ? null : amenity.id)
                }
              }}
              aria-label={amenity.title}
              aria-expanded={revealedAmenity === amenity.id}
            >
              <img src={amenity.image} alt="" loading="lazy" className="amenity-slide-image h-full w-full object-cover" />
              <span className="amenity-slide-overlay absolute inset-0 flex items-center justify-center p-6 text-center" aria-hidden="true">
                <span className="amenity-slide-title max-w-lg font-[Georgia,serif] text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">{amenity.title}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="amenities-enquiry-bar mt-10 flex min-h-20 items-center justify-center border-t border-white/10 bg-[#102440] px-5 py-5">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-sm text-[#E4D9F4]">Interested to know more?</span>
          <Link to="/contact" className="amenities-enquiry-button inline-flex min-h-10 items-center justify-center rounded-full bg-[#966BFC] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#A984FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Enquire Now</Link>
        </div>
      </div>
    </section>
  )
}
