import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authService } from '../services'

type AllowedRole = 'INFLUENCER' | 'BRAND' | 'ADMIN'

export default function ProtectedRoute({ children, allow }: { children: React.ReactElement, allow?: Array<AllowedRole> }) {
  const { user, isLoading } = useAuth()
  
  // Show loading while checking auth
  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )
  }
  
  // Check if user is authenticated
  if (!user || !authService.isAuthenticated()) {
    // Clear any stale auth data
    authService.logout().catch(() => {
      // Ignore errors during cleanup
    })
    return <Navigate to="/login" replace />
  }
  
  // Check role permissions
  if (allow && user.role && !allow.includes(user.role as AllowedRole)) {
    return <Navigate to="/" replace />
  }
  
  return children
}

