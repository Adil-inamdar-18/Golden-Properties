import { ArrowRight, MapPin, Ruler } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatCurrency } from '../../utils/formatCurrency'

export default function PropertyCard({ property, horizontal = false }) {
  return (
    <article className={`premium-card overflow-hidden rounded-xl border border-slate-100 bg-white shadow-[0_8px_30px_rgba(16,36,64,0.08)] ${horizontal ? 'sm:flex' : ''}`}>
      <div className={`relative overflow-hidden ${horizontal ? 'sm:w-[42%]' : 'h-[220px]'}`}>
        <img src={property.image} alt={property.name} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
        {property.featured && <span className="absolute left-4 top-4 rounded bg-[#C9A044] px-3 py-1.5 text-xs font-bold text-white">Featured</span>}
      </div>
      <div className={`p-5 ${horizontal ? 'sm:flex-1' : ''}`}>
        <p className="text-xs font-bold uppercase tracking-wider text-[#C9A044]">{property.type}</p>
        <h3 className="mt-2 text-lg font-bold text-[#102440]">{property.name}</h3>
        <div className="mt-3 flex items-center gap-1 text-sm text-[#707B8C]"><MapPin size={15} /> {property.location}</div>
        <p className="mt-3 text-xs font-bold uppercase tracking-wider text-emerald-600">Available</p>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="flex items-center gap-1 text-xs text-[#707B8C]"><Ruler size={14} /> {property.area.toLocaleString('en-IN')} Sq. Ft.</p>
            <p className="mt-1 text-lg font-bold text-[#102440]">{formatCurrency(property.price)}</p>
          </div>
          <Link to={`/properties/${property.id}`} className="flex h-10 items-center gap-1 rounded-full border border-[#C9A044] px-3 text-xs font-bold text-[#C9A044] transition hover:bg-[#C9A044] hover:text-white" aria-label={`View ${property.name}`}>
            Details <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  )
}
