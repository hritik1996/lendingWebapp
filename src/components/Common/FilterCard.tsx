import { useState } from 'react'
import './FilterCard.css'

interface FilterOption {
  id: string
  label: string
  value: string | number
  count?: number
}

interface FilterCardProps {
  title: string
  type: 'select' | 'multiselect' | 'range' | 'search'
  options?: FilterOption[]
  value?: any
  onChange: (value: any) => void
  placeholder?: string
  min?: number
  max?: number
  step?: number
  suffix?: string
  isCollapsed?: boolean
}

export default function FilterCard({
  title,
  type,
  options = [],
  value,
  onChange,
  placeholder,
  min,
  max,
  step = 1,
  suffix,
  isCollapsed = false
}: FilterCardProps) {
  const [collapsed, setCollapsed] = useState(isCollapsed)

  const renderFilterContent = () => {
    switch (type) {
      case 'select':
        return (
          <select
            className="filter-select"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
          >
            <option value="">{placeholder || 'Select...'}</option>
            {options.map((option) => (
              <option key={option.id} value={option.value}>
                {option.label} {option.count && `(${option.count})`}
              </option>
            ))}
          </select>
        )

      case 'multiselect':
        return (
          <div className="filter-checkboxes">
            {options.map((option) => (
              <label key={option.id} className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={(value || []).includes(option.value)}
                  onChange={(e) => {
                    const currentValues = value || []
                    if (e.target.checked) {
                      onChange([...currentValues, option.value])
                    } else {
                      onChange(currentValues.filter((v: any) => v !== option.value))
                    }
                  }}
                />
                <span className="checkbox-label">
                  {option.label} {option.count && <span className="count">({option.count})</span>}
                </span>
              </label>
            ))}
          </div>
        )

      case 'range':
        return (
          <div className="filter-range">
            <div className="range-inputs">
              <input
                type="number"
                className="range-input"
                placeholder={`Min ${suffix || ''}`}
                value={value?.min || ''}
                min={min}
                max={max}
                step={step}
                onChange={(e) => onChange({ ...value, min: e.target.value })}
              />
              <span className="range-separator">to</span>
              <input
                type="number"
                className="range-input"
                placeholder={`Max ${suffix || ''}`}
                value={value?.max || ''}
                min={min}
                max={max}
                step={step}
                onChange={(e) => onChange({ ...value, max: e.target.value })}
              />
            </div>
          </div>
        )

      case 'search':
        return (
          <div className="filter-search">
            <input
              type="text"
              className="search-input"
              placeholder={placeholder || 'Search...'}
              value={value || ''}
              onChange={(e) => onChange(e.target.value)}
            />
            <i className="bi bi-search search-icon"></i>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="filter-card">
      <div 
        className="filter-header"
        onClick={() => setCollapsed(!collapsed)}
      >
        <h3 className="filter-title">{title}</h3>
        <i className={`bi bi-chevron-${collapsed ? 'down' : 'up'} filter-toggle`}></i>
      </div>
      
      {!collapsed && (
        <div className="filter-content">
          {renderFilterContent()}
        </div>
      )}
    </div>
  )
}
