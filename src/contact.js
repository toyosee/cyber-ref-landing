// The developer's WhatsApp number, with the country code and no plus sign.
const number = '2348069213941'

export const whatsappLink = (text) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`
export const whatsapp = whatsappLink('Hello, I have a question about CyberRef.')
