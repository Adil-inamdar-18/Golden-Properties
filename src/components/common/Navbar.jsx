import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Building2, ChevronDown, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { properties } from '../../data/properties'
import { createWhatsAppUrl } from '../../utils/whatsapp'

const links = [
  ['/loans', 'LOANS'],
  ['/contact', 'CONTACT US'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [mobileMenuMounted, setMobileMenuMounted] = useState(false)
  const [propertiesOpen, setPropertiesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuToggleRef = useRef(null)
  const location = useLocation()
  const solid = scrolled || location.pathname !== '/'
  useEffect(() => {
    setOpen(false)
    setPropertiesOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (open) {
      setMobileMenuMounted(true)
      return undefined
    }
    if (!mobileMenuMounted) return undefined
    const timer = window.setTimeout(() => setMobileMenuMounted(false), 240)
    return () => window.clearTimeout(timer)
  }, [open, mobileMenuMounted])

  useEffect(() => {
    if (!open) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuToggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${solid ? 'border-slate-100 bg-white/95 shadow-[0_6px_24px_rgba(16,36,64,.08)] backdrop-blur-xl' : 'border-white/10 bg-[#102440]/25 backdrop-blur-md'}`}>
      <div className="mx-auto flex h-[78px] max-w-[1380px] items-center justify-between px-5 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D9C18A] bg-[#102440] text-[#D9C18A] shadow-[inset_0_0_0_3px_rgba(217,193,138,.12)]">
            <Building2 size={25} strokeWidth={1.6} />
          </span>
          <span className="leading-tight">
            <strong className={`block text-[16px] tracking-wide ${solid ? 'text-[#102440]' : 'text-white'}`}>GOLDEN PROPERTIES</strong>
            <small className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C9A044]">Properties & Loan Solutions</small>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          <div className="group relative">
            <NavLink to="/properties" className={({ isActive }) => `nav-link inline-flex items-center gap-1.5 ${solid ? '' : '!text-white/90'} ${isActive ? 'nav-link-active' : ''}`}>
              OUR PROPERTIES <ChevronDown size={14} />
            </NavLink>
            <div className="nav-dropdown absolute left-1/2 top-full z-50 w-80 pt-4">
              <div className="rounded-xl border border-slate-100 bg-white p-3 text-[#102440] shadow-[0_16px_40px_rgba(16,36,64,.18)]">
                <p className="px-3 pb-2 pt-1 text-xs font-bold uppercase tracking-wider text-[#A1813C]">Explore our properties</p>
                <div className="max-h-72 overflow-y-auto">
                  {properties.map((property) => (
                    <Link key={property.id} to={`/properties/${property.id}`} className="block rounded-lg px-3 py-2.5 transition hover:bg-[#F7F8FA]">
                      <span className="block text-sm font-semibold">{property.name}</span>
                      <span className="mt-1 block text-xs text-[#707B8C]">{property.location} · {property.type}</span>
                    </Link>
                  ))}
                </div>
                <Link to="/properties" className="mt-2 flex items-center justify-between border-t border-slate-100 px-3 pt-3 text-sm font-bold text-[#A1813C]">Browse all properties <ArrowUpRight size={15} /></Link>
              </div>
            </div>
          </div>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link ${solid ? '' : '!text-white/90'} ${isActive ? 'nav-link-active' : ''}`}>{label}</NavLink>
          ))}
          <a href={createWhatsAppUrl('Hello, I would like to enquire about a property.')} target="_blank" rel="noreferrer" className="button-lift flex items-center gap-2 rounded-sm bg-[#C9A044] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#ae8733]">Enquire Now <ArrowUpRight size={16} /></a>
        </nav>
        <button ref={menuToggleRef} type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-primary-navigation" className={`lg:hidden ${solid ? 'text-[#102440]' : 'text-white'}`} onClick={() => setOpen((value) => !value)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {mobileMenuMounted && (
        <nav id="mobile-primary-navigation" aria-hidden={!open} inert={!open} className={`${open ? 'mobile-menu-enter' : 'mobile-menu-exit'} absolute inset-x-0 top-full max-h-[calc(100vh-78px)] overflow-y-auto border-t border-slate-100 bg-[#FAF9F6] px-5 py-5 shadow-xl lg:hidden`}>
          <div className="mx-auto flex max-w-[1380px] flex-col gap-1">
            <button type="button" aria-expanded={propertiesOpen} aria-controls="mobile-property-links" onClick={() => setPropertiesOpen((value) => !value)} className={`flex items-center justify-between rounded px-3 py-4 text-left text-sm font-semibold tracking-wide ${location.pathname.startsWith('/properties') ? 'bg-[#F5EBD1] text-[#102440]' : 'text-slate-700'}`}>
              <span>OUR PROPERTIES</span><ChevronDown size={16} className={`transition-transform ${propertiesOpen ? 'rotate-180' : ''}`} />
            </button>
            {propertiesOpen && <div id="mobile-property-links" className="mb-2 ml-3 border-l border-[#D9C18A] pl-3">
              {properties.map((property) => <Link key={property.id} to={`/properties/${property.id}`} className="block rounded px-3 py-3 text-sm font-medium text-[#102440] hover:bg-[#F5EBD1]"><span className="block">{property.name}</span><span className="mt-1 block text-xs text-[#707B8C]">{property.location} · {property.type}</span></Link>)}
              <Link to="/properties" className="block rounded px-3 py-3 text-sm font-bold text-[#A1813C]">Browse all properties</Link>
            </div>}
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `rounded px-3 py-4 text-sm font-semibold tracking-wide ${isActive ? 'bg-[#F5EBD1] text-[#102440]' : 'text-slate-700'}`}>{label}</NavLink>
            ))}
            <a href={createWhatsAppUrl('Hello, I would like to enquire about a property.')} target="_blank" rel="noreferrer" className="button-lift mt-3 flex items-center justify-center gap-2 rounded-sm bg-[#C9A044] px-5 py-4 text-sm font-bold text-white">Enquire Now <ArrowUpRight size={16} /></a>
          </div>
        </nav>
      )}
    </header>
  )
}
