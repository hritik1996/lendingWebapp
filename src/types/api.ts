/**
 * API Type Definitions
 * Centralized type definitions for API requests and responses
 */

// Common API response structure
export interface ApiResponse<T = any> {
  success: boolean
  message: string
  data: T
  error?: string
  errors?: Record<string, string[]>
}

// Pagination
export interface PaginationParams {
  page?: number
  limit?: number
  sort?: string
  order?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// User types
export interface User {
  id: string
  email: string
  firstName?: string
  lastName?: string
  companyName?: string
  phone?: string
  role: 'INFLUENCER' | 'BRAND' | 'ADMIN'
  isEmailVerified: boolean
  bio?: string
  website?: string
  profilePicture?: string
  createdAt: string
  updatedAt?: string
}

// Auth types
export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  role: 'INFLUENCER' | 'BRAND'
  firstName?: string
  lastName?: string
  companyName?: string
  phone: string
}

export interface AuthResponse {
  user: User
  token: string
  refreshToken?: string
  requiresEmailVerification?: boolean
}

export interface PasswordResetRequest {
  email: string
}

export interface PasswordResetConfirm {
  email: string
  otp: string
  newPassword: string
}

export interface OtpVerifyRequest {
  email: string
  otp: string
}

export interface OtpResendRequest {
  email: string
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

// Influencer types
export interface InfluencerProfile {
  id: string
  userId: string
  user: User
  instagramHandle?: string
  instagramId?: string
  followersCount?: number
  engagementRate?: number
  category?: string[]
  location?: string
  avgPostReach?: number
  avgStoryReach?: number
  isInstagramConnected: boolean
  createdAt: string
  updatedAt?: string
}

export interface InfluencerFilters extends PaginationParams {
  category?: string
  minFollowers?: number
  maxFollowers?: number
  location?: string
  minEngagement?: number
  maxEngagement?: number
}

export interface ConnectInstagramRequest {
  accessToken: string
  userId: string
}

// Campaign types
export interface Campaign {
  id: string
  title: string
  description: string
  budget: number
  category: string
  startDate: string
  endDate: string
  brandId: string
  brand: User
  requirements?: string
  deliverables?: string
  status: 'DRAFT' | 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'CANCELLED'
  applicationsCount?: number
  createdAt: string
  updatedAt?: string
}

export interface CreateCampaignRequest {
  title: string
  description: string
  budget: number
  category: string
  startDate: string
  endDate: string
  requirements?: string
  deliverables?: string
}

export interface CampaignApplication {
  id: string
  campaignId: string
  influencerId: string
  proposedRate: number
  message?: string
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED'
  influencer: InfluencerProfile
  campaign: Campaign
  createdAt: string
  updatedAt?: string
}

export interface ApplyCampaignRequest {
  proposedRate: number
  message?: string
}

// Update profile types
export interface UpdateProfileRequest {
  firstName?: string
  lastName?: string
  companyName?: string
  bio?: string
  website?: string
  phone?: string
  location?: string
  category?: string[]
}

// Error types
export interface ApiError {
  message: string
  code?: string
  statusCode?: number
  details?: any
}

// Request configuration
export interface RequestConfig {
  headers?: Record<string, string>
  params?: Record<string, any>
  timeout?: number
}

// Note: This file only exports types, no default export needed for types
