import { useState } from 'react'
import { MessageCircle, Phone, Send } from 'lucide-react'
import { createWhatsAppUrl, redirectToWhatsApp, WHATSAPP_PHONE } from '../../utils/whatsapp'

export default function PropertyEnquiryForm({ propertyName = 'this property' }) {
  const [form, setForm] = useState({ name: '', mobile: '', email: '', message: `I am interested in ${propertyName}. Please contact me.` })
  const [error, setError] = useState('')
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const enquiryMessage = `Hello, I am interested in ${propertyName}.\nName: ${form.name}\nMobile: ${form.mobile}\nEmail: ${form.email}\nMessage: ${form.message}`
  const whatsappUrl = createWhatsAppUrl(enquiryMessage)

  function submit(event) {
    event.preventDefault()
    if (!form.name.trim() || !/^[0-9+\s-]{10,}$/.test(form.mobile) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid name, mobile number and email address.')
      return
    }
    setError('')
    redirectToWhatsApp(enquiryMessage)
  }
  return (
    <aside className="h-fit rounded-xl border border-slate-100 bg-white p-6 shadow-[0_12px_35px_rgba(16,36,64,.09)]">
      <h2 className="text-xl font-bold text-[#102440]">Interested in this property?</h2>
      <form onSubmit={submit} className="mt-5 space-y-3">
        <input className="form-input" value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Customer Name" />
        <input className="form-input" value={form.mobile} onChange={(event) => update('mobile', event.target.value)} placeholder="Mobile Number" />
        <input className="form-input" type="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="Email Address" />
        <textarea className="form-input min-h-24 resize-y" value={form.message} onChange={(event) => update('message', event.target.value)} placeholder="Message" />
        {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
        <button className="flex w-full items-center justify-center gap-2 rounded-md bg-[#C9A044] py-3 text-sm font-bold text-white"><Send size={16} /> Send via WhatsApp</button>
      </form>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-md border border-emerald-500 py-2.5 text-sm font-bold text-emerald-600"><MessageCircle size={16} /> WhatsApp</a>
        <a href={`tel:${WHATSAPP_PHONE}`} className="flex items-center justify-center gap-2 rounded-md border border-[#102440] py-2.5 text-sm font-bold text-[#102440]"><Phone size={16} /> Call Now</a>
      </div>
    </aside>
  )
}
