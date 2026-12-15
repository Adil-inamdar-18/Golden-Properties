import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { properties } from '../../data/properties'
import PropertyCard from '../common/PropertyCard'
import SectionHeading from '../common/SectionHeading'

export default function FeaturedProperties() {
  return (
    <section className="bg-[#F1F4F7] py-16" data-reveal>
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        <div className="flex items-end justify-between gap-5">
          <SectionHeading badge="Handpicked From CRM" title="Featured Properties" />
          <Link to="/properties" className="hidden items-center gap-2 text-sm font-bold text-[#C9A044] sm:flex">View All Properties <ArrowRight size={16} /></Link>
        </div>
        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-stagger>{properties.filter((property) => property.featured).map((property) => <PropertyCard key={property.id} property={property} />)}</div>
      </div>
    </section>
  )
}
