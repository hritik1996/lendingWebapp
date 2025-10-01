/**
 * Services Index
 * Centralized export for all services
 */

// Export services
export { authService, AuthService } from './authService'
export { userService, UserService } from './userService'
export { influencerService, InfluencerService } from './influencerService'
export { campaignService, CampaignService } from './campaignService'

// Export HTTP client
export { httpClient, HttpClient, api } from '../api/client'

// Export storage utilities
export { storage, StorageManager } from '../utils/storage'

// Export configuration
export { config } from '../config/environment'

// Export constants
export * from '../constants/api'

// Export types
export * from '../types/api'

// Import services for internal use
import { authService } from './authService'
import { userService } from './userService'
import { influencerService } from './influencerService'
import { campaignService } from './campaignService'
import { httpClient } from '../api/client'
import { storage } from '../utils/storage'
import { config } from '../config/environment'

// Initialize services (call this in your main.tsx)
export const initializeServices = () => {
  // Initialize auth state
  authService.initializeAuth()
  
  // Add global error handlers
  window.addEventListener('auth:unauthorized', () => {
    // Handle unauthorized errors (redirect to login, show notification, etc.)
    console.warn('User unauthorized - redirecting to login')
  })
  
  window.addEventListener('auth:logout', () => {
    // Handle logout events
    console.info('User logged out')
  })
}

// Utility function to check if all services are ready
export const areServicesReady = (): boolean => {
  try {
    // Basic health check
    return !!(
      authService &&
      userService &&
      influencerService &&
      campaignService &&
      httpClient
    )
  } catch (error) {
    console.error('Services health check failed:', error)
    return false
  }
}

export default {
  authService,
  userService,
  influencerService,
  campaignService,
  httpClient,
  storage,
  config,
  initializeServices,
  areServicesReady,
}
