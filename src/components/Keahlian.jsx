import { CodeXml } from 'lucide-react'
import { keahlian } from '../data'
import Logo from './Logo'

// Jalur sirkuit dari tiap kartu ke chip di tengah (koordinat viewBox 1000 x 564)
const jalur = [
  ...[[42, 250, 415], [162, 266, 392], [282, 282, 392], [402, 298, 392], [522, 314, 415]]
    .map(([y, ke, x]) => `M360 ${y}H${x}V${ke}H436`),
  ...[[102, 258, 585], [222, 274, 608], [342, 290, 608], [462, 306, 585]]
    .map(([y, ke, x]) => `M640 ${y}H${x}V${ke}H564`),
]

const Kolom = ({ isi, sisi }) => (
  <ul className={sisi}>
    {isi.map(({ nama, isi: ket, logo, ikon: Ikon }) => (
      <li key={nama} className="kaca">
        <span className="ikon">{logo ? <Logo logo={logo} /> : <Ikon />}</span>
        <div><h3>{nama}</h3><p>{ket}</p></div>
      </li>
    ))}
  </ul>
)

export default function Keahlian() {
  return (
    <div className="sirkuit">
      <svg viewBox="0 0 1000 564" preserveAspectRatio="none" aria-hidden="true">
        {jalur.map((d) => <path key={d} d={d} />)}
        {jalur.map((d, i) => <path key={d} d={d} pathLength="1" className="arus" style={{ animationDelay: `${i * -0.45}s` }} />)}
      </svg>
      <Kolom isi={keahlian.kiri} sisi="kiri" />
      <div className="chip" aria-hidden="true"><CodeXml /><span>TECH<br />STACK</span></div>
      <Kolom isi={keahlian.kanan} sisi="kanan" />
    </div>
  )
}
