export default function Logo({ logo, polos }) {
  return (
    <svg className="logo" viewBox="0 0 24 24" aria-hidden="true" fill={polos ? 'currentColor' : `#${logo.hex}`}>
      <path d={logo.path} />
    </svg>
  )
}
