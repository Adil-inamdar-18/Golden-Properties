import { propertyCategories } from '../../data/propertyCategories'
import CategoryCard from '../common/CategoryCard'
import SectionHeading from '../common/SectionHeading'

export default function PropertyCategories() {
  return (
    <section className="mx-auto max-w-[1380px] px-5 py-16 lg:px-8" data-reveal>
      <SectionHeading badge="CRM Property Type Master" title="Browse Property Categories" description="Explore properties based on your preferred property category." centered />
      <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>{propertyCategories.map((category) => <CategoryCard key={category.id} category={category} />)}</div>
    </section>
  )
}
