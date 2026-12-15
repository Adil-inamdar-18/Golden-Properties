import { MessageCircle, Send, X } from 'lucide-react'
import { useState } from 'react'
import { createWhatsAppUrl, redirectToWhatsApp } from '../../utils/whatsapp'

export default function EnquiryModal({ open, onClose, subject = 'Property enquiry' }) {
  const [form, setForm] = useState({ name: '', mobile: '', email: '', message: '' })
  const [error, setError] = useState('')
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const enquiryMessage = `Hello, I have a ${subject} enquiry.\nName: ${form.name}\nMobile: ${form.mobile}\nEmail: ${form.email || 'Not provided'}\nMessage: ${form.message || 'Please contact me.'}`
  const whatsappUrl = createWhatsAppUrl(enquiryMessage)

  function submit(event) {
    event.preventDefault()
    if (!form.name.trim() || !/^[0-9+\s-]{10,}$/.test(form.mobile)) {
      setError('Please enter your name and a valid mobile number.')
      return
    }
    setError('')
    redirectToWhatsApp(enquiryMessage)
  }

  return (
    open ? (
        <div className="modal-enter fixed inset-0 z-[95] flex items-end justify-center bg-[#0A192B]/75 p-0 backdrop-blur-sm md:items-center md:p-5" role="dialog" aria-modal="true" aria-label="Property enquiry">
          <div className="w-full max-w-lg rounded-t-2xl bg-white p-6 shadow-2xl md:rounded-2xl md:p-8">
            <div className="flex items-start justify-between"><div><p className="text-xs font-bold uppercase tracking-widest text-[#C9A044]">{subject}</p><h2 className="mt-2 text-2xl font-bold text-[#102440]">Discuss Your Requirement</h2></div><button type="button" onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-[#102440]" aria-label="Close enquiry"><X size={18} /></button></div>
            <form onSubmit={submit} className="mt-6 space-y-3">
              <input className="form-input" value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Customer Name" />
              <input className="form-input" value={form.mobile} onChange={(event) => update('mobile', event.target.value)} placeholder="Mobile Number" />
              <input className="form-input" type="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="Email Address (optional)" />
              <textarea className="form-input min-h-24 resize-y" value={form.message} onChange={(event) => update('message', event.target.value)} placeholder="Tell us what you are looking for" />
              {error && <p className="text-sm font-semibold text-red-600">{error}</p>}
              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-md bg-[#C9A044] py-3 text-sm font-bold text-white"><Send size={16} /> Continue on WhatsApp</button>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="flex w-full items-center justify-center gap-2 rounded-md border border-emerald-500 py-3 text-sm font-bold text-emerald-600"><MessageCircle size={16} /> Enquire on WhatsApp</a>
            </form>
          </div>
        </div>
    ) : null
  )
}
