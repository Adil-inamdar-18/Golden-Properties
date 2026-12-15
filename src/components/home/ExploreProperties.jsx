import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const discoveries = [
  { title: 'Residential Properties', text: 'Homes crafted for modern family living.', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85', filter: '' },
  { title: 'Commercial Properties', text: 'Well-located spaces built for business growth.', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85', filter: 'Commercial' },
  { title: 'Premium Homes', text: 'Exceptional residences with distinctive character.', image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85', filter: 'Villa' },
  { title: 'Investment Opportunities', text: 'High-potential properties selected for value.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85', filter: 'Commercial' },
]

export default function ExploreProperties() {
  return (
    <section className="bg-[#0A192B] py-20 text-white" data-reveal>
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="max-w-xl"><span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C9A044]">Property Discovery</span><h2 className="mt-4 font-[Georgia,serif] text-4xl leading-tight md:text-5xl">Explore Our Properties</h2></div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4" data-stagger>{discoveries.map((item) => (
          <Link key={item.title} to={`/properties${item.filter ? `?type=${encodeURIComponent(item.filter)}` : ''}`} className="premium-card group relative h-[420px] overflow-hidden rounded-xl">
            <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition duration-[900ms] group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A192B]/95 via-[#102440]/20 to-transparent transition group-hover:via-[#102440]/35" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <div className="mb-4 h-[2px] w-10 bg-[#C9A044] transition-all duration-300 group-hover:w-16" />
              <h3 className="text-xl font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-200">{item.text}</p>
              <span className="mt-5 flex items-center gap-2 text-sm font-bold text-[#C9A044]">Explore <ArrowUpRight size={18} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
            </div>
          </Link>
        ))}</div>
      </div>
    </section>
  )
}
