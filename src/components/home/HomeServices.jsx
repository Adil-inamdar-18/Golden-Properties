import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { propertyServices } from '../../data/propertyServices'

export default function HomeServices() {
  return (
    <section className="bg-[#FAF9F6] py-20" data-reveal>
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[.8fr_1.2fr] md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A1813C]">Guidance at every step</p>
            <h2 className="mt-4 font-[Georgia,serif] text-4xl leading-tight text-[#102440] md:text-5xl">Property decisions, made clearer.</h2>
          </div>
          <p className="max-w-2xl leading-7 text-[#707B8C]">From finding a home to exploring financing options, our team helps you understand the choices and move forward at your own pace.</p>
        </div>
        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-[#E8E3D8] bg-[#E8E3D8] sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {propertyServices.map(({ title, icon: Icon, description }, index) => (
            <article key={title} className="group bg-white p-6 transition-colors duration-300 hover:bg-[#FDFBF6] md:p-7">
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5EBD1] text-[#9B7A31]"><Icon size={21} /></span>
                <span className="font-[Georgia,serif] text-sm text-[#A1813C]">0{index + 1}</span>
              </div>
              <h3 className="mt-7 text-lg font-bold text-[#102440]">{title}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-[#707B8C]">{description}</p>
              <Link to="/services" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#9B7A31]">
                Explore service <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
