import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import './styles/ForgotPassword.css'

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>

export default function ForgotPassword() {
  const [isLoading, setIsLoading] = useState(false)
  const [isEmailSent, setIsEmailSent] = useState(false)
  const [userEmail, setUserEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  
  const { register, handleSubmit, formState: { errors } } = useForm<ForgotPasswordForm>()

  const onSubmit = async (data: ForgotPasswordForm) => {
    setIsLoading(true)
    setError(null)
    
    try {
      // Mock API call - replace with actual password reset API
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Simulate API response
      const mockResponse = { success: true }
      
      if (mockResponse.success) {
        setUserEmail(data.email)
        setIsEmailSent(true)
      } else {
        setError('No account found with this email address')
      }
    } catch (error) {
      console.error('Password reset failed:', error)
      setError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendEmail = async () => {
    setIsLoading(true)
    try {
      // Mock resend API call
      await new Promise(resolve => setTimeout(resolve, 1000))
    } catch (error) {
      console.error('Resend failed:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isEmailSent) {
    return <EmailSentConfirmation email={userEmail} onResend={handleResendEmail} isLoading={isLoading} />
  }

  return (
    <div className="forgot-password-container">
      {/* Animated Background - Same as Login */}
      <div className="forgot-password-background bg-gradient-primary">
        {/* Floating Shapes */}
        <div className="forgot-password-shape forgot-password-shape-1 animate-float"></div>
        <div className="forgot-password-shape forgot-password-shape-2 animate-float"></div>
        <div className="forgot-password-shape forgot-password-shape-3 animate-pulse"></div>
      </div>

      <div className="container-fluid px-0 forgot-password-content">
        <div className="inner-padding">
          <div className="row min-vh-100 align-items-center justify-content-center mb-5 mt-5">
            {/* Left Side - Branding (Same as Login) */}
            <div className="col-lg-6 d-none d-lg-block">
              <div className="forgot-password-branding">
                <div className="animate-fade-in-up">
                  <Link to="/" className="forgot-password-brand-link">
                    {/* Logo space - same as login */}
                  </Link>
                  
                  <h1 className="display-4 fw-bold mb-4 forgot-password-main-title">
                    Don't worry, we've got you
                    <span className="d-block forgot-password-subtitle">covered!</span>
                  </h1>
                  
                  <p className="lead mb-5 forgot-password-description">
                    Password recovery is quick and secure. We'll send you a reset link to get you back into your account in no time.
                  </p>

                  {/* Security Features */}
                  <div className="row g-4 mb-5">
                    <div className="col-6">
                      <div className="forgot-password-trust-indicator">
                        <div className="forgot-password-trust-icon">
                          <i className="bi bi-shield-lock text-white"></i>
                        </div>
                        <div>
                          <h6 className="forgot-password-trust-title">Secure Reset</h6>
                          <small className="forgot-password-trust-subtitle">Encrypted email links</small>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="forgot-password-trust-indicator">
                        <div className="forgot-password-trust-icon">
                          <i className="bi bi-clock-history text-white"></i>
                        </div>
                        <div>
                          <h6 className="forgot-password-trust-title">Quick Process</h6>
                          <small className="forgot-password-trust-subtitle">Reset in minutes</small>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Help Stats */}
                  <div className="forgot-password-stats">
                    <div className="row text-center">
                      <div className="col-4">
                        <h4 className="fw-bold mb-1">99.9%</h4>
                        <small className="forgot-password-trust-subtitle">Success Rate</small>
                      </div>
                      <div className="col-4">
                        <h4 className="fw-bold mb-1">&lt;2min</h4>
                        <small className="forgot-password-trust-subtitle">Average Time</small>
                      </div>
                      <div className="col-4">
                        <h4 className="fw-bold mb-1">24/7</h4>
                        <small className="forgot-password-trust-subtitle">Support</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Forgot Password Form (Same structure as Login) */}
            <div className="col-lg-6">
              <div className="d-flex justify-content-center">
                <div className="animate-slide-in-right forgot-password-form-container">
                  <div className="forgot-password-form-card shadow-xl">

                    {/* Form Header - Same as Login */}
                    <div className="forgot-password-form-header">
                      <div className="forgot-password-form-icon">
                        <i className="bi bi-key-fill fs-2"></i>
                      </div>
                      <h2 className="forgot-password-form-title">Forgot Your Password?</h2>
                      <p className="forgot-password-form-subtitle">
                        Enter your registered email address and we'll send you a password reset link.
                      </p>
                    </div>

                    {/* Error Message */}
                    {error && (
                      <div className="alert alert-danger d-flex align-items-center mb-4" role="alert">
                        <i className="bi bi-exclamation-triangle-fill me-2"></i>
                        <div>{error}</div>
                      </div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="needs-validation" noValidate>
                      {/* Email Field - EXACT MATCH with Login */}
                      <div className="forgot-password-field">
                        <label htmlFor="email" className="form-label forgot-password-label">Email Address</label>
                        <div className="forgot-password-input-container">
                          <input
                            id="email"
                            type="email"
                            className={`forgot-password-input ${errors.email ? 'is-invalid' : ''}`}
                            placeholder="Enter your email address"
                            aria-invalid={errors.email ? 'true' : 'false'}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                            {...register('email', { required: true })}
                          />
                          <i className="bi bi-envelope forgot-password-input-icon"></i>
                          {errors.email && (
                            <div id="email-error" className="invalid-feedback" role="alert">{errors.email.message}</div>
                          )}
                        </div>
                      </div>

                      {/* Send Reset Link Button - Same styling as Login */}
                      <button
                        type="submit"
                        className="btns-primary btns-hover w-100 rounded-4 shadow-soft hover-lift mb-3"
                        disabled={isLoading}
                        aria-label="Send password reset link"
                      >
                        {isLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                            Sending Reset Link...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-send me-2" aria-hidden="true"></i>
                            Send Reset Link
                          </>
                        )}
                      </button>

                      {/* Divider - Same as Login */}
                      <div className="forgot-password-divider">
                        <hr />
                        <span className="forgot-password-divider-text">or</span>
                      </div>

                      {/* Back to Sign In - Same styling as Login secondary button */}
                      <Link 
                        to="/login" 
                        className="btn btn-outline-primary btn-lg w-100 rounded-4 hover-lift forgot-password-btn-secondary"
                        aria-label="Go back to sign in page"
                      >
                        <i className="bi bi-arrow-left me-2" aria-hidden="true"></i>
                        Back to Sign In
                      </Link>
                    </form>

                    {/* Help Text - Same styling as Login */}
                    <div className="forgot-password-help">
                      <div className="forgot-password-help-box">
                        <i className="bi bi-info-circle text-info me-2" aria-hidden="true"></i>
                        <small className="forgot-password-help-text">
                          Can't access your email? <Link to="/contact" className="forgot-password-help-link">Contact Support</Link>
                        </small>
                      </div>
                    </div>

                    {/* Decorative Elements - Same as Login */}
                    <div className="forgot-password-decoration-1">
                      <div className="forgot-password-decoration-circle-1"></div>
                    </div>
                    <div className="forgot-password-decoration-2">
                      <div className="forgot-password-decoration-circle-2"></div>
                    </div>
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

function EmailSentConfirmation({ 
  email, 
  onResend, 
  isLoading 
}: { 
  email: string
  onResend: () => void
  isLoading: boolean 
}) {
  return (
    <div className="forgot-password-container">
      {/* Animated Background - Same as Login */}
      <div className="forgot-password-background bg-gradient-primary">
        {/* Floating Shapes */}
        <div className="forgot-password-shape forgot-password-shape-1 animate-float"></div>
        <div className="forgot-password-shape forgot-password-shape-2 animate-pulse"></div>
      </div>

      <div className="container-fluid px-0 forgot-password-content">
        <div className="inner-padding">
          <div className="row min-vh-100 align-items-center justify-content-center mb-5 mt-5">
            {/* Left Side - Success Branding */}
            <div className="col-lg-6 d-none d-lg-block">
              <div className="forgot-password-branding">
                <div className="animate-fade-in-up">
                  <Link to="/" className="forgot-password-brand-link">
                    {/* Logo space */}
                  </Link>
                  
                  <h1 className="display-4 fw-bold mb-4 forgot-password-main-title">
                    Check your email and
                    <span className="d-block forgot-password-subtitle">reset your password!</span>
                  </h1>
                  
                  <p className="lead mb-5 forgot-password-description">
                    We've sent you a secure password reset link. Follow the instructions in your email to create a new password.
                  </p>

                  {/* Success Features */}
                  <div className="row g-4 mb-5">
                    <div className="col-6">
                      <div className="forgot-password-trust-indicator">
                        <div className="forgot-password-trust-icon">
                          <i className="bi bi-envelope-check text-white"></i>
                        </div>
                        <div>
                          <h6 className="forgot-password-trust-title">Email Sent</h6>
                          <small className="forgot-password-trust-subtitle">Check your inbox</small>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="forgot-password-trust-indicator">
                        <div className="forgot-password-trust-icon">
                          <i className="bi bi-clock text-white"></i>
                        </div>
                        <div>
                          <h6 className="forgot-password-trust-title">15 Minutes</h6>
                          <small className="forgot-password-trust-subtitle">Link expires</small>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Next Steps */}
                  <div className="forgot-password-stats">
                    <div className="row text-center">
                      <div className="col-4">
                        <h4 className="fw-bold mb-1">1</h4>
                        <small className="forgot-password-trust-subtitle">Check Email</small>
                      </div>
                      <div className="col-4">
                        <h4 className="fw-bold mb-1">2</h4>
                        <small className="forgot-password-trust-subtitle">Click Link</small>
                      </div>
                      <div className="col-4">
                        <h4 className="fw-bold mb-1">3</h4>
                        <small className="forgot-password-trust-subtitle">New Password</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Success Form */}
            <div className="col-lg-6">
              <div className="d-flex justify-content-center">
                <div className="animate-scale-in forgot-password-form-container">
                  <div className="forgot-password-form-card shadow-xl">
                    {/* Success Header */}
                    <div className="forgot-password-form-header">
                      <div className="forgot-password-success-icon">
                        <i className="bi bi-envelope-check-fill fs-2"></i>
                      </div>
                      <h2 className="forgot-password-form-title">Check Your Email</h2>
                      <p className="forgot-password-form-subtitle">
                        We've sent a password reset link to:
                      </p>
                      <div className="forgot-password-email-display">
                        <strong>{email}</strong>
                      </div>
                    </div>

                    {/* Instructions */}
                    <div className="forgot-password-instructions">
                      <div className="alert alert-info d-flex align-items-start">
                        <i className="bi bi-info-circle me-2 mt-1" aria-hidden="true"></i>
                        <div>
                          <strong>Next Steps:</strong>
                          <ol className="mb-0 mt-2 ps-3">
                            <li>Check your email inbox</li>
                            <li>Click the reset link (expires in 15 minutes)</li>
                            <li>Create your new password</li>
                          </ol>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="forgot-password-actions">
                      <button
                        onClick={onResend}
                        className="btn btn-outline-primary btn-lg w-100 rounded-4 hover-lift mb-3"
                        disabled={isLoading}
                        aria-label="Resend password reset email"
                      >
                        {isLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                            Resending...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-arrow-clockwise me-2" aria-hidden="true"></i>
                            Resend Email
                          </>
                        )}
                      </button>

                    </div>

                    {/* Help */}
                    <div className="forgot-password-help">
                      <small className="forgot-password-help-text">
                        Didn't receive the email? Check your spam folder or{' '}
                        <Link to="/contact" className="forgot-password-help-link">contact support</Link>
                      </small>
                    </div>

                    {/* Decorative Elements */}
                    <div className="forgot-password-decoration-1">
                      <div className="forgot-password-decoration-circle-1"></div>
                    </div>
                    <div className="forgot-password-decoration-2">
                      <div className="forgot-password-decoration-circle-2"></div>
                    </div>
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