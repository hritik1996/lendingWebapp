import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import logo from '../../assets/image/logo-withoutname.png'
import './Sidebar.css'

interface SidebarItem {
  id: string
  label: string
  icon: string
  path: string
  roles?: string[]
  badge?: string
}

const sidebarItems: SidebarItem[] = [
  // Influencer-only navigation (clean & minimal)
  {
    id: 'search',
    label: 'Search',
    icon: 'bi-search',
    path: '/dashboard/search',
    roles: ['INFLUENCER']
  },
  {
    id: 'proposals',
    label: 'My Proposals',
    icon: 'bi-file-text',
    path: '/dashboard/proposals',
    roles: ['INFLUENCER']
  },
  {
    id: 'inbox',
    label: 'Inbox',
    icon: 'bi-envelope',
    path: '/dashboard/inbox',
    roles: ['INFLUENCER']
  },
  {
    id: 'payments',
    label: 'Payments',
    icon: 'bi-credit-card',
    path: '/dashboard/payments',
    roles: ['INFLUENCER']
  },
  
  // Brand navigation (full options)
  {
    id: 'search-brand',
    label: 'Search',
    icon: 'bi-search',
    path: '/dashboard/search',
    roles: ['BRAND']
  },
  {
    id: 'campaigns',
    label: 'Campaigns',
    icon: 'bi-megaphone',
    path: '/dashboard/campaigns',
    roles: ['BRAND']
  },
  {
    id: 'inbox-brand',
    label: 'Inbox',
    icon: 'bi-envelope',
    path: '/dashboard/inbox',
    roles: ['BRAND']
  },
  {
    id: 'sent',
    label: 'Sent Emails',
    icon: 'bi-send',
    path: '/dashboard/sent',
    roles: ['BRAND']
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: 'bi-bar-chart',
    path: '/dashboard/analytics',
    roles: ['BRAND']
  },
  {
    id: 'media',
    label: 'Media',
    icon: 'bi-camera-video',
    path: '/dashboard/media',
    roles: ['BRAND']
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    icon: 'bi-eye',
    path: '/dashboard/monitoring',
    roles: ['BRAND']
  },
  {
    id: 'payments-brand',
    label: 'Payments',
    icon: 'bi-credit-card',
    path: '/dashboard/payments',
    roles: ['BRAND']
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: 'bi-file-bar-graph',
    path: '/dashboard/reports',
    roles: ['BRAND']
  },
  {
    id: 'profile',
    label: 'My Profile',
    icon: 'bi-person',
    path: '/dashboard/profile',
  }
]

interface SidebarProps {
  isCollapsed?: boolean
  onToggle?: () => void
}

export default function Sidebar({ isCollapsed = false, onToggle }: SidebarProps) {
  const location = useLocation()
  const { user, logout } = useAuth()
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const filteredItems = sidebarItems.filter(item => {
    if (!item.roles) return true
    return item.roles.includes(user?.role || '')
  })

  const handleConfirmLogout = async () => {
    try {
      setIsLoggingOut(true)
      await logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setIsLoggingOut(false)
      setShowLogoutConfirm(false)
    }
  }

  const handleCancelLogout = () => {
    setShowLogoutConfirm(false)
  }

  return (
    <div className={`dashboard-sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      {/* Logo Section */}
      <div className="sidebar-header">
        <Link to="/dashboard" className="sidebar-logo">
          <img src={logo} alt="InfluenceTie" className="logo-img" />
          {!isCollapsed && <span className="logo-text">InfluenceTie</span>}
        </Link>
        
        {/* Desktop Toggle Button */}
        <button 
          className="sidebar-toggle-desktop d-none d-lg-block"
          onClick={onToggle}
          aria-label="Toggle sidebar"
        >
          <i className={`bi bi-${isCollapsed ? 'chevron-right' : 'chevron-left'}`}></i>
        </button>

        {/* Mobile Close Button */}
        <button 
          className="sidebar-toggle d-lg-none"
          onClick={onToggle}
          aria-label="Close sidebar"
        >
          <i className="bi bi-x-lg"></i>
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="sidebar-nav">
        <ul className="nav-list">
          {filteredItems.map((item) => {
            const isActive = location.pathname === item.path || 
                           location.pathname.startsWith(item.path + '/')
            
            return (
              <li key={item.id} className="nav-item">
                <Link
                  to={item.path}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  title={isCollapsed ? item.label : undefined}
                >
                  <i className={`nav-icon ${item.icon}`}></i>
                  {!isCollapsed && (
                    <>
                      <span className="nav-label">{item.label}</span>
                      {item.badge && (
                        <span className="nav-badge">{item.badge}</span>
                      )}
                    </>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* User Profile Section */}
      <div className="sidebar-footer">
      
          <div className="sidebar-actions">
            <Link to="/dashboard/settings" className="action-link">
              <i className="bi bi-gear nav-icon"></i>
              {!isCollapsed && (<span>Settings</span>)}
            </Link>
            <button className="action-link logout-btn" onClick={logout}>
              <i className="bi bi-box-arrow-right nav-icon"></i>
              {!isCollapsed && (<span>Logout</span>)}
            </button>
          </div>
      
        <div className={`user-profile ${isCollapsed ? 'collapsed-user-profile' : ''}`}>
          <div className="user-avatar">
            <i className="bi bi-person-circle"></i>
          </div>
          {!isCollapsed && (
            <div className="user-info">
              <div className="user-name">{(() => {
                const firstName = user?.firstName?.trim()
                const lastName = user?.lastName?.trim()
                const email = user?.email?.trim()
                
                if (firstName || lastName) {
                  return `${firstName || ''} ${lastName || ''}`.trim()
                }
                if (email) {
                  return email.split('@')[0]
                }
                if (user?.email) {
                  return user.email
                }
                return 'User'
              })()}</div>
              <div className="user-role">{user?.role}</div>
            </div>
          )}
        </div>
        
       
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="sidebar-logout-modal-overlay" onClick={handleCancelLogout}>
          <div className="sidebar-logout-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sidebar-logout-modal-header">
              <div className="sidebar-logout-modal-icon">
                <i className="bi bi-box-arrow-right"></i>
              </div>
              <h3 className="sidebar-logout-modal-title">Confirm Logout</h3>
              <p className="sidebar-logout-modal-subtitle">
                Are you sure you want to log out of your InfluenceTie account?
              </p>
            </div>

            <div className="sidebar-logout-modal-body">
              <p>You will be redirected to the logout page and will need to sign in again to access your dashboard.</p>
            </div>

            <div className="sidebar-logout-modal-actions">
              <button 
                className="btn btn-outline-secondary sidebar-logout-cancel"
                onClick={handleCancelLogout}
                disabled={isLoggingOut}
              >
                Cancel
              </button>
              <button 
                className="btn btn-danger sidebar-logout-confirm"
                onClick={handleConfirmLogout}
                disabled={isLoggingOut}
              >
                {isLoggingOut ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Logging out...
                  </>
                ) : (
                  <>
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Yes, Logout
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
