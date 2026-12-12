import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
}

export default function Card({ children, className = '' }: Props) {
  return (
    <div className={`bg-warm border border-line rounded-3xl p-5 ${className}`}>
      {children}
    </div>
  )
}