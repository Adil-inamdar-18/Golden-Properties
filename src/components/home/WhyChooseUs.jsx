import { Check, Handshake, ShieldCheck, WalletCards } from 'lucide-react'

const reasons = [
  [Handshake, 'Trusted Property Consultation', 'Personal guidance focused on your real requirements.'],
  [ShieldCheck, 'Verified Property Listings', 'Carefully reviewed options with clear property information.'],
  [Check, 'Transparent Deals', 'Straightforward communication from first visit to documentation.'],
  [WalletCards, 'Complete Loan Assistance', 'Support to understand and arrange suitable loan solutions.'],
]

export default function WhyChooseUs() {
  return (
    <section className="py-20">
      <div className="mx-auto grid max-w-[1380px] items-center gap-10 px-5 lg:grid-cols-[1.08fr_.92fr] lg:px-8">
        <div className="relative" data-image-reveal>
          <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=85" alt="Golden Properties consultation" loading="lazy" decoding="async" className="h-[560px] w-full rounded-2xl object-cover transition-transform duration-700 hover:scale-[1.025]" />
          <div className="absolute bottom-6 left-6 rounded-xl bg-white p-5 shadow-xl"><strong className="block text-3xl text-[#102440]">14+</strong><span className="text-sm text-[#707B8C]">Years of experience</span></div>
        </div>
        <div data-reveal="right">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C9A044]">The Golden Difference</span>
          <h2 className="mt-4 font-[Georgia,serif] text-4xl leading-tight text-[#102440] md:text-5xl">Why Choose Golden Properties</h2>
          <div className="mt-8 space-y-3" data-stagger>{reasons.map(([Icon, title, text]) => (
            <article key={title} className="flex gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-[0_8px_24px_rgba(16,36,64,.05)]"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F5EBD1] text-[#A1813C]"><Icon size={20} /></span><div><h3 className="font-bold text-[#102440]">{title}</h3><p className="mt-1 text-sm leading-6 text-[#707B8C]">{text}</p></div></article>
          ))}</div>
        </div>
      </div>
    </section>
  )
}
