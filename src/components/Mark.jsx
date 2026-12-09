export default function Mark({ size = 22 }) {
  return (
    <svg
      className="mark"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M12 3.75v16.5M3.75 12h16.5" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  )
}
