import { useState } from 'react'
import EnquiryModal from '../components/common/EnquiryModal'
import { propertyServices } from '../data/propertyServices'

export default function Services() {
  const [enquiry, setEnquiry] = useState('')
  return (
    <div className="bg-[#F7F8FA]">
      <section className="relative flex min-h-[520px] items-end bg-[url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1800&q=88')] bg-cover bg-center text-white"><div className="absolute inset-0 bg-[#091728]/75" /><div className="relative mx-auto w-full max-w-[1380px] px-5 pb-16 lg:px-8"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A044]">What We Offer</p><h1 className="mt-4 font-[Georgia,serif] text-5xl md:text-7xl">Our Services</h1></div></section>
      <section className="mx-auto grid max-w-[1380px] gap-6 px-5 py-16 md:grid-cols-2 lg:grid-cols-3 lg:px-8" data-reveal data-stagger>
        {propertyServices.map(({ title, icon: Icon, description }) => <article key={title} className="premium-card rounded-xl border border-slate-100 bg-white p-7 shadow-[0_8px_28px_rgba(16,36,64,.07)]"><span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F5EBD1] text-[#A1813C]"><Icon /></span><h2 className="mt-5 text-xl font-bold text-[#102440]">{title}</h2><p className="mt-3 min-h-12 text-sm leading-6 text-[#707B8C]">{description}</p><button type="button" onClick={() => setEnquiry(title)} className="mt-5 text-sm font-bold text-[#C9A044]">Enquire Now →</button></article>)}
      </section>
      <EnquiryModal open={Boolean(enquiry)} onClose={() => setEnquiry('')} subject={enquiry} />
    </div>
  )
}
