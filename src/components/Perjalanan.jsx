// Kartu berselang-seling dengan panah. Tidak tampil selama datanya kosong.
export default function Perjalanan({ judul, sorot, data }) {
  if (!data.length) return null
  return (
    <div className="panel perjalanan muncul">
      <h2>{judul} <em>{sorot}</em></h2>
      <ol className="jejak">
        {data.map((r) => (
          <li key={r.waktu + r.judul}>
            <article className="kaca">
              <span className="mono">{r.waktu}</span>
              <h3>{r.judul}</h3>
              <p>{r.tempat}</p>
              {r.isi && <p>{r.isi}</p>}
            </article>
            <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 6C90 6 170 20 184 92M168 78 184 94 196 74" />
            </svg>
          </li>
        ))}
      </ol>
    </div>
  )
}
