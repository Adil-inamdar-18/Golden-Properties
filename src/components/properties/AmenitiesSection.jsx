import { useState } from 'react'
import { propertyAmenities } from '../../data/propertyAmenities'
import { createWhatsAppUrl } from '../../utils/whatsapp'

export default function AmenitiesSection({ amenities = propertyAmenities }) {
  const [revealedAmenity, setRevealedAmenity] = useState(null)
  const amenityRows = []

  for (let start = 0; start < amenities.length; start += 7) {
    const group = amenities.slice(start, start + 7)
    const firstPair = group.slice(0, 2)
    const middleRow = group.slice(2, 5)
    const lastPair = group.slice(5, 7)

    if (firstPair.length) amenityRows.push({ layout: 'wide', items: firstPair, order: start })
    if (middleRow.length) amenityRows.push({ layout: 'square', items: middleRow, order: start + 2 })
    if (lastPair.length) amenityRows.push({ layout: 'wide', items: lastPair, order: start + 5 })
  }

  return (
    <section className="amenities-section py-14 text-white md:py-20" aria-labelledby="amenities-title">
      <div className="mx-auto  ">
        <div className="mb-7">
        
        </div>

        <div className="space-y-0" role="region" aria-label="Property amenities">
          {amenityRows.map((row) => (
            <div key={`${row.layout}-${row.order}`} className={row.layout === 'wide' ? 'grid grid-cols-1 gap-0 md:grid-cols-2' : 'grid grid-cols-1 gap-0 sm:grid-cols-3'}>
              {row.items.map((amenity, itemIndex) => (
                <button
                  key={amenity.id}
                  type="button"
                  data-reveal
                  style={{ '--amenity-order': row.order + itemIndex }}
                  className={`amenity-tile group relative block overflow-hidden  text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${row.layout === 'wide' ? 'amenity-tile-wide' : 'amenity-tile-square'} ${revealedAmenity === amenity.id ? 'is-revealed' : ''}`}
                  onClick={() => {
                    if (window.matchMedia('(hover: none)').matches) {
                      setRevealedAmenity((current) => current === amenity.id ? null : amenity.id)
                    }
                  }}
                  aria-label={amenity.title}
                  aria-expanded={revealedAmenity === amenity.id}
                >
                  <img src={amenity.image} alt="" loading="lazy" className="amenity-tile-image h-full w-full object-cover" />
                  <span className="amenity-tile-overlay absolute inset-0 flex items-center justify-center p-6 text-center" aria-hidden="true">
                    <span className="amenity-tile-title max-w-lg font-[Georgia,serif] text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">{amenity.title}</span>
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="amenities-enquiry-bar mt-10 flex min-h-20 items-center justify-center border-t border-white/10  px-5 py-5">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-sm text-[#102440]">Interested to know more?</span>
          <a href={createWhatsAppUrl('Hello, I would like to know more about the property amenities.')} target="_blank" rel="noreferrer" className="amenities-enquiry-button inline-flex min-h-10 items-center justify-center rounded-full bg-[#966BFC] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#A984FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Enquire Now</a>
        </div>
      </div>
    </section>
  )
}
