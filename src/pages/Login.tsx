import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useAuth } from '../context/AuthContext'
import './styles/Login.css'

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type LoginForm = z.infer<typeof loginSchema>

export default function Login() {
  const { login, user, isLoading } = useAuth()
  const navigate = useNavigate()
  const [showOTP, setShowOTP] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>()

  // Redirect user after successful login
  useEffect(() => {
    if (user && !isLoading) {
      console.log('User authenticated, redirecting...', user)
      // Redirect to dashboard for all users for now
      navigate('/dashboard')
    }
  }, [user, isLoading, navigate])

  const onSubmit = async (data: LoginForm) => {
    try {
      await login(data)
      // Login successful - useEffect will handle redirection
      console.log('Login successful!')
    } catch (error) {
      console.error('Login failed:', error)
    }
  }

  const handleGoogleLogin = () => {
    // Redirect to backend Google OAuth endpoint
    window.location.href = 'https://api.influencetie.com/api/v1/auth/google'
  }

  if (showOTP) {
    return <OTPVerification onBack={() => setShowOTP(false)} />
  }

  return (
    <div className="login-container">
      {/* Animated Background */}
      <div className="login-background bg-gradient-primary">
        {/* Floating Shapes */}
        <div className="login-shape login-shape-1 animate-float"></div>
        <div className="login-shape login-shape-2 animate-float"></div>
        <div className="login-shape login-shape-3 animate-pulse"></div>
      </div>

      <div className="container-fluid px-0 login-content">
        <div className="inner-padding">
          <div className="row min-vh-100 align-items-center justify-content-center mb-5">
            {/* Left Side - Branding */}
            <div className="col-lg-6 d-none d-lg-block">
              <div className="login-branding">
                <div className="animate-fade-in-up">
                  <Link to="/" className="login-brand-link">
                    
                  </Link>
                  
                  <h1 className="display-4 fw-bold mb-4 login-main-title">
                    Welcome back to the future of 
                    <span className="d-block">Influencer Marketing</span>
                  </h1>
                  
                  <p className="lead mb-5 login-description">
                    Connect with top brands, manage campaigns effortlessly, and grow your influence with our premium platform.
                  </p>

                  {/* Trust Indicators */}
                  <div className="row g-4 mb-5">
                    <div className="col-6">
                      <div className="login-trust-indicator">
                        <div className="login-trust-icon">
                          <i className="bi bi-shield-check text-white"></i>
                        </div>
                        <div>
                          <h6 className="login-trust-title">Secure Platform</h6>
                          <small className="login-trust-subtitle">Bank-grade security</small>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="login-trust-indicator">
                        <div className="login-trust-icon">
                          <i className="bi bi-people text-white"></i>
                        </div>
                        <div>
                          <h6 className="login-trust-title">50K+ Users</h6>
                          <small className="login-trust-subtitle">Trusted community</small>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Live Stats */}
                  <div className="login-stats">
                    <div className="row text-center">
                      <div className="col-4">
                        <h4 className="fw-bold mb-1">₹2.5Cr+</h4>
                        <small className="login-trust-subtitle">Campaigns Value</small>
                      </div>
                      <div className="col-4">
                        <h4 className="fw-bold mb-1">95%</h4>
                        <small className="login-trust-subtitle">Success Rate</small>
                      </div>
                      <div className="col-4">
                        <h4 className="fw-bold mb-1">24/7</h4>
                        <small className="login-trust-subtitle">Support</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="col-lg-6">
              <div className="d-flex justify-content-center">
                <div className="animate-slide-in-right login-form-container">
                  <div className="login-form-card shadow-xl">
                    {/* Form Header */}
                    <div className="login-form-header">
                      <h2 className="login-form-title">Welcome back</h2>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="needs-validation" noValidate>
                      {/* Email Field */}
                      <div className="login-field">
                        <label htmlFor="email" className="form-label login-label">Email</label>
                        <div className="login-input-container">
                          <input
                            id="email"
                            type="email"
                            className={`form-control form-control-lg login-input ${errors.email ? 'is-invalid' : ''}`}
                            placeholder="Enter your email"
                            aria-invalid={errors.email ? 'true' : 'false'}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                            {...register('email', { required: true })}
                          />
                          <i className="bi bi-envelope login-input-icon" aria-hidden="true"></i>
                          {errors.email && (
                            <div id="email-error" className="invalid-feedback" role="alert">
                              {errors.email.message}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Password Field */}
                      <div className="login-field">
                        <label htmlFor="password" className="form-label login-label">Password</label>
                        <div className="login-input-container">
                          <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            className={`form-control form-control-lg login-input ${errors.password ? 'is-invalid' : ''}`}
                            placeholder="Enter your password"
                            aria-invalid={errors.password ? 'true' : 'false'}
                            aria-describedby={errors.password ? 'password-error' : undefined}
                            {...register('password', { required: true })}
                          />
                          <i className="bi bi-lock login-input-icon" aria-hidden="true"></i>
                          <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                          >
                            <i className={`bi bi-${showPassword ? 'eye-slash' : 'eye'}`} aria-hidden="true"></i>
                          </button>
                          {errors.password && (
                            <div id="password-error" className="invalid-feedback" role="alert">
                              {errors.password.message}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Remember Me & Forgot Password */}
                      <div className="login-options">
                        <div className="form-check">
                          <input className="form-check-input rounded-2" type="checkbox" id="remember" />
                          <label className="form-check-label login-remember" htmlFor="remember">
                            Remember me
                          </label>
                        </div>
                        <Link to="/forgot-password" className="login-forgot-link hover-lift">
                          Forgot password?
                        </Link>
                      </div>

                      {/* Sign In Button */}
                      <button
                        type="submit"
                        className="btns-primary w-100 "
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2 text-pink" />
                            Signing in...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-box-arrow-in-right me-2"></i>
                            Sign In
                          </>
                        )}
                      </button>

                      {/* Divider */}
                      <div className="login-divider">
                        <span>or continue with</span>
                      </div>

                      {/* Google Sign In Button */}
                      <button
                        type="button"
                        onClick={handleGoogleLogin}
                        className="google-login-btn"
                        disabled={isLoading}
                        role="button"
                        aria-label="Continue with Google"
                      >
                        <div className="google-icon" aria-hidden="true"></div>
                        Continue with Google
                      </button>

                      {/* OTP Button */}
                      <button
                        type="button"
                        className="button-80 w-100 "
                        onClick={() => setShowOTP(true)}
                      >
                        <i className="bi bi-phone me-2"></i>
                        Sign in with OTP
                      </button>
                    </form>

                    {/* Sign Up Link */}
                    <div className="login-signup-link mt-3">
                      <span className="login-signup-text t">Don't have an account? </span>
                      <Link to="/register" className="login-signup-btn hover-lift text-pink">
                        Sign up
                      </Link>
                    </div>

                    {/* Decorative Elements */}
                    <div className="login-decoration-1">
                      <div className="login-decoration-circle-1"></div>
                    </div>
                    <div className="login-decoration-2">
                      <div className="login-decoration-circle-2"></div>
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

function OTPVerification({ onBack }: { onBack: () => void }) {
  const [otp, setOtp] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [countdown, setCountdown] = useState(300) // 5 minutes in seconds
  const [canResend, setCanResend] = useState(false)

  // Countdown timer
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    } else {
      setCanResend(true)
    }
  }, [countdown])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Mock OTP verification
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
  }

  const handleResend = () => {
    setCountdown(300)
    setCanResend(false)
    // Mock resend logic
  }

  return (
    <div className="otp-container">
      {/* Animated Background - Same as Login */}
      <div className="otp-background bg-gradient-primary">
        {/* Floating Shapes */}
        <div className="otp-shape otp-shape-1 animate-float"></div>
        <div className="otp-shape otp-shape-2 animate-float"></div>
        <div className="otp-shape otp-shape-3 animate-pulse"></div>
      </div>

      <div className="container-fluid px-0 otp-content">
        <div className="inner-padding">
          <div className="row min-vh-100 align-items-center justify-content-center mb-5 mt-5">
            {/* Left Side - Branding (Same as Login) */}
            <div className="col-lg-6 d-none d-lg-block">
              <div className="otp-branding">
                <div className="animate-fade-in-up">
                  <Link to="/" className="otp-brand-link">
                    {/* Logo space */}
                  </Link>
                  
                  <h1 className="display-4 fw-bold mb-4 otp-main-title">
                    Almost there! Just one
                    <span className="d-block otp-subtitle">more step to go</span>
                  </h1>
                  
                  <p className="lead mb-5 otp-description">
                    We've sent a secure 6-digit verification code to your phone. Enter it below to complete your login and access your account.
                  </p>

                  {/* Security Features */}
                  <div className="row g-4 mb-5">
                    <div className="col-6">
                      <div className="otp-trust-indicator">
                        <div className="otp-trust-icon">
                          <i className="bi bi-shield-check text-white"></i>
                        </div>
                        <div>
                          <h6 className="otp-trust-title">Secure Verification</h6>
                          <small className="otp-trust-subtitle">SMS-based security</small>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="otp-trust-indicator">
                        <div className="otp-trust-icon">
                          <i className="bi bi-clock-history text-white"></i>
                        </div>
                        <div>
                          <h6 className="otp-trust-title">Quick Process</h6>
                          <small className="otp-trust-subtitle">Verify in seconds</small>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="otp-stats">
                    <div className="row text-center">
                      <div className="col-4">
                        <h4 className="fw-bold mb-1">99.9%</h4>
                        <small className="otp-trust-subtitle">Delivery Rate</small>
                      </div>
                      <div className="col-4">
                        <h4 className="fw-bold mb-1">&lt;30s</h4>
                        <small className="otp-trust-subtitle">Average Time</small>
                      </div>
                      <div className="col-4">
                        <h4 className="fw-bold mb-1">24/7</h4>
                        <small className="otp-trust-subtitle">Support</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - OTP Form (Same structure as Login) */}
            <div className="col-lg-6">
              <div className="d-flex justify-content-center">
                <div className="animate-slide-in-right otp-form-container">
                  <div className="otp-form-card shadow-xl">
                    {/* Back Button */}
                    <button onClick={onBack} className="otp-back-btn hover-lift">
                      <i className="bi bi-arrow-left me-2"></i>
                      Back to Login
                    </button>

                    {/* Form Header - Same as Login */}
                    <div className="otp-form-header">
                      <div className="otp-form-icon">
                        <i className="bi bi-phone fs-2"></i>
                      </div>
                      <h2 className="otp-form-title">Enter OTP</h2>
                      <p className="otp-form-subtitle">
                        We've sent a 6-digit code to your phone<br />
                        Check your messages and enter the code below
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="needs-validation" noValidate>
                      {/* OTP Input Field - Same styling as Login */}
                      <div className="otp-field">
                        <label className="form-label otp-label">Verification Code</label>
                        <div className="otp-input-container">
                          <input
                            type="text"
                            className="otp-input"
                            placeholder="000000"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                            maxLength={6}
                            autoFocus
                          />
                          <i className="bi bi-phone otp-input-icon"></i>
                        </div>
                        <div className="otp-counter">
                          <small className="otp-counter-text">
                            {otp.length}/6 digits entered
                          </small>
                        </div>
                      </div>

                      {/* Timer */}
                      <div className="otp-timer mb-3">
                        <div className="otp-timer-box">
                          <i className="bi bi-clock text-warning me-2"></i>
                          <span className="otp-timer-text">Code expires in {formatTime(countdown)}</span>
                        </div>
                      </div>

                      {/* Verify Button - Same styling as Login */}
                      <button
                        type="submit"
                        className="btns-primary btns-hover w-100 mb-3"
                        disabled={isLoading || otp.length !== 6}
                        aria-label="Verify OTP code"
                      >
                        {isLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                            Verifying...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-check-circle me-2" aria-hidden="true"></i>
                            Verify OTP
                          </>
                        )}
                      </button>

                      {/* Divider - Same as Login */}
                      <div className="otp-divider">
                        <hr />
                        <span className="otp-divider-text">or</span>
                      </div>

                      {/* Resend Button */}
                      <button
                        type="button"
                        onClick={handleResend}
                        className="btn btn-outline-primary w-100 mb-3"
                        disabled={!canResend}
                        aria-label="Resend OTP code"
                      >
                        <i className="bi bi-arrow-clockwise me-2" aria-hidden="true"></i>
                        {canResend ? 'Resend Code' : `Resend in ${formatTime(countdown)}`}
                      </button>
                    </form>

                    {/* Help Text - Same styling as Login */}
                    <div className="otp-help">
                      <div className="otp-help-box">
                        <i className="bi bi-info-circle text-info me-2" aria-hidden="true"></i>
                        <small className="otp-help-text">
                          Didn't receive the code? Check your spam folder or{' '}
                          <Link to="/contact" className="otp-help-link">contact support</Link>
                        </small>
                      </div>
                    </div>

                    {/* Decorative Elements - Same as Login */}
                    <div className="otp-decoration-1">
                      <div className="otp-decoration-circle-1"></div>
                    </div>
                    <div className="otp-decoration-2">
                      <div className="otp-decoration-circle-2"></div>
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
