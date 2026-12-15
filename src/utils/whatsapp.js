export const WHATSAPP_PHONE = '+918605136462'
export const WHATSAPP_DISPLAY_PHONE = '+91 86051 36462'

export function createWhatsAppUrl(message = 'Hello, I would like to enquire about a property.') {
  const number = WHATSAPP_PHONE.replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function redirectToWhatsApp(message) {
  window.location.assign(createWhatsAppUrl(message))
}
