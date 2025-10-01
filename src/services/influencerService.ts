/**
 * Influencer Service
 * Handles influencer-related API calls
 */

import { httpClient } from '../api/client'
import { INFLUENCER_ENDPOINTS, QUERY_PARAMS } from '../constants/api'
import type {
  InfluencerProfile,
  InfluencerFilters,
  ConnectInstagramRequest,
  PaginatedResponse,
} from '../types/api'

export class InfluencerService {
  private static instance: InfluencerService

  private constructor() {}

  public static getInstance(): InfluencerService {
    if (!InfluencerService.instance) {
      InfluencerService.instance = new InfluencerService()
    }
    return InfluencerService.instance
  }

  /**
   * Get influencers list with filters
   */
  public async getInfluencers(
    filters: InfluencerFilters = {}
  ): Promise<PaginatedResponse<InfluencerProfile>> {
    try {
      const params: Record<string, any> = {}

      // Map filters to query parameters
      if (filters.category) params[QUERY_PARAMS.CATEGORY] = filters.category
      if (filters.minFollowers) params[QUERY_PARAMS.MIN_FOLLOWERS] = filters.minFollowers
      if (filters.maxFollowers) params[QUERY_PARAMS.MAX_FOLLOWERS] = filters.maxFollowers
      if (filters.location) params[QUERY_PARAMS.LOCATION] = filters.location
      if (filters.page) params[QUERY_PARAMS.PAGE] = filters.page
      if (filters.limit) params[QUERY_PARAMS.LIMIT] = filters.limit
      if (filters.sort) params[QUERY_PARAMS.SORT] = filters.sort
      if (filters.order) params[QUERY_PARAMS.ORDER] = filters.order

      const response = await httpClient.get<PaginatedResponse<InfluencerProfile>>(
        INFLUENCER_ENDPOINTS.LIST,
        { params }
      )

      if (response.success && response.data) {
        return response.data
      }

      throw new Error(response.message || 'Failed to fetch influencers')
    } catch (error) {
      console.error('Get influencers error:', error)
      throw error
    }
  }

  /**
   * Get influencer by ID
   */
  public async getInfluencerById(influencerId: string): Promise<InfluencerProfile> {
    try {
      const response = await httpClient.get<InfluencerProfile>(
        INFLUENCER_ENDPOINTS.BY_ID(influencerId)
      )

      if (response.success && response.data) {
        return response.data
      }

      throw new Error(response.message || 'Failed to fetch influencer')
    } catch (error) {
      console.error('Get influencer by ID error:', error)
      throw error
    }
  }

  /**
   * Connect Instagram account
   */
  public async connectInstagram(
    connectionData: ConnectInstagramRequest
  ): Promise<InfluencerProfile> {
    try {
      const response = await httpClient.post<InfluencerProfile>(
        INFLUENCER_ENDPOINTS.CONNECT_INSTAGRAM,
        {
          access_token: connectionData.accessToken,
          user_id: connectionData.userId,
        }
      )

      if (response.success && response.data) {
        // Dispatch Instagram connection event
        window.dispatchEvent(new CustomEvent('influencer:instagramConnected', {
          detail: response.data
        }))

        return response.data
      }

      throw new Error(response.message || 'Failed to connect Instagram')
    } catch (error) {
      console.error('Connect Instagram error:', error)
      throw error
    }
  }

  /**
   * Search influencers by keyword
   */
  public async searchInfluencers(
    _keyword: string,
    filters: Omit<InfluencerFilters, 'category'> = {}
  ): Promise<PaginatedResponse<InfluencerProfile>> {
    try {
      const searchFilters: InfluencerFilters = {
        ...filters,
        // Add search functionality when backend supports it
      }

      return await this.getInfluencers(searchFilters)
    } catch (error) {
      console.error('Search influencers error:', error)
      throw error
    }
  }

  /**
   * Get influencers by category
   */
  public async getInfluencersByCategory(
    category: string,
    filters: Omit<InfluencerFilters, 'category'> = {}
  ): Promise<PaginatedResponse<InfluencerProfile>> {
    try {
      return await this.getInfluencers({
        ...filters,
        category,
      })
    } catch (error) {
      console.error('Get influencers by category error:', error)
      throw error
    }
  }

  /**
   * Get influencers by location
   */
  public async getInfluencersByLocation(
    location: string,
    filters: Omit<InfluencerFilters, 'location'> = {}
  ): Promise<PaginatedResponse<InfluencerProfile>> {
    try {
      return await this.getInfluencers({
        ...filters,
        location,
      })
    } catch (error) {
      console.error('Get influencers by location error:', error)
      throw error
    }
  }

  /**
   * Get top influencers (most followers)
   */
  public async getTopInfluencers(
    limit: number = 10
  ): Promise<PaginatedResponse<InfluencerProfile>> {
    try {
      return await this.getInfluencers({
        limit,
        sort: 'followersCount',
        order: 'desc',
      })
    } catch (error) {
      console.error('Get top influencers error:', error)
      throw error
    }
  }

  /**
   * Get trending influencers (highest engagement)
   */
  public async getTrendingInfluencers(
    limit: number = 10
  ): Promise<PaginatedResponse<InfluencerProfile>> {
    try {
      return await this.getInfluencers({
        limit,
        sort: 'engagementRate',
        order: 'desc',
      })
    } catch (error) {
      console.error('Get trending influencers error:', error)
      throw error
    }
  }
}

// Export singleton instance
export const influencerService = InfluencerService.getInstance()
export default influencerService
