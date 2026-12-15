import { ArrowRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { locations } from '../../data/locations'

export default function LocationHighlights() {
  return (
    <section className="bg-[#F1F4F7] py-20" data-reveal>
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="text-center"><span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C9A044]">Prime Locations</span><h2 className="mt-4 font-[Georgia,serif] text-4xl text-[#102440] md:text-5xl">Discover by Location</h2></div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5" data-stagger>{locations.map((location) => (
          <Link key={location.name} to={`/properties?location=${encodeURIComponent(location.name)}`} className="premium-card group overflow-hidden rounded-xl bg-white shadow-[0_8px_26px_rgba(16,36,64,.07)]">
            <div className="h-52 overflow-hidden"><img src={location.image} alt={location.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
            <div className="p-5"><p className="flex items-center gap-1 text-xs text-[#707B8C]"><MapPin size={14} className="text-[#C9A044]" /> {location.count} Properties</p><h3 className="mt-2 text-lg font-bold text-[#102440]">{location.name}</h3><span className="mt-4 flex items-center gap-2 text-sm font-bold text-[#C9A044]">Explore <ArrowRight size={15} /></span></div>
          </Link>
        ))}</div>
      </div>
    </section>
  )
}
