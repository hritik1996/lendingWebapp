import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './UserMenu.css'

export default function UserMenu() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  // Compute display name
  const displayName = (() => {
    const firstName = user?.firstName?.trim()
    const lastName = user?.lastName?.trim()
    const email = user?.email?.trim()
    if (firstName || lastName) return `${firstName || ''} ${lastName || ''}`.trim()
    if (email) return email.split('@')[0]
    if (user?.email) return user.email
    return 'User'
  })()

  // Shorten user id for compact display
  const shortUserId = (() => {
    const id = user?.id
    if (!id || typeof id !== 'string') return ''
    if (id.length <= 8) return id
    return `${id.slice(0, 4)}…${id.slice(-4)}`
  })()

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true)
    setOpen(false)
  }

  const handleConfirmLogout = async () => {
    try {
      setIsLoggingOut(true)
      await logout()
    } catch (error) {
      console.error('Logout error:', error)
      // Even if logout fails, the AuthContext will handle the redirect
    } finally {
      setIsLoggingOut(false)
      setShowLogoutConfirm(false)
    }
  }

  const handleCancelLogout = () => {
    setShowLogoutConfirm(false)
  }

  // Close on outside click or escape
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!open) return
      const target = e.target as Node
      if (containerRef.current && !containerRef.current.contains(target)) {
        setOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="it-user-menu" ref={containerRef}>
      <button
        className="it-user-trigger"
        onClick={() => setOpen(!open)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <div className="it-user-avatar-sm">
          <i className="bi bi-person-fill"></i>
        </div>
        <div className="it-user-info d-none d-md-block">
          <div className="it-user-name" title={displayName}>{displayName}</div>
          <div className="it-user-meta" title={user?.id ?? ''}>
            {user?.role ?? ''}{shortUserId ? ` • ${shortUserId}` : ''}
          </div>
        </div>
        <i className={`bi bi-chevron-${open ? 'up' : 'down'} it-user-chevron`}></i>
      </button>

      {open && (
        <div className="it-user-dropdown" role="menu">
          <div className="it-dropdown-header">
            <div className="it-user-avatar">
              <i className="bi bi-person-circle"></i>
            </div>
            <div className="it-user-details">
              <div className="it-name" title={displayName}>{displayName}</div>
              <div className="it-email" title={user?.email ?? ''}>{user?.email ?? ''}</div>
              {user?.id && <div className="it-id">ID: {user.id}</div>}
              <div className="it-role-badge">{user?.role ?? ''}</div>
            </div>
          </div>

          <div className="it-divider"></div>

          <div className="it-menu">
            <Link to="/dashboard/profile" className="it-item">
              <i className="bi bi-person"></i>
              <span>My Profile</span>
            </Link>
            <Link to="/dashboard/settings" className="it-item">
              <i className="bi bi-gear"></i>
              <span>Settings</span>
            </Link>
            <Link to="/dashboard/billing" className="it-item">
              <i className="bi bi-credit-card"></i>
              <span>Billing</span>
            </Link>

            <div className="it-divider"></div>

            <button className="it-item it-logout" onClick={handleLogoutClick}>
              <i className="bi bi-box-arrow-right"></i>
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="it-logout-modal-overlay" onClick={handleCancelLogout}>
          <div className="it-logout-modal" onClick={(e) => e.stopPropagation()}>
            <div className="it-logout-modal-header">
              <div className="it-logout-modal-icon">
                <i className="bi bi-box-arrow-right"></i>
              </div>
              <h3 className="it-logout-modal-title">Confirm Logout</h3>
              <p className="it-logout-modal-subtitle">
                Are you sure you want to log out of your InfluenceTie account?
              </p>
            </div>

            <div className="it-logout-modal-body">
              <p>You will be redirected to the homepage and will need to sign in again to access your dashboard.</p>
            </div>

            <div className="it-logout-modal-actions">
              <button 
                className="btn btn-outline-secondary it-logout-cancel"
                onClick={handleCancelLogout}
                disabled={isLoggingOut}
              >
                Cancel
              </button>
              <button 
                className="btn btn-danger it-logout-confirm"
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


