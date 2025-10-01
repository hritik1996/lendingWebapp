import type { PropsWithChildren } from 'react'

interface CardFrameProps extends PropsWithChildren {
  title: string
  controls?: React.ReactNode
}

export default function CardFrame({ title, controls, children }: CardFrameProps) {
  return (
    <div className="analytics-card">
      <div className="card-header">
        <h3>{title}</h3>
        <div className="header-controls">{controls}</div>
      </div>
      {children}
    </div>
  )
}


