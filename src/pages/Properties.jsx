import { useEffect, useMemo, useState } from 'react'
import { Grid2X2, List } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { properties } from '../data/properties'
import PropertyFilters from '../components/properties/PropertyFilters'
import PropertyCard from '../components/common/PropertyCard'

export default function Properties() {
  const [params] = useSearchParams()
  const paramString = params.toString()
  const [filters, setFilters] = useState({
    type: params.get('type') || '', location: params.get('location') || '',
    minPrice: '', maxPrice: '', budget: params.get('budget') || '', minArea: '', maxArea: '',
  })
  const [sort, setSort] = useState('latest')
  const [view, setView] = useState('grid')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setFilters({
      type: params.get('type') || '',
      location: params.get('location') || '',
      minPrice: '',
      maxPrice: '',
      budget: params.get('budget') || '',
      minArea: '',
      maxArea: '',
    })
    setPage(1)
  }, [paramString])
  useEffect(() => {
    setLoading(true)
    const timer = window.setTimeout(() => setLoading(false), 350)
    return () => window.clearTimeout(timer)
  }, [filters, sort, view])

  const filtered = useMemo(() => {
    let result = properties.filter((property) => {
      if (filters.type && property.type !== filters.type) return false
      if (filters.location && !`${property.location} ${property.name}`.toLowerCase().includes(filters.location.toLowerCase())) return false
      if (filters.minPrice && property.price < Number(filters.minPrice) * 100000) return false
      if (filters.maxPrice && property.price > Number(filters.maxPrice) * 100000) return false
      if (filters.minArea && property.area < Number(filters.minArea)) return false
      if (filters.maxArea && property.area > Number(filters.maxArea)) return false
      if (filters.budget) {
        const lakhs = property.price / 100000
        if (filters.budget === '200+') {
          if (lakhs < 200) return false
        } else {
          const [min, max] = filters.budget.split('-').map(Number)
          if (lakhs < min || lakhs >= max) return false
        }
      }
      return true
    })
    if (sort === 'price-low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'price-high') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'area-low') result = [...result].sort((a, b) => a.area - b.area)
    return result
  }, [filters, sort])

  return (
    <div className="bg-[#F7F8FA]">
      <section className="relative flex min-h-[420px] items-end bg-[url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=88')] bg-cover bg-center text-white"><div className="absolute inset-0 bg-[#091728]/65" /><div className="relative mx-auto w-full max-w-[1380px] px-5 pb-14 lg:px-8"><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#C9A044]">Our Properties</p><h1 className="mt-3 font-[Georgia,serif] text-5xl md:text-7xl">Explore Properties</h1></div></section>
      <div className="mx-auto grid max-w-[1380px] gap-7 px-5 py-10 lg:grid-cols-[260px_1fr] lg:px-8" data-reveal>
        <PropertyFilters filters={filters} setFilters={setFilters} />
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#707B8C]"><strong className="text-[#102440]">{filtered.length}</strong> properties found</p>
            <div className="flex items-center gap-3">
              <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm"><option value="latest">Latest Properties</option><option value="price-low">Price: Low to High</option><option value="price-high">Price: High to Low</option><option value="area-low">Area: Low to High</option></select>
              <div className="flex overflow-hidden rounded-md border border-slate-200 bg-white"><button onClick={() => setView('grid')} className={`p-2.5 ${view === 'grid' ? 'bg-[#102440] text-white' : 'text-[#707B8C]'}`} aria-label="Grid view"><Grid2X2 size={17} /></button><button onClick={() => setView('list')} className={`p-2.5 ${view === 'list' ? 'bg-[#102440] text-white' : 'text-[#707B8C]'}`} aria-label="List view"><List size={18} /></button></div>
            </div>
          </div>
          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{[1, 2, 3].map((item) => <div key={item} className="animate-pulse overflow-hidden rounded-xl bg-white"><div className="h-[220px] bg-slate-200" /><div className="space-y-3 p-5"><div className="h-3 w-24 rounded bg-slate-200" /><div className="h-5 w-4/5 rounded bg-slate-200" /><div className="h-4 w-1/2 rounded bg-slate-200" /></div></div>)}</div>
          ) : filtered.length ? (
            <div className={view === 'grid' ? 'grid gap-6 md:grid-cols-2 xl:grid-cols-3' : 'grid gap-5'}>
              {filtered.map((property) => <PropertyCard key={property.id} property={property} horizontal={view === 'list'} />)}
            </div>
          ) : <div className="rounded-xl bg-white p-12 text-center text-[#707B8C]">No properties match your filters.</div>}
          <div className="mt-8 flex justify-center gap-2">{[1, 2, 3].map((number) => <button key={number} onClick={() => setPage(number)} className={`h-10 w-10 rounded-md text-sm font-bold ${page === number ? 'bg-[#102440] text-white' : 'border border-slate-200 bg-white text-[#707B8C]'}`}>{number}</button>)}</div>
        </div>
      </div>
    </div>
  )
}
