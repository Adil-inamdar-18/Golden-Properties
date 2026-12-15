export default function PropertyFilters({ filters, setFilters }) {
  const update = (key, value) => setFilters((current) => ({ ...current, [key]: value }))
  return (
    <aside className="rounded-xl bg-white p-5 shadow-[0_8px_30px_rgba(16,36,64,.07)]">
      <h2 className="text-lg font-bold text-[#102440]">Filters</h2>
      <div className="mt-5 space-y-5">
        <label className="filter-label">Property Type<select value={filters.type} onChange={(event) => update('type', event.target.value)}><option value="">All Property Types</option><option>Flat / Apartment</option><option>Bungalow</option><option>Row House</option><option>Villa</option><option>Residential Plot</option><option>Commercial</option></select></label>
        <label className="filter-label">Location<input value={filters.location} onChange={(event) => update('location', event.target.value)} placeholder="City or locality" /></label>
        <div className="grid grid-cols-2 gap-3"><label className="filter-label">Minimum Price<input type="number" value={filters.minPrice} onChange={(event) => update('minPrice', event.target.value)} placeholder="0" /></label><label className="filter-label">Maximum Price<input type="number" value={filters.maxPrice} onChange={(event) => update('maxPrice', event.target.value)} placeholder="No limit" /></label></div>
        <label className="filter-label">Budget Range<select value={filters.budget} onChange={(event) => update('budget', event.target.value)}><option value="">Any Budget</option><option value="10-20">₹10–20 Lakh</option><option value="20-30">₹20–30 Lakh</option><option value="30-40">₹30–40 Lakh</option><option value="40-50">₹40–50 Lakh</option><option value="50-75">₹50–75 Lakh</option><option value="75-100">₹75 Lakh–1 Crore</option><option value="100-200">₹1–2 Crore</option><option value="200+">₹2 Crore+</option></select></label>
        <div className="grid grid-cols-2 gap-3"><label className="filter-label">Minimum Area<input type="number" value={filters.minArea} onChange={(event) => update('minArea', event.target.value)} placeholder="0" /></label><label className="filter-label">Maximum Area<input type="number" value={filters.maxArea} onChange={(event) => update('maxArea', event.target.value)} placeholder="No limit" /></label></div>
        <button onClick={() => setFilters({ type: '', location: '', minPrice: '', maxPrice: '', budget: '', minArea: '', maxArea: '' })} className="w-full rounded-md border border-slate-200 py-2.5 text-sm font-bold text-[#707B8C]">Clear Filters</button>
      </div>
    </aside>
  )
}
