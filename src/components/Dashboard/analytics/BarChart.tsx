import { useMemo } from 'react'

export interface Series {
  key: string
  colorClass: string
  values: number[]
}

interface BarChartProps {
  series: Series[]
  labels: string[]
  maxHint?: number // if provided, use this as 100%
}

export default function BarChart({ series, labels, maxHint }: BarChartProps) {
  const maxValue = useMemo(() => {
    if (typeof maxHint === 'number' && maxHint > 0) return maxHint
    let max = 0
    for (const s of series) {
      for (const v of s.values) max = Math.max(max, v)
    }
    // avoid divide by zero
    return max || 1
  }, [series, maxHint])

  return (
    <div className="chart-container">
      <div className="chart-bars" role="img" aria-label="bar chart">
        {labels.map((_, i) => (
          <div className="bar-group" key={i}>
            {series.map(s => (
              <div
                key={s.key}
                className={`bar ${s.colorClass}`}
                style={{ height: `${Math.round((s.values[i] / maxValue) * 100)}%` }}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="chart-labels">
        {labels.map((l, i) => (
          <span key={i}>{l}</span>
        ))}
      </div>
    </div>
  )
}


