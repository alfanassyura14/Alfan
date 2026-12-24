import { kontak } from './data'

export const luar = { target: '_blank', rel: 'noopener noreferrer' }
export const wa = (teks) => `https://wa.me/${kontak.whatsapp}${teks ? `?text=${encodeURIComponent(teks)}` : ''}`
