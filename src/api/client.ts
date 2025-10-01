/**
 * HTTP Client
 * Centralized HTTP client with authentication and error handling
 */

import axios, { AxiosError } from 'axios'
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import { config } from '../config/environment'
import { 
  API_VERSION, 
  HTTP_STATUS, 
  HEADERS, 
  CONTENT_TYPES, 
  API_RESPONSE_KEYS 
} from '../constants/api'
import { storage } from '../utils/storage'
import type { ApiResponse, ApiError } from '../types/api'

export class HttpClient {
  private instance: AxiosInstance
  private static clientInstance: HttpClient

  private constructor() {
    this.instance = axios.create({
      baseURL: `${config.apiUrl}/api/${API_VERSION}`,
      timeout: 30000,
      headers: {
        [HEADERS.CONTENT_TYPE]: CONTENT_TYPES.JSON,
        [HEADERS.ACCEPT]: CONTENT_TYPES.JSON,
      },
    })

    this.setupInterceptors()
  }

  public static getInstance(): HttpClient {
    if (!HttpClient.clientInstance) {
      HttpClient.clientInstance = new HttpClient()
    }
    return HttpClient.clientInstance
  }

  private setupInterceptors(): void {
    // Request interceptor - Add auth token
    this.instance.interceptors.request.use(
      (config) => {
        const token = storage.getAccessToken()
        if (token) {
          config.headers[HEADERS.AUTHORIZATION] = `Bearer ${token}`
        }
        
        // Log request in development
        if (import.meta.env.DEV) {
          console.log(`🔵 ${config.method?.toUpperCase()} ${config.url}`, {
            params: config.params,
            data: config.data,
          })
        }
        
        return config
      },
      (error) => {
        console.error('Request interceptor error:', error)
        return Promise.reject(error)
      }
    )

    // Response interceptor - Handle common responses and errors
    this.instance.interceptors.response.use(
      (response: AxiosResponse) => {
        // Log response in development
        if (import.meta.env.DEV) {
          console.log(`🟢 ${response.status} ${response.config.url}`, response.data)
        }
        
        return response
      },
      (error: AxiosError) => {
        // Log error in development
        if (import.meta.env.DEV) {
          console.error(`🔴 ${error.response?.status} ${error.config?.url}`, error.response?.data)
        }
        
        return this.handleErrorResponse(error)
      }
    )
  }

  private handleErrorResponse(error: AxiosError): Promise<never> {
    const apiError: ApiError = {
      message: 'An unexpected error occurred',
      statusCode: error.response?.status,
    }

    if (error.response?.status === HTTP_STATUS.UNAUTHORIZED) {
      // Clear auth data and redirect to login
      storage.clearAuthData()
      apiError.message = 'Authentication required. Please log in again.'
      
      // Dispatch custom event for auth error
      window.dispatchEvent(new CustomEvent('auth:unauthorized'))
    } else if (error.response?.data) {
      // Extract error message from API response
      const responseData = error.response.data as any
      if (responseData[API_RESPONSE_KEYS.MESSAGE]) {
        apiError.message = responseData[API_RESPONSE_KEYS.MESSAGE]
      }
      if (responseData[API_RESPONSE_KEYS.ERROR]) {
        apiError.message = responseData[API_RESPONSE_KEYS.ERROR]
      }
      apiError.details = responseData
    } else if (error.message) {
      apiError.message = error.message
    }

    return Promise.reject(apiError)
  }

  // HTTP Methods
  public async get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.instance.get<ApiResponse<T>>(url, config)
    return response.data
  }

  public async post<T>(
    url: string, 
    data?: any, 
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.instance.post<ApiResponse<T>>(url, data, config)
    return response.data
  }

  public async put<T>(
    url: string, 
    data?: any, 
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.instance.put<ApiResponse<T>>(url, data, config)
    return response.data
  }

  public async patch<T>(
    url: string, 
    data?: any, 
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.instance.patch<ApiResponse<T>>(url, data, config)
    return response.data
  }

  public async delete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.instance.delete<ApiResponse<T>>(url, config)
    return response.data
  }

  // Utility methods
  public setAuthToken(token: string): void {
    this.instance.defaults.headers[HEADERS.AUTHORIZATION] = `Bearer ${token}`
  }

  public removeAuthToken(): void {
    delete this.instance.defaults.headers[HEADERS.AUTHORIZATION]
  }

  public getBaseURL(): string {
    return this.instance.defaults.baseURL || ''
  }

  // Raw axios instance for advanced usage
  public getAxiosInstance(): AxiosInstance {
    return this.instance
  }
}

// Export singleton instance
export const httpClient = HttpClient.getInstance()

// Export legacy api for backward compatibility
export const api = httpClient.getAxiosInstance()
export default httpClient

