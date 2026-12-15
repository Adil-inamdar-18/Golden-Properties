import { Building2, Mail, MapPin, Phone, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { createWhatsAppUrl, WHATSAPP_DISPLAY_PHONE } from '../../utils/whatsapp'

export default function Footer() {
  return (
    <footer className="bg-[#102440] text-white">
      <div className="mx-auto grid max-w-[1380px] gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A044] text-[#C9A044]"><Building2 /></span>
            <div><strong className="block">GOLDEN PROPERTIES</strong><small className="text-[#C9A044]">Properties & Loan Solutions</small></div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-7 text-slate-300">Trusted real estate guidance for buying, selling and financing the right property.</p>
        </div>
        <div>
          <h3 className="footer-title">Quick Links</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-300">
            <Link to="/">Home</Link><Link to="/properties">Properties</Link><Link to="/loans">Loans</Link><Link to="/about">About Us</Link><Link to="/services">Services</Link><Link to="/contact">Contact</Link>
          </div>
          <h3 className="footer-title mt-7">Our Services</h3>
          <div className="mt-4 flex flex-col gap-2 text-sm text-slate-300"><Link to="/services">Property Buying</Link><Link to="/services">Property Selling</Link><Link to="/services">Home Loans</Link></div>
        </div>
        <div>
          <h3 className="footer-title">Property Categories</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-300">
            <Link to="/properties?type=Flat%20%2F%20Apartment">Flat / Apartment</Link><Link to="/properties?type=Bungalow">Bungalow</Link><Link to="/properties?type=Row%20House">Row House</Link><Link to="/properties?type=Villa">Villa</Link><Link to="/properties?type=Commercial">Commercial</Link>
          </div>
        </div>
        <div>
          <h3 className="footer-title">Contact Information</h3>
          <div className="mt-5 space-y-4 text-sm text-slate-300">
            <p className="flex gap-3"><Phone size={17} className="text-[#C9A044]" /> {WHATSAPP_DISPLAY_PHONE}</p>
            <p className="flex gap-3"><Mail size={17} className="text-[#C9A044]" /> info@goldenproperties.in</p>
            <p className="flex gap-3"><MapPin size={17} className="text-[#C9A044]" /> Nashik, Maharashtra</p>
            <a className="flex gap-3 text-emerald-400" href={createWhatsAppUrl('Hello, I would like to enquire about a property.')} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-3 px-5 py-5 text-xs text-slate-400 sm:flex-row lg:px-8">
          <span>Copyright © 2026 Golden Properties & Loan Solutions</span>
          <span className="space-x-5"><a href="#">Privacy Policy</a><a href="#">Terms & Conditions</a></span>
        </div>
      </div>
    </footer>
  )
}
