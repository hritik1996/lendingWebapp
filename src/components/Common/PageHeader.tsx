import './PageHeader.css'

interface PageHeaderProps {
  title: string
  subtitle?: string
  children?: React.ReactNode
  actions?: React.ReactNode
}

export default function PageHeader({ title, subtitle, children, actions }: PageHeaderProps) {
  return (
    <div className="page-header">
      <div className="page-header-content">
        <div className="page-header-text">
          <h1 className="page-title">{title}</h1>
          {subtitle && <p className="page-subtitle">{subtitle}</p>}
          {children}
        </div>
        {actions && (
          <div className="page-header-actions">
            {actions}
          </div>
        )}
      </div>
    </div>
  )
}
