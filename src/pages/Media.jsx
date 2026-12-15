import { propertyInsights } from '../data/propertyInsights'

export default function Media() {
  return (
    <div className="bg-[#FAF9F6]">
      <section className="relative flex min-h-[520px] items-end bg-[url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=88')] bg-cover bg-center">
        <div className="absolute inset-0 bg-[#091728]/70" />
        <div className="relative mx-auto w-full max-w-[1380px] px-5 pb-16 lg:px-8"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A044]">News & Perspectives</p><h1 className="mt-4 font-[Georgia,serif] text-5xl text-white md:text-7xl">Media</h1></div>
      </section>
      <section className="mx-auto max-w-[1380px] px-5 py-20 lg:px-8" data-reveal>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C9A044]">Latest Stories</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3" data-stagger>{propertyInsights.map((item) => <article key={item.title} className="premium-card overflow-hidden rounded-sm bg-white"><div className="h-[280px] overflow-hidden"><img src={item.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 hover:scale-105" /></div><div className="p-6"><p className="text-xs font-bold uppercase tracking-wider text-[#C9A044]">{item.category}</p><h2 className="mt-3 font-[Georgia,serif] text-2xl text-[#102440]">{item.title}</h2><p className="mt-3 text-sm leading-6 text-[#707B8C]">{item.description}</p></div></article>)}</div>
      </section>
    </div>
  )
}
