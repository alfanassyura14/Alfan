import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUp, ArrowUpRight, Check, CodeXml, Mail, MapPin, Menu, Music, Pause, X } from 'lucide-react'
import { siGithub, siWhatsapp } from 'simple-icons'
import foto from './assets/profile.webp'
import KartuID from './components/KartuID'
import Keahlian from './components/Keahlian'
import Kontak from './components/Kontak'
import Logo from './components/Logo'
import Perjalanan from './components/Perjalanan'
import { bidang, kontak, layanan, pendidikan, pengalaman, profil, proyek, tentang } from './data'
import { luar, wa } from './tautan'

const menu = [
  ['beranda', 'Beranda'],
  ['tentang', 'Tentang'],
  ['keahlian', 'Keahlian'],
  ['portofolio', 'Proyek'],
  ['layanan', 'Layanan'],
  ['kontak', 'Kontak'],
]
const [depan, ...belakang] = profil.nama.split(' ')

function Navigasi() {
  const [buka, setBuka] = useState(false)
  const [aktif, setAktif] = useState('beranda')
  useEffect(() => {
    const amati = new IntersectionObserver(
      (isi) => isi.forEach((i) => i.isIntersecting && setAktif(i.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    menu.forEach(([id]) => amati.observe(document.getElementById(id)))
    return () => amati.disconnect()
  }, [])
  return (
    <nav className="nav" aria-label="Menu utama">
      <a className="merek" href="#beranda"><img src="/favicon.svg" alt="" width="36" height="36" /><span>{depan} <em>{belakang[0]}</em></span></a>
      <div id="menu" className={buka ? 'menu buka' : 'menu'}>
        {menu.map(([id, nama]) => (
          <a key={id} href={`#${id}`} aria-current={aktif === id ? 'true' : undefined} onClick={() => setBuka(false)}>{nama}</a>
        ))}
      </div>
      <a className="nav-aksi mono" href={kontak.github} {...luar}>GitHub <ArrowUpRight /></a>
      <button type="button" className="tombol-menu" aria-label={buka ? 'Tutup menu' : 'Buka menu'} aria-expanded={buka} aria-controls="menu" onClick={() => setBuka(!buka)}>
        {buka ? <X /> : <Menu />}
      </button>
    </nav>
  )
}

function Beranda() {
  return (
    <header id="beranda" className="hero lebar">
      <div>
        <p className="mono halo"><i />halo, saya</p>
        <h1>{depan} <span>{belakang.join(' ')}</span></h1>
        <p className="peran">Seorang <em>{profil.peran}</em></p>
        <p className="ringkas">{profil.ringkas}</p>
        <p className="mono info">{profil.lokasi && <span><MapPin />{profil.lokasi}</span>}{profil.status && <span><CodeXml />{profil.status}</span>}</p>
        <div className="aksi">
          <a className="tombol" href="#portofolio">Lihat Proyek <ArrowUpRight /></a>
          <a className="tombol garis" href="#kontak">Kontak Saya <ArrowRight /></a>
          {profil.cv && <a className="tombol garis" href={profil.cv} download>Unduh CV</a>}
        </div>
        <div className="sosial">
          <a href={`mailto:${kontak.email}`} aria-label="Email"><Mail /></a>
          <a href={wa()} aria-label="WhatsApp" {...luar}><Logo logo={siWhatsapp} polos /></a>
          <a href={kontak.linkedin} aria-label="LinkedIn" {...luar}><b>in</b></a>
          <a href={kontak.github} aria-label="GitHub" {...luar}><Logo logo={siGithub} polos /></a>
        </div>
      </div>
      <KartuID />
    </header>
  )
}

const Judul = ({ awal, sorot, ket, tengah }) => (
  <div className={tengah ? 'judul tengah muncul' : 'judul muncul'}>
    <h2>{awal} <em>{sorot}</em></h2>
    {ket && <p>{ket}</p>}
  </div>
)

function Proyek({ p }) {
  const Ikon = p.ikon
  return (
    <article className="kaca proyek muncul">
      <div className={p.hp ? 'sampul hp' : 'sampul'}>
        {p.gambar ? <img src={p.gambar} alt={p.alt} loading="lazy" /> : <Ikon aria-hidden="true" />}
      </div>
      <div className="proyek-isi">
        <span className="mono">{p.jenis}</span>
        <h3>{p.nama}</h3>
        <p>{p.isi}</p>
        <ul className="label">{p.alat.map((a) => <li key={a}>{a}</li>)}</ul>
        {p.tautan && <a className="tombol kecil" href={p.tautan} {...luar}>{p.label} <ArrowUpRight /></a>}
      </div>
    </article>
  )
}

function Layanan({ l }) {
  const nama = l.nama.join(' ')
  return (
    <article className="kaca layanan muncul">
      <span className="mono">{l.jenis}</span>
      <h3>{l.nama[0]} <em>{l.nama[1]}</em></h3>
      <p>{l.isi}</p>
      <h4 className="mono">Contoh yang bisa dibuat</h4>
      <ul>{l.contoh.map((c) => <li key={c}>{c}</li>)}</ul>
      <footer>
        <p>{l.harga ? <>Mulai dari<strong>{l.harga}</strong></> : 'Harga sesuai kebutuhan'}</p>
        <a className="tombol garis" href={wa(`Halo Alfan, saya tertarik dengan layanan ${nama}.`)} {...luar}><Logo logo={siWhatsapp} polos /> Tanya via WhatsApp</a>
      </footer>
    </article>
  )
}

function Musik() {
  const audio = useRef(null)
  const [main, setMain] = useState(false)
  if (!profil.musik) return null
  return (
    <>
      <audio ref={audio} src={profil.musik} loop preload="none" onPlay={() => setMain(true)} onPause={() => setMain(false)} />
      <button type="button" className="musik" aria-label={main ? 'Jeda musik' : 'Putar musik'} onClick={() => (main ? audio.current.pause() : audio.current.play())}>
        {main ? <Pause /> : <Music />}
      </button>
    </>
  )
}

export default function App() {
  return (
    <>
      <Navigasi />
      <Beranda />
      <main>
        <section id="tentang" className="lebar">
          <Judul awal="Tentang" sorot="Saya" ket="Paham bisnisnya dulu, baru teknologinya" />
          <div className="tentang">
            <div className="muncul">
              {tentang.map((p) => <p key={p}>{p}</p>)}
              <ul className="centang mono" aria-label="Bidang yang pernah dijalani">
                {bidang.map((b) => <li key={b}><Check />{b}</li>)}
              </ul>
            </div>
            <div className="bulat muncul"><img src={foto} alt="" loading="lazy" />{profil.status && <span className="mono">{profil.status}</span>}</div>
          </div>
          <Perjalanan judul="Perjalanan" sorot="Karier" data={pengalaman} />
          <Perjalanan judul="Perjalanan" sorot="Pendidikan" data={pendidikan} />
        </section>
        <section id="keahlian" className="lebar">
          <Judul awal="TECH" sorot="STACK" ket="Alat yang sering saya pakai." tengah />
          <Keahlian />
        </section>
        <section id="portofolio" className="lebar">
          <Judul awal="Proyek" sorot="Pilihan Saya" ket="Beberapa karya yang pernah saya buat." />
          <div className="petak">{proyek.map((p) => <Proyek key={p.nama} p={p} />)}</div>
        </section>
        <section id="layanan" className="lebar">
          <Judul awal="Layanan" sorot="Saya" ket="Ceritakan idemu, fiturnya kita sesuaikan dengan kebutuhan." />
          <div className="petak">{layanan.map((l) => <Layanan key={l.jenis} l={l} />)}</div>
        </section>
        <section id="kontak" className="lebar">
          <Judul awal="Mari" sorot="Terhubung" ket="Terbuka untuk ide, kerja sama, dan lowongan." />
          <Kontak />
        </section>
      </main>
      <footer className="kaki lebar">
        <strong>{depan} <em>{belakang.join(' ')}</em></strong>
        <span>© {new Date().getFullYear()}</span>
        <a href="#beranda" aria-label="Kembali ke atas"><ArrowUp /></a>
      </footer>
      <Musik />
    </>
  )
}
