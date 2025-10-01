/**
 * User Service
 * Handles user profile and account management API calls
 */

import { httpClient } from '../api/client'
import { storage } from '../utils/storage'
import { normalizeUser } from '../utils/normalizers'
import { USER_ENDPOINTS } from '../constants/api'
import type {
  User,
  UpdateProfileRequest,
  ChangePasswordRequest,
} from '../types/api'

export class UserService {
  private static instance: UserService

  private constructor() {}

  public static getInstance(): UserService {
    if (!UserService.instance) {
      UserService.instance = new UserService()
    }
    return UserService.instance
  }

  /**
   * Get current user profile
   */
  public async getCurrentUser(): Promise<User> {
    try {
      const response = await httpClient.get<User>(USER_ENDPOINTS.ME)

      if (response.success && response.data) {
        const normalized = normalizeUser(response.data)
        // Update stored user data
        storage.setUserData(normalized)
        return normalized
      }

      throw new Error(response.message || 'Failed to fetch user profile')
    } catch (error) {
      console.error('Get current user error:', error)
      throw error
    }
  }

  /**
   * Update user profile
   */
  public async updateProfile(profileData: UpdateProfileRequest): Promise<User> {
    try {
      const response = await httpClient.put<User>(
        USER_ENDPOINTS.ME,
        profileData
      )

      if (response.success && response.data) {
        const normalized = normalizeUser(response.data)
        // Update stored user data
        storage.setUserData(normalized)
        
        // Dispatch profile update event
        window.dispatchEvent(new CustomEvent('user:profileUpdated', {
          detail: normalized
        }))

        return normalized
      }

      throw new Error(response.message || 'Failed to update profile')
    } catch (error) {
      console.error('Update profile error:', error)
      throw error
    }
  }

  /**
   * Change user password
   */
  public async changePassword(passwordData: ChangePasswordRequest): Promise<void> {
    try {
      const response = await httpClient.post<void>(
        USER_ENDPOINTS.CHANGE_PASSWORD,
        passwordData
      )

      if (!response.success) {
        throw new Error(response.message || 'Failed to change password')
      }
    } catch (error) {
      console.error('Change password error:', error)
      throw error
    }
  }

  /**
   * Get user from local storage
   */
  public getCachedUser(): User | null {
    return storage.getUserData<User>()
  }

  /**
   * Clear cached user data
   */
  public clearCachedUser(): void {
    storage.removeUserData()
  }

  /**
   * Refresh user data from server
   */
  public async refreshUserData(): Promise<User> {
    try {
      const user = await this.getCurrentUser()
      return user
    } catch (error) {
      console.error('Refresh user data error:', error)
      throw error
    }
  }
}

// Export singleton instance
export const userService = UserService.getInstance()
export default userService
