import './PageSectionHeader.css'

interface PageSectionHeaderProps {
  title: string
  subtitle?: string
  badge?: string
  actions?: React.ReactNode
  icon?: string
}

export default function PageSectionHeader({ title, subtitle, badge, actions, icon }: PageSectionHeaderProps) {
  return (
    <div className="psh-container">
      <div className="psh-left">
        {icon && (
          <div className="psh-icon">
            <i className={icon}></i>
          </div>
        )}
        <div className="psh-text">
          <div className="psh-title-row">
            <h1 className="psh-title">{title}</h1>
            {badge && <span className="psh-badge">{badge}</span>}
          </div>
          {subtitle && <p className="psh-subtitle">{subtitle}</p>}
        </div>
      </div>
      {actions && <div className="psh-actions">{actions}</div>}
    </div>
  )
}


