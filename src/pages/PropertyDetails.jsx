import { Bath, BedDouble, CarFront, MapPin, Ruler } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { properties } from '../data/properties'
import NearbyLocations from '../components/properties/NearbyLocations'
import AmenitiesSection from '../components/properties/AmenitiesSection'
import { formatCurrency } from '../utils/formatCurrency'
import PropertyEnquiryForm from '../components/properties/PropertyEnquiryForm'
import PropertyGallery from '../components/common/PropertyGallery'
import PropertyCard from '../components/common/PropertyCard'
import LoanCalculator from '../components/home/LoanCalculator'

const DEFAULT_PROPERTY_HERO_VIDEO = 'https://fuepsqvuqoicrubvuemw.supabase.co/storage/v1/object/public/media/project/projectImage-1764315217955.mp4'

export default function PropertyDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const property = properties.find((item) => item.id === Number(id))
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== 'ArrowLeft' || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      const target = event.target
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest('input, textarea, select, button, a'))) return
      event.preventDefault()
      navigate('/properties')
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [navigate])
  if (!property) {
    return <div className="flex min-h-[520px] items-center justify-center bg-[#F7F8FA] px-5 text-center"><div><h1 className="text-3xl font-bold text-[#102440]">Property not found</h1><p className="mt-3 text-[#707B8C]">This property may no longer be available.</p><Link to="/properties" className="mt-6 inline-flex rounded-md bg-[#C9A044] px-5 py-3 text-sm font-bold text-white">Browse properties</Link></div></div>
  }
  const heroVideoUrl = property.videoUrl || DEFAULT_PROPERTY_HERO_VIDEO
  return (
    <div className="bg-[#F7F8FA] pb-0">
      <section className="relative flex min-h-[87svh] items-end overflow-hidden bg-[#091728]">
        <video key={heroVideoUrl} autoPlay muted loop playsInline poster={property.image} className="absolute inset-0 h-full w-full object-cover" aria-label={`${property.name} property video`}><source src={heroVideoUrl} type="video/mp4" /></video>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,23,40,.12),rgba(9,23,40,.82))]" />
        <div className="relative mx-auto w-full max-w-[1380px] px-5 pb-32 lg:px-8 md:pb-36">
          {/* <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9C18A]">{property.type}</p> */}
          {/* <h1 className="mt-4 max-w-4xl font-[Georgia,serif] text-5xl text-white md:text-7xl">{property.name}</h1> */}
        </div>
        <div className="absolute  inset-x-0  bg-[#102440]/80 text-white backdrop-blur-sm">
          <div className="mx-auto grid max-w-[1380px] grid-cols-3 divide-x divide-white/30 px-2 sm:px-5 lg:px-8">
            <div className="px-2 py-4 text-center sm:px-5 md:py-5">
              <p className="text-[10px] font-medium text-white/75 sm:text-sm">Location</p>
              <p className="mt-1 text-xs font-semibold sm:text-base">{property.location}</p>
            </div>
            <div className="px-2 py-4 text-center sm:px-5 md:py-5">
              <p className="text-[10px] font-medium text-white/75 sm:text-sm">Starting price</p>
              <p className="mt-1 text-xs font-semibold sm:text-base">From {formatCurrency(property.price)}</p>
            </div>
            <div className="px-2 py-4 text-center sm:px-5 md:py-5">
              <p className="text-[10px] font-medium text-white/75 sm:text-sm">Configuration</p>
              <p className="mt-1 text-xs font-semibold sm:text-base">
                {property.bedrooms > 0
                  ? `${property.bedrooms} BR${property.bathrooms > 0 ? ` | ${property.bathrooms} Baths` : ''}`
                  : property.type}
              </p>
            </div>
          </div>
        </div>
      </section>
      <NearbyLocations location={property.location} />
      <div className="mx-auto max-w-[1380px] px-5 py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]" data-reveal>
          <div>
            <PropertyGallery images={property.gallery} title={property.name} />
            <section className="mt-6 rounded-xl bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-wider text-[#C9A044]">{property.type}</p><h1 className="mt-2 text-3xl font-bold text-[#102440]">{property.name}</h1><p className="mt-2 flex items-center gap-1 text-sm text-[#707B8C]"><MapPin size={15} /> {property.location}</p></div><p className="text-2xl font-bold text-[#102440]">{formatCurrency(property.price)}</p></div>
              <div className="mt-6 grid grid-cols-2 gap-3 border-y border-slate-100 py-5 sm:grid-cols-4"><div className="detail-spec"><Ruler /><span><small>Total Area</small><strong>{property.area.toLocaleString('en-IN')} Sq. Ft.</strong></span></div>{property.bedrooms > 0 && <div className="detail-spec"><BedDouble /><span><small>Bedrooms</small><strong>{property.bedrooms}</strong></span></div>}<div className="detail-spec"><Bath /><span><small>Bathrooms</small><strong>{property.bathrooms}</strong></span></div><div className="detail-spec"><CarFront /><span><small>Parking</small><strong>{property.parking}</strong></span></div></div>
              <h2 className="mt-7 text-xl font-bold text-[#102440]">Description</h2><p className="mt-3 leading-7 text-[#707B8C]">{property.description}</p>
              <h2 className="mt-7 text-xl font-bold text-[#102440]">Location</h2><div className="mt-4 flex h-52 items-center justify-center rounded-xl bg-[#E8EDF3] text-sm font-bold text-[#102440]"><MapPin className="mr-2 text-[#C9A044]" /> {property.location} property location</div>
            </section>
          </div>
          <div id="enquiry" className="lg:sticky lg:top-24"><PropertyEnquiryForm propertyName={property.name} /></div>
        </div>
      </div>
      <AmenitiesSection />
      <LoanCalculator initialPrice={property.price} />
      <div className="mx-auto max-w-[1380px] px-5 py-16 lg:px-8"><section data-reveal><h2 className="font-[Georgia,serif] text-3xl text-[#102440]">Similar Properties</h2><div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{properties.filter((item) => item.id !== property.id).slice(0, 3).map((item) => <PropertyCard key={item.id} property={item} />)}</div></section></div>
    </div>
  )
}
