import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CategoryCard({ category }) {
  const target = `/properties?type=${encodeURIComponent(category.name)}`
  return (
    <Link to={target} className="premium-card group overflow-hidden rounded-xl border border-slate-100 bg-white shadow-[0_8px_26px_rgba(16,36,64,0.07)]">
      <div className="h-[190px] overflow-hidden"><img src={category.image} alt={category.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-[#102440]">{category.name}</h3>
        <p className="mt-1 text-sm text-[#707B8C]">{category.count}+ Properties Available</p>
        <span className="mt-4 flex items-center gap-2 text-sm font-bold text-[#C9A044]">View Properties <ArrowRight size={15} /></span>
      </div>
    </Link>
  )
}
