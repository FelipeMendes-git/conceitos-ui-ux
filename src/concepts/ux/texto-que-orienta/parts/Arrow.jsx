/* A seta das placas. Desenho nosso, só para os olhos. */
export default function Arrow({ className }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <path d="M16 3h8v19l7-7h7v5L20 38 2 20v-5h7l7 7z" fill="currentColor" />
    </svg>
  )
}
