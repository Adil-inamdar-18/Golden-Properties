import { ArrowUp, MessageCircle, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const phone = '+919876543210'
const whatsapp = `https://wa.me/${phone.replace('+', '')}?text=${encodeURIComponent('Hello, I would like to enquire about a property.')}`

export default function FloatingContact() {
  const [open, setOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 700)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <div className="fixed bottom-6 right-5 z-40 hidden flex-col items-end gap-3 md:flex">
          {open && (
            <div className="mb-1 flex flex-col items-end gap-2">
              <a href={`tel:${phone}`} className="flex h-12 items-center gap-3 rounded-full bg-[#102440] px-5 text-sm font-bold text-white shadow-xl"><Phone size={18} /> Call Now</a>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="flex h-12 items-center gap-3 rounded-full bg-emerald-500 px-5 text-sm font-bold text-white shadow-xl"><MessageCircle size={18} /> WhatsApp</a>
            </div>
          )}
        {showTop && <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#102440] shadow-xl" aria-label="Back to top"><ArrowUp size={18} /></button>}
        <button type="button" onClick={() => setOpen((value) => !value)} className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C9A044] text-white shadow-[0_12px_30px_rgba(201,160,68,.38)]" aria-label={open ? 'Close contact options' : 'Open contact options'}>{open ? <X /> : <MessageCircle />}</button>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-slate-200 bg-white px-2 py-2 shadow-[0_-8px_24px_rgba(16,36,64,.10)] md:hidden">
        <a href={`tel:${phone}`} className="flex flex-col items-center gap-1 py-1 text-xs font-bold text-[#102440]"><Phone size={19} /> Call</a>
        <a href={whatsapp} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 py-1 text-xs font-bold text-emerald-600"><MessageCircle size={19} /> WhatsApp</a>
        <Link to="/contact" className="flex flex-col items-center gap-1 py-1 text-xs font-bold text-[#A1813C]"><MessageCircle size={19} /> Enquire</Link>
      </div>
    </>
  )
}
