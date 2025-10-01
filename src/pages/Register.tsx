import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useAuth } from '../context/AuthContext'
import './styles/Register.css'

const registerSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(1, 'Last name is required'),
  companyName: z.string().optional(),
  email: z.string().email('Invalid email address'),
  phone: z.string()
    .regex(/^[0-9]{10}$/, 'Phone number must be exactly 10 digits')
    .refine(val => val.length === 10, 'Phone number must be exactly 10 digits'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, 
      'Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character'),
  confirmPassword: z.string(),
  role: z.enum(['INFLUENCER', 'BRAND']),
  terms: z.boolean().refine(val => val === true, 'You must accept the terms'),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

type RegisterForm = z.infer<typeof registerSchema>

export default function Register() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  
  const { register, handleSubmit, formState: { errors }, watch } = useForm<RegisterForm>({
    defaultValues: { role: 'INFLUENCER' }
  })

  const selectedRole = watch('role')
  const password = watch('password')

  // Password strength checker
  const getPasswordStrength = (password: string) => {
    if (!password) return { score: 0, feedback: [] }
    
    const feedback = []
    let score = 0
    
    if (password.length >= 8) score += 1
    else feedback.push('At least 8 characters')
    
    if (/[a-z]/.test(password)) score += 1
    else feedback.push('One lowercase letter')
    
    if (/[A-Z]/.test(password)) score += 1
    else feedback.push('One uppercase letter')
    
    if (/\d/.test(password)) score += 1
    else feedback.push('One number')
    
    if (/[@$!%*?&]/.test(password)) score += 1
    else feedback.push('One special character (@$!%*?&)')
    
    return { score, feedback }
  }

  const passwordStrength = getPasswordStrength(password || '')

  const handleGoogleSignup = () => {
    // Get selected role from form
    const role = selectedRole || 'INFLUENCER'
    console.log('Selected role for Google signup:', role)
    console.log('Redirecting to:', `https://api.influencetie.com/api/v1/auth/google?role=${role}`)
    
    // Redirect to backend Google OAuth endpoint with role parameter
    window.location.href = `https://api.influencetie.com/api/v1/auth/google?role=${role}`
  }

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true)
    setError(null)
    
    try {
      // Convert form data to API format
      const registerData = {
        email: data.email,
        password: data.password,
        role: data.role,
        phone: `+91${data.phone}`, // Add country code
        ...(data.role === 'INFLUENCER' 
          ? { 
              firstName: data.firstName,
              lastName: data.lastName
            }
          : { companyName: data.companyName || `${data.firstName} ${data.lastName}` }
        )
      }

      console.log('Sending registration data:', registerData)
      
      // Call the actual API
      const response = await registerUser(registerData)
      
      console.log('Registration successful:', response)
      
      // Check if email verification is required
      if (response?.requiresEmailVerification) {
        console.log('Email verification required, navigating to verify-email with state:', {
          email: data.email,
          message: 'Please check your email for verification code'
        })
        navigate('/verify-email', { 
          state: { email: data.email, message: 'Please check your email for verification code' }
        })
      } else {
        console.log('No email verification required, navigating to onboarding')
        // Redirect to onboarding based on role
        navigate(`/onboarding/${data.role.toLowerCase()}`)
      }
    } catch (error: any) {
      console.error('Registration failed:', error)
      setError(error.message || 'Registration failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="register-container">
      {/* Animated Background */}
      <div className="register-background bg-gradient-primary">
        {/* Floating Shapes */}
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
                      {/* <i className="bi bi-lightning-charge-fill me-2"></i> */}
                      InfluenceTie
                    </h2>
                  </Link>
                  
                  <h1 className="display-4 fw-bold mb-4 register-main-title">
                    Join the Future of 
                    <span className="d-block ">Influencer Marketing</span>
                  </h1>
                  
                  <p className="lead mb-3 register-description">
                    Connect with top brands, create amazing campaigns, and grow your influence with India's leading platform.
                  </p>

                  {/* Trust Indicators */}
                  <div className="row g-4 mb-5">
                    <div className="col-6">
                      <div className="register-trust-indicator">
                        <div className="register-trust-icon">
                          <i className="bi bi-people text-white"></i>
                        </div>
                        <div>
                          <div className="register-trust-title">50K+ Influencers</div>
                          <div className="register-trust-subtitle">Active Community</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="register-trust-indicator">
                        <div className="register-trust-icon">
                          <i className="bi bi-building text-white"></i>
                        </div>
                        <div>
                          <div className="register-trust-title">2000+ Brands</div>
                          <div className="register-trust-subtitle">Trusted Partners</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="register-trust-indicator">
                        <div className="register-trust-icon">
                          <i className="bi bi-graph-up text-white"></i>
                        </div>
                        <div>
                          <div className="register-trust-title">98% Success</div>
                          <div className="register-trust-subtitle">Campaign Rate</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="register-trust-indicator">
                        <div className="register-trust-icon">
                          <i className="bi bi-shield-check text-white"></i>
                        </div>
                        <div>
                          <div className="register-trust-title">Secure</div>
                          <div className="register-trust-subtitle">& Verified</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Live Stats */}
                  <div className="register-stats">
                    <div className="row g-3">
                      <div className="col-4">
                        <div className="text-center">
                          <div className="h4 fw-bold mb-0">₹2.5Cr+</div>
                          <small className="opacity-75">Paid Out</small>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="text-center">
                          <div className="h4 fw-bold mb-0">15K+</div>
                          <small className="opacity-75">Campaigns</small>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="text-center">
                          <div className="h4 fw-bold mb-0">4.8★</div>
                          <small className="opacity-75">Rating</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Registration Form */}
            <div className="col-lg-6">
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
                      
                      <h2 className="register-form-title">Create your account</h2>                    
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="needs-validation" noValidate>
                      {/* Role Selection */}
                      <div className="mb-3">
                    
                    <div className="role-selection-container">
                      <input
                        type="radio"
                        className="btn-check"
                        id="role-influencer"
                        value="INFLUENCER"
                        {...register('role')}
                      />
                      <label className={`btn role-option ${selectedRole === 'INFLUENCER' ? 'selected' : 'btn-outline-primary'}`} htmlFor="role-influencer">
                      
                        <div className="role-text">
                          <div className="role-title">Influencer</div>
                          <div className="role-subtitle">Content Creator</div>
                        </div>
                      </label>
                      
                      <input
                        type="radio"
                        className="btn-check"
                        id="role-brand"
                        value="BRAND"
                        {...register('role')}
                      />
                      <label className={`btn role-option ${selectedRole === 'BRAND' ? 'selected' : 'btn-outline-primary'}`} htmlFor="role-brand">
                       
                        <div className="role-text">
                          <div className="role-title">Brand</div>
                          <div className="role-subtitle">Business Owner</div>
                        </div>
                      </label>
                    </div>
                  </div>

                  {selectedRole === 'BRAND' ? (
                    <div className="row">
                      <div className="col-12 mb-2">
                        <label className="form-label fw-medium">Company Name</label>
                        <input
                          type="text"
                          className={`form-control ${errors.companyName ? 'is-invalid' : ''}`}
                          placeholder="Enter your company name"
                          {...register('companyName')}
                        />
                        {errors.companyName && (
                          <div className="invalid-feedback">{errors.companyName.message}</div>
                        )}
                      </div>
                      <div className="col-md-6 mb-2">
                        <label className="form-label fw-medium">First Name</label>
                        <input
                          type="text"
                          className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                          placeholder="Enter your first name"
                          {...register('firstName')}
                        />
                        {errors.firstName && (
                          <div className="invalid-feedback">{errors.firstName.message}</div>
                        )}
                      </div>
                      <div className="col-md-6 mb-2">
                        <label className="form-label fw-medium">Last Name</label>
                        <input
                          type="text"
                          className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                          placeholder="Enter your last name"
                          {...register('lastName')}
                        />
                        {errors.lastName && (
                          <div className="invalid-feedback">{errors.lastName.message}</div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="row">
                      <div className="col-md-6 mb-2">
                        <label className="form-label fw-medium">First Name</label>
                        <input
                          type="text"
                          className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                          placeholder="Enter your first name"
                          {...register('firstName')}
                        />
                        {errors.firstName && (
                          <div className="invalid-feedback">{errors.firstName.message}</div>
                        )}
                      </div>
                      <div className="col-md-6 mb-2">
                        <label className="form-label fw-medium">Last Name</label>
                        <input
                          type="text"
                          className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                          placeholder="Enter your last name"
                          {...register('lastName')}
                        />
                        {errors.lastName && (
                          <div className="invalid-feedback">{errors.lastName.message}</div>
                        )}
                      </div>
                    </div>
                  )}
                  <div className="row">
                  <div className="col-md-6 mb-2">
                    <label className="form-label fw-medium">Email</label>
                    <input
                      type="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      placeholder="Enter your email"
                      {...register('email')}
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email.message}</div>
                    )}
                  </div>

                  <div className="col-md-6 mb-2">
                    <label className="form-label fw-medium">Phone Number</label>
                    <div className="input-group">
                      <span className="input-group-text">+91</span>
                      <input
                        type="tel"
                        className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                        placeholder="Enter 10-digit phone number"
                        maxLength={10}
                        {...register('phone')}
                        onInput={(e) => {
                          // Only allow numbers
                          const target = e.target as HTMLInputElement
                          target.value = target.value.replace(/[^0-9]/g, '')
                        }}
                      />
                      {errors.phone && (
                        <div className="invalid-feedback">{errors.phone.message}</div>
                      )}
                    </div>
                  </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-2">
                      <label htmlFor="password" className="form-label fw-medium">Password</label>
                      <div className="register-input-container">
                        <input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                          placeholder="Create a password"
                          aria-invalid={errors.password ? 'true' : 'false'}
                          aria-describedby={errors.password ? 'password-error' : undefined}
                          {...register('password')}
                        />
                        <button
                          type="button"
                          className="password-toggle"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                          <i className={`bi bi-${showPassword ? 'eye-slash' : 'eye'}`} aria-hidden="true"></i>
                        </button>
                      </div>
                      {errors.password && (
                        <div id="password-error" className="invalid-feedback" role="alert">{errors.password.message}</div>
                      )}
                      
                      {/* Password Strength Indicator */}
                      {password && password.length > 0 && (
                        <div className="mt-2">
                          <div className="d-flex align-items-center mb-1">
                            <small className="text-muted me-2">Password strength:</small>
                            <div className="flex-grow-1">
                              <div className="progress" style={{ height: '4px' }}>
                                <div 
                                  className={`progress-bar ${
                                    passwordStrength.score <= 2 ? 'bg-danger' : 
                                    passwordStrength.score <= 3 ? 'bg-warning' : 
                                    passwordStrength.score <= 4 ? 'bg-info' : 'bg-success'
                                  }`}
                                  style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                                ></div>
                              </div>
                            </div>
                            <small className={`ms-2 ${
                              passwordStrength.score <= 2 ? 'text-danger' : 
                              passwordStrength.score <= 3 ? 'text-warning' : 
                              passwordStrength.score <= 4 ? 'text-info' : 'text-success'
                            }`}>
                              {passwordStrength.score <= 2 ? 'Weak' : 
                               passwordStrength.score <= 3 ? 'Fair' : 
                               passwordStrength.score <= 4 ? 'Good' : 'Strong'}
                            </small>
                          </div>
                          
                          {passwordStrength.feedback.length > 0 && (
                            <div className="text-muted">
                              <small>Missing: {passwordStrength.feedback.join(', ')}</small>
                            </div>
                          )}
                        </div>
                      )}
                      
                      {!password && (
                        <div className="form-text text-muted mt-1">
                          <small style={{ lineHeight: '1.2', display: 'inline-block' }}>
                            <i className="bi bi-info-circle me-1"></i>
                            Use at least 8 characters: upper, lower, number & special symbol
                          </small>
                        </div>
                      )}
                    </div>

                    <div className="col-md-6 mb-2">
                      <label htmlFor="confirmPassword" className="form-label fw-medium">Confirm Password</label>
                      <div className="register-input-container">
                        <input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                          placeholder="Confirm your password"
                          aria-invalid={errors.confirmPassword ? 'true' : 'false'}
                          aria-describedby={errors.confirmPassword ? 'confirm-password-error' : undefined}
                          {...register('confirmPassword')}
                        />
                        <button
                          type="button"
                          className="password-toggle"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                        >
                          <i className={`bi bi-${showConfirmPassword ? 'eye-slash' : 'eye'}`} aria-hidden="true"></i>
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <div id="confirm-password-error" className="invalid-feedback" role="alert">{errors.confirmPassword.message}</div>
                      )}
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="form-check">
                      <input
                        className={`form-check-input ${errors.terms ? 'is-invalid' : ''}`}
                        type="checkbox"
                        id="terms"
                        {...register('terms')}
                      />
                      <label className="form-check-label" htmlFor="terms">
                        I agree to the{' '}
                        <Link to="/terms" className="text-pink text-decoration-none">
                          Terms of Service
                        </Link>{' '}
                        and{' '}
                        <Link to="/privacy" className="text-pink text-decoration-none">
                          Privacy Policy
                        </Link>
                      </label>
                      {errors.terms && (
                        <div className="invalid-feedback d-block">{errors.terms.message}</div>
                      )}
                    </div>
                  </div>

                  {error && (
                    <div className="alert alert-danger mb-3" role="alert">
                      <i className="bi bi-exclamation-triangle-fill me-2"></i>
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-100 btns-primary"
                    disabled={isLoading}
                   
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" />
                        Creating account...
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </button>

                  {/* Divider */}
                  <div className="register-divider">
                    <span>or continue with</span>
                  </div>

                  {/* Google Sign Up Button */}
                  <button
                    type="button"
                    onClick={handleGoogleSignup}
                    className="google-register-btn"
                    disabled={isLoading}
                    role="button"
                    aria-label={`Sign up as ${selectedRole === 'BRAND' ? 'Brand' : 'Influencer'} with Google`}
                  >
                    <div className="google-icon" aria-hidden="true"></div>
                    Sign up as {selectedRole === 'BRAND' ? 'Brand' : 'Influencer'} with Google
                  </button>
                    </form>

                    <div className="text-center mt-2">
                      <span className="text-muted">Already have an account? </span>
                      <Link to="/login" className="text-pink text-decoration-none fw-medium hover-lift" style={{ transition: 'all 0.3s ease' }}>
                        Sign in
                      </Link>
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
