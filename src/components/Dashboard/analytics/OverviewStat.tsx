type Variant = 'reach' | 'engagement' | 'campaigns' | 'earnings'

export interface OverviewStatProps {
  iconClass: string
  label: string
  value: string | number
  growthPercent?: number
  variant?: Variant
}

export default function OverviewStat({ iconClass, label, value, growthPercent, variant = 'reach' }: OverviewStatProps) {
  const growthPositive = typeof growthPercent === 'number' ? growthPercent >= 0 : undefined

  return (
    <div className="overview-card" role="listitem">
      <div className={`overview-icon ${variant}`} aria-hidden="true">
        <i className={iconClass}></i>
      </div>
      <div className="overview-content">
        <div className="overview-value">{value}</div>
        <div className="overview-label">{label}</div>
        {typeof growthPercent === 'number' && (
          <div className={`overview-growth ${growthPositive ? 'growth-positive' : 'growth-negative'}`}>
            <span className="growth-icon">{growthPositive ? '▲' : '▼'}</span>
            {growthPositive ? '+' : ''}{growthPercent}% from last period
          </div>
        )}
      </div>
    </div>
  )
}


