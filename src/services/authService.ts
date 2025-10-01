/**
 * Authentication Service
 * Handles all authentication-related API calls
 */

import { httpClient } from '../api/client'
import { storage } from '../utils/storage'
import { normalizeUser } from '../utils/normalizers'
import { AUTH_ENDPOINTS } from '../constants/api'
import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  PasswordResetRequest,
  PasswordResetConfirm,
  OtpVerifyRequest,
  OtpResendRequest,
} from '../types/api'

export class AuthService {
  private static instance: AuthService

  private constructor() {}

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService()
    }
    return AuthService.instance
  }

  /**
   * User login
   */
  public async login(credentials: LoginRequest): Promise<AuthResponse> {
    try {
      const response = await httpClient.post<AuthResponse>(
        AUTH_ENDPOINTS.LOGIN,
        credentials
      )

      if (response.success && response.data) {
        // Normalize user object to camelCase for UI
        const normalized = {
          ...response.data,
          user: normalizeUser(response.data.user)
        }
        // Store auth data
        storage.setAccessToken(normalized.token)
        if (normalized.refreshToken) {
          storage.setRefreshToken(normalized.refreshToken)
        }
        storage.setUserData(normalized.user)

        // Set token in HTTP client
        httpClient.setAuthToken(normalized.token)

        return normalized as AuthResponse
      }

      throw new Error(response.message || 'Login failed')
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  }

  /**
   * User registration
   */
  public async register(userData: RegisterRequest): Promise<AuthResponse> {
    try {
      const response = await httpClient.post<AuthResponse>(
        AUTH_ENDPOINTS.REGISTER,
        userData
      )

      if (response.success && response.data) {
        const normalized = {
          ...response.data,
          user: normalizeUser(response.data.user)
        }
        // Store auth data if user doesn't need email verification
        if (!normalized.requiresEmailVerification) {
          storage.setAccessToken(normalized.token)
          if (normalized.refreshToken) {
            storage.setRefreshToken(normalized.refreshToken)
          }
          storage.setUserData(normalized.user)
          httpClient.setAuthToken(normalized.token)
        } else {
          // Store token temporarily for OTP verification
          storage.setAccessToken(normalized.token)
        }

        return normalized as AuthResponse
      }

      throw new Error(response.message || 'Registration failed')
    } catch (error) {
      console.error('Registration error:', error)
      throw error
    }
  }

  /**
   * Logout user
   */
  public async logout(): Promise<void> {
    try {
      // Try to call logout endpoint if token exists
      const token = storage.getAccessToken()
      if (token) {
        try {
          await httpClient.post('/auth/logout', {})
        } catch (error) {
          // Ignore server logout errors, still clear local data
          console.warn('Server logout failed, clearing local data anyway:', error)
        }
      }

      // Clear local storage
      storage.clearAuthData()
      
      // Remove token from HTTP client
      httpClient.removeAuthToken()

      // Clear any cached data
      this.clearAllCachedData()

      // Dispatch logout event
      window.dispatchEvent(new CustomEvent('auth:logout'))
    } catch (error) {
      console.error('Logout error:', error)
      // Even if logout fails, clear local data
      storage.clearAuthData()
      httpClient.removeAuthToken()
      this.clearAllCachedData()
      throw error
    }
  }

  /**
   * Clear all cached data
   */
  private clearAllCachedData(): void {
    try {
      // Clear any additional cached data
      localStorage.removeItem('userPreferences')
      localStorage.removeItem('dashboardCache')
      localStorage.removeItem('campaignCache')
      
      // Clear session storage
      sessionStorage.clear()
      
      // Clear any cookies (if used)
      document.cookie.split(";").forEach((c) => {
        const eqPos = c.indexOf("=")
        const name = eqPos > -1 ? c.substr(0, eqPos) : c
        document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/"
      })
    } catch (error) {
      console.warn('Error clearing cached data:', error)
    }
  }

  /**
   * Request password reset
   */
  public async requestPasswordReset(data: PasswordResetRequest): Promise<void> {
    try {
      const response = await httpClient.post<void>(
        AUTH_ENDPOINTS.PASSWORD_RESET.REQUEST,
        data
      )

      if (!response.success) {
        throw new Error(response.message || 'Password reset request failed')
      }
    } catch (error) {
      console.error('Password reset request error:', error)
      throw error
    }
  }

  /**
   * Confirm password reset with OTP
   */
  public async confirmPasswordReset(data: PasswordResetConfirm): Promise<void> {
    try {
      const response = await httpClient.post<void>(
        AUTH_ENDPOINTS.PASSWORD_RESET.CONFIRM,
        data
      )

      if (!response.success) {
        throw new Error(response.message || 'Password reset confirmation failed')
      }
    } catch (error) {
      console.error('Password reset confirmation error:', error)
      throw error
    }
  }

  /**
   * Verify OTP
   */
  public async verifyOtp(data: OtpVerifyRequest): Promise<void> {
    try {
      const response = await httpClient.post<void>(
        AUTH_ENDPOINTS.OTP.VERIFY,
        data
      )

      if (!response.success) {
        throw new Error(response.message || 'OTP verification failed')
      }

      // Update user data after successful verification
      const userData = storage.getUserData()
      if (userData) {
        storage.setUserData({ ...userData, isEmailVerified: true })
      }
    } catch (error) {
      console.error('OTP verification error:', error)
      throw error
    }
  }

  /**
   * Resend OTP
   */
  public async resendOtp(data: OtpResendRequest): Promise<void> {
    try {
      const response = await httpClient.post<void>(
        AUTH_ENDPOINTS.OTP.RESEND,
        data
      )

      if (!response.success) {
        throw new Error(response.message || 'OTP resend failed')
      }
    } catch (error) {
      console.error('OTP resend error:', error)
      throw error
    }
  }

  /**
   * Check if user is authenticated
   */
  public isAuthenticated(): boolean {
    return storage.isAuthenticated()
  }

  /**
   * Get current user data from storage
   */
  public getCurrentUser(): any {
    return storage.getUserData()
  }

  /**
   * Get current access token
   */
  public getAccessToken(): string | null {
    return storage.getAccessToken()
  }

  /**
   * Initialize auth state (call this on app startup)
   */
  public initializeAuth(): void {
    const token = storage.getAccessToken()
    if (token) {
      httpClient.setAuthToken(token)
    }
  }
}

// Export singleton instance
export const authService = AuthService.getInstance()
export default authService
