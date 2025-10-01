/**
 * Campaign Service
 * Handles campaign-related API calls
 */

import { httpClient } from '../api/client'
import { CAMPAIGN_ENDPOINTS, QUERY_PARAMS } from '../constants/api'
import type {
  Campaign,
  CreateCampaignRequest,
  CampaignApplication,
  ApplyCampaignRequest,
  PaginatedResponse,
  PaginationParams,
} from '../types/api'

export interface CampaignFilters extends PaginationParams {
  category?: string
  minBudget?: number
  maxBudget?: number
  status?: string
  brandId?: string
  startDate?: string
  endDate?: string
}

export class CampaignService {
  private static instance: CampaignService

  private constructor() {}

  public static getInstance(): CampaignService {
    if (!CampaignService.instance) {
      CampaignService.instance = new CampaignService()
    }
    return CampaignService.instance
  }

  /**
   * Create a new campaign (Brand only)
   */
  public async createCampaign(campaignData: CreateCampaignRequest): Promise<Campaign> {
    try {
      const response = await httpClient.post<Campaign>(
        CAMPAIGN_ENDPOINTS.CREATE,
        campaignData
      )

      if (response.success && response.data) {
        // Dispatch campaign created event
        window.dispatchEvent(new CustomEvent('campaign:created', {
          detail: response.data
        }))

        return response.data
      }

      throw new Error(response.message || 'Failed to create campaign')
    } catch (error) {
      console.error('Create campaign error:', error)
      throw error
    }
  }

  /**
   * Get campaigns list with filters
   */
  public async getCampaigns(
    filters: CampaignFilters = {}
  ): Promise<PaginatedResponse<Campaign>> {
    try {
      const params: Record<string, any> = {}

      // Map filters to query parameters
      if (filters.category) params[QUERY_PARAMS.CATEGORY] = filters.category
      if (filters.minBudget) params['minBudget'] = filters.minBudget
      if (filters.maxBudget) params['maxBudget'] = filters.maxBudget
      if (filters.status) params['status'] = filters.status
      if (filters.brandId) params['brandId'] = filters.brandId
      if (filters.startDate) params['startDate'] = filters.startDate
      if (filters.endDate) params['endDate'] = filters.endDate
      if (filters.page) params[QUERY_PARAMS.PAGE] = filters.page
      if (filters.limit) params[QUERY_PARAMS.LIMIT] = filters.limit
      if (filters.sort) params[QUERY_PARAMS.SORT] = filters.sort
      if (filters.order) params[QUERY_PARAMS.ORDER] = filters.order

      const response = await httpClient.get<PaginatedResponse<Campaign>>(
        CAMPAIGN_ENDPOINTS.LIST,
        { params }
      )

      if (response.success && response.data) {
        return response.data
      }

      throw new Error(response.message || 'Failed to fetch campaigns')
    } catch (error) {
      console.error('Get campaigns error:', error)
      throw error
    }
  }

  /**
   * Get campaign by ID
   */
  public async getCampaignById(campaignId: string): Promise<Campaign> {
    try {
      const response = await httpClient.get<Campaign>(
        CAMPAIGN_ENDPOINTS.BY_ID(campaignId)
      )

      if (response.success && response.data) {
        return response.data
      }

      throw new Error(response.message || 'Failed to fetch campaign')
    } catch (error) {
      console.error('Get campaign by ID error:', error)
      throw error
    }
  }

  /**
   * Apply to campaign (Influencer only)
   */
  public async applyCampaign(
    campaignId: string,
    applicationData: ApplyCampaignRequest
  ): Promise<CampaignApplication> {
    try {
      const response = await httpClient.post<CampaignApplication>(
        CAMPAIGN_ENDPOINTS.APPLY(campaignId),
        applicationData
      )

      if (response.success && response.data) {
        // Dispatch campaign application event
        window.dispatchEvent(new CustomEvent('campaign:applied', {
          detail: { campaignId, application: response.data }
        }))

        return response.data
      }

      throw new Error(response.message || 'Failed to apply to campaign')
    } catch (error) {
      console.error('Apply campaign error:', error)
      throw error
    }
  }

  /**
   * Update campaign (Brand only)
   */
  public async updateCampaign(
    campaignId: string,
    updateData: Partial<CreateCampaignRequest>
  ): Promise<Campaign> {
    try {
      const response = await httpClient.put<Campaign>(
        CAMPAIGN_ENDPOINTS.BY_ID(campaignId),
        updateData
      )

      if (response.success && response.data) {
        // Dispatch campaign updated event
        window.dispatchEvent(new CustomEvent('campaign:updated', {
          detail: response.data
        }))

        return response.data
      }

      throw new Error(response.message || 'Failed to update campaign')
    } catch (error) {
      console.error('Update campaign error:', error)
      throw error
    }
  }

  /**
   * Delete campaign (Brand only)
   */
  public async deleteCampaign(campaignId: string): Promise<void> {
    try {
      const response = await httpClient.delete<void>(
        CAMPAIGN_ENDPOINTS.BY_ID(campaignId)
      )

      if (response.success) {
        // Dispatch campaign deleted event
        window.dispatchEvent(new CustomEvent('campaign:deleted', {
          detail: { campaignId }
        }))
      } else {
        throw new Error(response.message || 'Failed to delete campaign')
      }
    } catch (error) {
      console.error('Delete campaign error:', error)
      throw error
    }
  }

  /**
   * Get campaigns by category
   */
  public async getCampaignsByCategory(
    category: string,
    filters: Omit<CampaignFilters, 'category'> = {}
  ): Promise<PaginatedResponse<Campaign>> {
    try {
      return await this.getCampaigns({
        ...filters,
        category,
      })
    } catch (error) {
      console.error('Get campaigns by category error:', error)
      throw error
    }
  }

  /**
   * Get active campaigns
   */
  public async getActiveCampaigns(
    filters: Omit<CampaignFilters, 'status'> = {}
  ): Promise<PaginatedResponse<Campaign>> {
    try {
      return await this.getCampaigns({
        ...filters,
        status: 'ACTIVE',
      })
    } catch (error) {
      console.error('Get active campaigns error:', error)
      throw error
    }
  }

  /**
   * Get campaigns by budget range
   */
  public async getCampaignsByBudget(
    minBudget: number,
    maxBudget: number,
    filters: Omit<CampaignFilters, 'minBudget' | 'maxBudget'> = {}
  ): Promise<PaginatedResponse<Campaign>> {
    try {
      return await this.getCampaigns({
        ...filters,
        minBudget,
        maxBudget,
      })
    } catch (error) {
      console.error('Get campaigns by budget error:', error)
      throw error
    }
  }

  /**
   * Get trending campaigns (most applications)
   */
  public async getTrendingCampaigns(
    limit: number = 10
  ): Promise<PaginatedResponse<Campaign>> {
    try {
      return await this.getCampaigns({
        limit,
        sort: 'applicationsCount',
        order: 'desc',
        status: 'ACTIVE',
      })
    } catch (error) {
      console.error('Get trending campaigns error:', error)
      throw error
    }
  }

  /**
   * Search campaigns by keyword
   */
  public async searchCampaigns(
    _keyword: string,
    filters: CampaignFilters = {}
  ): Promise<PaginatedResponse<Campaign>> {
    try {
      // Add search functionality when backend supports it
      // For now, return filtered campaigns
      return await this.getCampaigns(filters)
    } catch (error) {
      console.error('Search campaigns error:', error)
      throw error
    }
  }
}

// Export singleton instance
export const campaignService = CampaignService.getInstance()
export default campaignService
