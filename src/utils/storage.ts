/**
 * Storage Utilities
 * Centralized storage management with type safety
 */

import { STORAGE_KEYS } from '../constants/api'

export class StorageManager {
  private static instance: StorageManager
  
  private constructor() {}
  
  public static getInstance(): StorageManager {
    if (!StorageManager.instance) {
      StorageManager.instance = new StorageManager()
    }
    return StorageManager.instance
  }
  
  // Generic storage methods
  public setItem<T>(key: string, value: T): void {
    try {
      const serializedValue = JSON.stringify(value)
      localStorage.setItem(key, serializedValue)
    } catch (error) {
      console.error('Error saving to localStorage:', error)
    }
  }
  
  public getItem<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error('Error reading from localStorage:', error)
      return null
    }
  }
  
  public removeItem(key: string): void {
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error('Error removing from localStorage:', error)
    }
  }
  
  public clear(): void {
    try {
      localStorage.clear()
    } catch (error) {
      console.error('Error clearing localStorage:', error)
    }
  }
  
  // Auth specific methods
  public setAccessToken(token: string): void {
    this.setItem(STORAGE_KEYS.ACCESS_TOKEN, token)
  }
  
  public getAccessToken(): string | null {
    return this.getItem<string>(STORAGE_KEYS.ACCESS_TOKEN)
  }
  
  public removeAccessToken(): void {
    this.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
  }
  
  public setRefreshToken(token: string): void {
    this.setItem(STORAGE_KEYS.REFRESH_TOKEN, token)
  }
  
  public getRefreshToken(): string | null {
    return this.getItem<string>(STORAGE_KEYS.REFRESH_TOKEN)
  }
  
  public removeRefreshToken(): void {
    this.removeItem(STORAGE_KEYS.REFRESH_TOKEN)
  }
  
  public setUserData(userData: any): void {
    this.setItem(STORAGE_KEYS.USER_DATA, userData)
  }
  
  public getUserData<T>(): T | null {
    return this.getItem<T>(STORAGE_KEYS.USER_DATA)
  }
  
  public removeUserData(): void {
    this.removeItem(STORAGE_KEYS.USER_DATA)
  }
  
  // Clear all auth related data
  public clearAuthData(): void {
    this.removeAccessToken()
    this.removeRefreshToken()
    this.removeUserData()
  }
  
  // Check if user is authenticated
  public isAuthenticated(): boolean {
    const token = this.getAccessToken()
    return !!token
  }
}

// Export singleton instance
export const storage = StorageManager.getInstance()
export default storage
