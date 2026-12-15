import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { propertyInsights } from '../../data/propertyInsights'

export default function PropertyInsights() {
  return (
    <section className="py-20" data-reveal>
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A1813C]">Useful perspectives</p>
            <h2 className="mt-4 font-[Georgia,serif] text-4xl text-[#102440] md:text-5xl">A little more clarity for your next move.</h2>
          </div>
          <Link to="/media" className="inline-flex items-center gap-2 text-sm font-bold text-[#9B7A31]">All insights <ArrowRight size={16} /></Link>
        </div>
        <div className="mt-9 grid gap-6 md:grid-cols-3" data-stagger>
          {propertyInsights.map((insight) => (
            <Link to="/media" key={insight.title} className="premium-card group overflow-hidden rounded-xl border border-slate-100 bg-white">
              <div className="h-56 overflow-hidden"><img src={insight.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#9B7A31]">{insight.category}</p>
                <h3 className="mt-3 font-[Georgia,serif] text-2xl text-[#102440]">{insight.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#707B8C]">{insight.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#9B7A31]">Read insights <ArrowRight size={15} /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
