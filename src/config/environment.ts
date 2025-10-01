/**
 * Environment Configuration
 * Centralized configuration for different environments
 */

export const Environment = {
  DEVELOPMENT: 'development',
  PRODUCTION: 'production',
  STAGING: 'staging'
} as const

export type Environment = typeof Environment[keyof typeof Environment]

interface EnvironmentConfig {
  apiUrl: string
  environment: Environment
  isDevelopment: boolean
  isProduction: boolean
  isStaging: boolean
}

const getEnvironment = (): Environment => {
  const env = import.meta.env.VITE_APP_ENV as Environment
  return env || Environment.DEVELOPMENT
}

const getApiUrl = (): string => {
  const apiUrl = import.meta.env.VITE_API_URL
  
  if (apiUrl) {
    return apiUrl
  }
  
  // Fallback based on environment
  const environment = getEnvironment()
  switch (environment) {
    case Environment.PRODUCTION:
      return 'https://api.influencetie.com'
    case Environment.STAGING:
      return 'https://api.influencetie.com'
    default:
      return 'http://localhost:4000'
  }
}

export const config: EnvironmentConfig = {
  apiUrl: getApiUrl(),
  environment: getEnvironment(),
  isDevelopment: getEnvironment() === Environment.DEVELOPMENT,
  isProduction: getEnvironment() === Environment.PRODUCTION,
  isStaging: getEnvironment() === Environment.STAGING
}

export default config
