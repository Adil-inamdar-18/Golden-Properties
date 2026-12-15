import { ArrowRight, Search } from 'lucide-react'
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { gsap, useGSAP } from '../../animations/gsapConfig'
import { createWhatsAppUrl } from '../../utils/whatsapp'

export default function HeroSection() {
  const heroRef = useRef(null)
  const navigate = useNavigate()
  const [type, setType] = useState('')
  const [location, setLocation] = useState('')
  const [budget, setBudget] = useState('')

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return
    const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })
    timeline
      .fromTo('[data-hero-image]', { scale: 1.08 }, { scale: 1, duration: 1.5, ease: 'power2.out' })
      .fromTo('[data-hero-copy]', { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.72, stagger: 0.12 }, '-=1.05')

    if (window.matchMedia('(min-width: 1024px)').matches) {
      timeline.fromTo('[data-hero-word]', { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.72, stagger: 0.055, clearProps: 'opacity,transform' }, '-=0.62')
    } else {
      timeline.fromTo('[data-hero-title]', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, clearProps: 'opacity,transform' }, '-=0.62')
    }

    timeline.fromTo('[data-hero-search]', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.62 }, '-=0.4')

    const media = gsap.matchMedia()
    media.add('(min-width: 1024px)', () => {
      gsap.to('[data-hero-image]', {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
      })
    })
    return () => media.revert()
  }, { scope: heroRef })

  function search() {
    const params = new URLSearchParams()
    if (type) params.set('type', type)
    if (location) params.set('location', location)
    if (budget) params.set('budget', budget)
    navigate(`/properties${params.toString() ? `?${params}` : ''}`)
  }

  return (
    <section ref={heroRef} className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#102440]">
      <img data-hero-image src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=90" alt="Contemporary home framed by a landscaped garden" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,25,43,.94)_0%,rgba(16,36,64,.74)_48%,rgba(16,36,64,.12)_100%),linear-gradient(180deg,rgba(10,25,43,.18),rgba(10,25,43,.60))]" />
      <div className="relative mx-auto w-full max-w-[1380px] px-5 pb-32 pt-28 lg:px-8">
        <span data-hero-copy className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur">GOLDEN PROPERTIES & LOAN SOLUTIONS</span>
        <h1 data-hero-title aria-label="Find A Place To Call Your Own." className="mt-7 max-w-[760px] font-[Georgia,serif] text-5xl font-bold leading-[1.06] text-white md:text-[76px]">
          <span className="inline-block overflow-hidden align-bottom"><span data-hero-word className="inline-block">Find</span></span>{' '}
          <span className="inline-block overflow-hidden align-bottom"><span data-hero-word className="inline-block">A</span></span>{' '}
          <span className="inline-block overflow-hidden align-bottom"><span data-hero-word className="inline-block">Place</span></span>
          <br />
          <span className="inline-block overflow-hidden align-bottom"><span data-hero-word className="inline-block">To</span></span>{' '}
          <span className="inline-block overflow-hidden align-bottom"><span data-hero-word className="inline-block">Call</span></span>{' '}
          <span className="inline-block overflow-hidden align-bottom"><span data-hero-word className="inline-block">Your</span></span>{' '}
          <span className="inline-block overflow-hidden align-bottom"><span data-hero-word className="inline-block">Own.</span></span>
        </h1>
        <p data-hero-copy className="mt-6 max-w-xl text-lg leading-8 text-slate-100">Discover exceptional properties and make smarter real estate decisions with Golden Properties.</p>
        <div data-hero-copy className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={() => navigate('/properties')} className="button-lift flex items-center gap-2 rounded-md bg-[#C9A044] px-6 py-4 text-sm font-bold text-white">Explore Properties <ArrowRight size={18} /></button>
          <a href={createWhatsAppUrl('Hello, I would like to speak with a property expert.')} target="_blank" rel="noreferrer" className="button-lift rounded-md border border-white/50 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur">Talk to Our Experts</a>
        </div>
        <div className="absolute bottom-24 right-8 hidden items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-white/70 lg:flex"><span>Scroll</span><span className="h-14 w-px overflow-hidden bg-white/30"><span className="block h-5 w-px animate-[pulse_1.8s_ease-in-out_infinite] bg-[#C9A044]" /></span></div>
      </div>
      <div data-hero-search className="absolute bottom-[-42px] left-1/2 w-[calc(100%-40px)] max-w-[1380px] -translate-x-1/2 rounded-xl bg-white p-3 mb-26 shadow-[0_18px_45px_rgba(16,36,64,.16)] lg:px-4">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_220px]">
          <label className="search-field"><span>Property Type</span><select value={type} onChange={(event) => setType(event.target.value)}><option value="">All Property Types</option><option>Flat / Apartment</option><option>Bungalow</option><option>Row House</option><option>Villa</option><option>Residential Plot</option><option>Commercial</option></select></label>
          <label className="search-field"><span>Location</span><input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Search by city, area or locality" /></label>
          <label className="search-field"><span>Budget</span><select value={budget} onChange={(event) => setBudget(event.target.value)}><option value="">Any Budget</option><option value="10-20">₹10–20 Lakh</option><option value="20-30">₹20–30 Lakh</option><option value="30-40">₹30–40 Lakh</option><option value="40-50">₹40–50 Lakh</option><option value="50-75">₹50–75 Lakh</option><option value="75-100">₹75 Lakh–1 Crore</option><option value="100-200">₹1–2 Crore</option><option value="200+">₹2 Crore+</option></select></label>
          <button onClick={search} className="flex min-h-[68px] items-center justify-center gap-2 rounded-lg bg-[#C9A044] px-5 font-bold text-white transition hover:bg-[#ae8733]"><Search size={18} /> Search Properties</button>
        </div>
      </div>
    </section>
  )
}
