interface MetricChipProps {
  label: string
  value: string | number
}

export default function MetricChip({ label, value }: MetricChipProps) {
  return (
    <div className="metric-chip" role="group" aria-label={label}>
      <span className="metric-chip-label">{label}</span>
      <span className="metric-chip-value">{value}</span>
    </div>
  )
}


