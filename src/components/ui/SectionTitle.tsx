type Props = {
  title: string
  subtitle?: string
}

export default function SectionTitle({ title, subtitle }: Props) {
  return (
    <div className="mb-4">
      <h2 className="font-heading text-2xl font-bold text-forest">{title}</h2>
      <div className="w-12 h-1 bg-gold rounded-full mt-2" />
      {subtitle && <p className="text-muted mt-2">{subtitle}</p>}
    </div>
  )
}