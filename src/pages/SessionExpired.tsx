import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './styles/SessionExpired.css'

export default function SessionExpired() {
  const navigate = useNavigate()

  // Auto redirect to login after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login', { replace: true })
    }, 10000)

    return () => clearTimeout(timer)
  }, [navigate])

  const handleLoginNow = () => {
    navigate('/login', { replace: true })
  }

  return (
    <div className="session-expired-container">
      {/* Animated Background */}
      <div className="session-background bg-gradient-primary">
        {/* Floating Shapes */}
        <div className="session-shape session-shape-1 animate-float"></div>
        <div className="session-shape session-shape-2 animate-pulse"></div>
        <div className="session-shape session-shape-3 animate-float"></div>
      </div>

      <div className="container-fluid px-0 session-content">
        <div className="inner-padding">
          <div className="row min-vh-100 align-items-center justify-content-center">
            <div className="col-md-8 col-lg-6 col-xl-5">
              <div className="animate-scale-in session-card">
                <div className="session-card-content shadow-xl">
                  {/* Warning Icon */}
                  <div className="session-icon-container">
                    <div className="session-warning-icon">
                      <i className="bi bi-clock-history"></i>
                    </div>
                  </div>

                  {/* Header */}
                  <div className="session-header">
                    <h2 className="session-title">Session Expired</h2>
                    <p className="session-subtitle">
                      Your session has expired due to inactivity
                    </p>
                  </div>

                  {/* Message */}
                  <div className="session-message">
                    <p>
                      For your security, we've logged you out after a period of inactivity. 
                      Please sign in again to continue using InfluenceTie.
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="session-actions">
                    <button
                      onClick={handleLoginNow}
                      className="btn btn-primary session-btn-primary"
                    >
                      <i className="bi bi-box-arrow-in-right me-2"></i>
                      Sign In Again
                    </button>
                    
                    <Link 
                      to="/" 
                      className="btn btn-outline-secondary session-btn-secondary"
                    >
                      <i className="bi bi-house me-2"></i>
                      Go to Homepage
                    </Link>
                  </div>

                  {/* Auto redirect info */}
                  <div className="session-auto-redirect">
                    <small className="text-muted">
                      <i className="bi bi-clock me-1"></i>
                      Redirecting to login in 10 seconds...
                    </small>
                  </div>

                  {/* Security Note */}
                  <div className="session-security-note">
                    <div className="security-icon">
                      <i className="bi bi-shield-check"></i>
                    </div>
                    <small>
                      This is a security measure to protect your account from unauthorized access.
                    </small>
                  </div>

                  {/* Decorative Elements */}
                  <div className="session-decoration-1">
                    <div className="session-decoration-circle-1"></div>
                  </div>
                  <div className="session-decoration-2">
                    <div className="session-decoration-circle-2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
