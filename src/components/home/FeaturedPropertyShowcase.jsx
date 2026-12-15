import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, MapPin, Ruler } from 'lucide-react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP } from '../../animations/gsapConfig'
import { properties } from '../../data/properties'
import { formatCurrency } from '../../utils/formatCurrency'

export default function FeaturedPropertyShowcase() {
  const featured = properties.filter((property) => property.featured)
  const [active, setActive] = useState(0)
  const sectionRef = useRef(null)
  const imageRef = useRef(null)
  const contentRef = useRef(null)
  const property = featured[active] || properties[0]

  function change(direction) {
    const count = Math.max(featured.length, 1)
    setActive((current) => (current + direction + count) % count)
  }

  useGSAP(() => {
    if (!property || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo([imageRef.current, contentRef.current],
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.56, stagger: 0.07, ease: 'power3.out', clearProps: 'opacity,transform' },
    )
  }, { scope: sectionRef, dependencies: [active], revertOnUpdate: true })

  return (
    <section ref={sectionRef} className="bg-[#091728] py-20 text-white" data-reveal>
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="mb-10 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C9A044]">Signature Collection</p><h2 className="mt-4 font-[Georgia,serif] text-4xl md:text-5xl">Discover Exceptional Properties.</h2></div><Link to="/properties" className="hidden text-sm font-bold text-[#C9A044] sm:block">Explore All Properties</Link></div>
        <div className="grid items-center gap-8 lg:grid-cols-[1.32fr_.68fr]">
          <div ref={imageRef} className="group relative h-[480px] overflow-hidden md:h-[620px]">
            <img key={property.id} src={property.image} alt={property.name} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]" />
            <span className="absolute left-5 top-5 rounded-sm bg-[#C9A044] px-4 py-2 text-xs font-bold">Featured</span>
          </div>
          <div ref={contentRef} className="lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9A044]">{property.type}</p>
            <h3 className="mt-4 font-[Georgia,serif] text-4xl leading-tight md:text-5xl">{property.name}</h3>
            <p className="mt-5 flex items-center gap-2 text-sm text-slate-300"><MapPin size={16} /> {property.location}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-slate-300"><Ruler size={16} /> {property.area.toLocaleString('en-IN')} Sq. Ft.</p>
            <p className="mt-7 text-3xl text-[#D9C18A]">{formatCurrency(property.price)}</p>
            <p className="mt-5 leading-7 text-slate-300">{property.description}</p>
            <Link to={`/properties/${property.id}`} className="mt-8 inline-flex items-center gap-3 border-b border-[#C9A044] pb-2 text-sm font-bold text-white">Explore Property <ArrowRight size={17} /></Link>
            <div className="mt-10 flex items-center gap-3"><button type="button" onClick={() => change(-1)} aria-label="Previous property" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20"><ArrowLeft /></button><button type="button" onClick={() => change(1)} aria-label="Next property" className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A044] text-[#C9A044]"><ArrowRight /></button><span className="ml-3 text-xs text-slate-400">0{active + 1} / 0{featured.length}</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
