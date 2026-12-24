import { useEffect, useRef } from 'react'
import { siLaravel, siPhp, siPython, siReact } from 'simple-icons'
import foto from '../assets/profile.webp'
import Logo from './Logo'

const jepit = (n, a, b) => Math.min(b, Math.max(a, n))

// Kartu ID yang menggantung di tali: bisa ditarik, lalu berayun kembali saat dilepas.
export default function KartuID() {
  const akar = useRef(null)
  const tali = useRef(null)
  const kartu = useRef(null)

  useEffect(() => {
    const el = kartu.current
    const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches
    // a: sudut tali, k: sudut kartu, u: tarikan tali (px), v*: kecepatannya
    const s = { a: tenang ? 0 : 0.16, va: 0, k: 0, vk: 0, u: 0, vu: 0 }
    let pegang = null
    let bingkai = 0
    let lalu = 0

    const gambar = () => {
      const panjang = tali.current.offsetHeight
      const p = panjang + s.u
      tali.current.style.transform = `rotate(${s.a}rad) scaleY(${p / panjang})`
      el.style.transform = `translate(${-Math.sin(s.a) * p}px, ${Math.cos(s.a) * p - panjang}px) rotate(${s.k}rad)`
    }
    const langkah = (kini) => {
      const dt = Math.min((kini - lalu) / 1000 || 0.016, 0.032)
      lalu = kini
      if (pegang) {
        s.a += (pegang.a - s.a) * 0.35
        s.u += (pegang.u - s.u) * 0.35
        s.va = s.vu = 0
      } else {
        s.va += (-26 * s.a - 2.2 * s.va) * dt
        s.vu += (-190 * s.u - 13 * s.vu) * dt
        s.a += s.va * dt
        s.u += s.vu * dt
      }
      s.vk += (90 * (s.a * 1.15 - s.k) - 7 * s.vk) * dt
      s.k += s.vk * dt
      gambar()
      const diam = !pegang && Math.abs(s.a) + Math.abs(s.va) + Math.abs(s.k) + Math.abs(s.vk) < 0.002 && Math.abs(s.u) < 0.2
      bingkai = diam ? 0 : requestAnimationFrame(langkah)
    }
    const jalan = () => {
      if (!bingkai) { lalu = performance.now(); bingkai = requestAnimationFrame(langkah) }
    }
    const posisi = (e) => {
      const r = akar.current.getBoundingClientRect()
      return { x: e.clientX - (r.left + r.width / 2), y: Math.max(e.clientY - r.top, 40) }
    }
    const tekan = (e) => {
      if (e.button) return
      const { x, y } = posisi(e)
      el.setPointerCapture(e.pointerId)
      pegang = { a: s.a, u: s.u, sudut: Math.atan2(-x, y) - s.a, jarak: Math.hypot(x, y) - s.u }
      jalan()
    }
    const geser = (e) => {
      if (!pegang) return
      const { x, y } = posisi(e)
      pegang.a = jepit(Math.atan2(-x, y) - pegang.sudut, -1.1, 1.1)
      pegang.u = jepit(Math.hypot(x, y) - pegang.jarak, -60, 110)
    }
    const lepas = () => { pegang = null }

    el.addEventListener('pointerdown', tekan)
    el.addEventListener('pointermove', geser)
    el.addEventListener('pointerup', lepas)
    el.addEventListener('pointercancel', lepas)
    jalan()
    return () => {
      cancelAnimationFrame(bingkai)
      el.removeEventListener('pointerdown', tekan)
      el.removeEventListener('pointermove', geser)
      el.removeEventListener('pointerup', lepas)
      el.removeEventListener('pointercancel', lepas)
    }
  }, [])

  return (
    <div className="gantungan" ref={akar}>
      <div className="tali" ref={tali} aria-hidden="true"><span>ALFAN ZUHDI /// ALFAN ZUHDI</span></div>
      <div className="kartu-id" ref={kartu}>
        <i className="kait" aria-hidden="true" />
        <div className="kartu-isi">
          <img src={foto} alt="Foto Alfan Zuhdi Assyura" draggable="false" />
          <b aria-hidden="true">ALFAN<br />ZUHDI</b>
          <ul aria-hidden="true">
            {[siLaravel, siPhp, siPython, siReact].map((l) => <li key={l.slug}><Logo logo={l} polos /></li>)}
          </ul>
          <p aria-hidden="true"><strong>SYSTEM</strong><em>& DATA</em></p>
          <small aria-hidden="true">Portofolio | Alfan</small>
        </div>
      </div>
    </div>
  )
}
