import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function BrandIntroduction() {
  return (
    <section className="overflow-hidden bg-[#FAF9F6] py-24">
      <div className="mx-auto grid max-w-[1380px] items-center gap-12 px-5 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
        <div className="brand-image relative h-[520px] overflow-hidden rounded-sm" data-image-reveal>
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=90" alt="Modern residential architecture" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.025]" />
          <div className="absolute bottom-0 left-0 h-24 w-24 border-b-2 border-l-2 border-[#C9A044]" />
        </div>
        <div className="lg:pr-10" data-reveal="right">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A044]">Golden Properties</p>
          <h2 className="mt-5 font-[Georgia,'Times_New_Roman',serif] text-5xl leading-[1.08] text-[#102440] md:text-6xl">More Than Just A Property.<br /><em>A Place To Belong.</em></h2>
          <p className="mt-7 max-w-xl text-base leading-8 text-[#707B8C]">We bring clarity, trust and local expertise to every property decision. From discovering a new home to arranging the right financing, Golden Properties is here at every step.</p>
          <Link to="/about" className="mt-8 inline-flex items-center gap-3 border-b border-[#C9A044] pb-2 text-sm font-bold text-[#102440]">Discover More <ArrowRight size={17} /></Link>
        </div>
      </div>
    </section>
  )
}
