export default function SectionHeading({ badge, title, description, centered = false }) {
  return (
    <div className={centered ? 'text-center' : ''}>
      {badge && <span className="mb-3 inline-block rounded-full bg-[#F5EBD1] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#9B7A31]">{badge}</span>}
      <h2 className="text-3xl font-bold leading-tight text-[#102440] md:text-[38px]">{title}</h2>
      {description && <p className="mt-3 text-sm leading-7 text-[#707B8C]">{description}</p>}
    </div>
  )
}
