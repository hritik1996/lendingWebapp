import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './styles/LogoutSuccess.css'

export default function LogoutSuccess() {
  // Auto redirect to homepage after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = 'https://www.influencetie.com/'
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  const handleRedirectNow = () => {
    window.location.href = 'https://www.influencetie.com/'
  }

  return (
    <div className="logout-success-container">
      {/* Animated Background */}
      <div className="logout-background bg-gradient-primary">
        {/* Floating Shapes */}
        <div className="logout-shape logout-shape-1 animate-float"></div>
        <div className="logout-shape logout-shape-2 animate-pulse"></div>
        <div className="logout-shape logout-shape-3 animate-float"></div>
      </div>

      <div className="container-fluid px-0 logout-content">
        <div className="inner-padding">
          <div className="row min-vh-100 align-items-center justify-content-center">
            <div className="col-md-8 col-lg-6 col-xl-5">
              <div className="animate-scale-in logout-card">
                <div className="logout-card-content shadow-xl">
                  {/* Success Icon */}
                  <div className="logout-icon-container">
                    <div className="logout-success-icon">
                      <i className="bi bi-check-circle-fill"></i>
                    </div>
                  </div>

                  {/* Header */}
                  <div className="logout-header">
                    <h2 className="logout-title">Successfully Logged Out</h2>
                    <p className="logout-subtitle">
                      You have been securely logged out of your InfluenceTie account
                    </p>
                  </div>

                  {/* Message */}
                  <div className="logout-message">
                    <p>
                      Thank you for using InfluenceTie! Your session has been ended and all 
                      your data is secure. We hope to see you back soon.
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="logout-actions">
                    <button
                      onClick={handleRedirectNow}
                      className="btn btn-primary logout-btn-primary"
                    >
                      <i className="bi bi-house me-2"></i>
                      Go to Homepage
                    </button>
                    
                    <Link 
                      to="/login" 
                      className="btn btn-outline-secondary logout-btn-secondary"
                    >
                      <i className="bi bi-box-arrow-in-right me-2"></i>
                      Sign In Again
                    </Link>
                  </div>

                  {/* Auto redirect info */}
                  <div className="logout-auto-redirect">
                    <small className="text-muted">
                      <i className="bi bi-clock me-1"></i>
                      Redirecting to homepage in 5 seconds...
                    </small>
                  </div>

                  {/* Decorative Elements */}
                  <div className="logout-decoration-1">
                    <div className="logout-decoration-circle-1"></div>
                  </div>
                  <div className="logout-decoration-2">
                    <div className="logout-decoration-circle-2"></div>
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
