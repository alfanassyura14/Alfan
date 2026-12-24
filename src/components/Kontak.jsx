import { useState } from 'react'
import { ArrowUpRight, Mail, Send } from 'lucide-react'
import { siGithub, siWhatsapp } from 'simple-icons'
import { kontak } from '../data'
import { luar, wa } from '../tautan'
import Logo from './Logo'

const daftar = [
  { nama: 'Email', isi: kontak.email, url: `mailto:${kontak.email}`, ikon: <Mail /> },
  { nama: 'WhatsApp', isi: `+${kontak.whatsapp}`, url: wa(), ikon: <Logo logo={siWhatsapp} polos /> },
  { nama: 'LinkedIn', isi: 'alfanzuhdiassyura', url: kontak.linkedin, ikon: <b>in</b> },
  { nama: 'GitHub', isi: 'alfanassyura14', url: kontak.github, ikon: <Logo logo={siGithub} polos /> },
]

export default function Kontak() {
  const [nama, setNama] = useState('')
  const [pesan, setPesan] = useState('')
  const teks = `Halo Alfan, saya ${nama.trim() || '(nama)'}.\n\n${pesan.trim() || '(pesan)'}`
  const kirim = (e) => {
    e.preventDefault()
    window.open(wa(teks), '_blank', 'noopener')
  }
  return (
    <>
      <div className="panel muncul">
        <h3 className="judul-panel">Kontak <em>Alfan.</em></h3>
        <ul className="saluran">
          {daftar.map((d) => (
            <li key={d.nama}>
              <a href={d.url} {...(d.url.startsWith('http') ? luar : {})}>
                <span className="ikon">{d.ikon}</span>
                <span><strong>{d.nama}</strong><small>{d.isi}</small></span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="panel muncul">
        <h3 className="judul-panel">Buka <em>percakapan.</em></h3>
        <p>Tulis pesanmu di sini, lalu kirim lewat WhatsApp.</p>
        <div className="percakapan">
          <form className="kaca" onSubmit={kirim}>
            <label htmlFor="nama">Nama</label>
            <input id="nama" value={nama} onChange={(e) => setNama(e.target.value)} autoComplete="name" placeholder="Nama kamu" required />
            <label htmlFor="pesan">Pesan</label>
            <textarea id="pesan" value={pesan} onChange={(e) => setPesan(e.target.value)} rows="5" placeholder="Ceritakan kebutuhanmu" required />
            <button className="tombol" type="submit">Kirim pesan <Send /></button>
          </form>
          <div className="kaca pratinjau">
            <span className="mono">Pratinjau pesan</span>
            <p>{teks}</p>
          </div>
        </div>
      </div>
    </>
  )
}
