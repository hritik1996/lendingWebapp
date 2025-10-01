import { createContext, useContext, useMemo, useState, useEffect, useCallback } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService, userService } from '../services'
import type { User, LoginRequest, RegisterRequest, AuthResponse } from '../services'

type AuthUser = User | null

type AuthContextValue = {
  user: AuthUser
  isLoading: boolean
  isAuthenticated: boolean
  login: (credentials: LoginRequest) => Promise<void>
  register: (userData: RegisterRequest) => Promise<AuthResponse>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
  verifyOtp: (email: string, otp: string) => Promise<void>
  resendOtp: (email: string) => Promise<void>
  requestPasswordReset: (email: string) => Promise<void>
  confirmPasswordReset: (email: string, otp: string, newPassword: string) => Promise<void>
  setUser: (user: AuthUser) => void
  setToken: (token: string) => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser>(null)
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()

  // Initialize auth state on mount
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        if (authService.isAuthenticated()) {
          const cachedUser = authService.getCurrentUser()
          if (cachedUser) {
            setUser(cachedUser)
          }
          
          // Refresh user data from server
          try {
            const freshUser = await userService.getCurrentUser()
            setUser(freshUser)
          } catch (error) {
            // If refresh fails, clear auth data
            console.warn('Failed to refresh user data:', error)
            await authService.logout()
            setUser(null)
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error)
      } finally {
        setIsLoading(false)
      }
    }

    initializeAuth()
  }, [])

  // Listen for auth events
  useEffect(() => {
    const handleUnauthorized = () => {
      setUser(null)
      setIsLoading(false)
      // Redirect to session expired page using React Router
      navigate('/session-expired', { replace: true })
    }

    const handleLogout = () => {
      setUser(null)
      setIsLoading(false)
    }

    const handleProfileUpdated = (event: CustomEvent) => {
      setUser(event.detail)
    }

    window.addEventListener('auth:unauthorized', handleUnauthorized)
    window.addEventListener('auth:logout', handleLogout)
    window.addEventListener('user:profileUpdated', handleProfileUpdated as EventListener)

    return () => {
      window.removeEventListener('auth:unauthorized', handleUnauthorized)
      window.removeEventListener('auth:logout', handleLogout)
      window.removeEventListener('user:profileUpdated', handleProfileUpdated as EventListener)
    }
  }, [])

  const login = useCallback(async (credentials: LoginRequest) => {
    try {
      setIsLoading(true)
      const authResponse = await authService.login(credentials)
      setUser(authResponse.user)
    } catch (error) {
      console.error('Login error:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  const register = useCallback(async (userData: RegisterRequest): Promise<AuthResponse> => {
    try {
      setIsLoading(true)
      const authResponse = await authService.register(userData)
      
      if (!authResponse.requiresEmailVerification) {
        setUser(authResponse.user)
      }
      // If email verification is required, user stays null until verification
      
      return authResponse
    } catch (error) {
      console.error('Registration error:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      setIsLoading(true)
      await authService.logout()
      setUser(null)
      
      // Redirect to logout success page using React Router
      navigate('/logout-success', { replace: true })
    } catch (error) {
      console.error('Logout error:', error)
      // Even if logout fails, clear local state and redirect
      setUser(null)
      navigate('/logout-success', { replace: true })
    } finally {
      setIsLoading(false)
    }
  }, [navigate])

  const refreshUser = useCallback(async () => {
    try {
      if (!authService.isAuthenticated()) {
        setUser(null)
        return
      }
      
      const freshUser = await userService.getCurrentUser()
      setUser(freshUser)
    } catch (error) {
      console.error('Refresh user error:', error)
      throw error
    }
  }, [])

  const verifyOtp = useCallback(async (email: string, otp: string) => {
    try {
      setIsLoading(true)
      await authService.verifyOtp({ email, otp })
      
      // After successful verification, get user data
      const userData = await userService.getCurrentUser()
      setUser(userData)
    } catch (error) {
      console.error('OTP verification error:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  const resendOtp = useCallback(async (email: string) => {
    try {
      await authService.resendOtp({ email })
    } catch (error) {
      console.error('Resend OTP error:', error)
      throw error
    }
  }, [])

  const requestPasswordReset = useCallback(async (email: string) => {
    try {
      await authService.requestPasswordReset({ email })
    } catch (error) {
      console.error('Request password reset error:', error)
      throw error
    }
  }, [])

  const confirmPasswordReset = useCallback(async (
    email: string, 
    otp: string, 
    newPassword: string
  ) => {
    try {
      await authService.confirmPasswordReset({ email, otp, newPassword })
    } catch (error) {
      console.error('Confirm password reset error:', error)
      throw error
    }
  }, [])

  const setToken = useCallback((token: string) => {
    // Store token in localStorage and update auth service
    localStorage.setItem('authToken', token)
    // Note: authService will automatically pick up the token from localStorage
  }, [])

  const value = useMemo<AuthContextValue>(() => ({
    user,
    isLoading,
    isAuthenticated: !!user && authService.isAuthenticated(),
    login,
    register,
    logout,
    refreshUser,
    verifyOtp,
    resendOtp,
    requestPasswordReset,
    confirmPasswordReset,
    setUser,
    setToken,
  }), [
    user, 
    isLoading, 
    login, 
    register, 
    logout, 
    refreshUser, 
    verifyOtp, 
    resendOtp,
    requestPasswordReset,
    confirmPasswordReset,
    setUser,
    setToken
  ])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

