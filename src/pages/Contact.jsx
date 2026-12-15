import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useState } from 'react'
import { createWhatsAppUrl, redirectToWhatsApp, WHATSAPP_DISPLAY_PHONE } from '../utils/whatsapp'

export default function Contact() {
  const [form, setForm] = useState({ name: '', mobile: '', email: '', interestedProperty: '', requirement: '', message: '' })
  const [error, setError] = useState('')
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  function submit(event) {
    event.preventDefault()
    if (!form.name || !form.mobile || !form.email || !form.requirement || !form.message) {
      setError('Please complete all fields before sending.')
      return
    }
    if (!/^[0-9+\s-]{10,}$/.test(form.mobile)) {
      setError('Please enter a valid mobile number.')
      return
    }
    setError('')
    const enquiryMessage = `Hello, I would like to enquire about ${form.requirement}.\nName: ${form.name}\nMobile: ${form.mobile}\nEmail: ${form.email}\nInterested property: ${form.interestedProperty || 'Not specified'}\nMessage: ${form.message}`
    redirectToWhatsApp(enquiryMessage)
  }
  return (
    <div className="bg-[#F7F8FA]">
      <section className="relative flex min-h-[520px] items-end bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=88')] bg-cover bg-center text-white"><div className="absolute inset-0 bg-[#091728]/75" /><div className="relative mx-auto w-full max-w-[1380px] px-5 pb-16 lg:px-8"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A044]">Get in Touch</p><h1 className="mt-4 font-[Georgia,serif] text-5xl md:text-7xl">Contact Us</h1></div></section>
      <section className="mx-auto grid max-w-[1380px] gap-8 px-5 py-16 lg:grid-cols-[1fr_380px] lg:px-8" data-reveal>
        <div className="rounded-xl bg-white p-6 md:p-8"><h2 className="text-2xl font-bold text-[#102440]">Send us a message</h2><form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <input className="form-input" value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Customer Name" />
          <input className="form-input" value={form.mobile} onChange={(event) => update('mobile', event.target.value)} placeholder="Mobile Number" />
          <input className="form-input" type="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="Email Address" />
          <input className="form-input" value={form.interestedProperty} onChange={(event) => update('interestedProperty', event.target.value)} placeholder="Interested Property" />
          <input className="form-input" value={form.requirement} onChange={(event) => update('requirement', event.target.value)} placeholder="Requirement" />
          <textarea className="form-input min-h-32 resize-y sm:col-span-2" value={form.message} onChange={(event) => update('message', event.target.value)} placeholder="Message" />
          {error && <p className="text-sm font-semibold text-red-600 sm:col-span-2">{error}</p>}
          <button className="rounded-md bg-[#C9A044] px-6 py-3 text-sm font-bold text-white sm:col-span-2 sm:w-fit">Send via WhatsApp</button>
        </form></div>
        <aside className="rounded-xl bg-[#102440] p-7 text-white"><h2 className="text-xl font-bold">Contact Information</h2><div className="mt-6 space-y-5 text-sm text-slate-200"><p className="flex gap-3"><Phone className="text-[#C9A044]" /> {WHATSAPP_DISPLAY_PHONE}</p><p className="flex gap-3"><Mail className="text-[#C9A044]" /> info@goldenproperties.in</p><p className="flex gap-3"><MapPin className="text-[#C9A044]" /> Nashik, Maharashtra, India</p></div><a href={createWhatsAppUrl('Hello, I would like to make an enquiry.')} target="_blank" rel="noreferrer" className="mt-7 flex items-center justify-center gap-2 rounded-md bg-emerald-500 py-3 text-sm font-bold"><MessageCircle size={17} /> Chat on WhatsApp</a></aside>
      </section>
      <section className="mx-auto max-w-[1380px] px-5 pb-16 lg:px-8"><div className="flex h-[320px] items-center justify-center rounded-xl border border-slate-200 bg-[linear-gradient(rgba(16,36,64,.04),rgba(16,36,64,.04)),url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"><span className="rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#102440] shadow-lg"><MapPin className="mr-2 inline text-[#C9A044]" /> Nashik Office Location</span></div></section>
    </div>
  )
}
