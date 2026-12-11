export default function ShareButton({ text }: { text: string }) {
  const message = `${text}\n\n${window.location.origin}`

  return (
    <a
      href={`https://wa.me/?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noreferrer"
      className="inline-block m-2 px-4 py-2 rounded-full border border-forest text-forest"
    >
      مشاركة واتساب
    </a>
  )
}