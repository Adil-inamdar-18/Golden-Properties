import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { createWhatsAppUrl } from '../../utils/whatsapp'

export default function FinalCta() {
  return (
    <section className="relative flex min-h-[520px] items-center overflow-hidden bg-[#091728]">
      <div className="cta-background absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=88')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-[#091728]/75" />
      <div className="relative mx-auto w-full max-w-[1380px] px-5 text-center text-white lg:px-8" data-reveal>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A044]">Begin Your Journey</p>
        <h2 className="mx-auto mt-5 max-w-4xl font-[Georgia,serif] text-4xl leading-tight md:text-6xl">Your Next Chapter Starts With The Right Property.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-slate-200">Let Golden Properties help you discover the right property and make the right decision.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Link to="/properties" className="flex items-center gap-2 rounded-sm bg-[#C9A044] px-6 py-4 text-sm font-bold">Explore Properties <ArrowRight size={17} /></Link><a href={createWhatsAppUrl('Hello, I would like to speak with the Golden Properties team.')} target="_blank" rel="noreferrer" className="rounded-sm border border-white/50 px-6 py-4 text-sm font-bold">Contact Our Team</a></div>
      </div>
    </section>
  )
}
