import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AuthCallback() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { setUser, setToken } = useAuth()

  useEffect(() => {
    const token = searchParams.get('token')
    const user = searchParams.get('user')
    const error = searchParams.get('error')

    if (error) {
      // Handle error
      console.error('Auth error:', error)
      navigate('/login?error=' + encodeURIComponent(error))
      return
    }

    if (token && user) {
      try {
        // Parse user data
        const userData = JSON.parse(decodeURIComponent(user))
        
        // Store token and user data
        localStorage.setItem('authToken', token)
        localStorage.setItem('user', JSON.stringify(userData))
        
        // Update auth context
        setToken(token)
        setUser(userData)
        
        // Redirect to dashboard
        navigate('/dashboard')
      } catch (err) {
        console.error('Failed to parse user data:', err)
        navigate('/login?error=parse_failed')
      }
    } else {
      // No token or user data, redirect to login
      navigate('/login?error=auth_failed')
    }
  }, [searchParams, navigate, setUser, setToken])

  return (
    <div className="auth-callback-container">
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <h4 className="mb-2">Completing sign in...</h4>
          <p className="text-muted">Please wait while we authenticate your account.</p>
        </div>
      </div>
    </div>
  )
}
