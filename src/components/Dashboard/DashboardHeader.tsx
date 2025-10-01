import { } from 'react'
import { useAuth } from '../../context/AuthContext'
import UserMenu from './UserMenu'
import './DashboardHeader.css'

interface DashboardHeaderProps {
  title: string
  subtitle?: string
  rightContent?: React.ReactNode
  onSidebarToggle?: () => void
}

export default function DashboardHeader({ 
  title, 
  subtitle, 
  rightContent,
  onSidebarToggle 
}: DashboardHeaderProps) {
  useAuth()

  // logout moved into UserMenu component to keep concerns isolated

  return (
    <header className="dashboard-header">
      <div className="header-left">
        {/* Mobile Sidebar Toggle */}
        <button 
          className="mobile-sidebar-toggle d-lg-none"
          onClick={onSidebarToggle}
          aria-label="Toggle sidebar"
        >
          <i className="bi bi-list"></i>
        </button>
        
        <div className="header-title-section">
          <h1 className="header-title">{title}</h1>
          {subtitle && <p className="header-subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="header-right">
        {rightContent}
        
        {/* Notifications */}
        <button className="header-btn notification-btn">
          <i className="bi bi-bell"></i>
          <span className="notification-badge">3</span>
        </button>

        {/* User Menu */}
        <UserMenu />
      </div>
    </header>
  )
}
