import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useAuth } from '../context/AuthContext'
import './styles/Register.css' // Use register styles for better compatibility

const otpSchema = z.object({
  otp: z.string().min(6, 'OTP must be 6 digits').max(6, 'OTP must be 6 digits'),
})

type OtpForm = z.infer<typeof otpSchema>

export default function VerifyEmail() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [resendLoading, setResendLoading] = useState(false)
  const [countdown, setCountdown] = useState(30)
  const [canResend, setCanResend] = useState(false)
  
  const { verifyOtp, resendOtp } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  
  const email = location.state?.email || ''
  const message = location.state?.message || 'Please check your email for verification code'
  
  // Debug logging
  useEffect(() => {
    console.log('VerifyEmail page loaded')
    console.log('Location state:', location.state)
    console.log('Email:', email)
  }, [location.state, email])
  
  const { register, handleSubmit, formState: { errors } } = useForm<OtpForm>()

  // Countdown timer for resend button
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    } else {
      setCanResend(true)
    }
  }, [countdown])

  const onSubmit = async (data: OtpForm) => {
    if (!email) {
      setError('Email not found. Please try registering again.')
      return
    }

    setIsLoading(true)
    setError(null)
    
    try {
      await verifyOtp(email, data.otp)
      
      // Navigate to dashboard or onboarding
      navigate('/dashboard')
    } catch (error: any) {
      console.error('OTP verification failed:', error)
      setError(error.message || 'Invalid OTP. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendOtp = async () => {
    if (!email || !canResend) return

    setResendLoading(true)
    setError(null)
    
    try {
      await resendOtp(email)
      setCountdown(30)
      setCanResend(false)
    } catch (error: any) {
      console.error('Resend OTP failed:', error)
      setError(error.message || 'Failed to resend OTP. Please try again.')
    } finally {
      setResendLoading(false)
    }
  }

  if (!email) {
    return (
      <div className="register-container">
        <div className="register-background bg-gradient-primary">
          <div className="register-shape register-shape-1 animate-float"></div>
          <div className="register-shape register-shape-2 animate-pulse"></div>
          <div className="register-shape register-shape-3 animate-float"></div>
        </div>
        <div className="container-fluid px-0 register-content">
          <div className="inner-padding">
            <div className="row min-vh-100 align-items-center justify-content-center">
              <div className="col-lg-6">
                <div className="d-flex justify-content-center">
                  <div className="register-form-container">
                    <div className="register-form-card shadow-xl text-center">
                      <div className="register-form-header">
                        <div className="register-form-icon">
                          <i className="bi bi-exclamation-triangle-fill text-warning fs-2"></i>
                        </div>
                        <h2 className="register-form-title">Email Required</h2>
                        <p className="register-form-subtitle text-muted">Please start the registration process again.</p>
                      </div>
                      <Link to="/register" className="btns-primary">
                        Go to Register
                      </Link>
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

  return (
    <div className="register-container">
      {/* Animated Background */}
      <div className="register-background bg-gradient-primary">
        <div className="register-shape register-shape-1 animate-float"></div>
        <div className="register-shape register-shape-2 animate-pulse"></div>
        <div className="register-shape register-shape-3 animate-float"></div>
      </div>

      <div className="container-fluid px-0 register-content">
        <div className="inner-padding">
          <div className="row min-vh-100 align-items-center justify-content-center">
            {/* Left Side - Branding */}
            <div className="col-lg-6 d-none d-lg-block">
              <div className="register-branding">
                <div className="animate-fade-in-up">
                  <Link to="/" className="register-brand-link">
                    <h2 className="register-brand-title">
                      InfluenceTie
                    </h2>
                  </Link>
                  
                  <h1 className="display-4 fw-bold mb-4 register-main-title">
                    Email Verification
                    <span className="d-block">Almost There!</span>
                  </h1>
                  
                  <p className="lead mb-5 register-description">
                    We've sent a verification code to your email. Enter it below to complete your registration.
                  </p>

                  {/* Trust Indicators */}
                  <div className="row g-4 mb-5">
                    <div className="col-6">
                      <div className="register-trust-indicator">
                        <div className="register-trust-icon">
                          <i className="bi bi-shield-check text-white"></i>
                        </div>
                        <div>
                          <div className="register-trust-title">Secure</div>
                          <div className="register-trust-subtitle">Verification</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="register-trust-indicator">
                        <div className="register-trust-icon">
                          <i className="bi bi-envelope-check text-white"></i>
                        </div>
                        <div>
                          <div className="register-trust-title">Email</div>
                          <div className="register-trust-subtitle">Protected</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Verification Form */}
            <div className="col-lg-6 mt-5 mb-4">
              <div className="d-flex justify-content-center">
                <div className="animate-slide-in-right register-form-container">
                  <div className="register-form-card shadow-xl">
                    {/* Decorative Elements */}
                    <div className="register-decoration-1">
                      <div className="register-decoration-circle-1"></div>
                    </div>
                    <div className="register-decoration-2">
                      <div className="register-decoration-circle-2"></div>
                    </div>

                    {/* Form Header */}
                    <div className="register-form-header">
                      <div className="register-form-icon">
                        <i className="bi bi-envelope-check-fill text-pink fs-2"></i>
                      </div>
                      <h2 className="register-form-title">Verify Your Email</h2>
                      <p className="register-form-subtitle">{message}</p>
                      <p className="text-muted mb-0">
                        We sent a verification code to <strong>{email}</strong>
                      </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="needs-validation" noValidate>
                      <div className="mb-3">
                        <label className="form-label fw-medium">
                          Verification Code
                        </label>
                        <input
                          type="text"
                          className={`form-control form-control-lg text-center ${errors.otp ? 'is-invalid' : ''}`}
                          placeholder="Enter 6-digit code"
                          maxLength={6}
                          {...register('otp')}
                          autoFocus
                        />
                        {errors.otp && (
                          <div className="invalid-feedback">{errors.otp.message}</div>
                        )}
                      </div>

                      {error && (
                        <div className="alert alert-danger mb-3" role="alert">
                          <i className="bi bi-exclamation-triangle-fill me-2"></i>
                          {error}
                        </div>
                      )}

                      <button
                        type="submit"
                        className="w-100 btns-primary mb-3"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" />
                            Verifying...
                          </>
                        ) : (
                          'Verify Email'
                        )}
                      </button>

                      <div className="text-center">
                        <span className="text-muted">Didn't receive the code? </span>
                        <button
                          type="button"
                          className="btn btn-link p-0 text-decoration-none text-pink"
                          onClick={handleResendOtp}
                          disabled={!canResend || resendLoading}
                        >
                          {resendLoading ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-1" />
                              Sending...
                            </>
                          ) : canResend ? (
                            'Resend Code'
                          ) : (
                            `Resend in ${countdown}s`
                          )}
                        </button>
                      </div>

                      <div className="text-center mt-4">
                        <Link to="/register" className="text-muted text-decoration-none">
                          ← Back to Register
                        </Link>
                      </div>
                    </form>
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
