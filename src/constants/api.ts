/**
 * API Constants and Endpoints
 * Centralized API endpoint definitions following RESTful conventions
 */

export const API_VERSION = 'v1'

// Base API paths
export const API_PATHS = {
  AUTH: '/auth',
  USERS: '/users',
  INFLUENCERS: '/influencers',
  CAMPAIGNS: '/campaigns',
} as const

// Auth endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: `${API_PATHS.AUTH}/login`,
  REGISTER: `${API_PATHS.AUTH}/register`,
  PASSWORD_RESET: {
    REQUEST: `${API_PATHS.AUTH}/password/reset/request`,
    CONFIRM: `${API_PATHS.AUTH}/password/reset/confirm`,
  },
  OTP: {
    VERIFY: `${API_PATHS.AUTH}/otp/verify`,
    RESEND: `${API_PATHS.AUTH}/otp/resend`,
  },
} as const

// User endpoints
export const USER_ENDPOINTS = {
  ME: `${API_PATHS.USERS}/me`,
  CHANGE_PASSWORD: `${API_PATHS.USERS}/change-password`,
} as const

// Influencer endpoints
export const INFLUENCER_ENDPOINTS = {
  LIST: API_PATHS.INFLUENCERS,
  BY_ID: (id: string) => `${API_PATHS.INFLUENCERS}/${id}`,
  CONNECT_INSTAGRAM: `${API_PATHS.INFLUENCERS}/connect`,
} as const

// Campaign endpoints
export const CAMPAIGN_ENDPOINTS = {
  LIST: API_PATHS.CAMPAIGNS,
  CREATE: API_PATHS.CAMPAIGNS,
  BY_ID: (id: string) => `${API_PATHS.CAMPAIGNS}/${id}`,
  APPLY: (id: string) => `${API_PATHS.CAMPAIGNS}/${id}/apply`,
} as const

// HTTP status codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const

// Request headers
export const HEADERS = {
  CONTENT_TYPE: 'Content-Type',
  AUTHORIZATION: 'Authorization',
  ACCEPT: 'Accept',
} as const

// Content types
export const CONTENT_TYPES = {
  JSON: 'application/json',
  FORM_DATA: 'multipart/form-data',
  URL_ENCODED: 'application/x-www-form-urlencoded',
} as const

// API response structure keys
export const API_RESPONSE_KEYS = {
  SUCCESS: 'success',
  MESSAGE: 'message',
  DATA: 'data',
  ERROR: 'error',
  ERRORS: 'errors',
} as const

// Local storage keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_DATA: 'user_data',
  THEME: 'theme',
  LANGUAGE: 'language',
} as const

// User roles
export const USER_ROLES = {
  INFLUENCER: 'INFLUENCER',
  BRAND: 'BRAND',
  ADMIN: 'ADMIN',
} as const

// Query parameter keys
export const QUERY_PARAMS = {
  CATEGORY: 'category',
  MIN_FOLLOWERS: 'minFollowers',
  MAX_FOLLOWERS: 'maxFollowers',
  LOCATION: 'location',
  PAGE: 'page',
  LIMIT: 'limit',
  SORT: 'sort',
  ORDER: 'order',
} as const

export default {
  API_VERSION,
  API_PATHS,
  AUTH_ENDPOINTS,
  USER_ENDPOINTS,
  INFLUENCER_ENDPOINTS,
  CAMPAIGN_ENDPOINTS,
  HTTP_STATUS,
  HEADERS,
  CONTENT_TYPES,
  API_RESPONSE_KEYS,
  STORAGE_KEYS,
  USER_ROLES,
  QUERY_PARAMS,
}
