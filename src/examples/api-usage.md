# API Integration Usage Examples

This document provides comprehensive examples of how to use the new API integration system.

## Environment Configuration

The system automatically detects the environment and uses the appropriate API URL:

- **Development**: `http://localhost:4000` (from .env.development or fallback)
- **Production**: `https://api.influencetie.com` (from .env.production)
- **Staging**: `https://api.influencetie.com` (when VITE_APP_ENV=staging)

## Authentication Examples

### Login
```typescript
import { useAuth } from '../context/AuthContext'

function LoginComponent() {
  const { login, isLoading } = useAuth()

  const handleLogin = async () => {
    try {
      await login({
        email: 'user1@example.com',
        password: 'Pass1234'
      })
      console.log('Login successful!')
    } catch (error) {
      console.error('Login failed:', error)
    }
  }

  return (
    <button onClick={handleLogin} disabled={isLoading}>
      {isLoading ? 'Logging in...' : 'Login'}
    </button>
  )
}
```

### Registration
```typescript
import { useAuth } from '../context/AuthContext'

function RegisterComponent() {
  const { register, isLoading } = useAuth()

  const handleRegister = async () => {
    try {
      await register({
        email: 'user1@example.com',
        password: 'Pass1234',
        role: 'INFLUENCER',
        firstName: 'Test',
        lastName: 'User',
        phone: '+911234567890'
      })
      console.log('Registration successful!')
    } catch (error) {
      console.error('Registration failed:', error)
    }
  }

  return (
    <button onClick={handleRegister} disabled={isLoading}>
      {isLoading ? 'Registering...' : 'Register'}
    </button>
  )
}
```

### OTP Verification
```typescript
import { useAuth } from '../context/AuthContext'

function OtpVerificationComponent() {
  const { verifyOtp, resendOtp } = useAuth()

  const handleVerifyOtp = async () => {
    try {
      await verifyOtp('user1@example.com', '123456')
      console.log('OTP verified successfully!')
    } catch (error) {
      console.error('OTP verification failed:', error)
    }
  }

  const handleResendOtp = async () => {
    try {
      await resendOtp('user1@example.com')
      console.log('OTP resent successfully!')
    } catch (error) {
      console.error('Failed to resend OTP:', error)
    }
  }

  return (
    <div>
      <button onClick={handleVerifyOtp}>Verify OTP</button>
      <button onClick={handleResendOtp}>Resend OTP</button>
    </div>
  )
}
```

## User Profile Examples

### Get Current User
```typescript
import { userService } from '../services'

function ProfileComponent() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await userService.getCurrentUser()
        setUser(userData)
      } catch (error) {
        console.error('Failed to fetch user:', error)
      }
    }

    fetchUser()
  }, [])

  return <div>Welcome, {user?.firstName}!</div>
}
```

### Update Profile
```typescript
import { userService } from '../services'

function EditProfileComponent() {
  const handleUpdateProfile = async () => {
    try {
      const updatedUser = await userService.updateProfile({
        bio: 'Creator',
        website: 'https://example.com',
        location: 'Mumbai'
      })
      console.log('Profile updated:', updatedUser)
    } catch (error) {
      console.error('Failed to update profile:', error)
    }
  }

  return <button onClick={handleUpdateProfile}>Update Profile</button>
}
```

### Change Password
```typescript
import { userService } from '../services'

function ChangePasswordComponent() {
  const handleChangePassword = async () => {
    try {
      await userService.changePassword({
        currentPassword: 'Pass1234',
        newPassword: 'NewPass123'
      })
      console.log('Password changed successfully!')
    } catch (error) {
      console.error('Failed to change password:', error)
    }
  }

  return <button onClick={handleChangePassword}>Change Password</button>
}
```

## Influencer Examples

### Get Influencers with Filters
```typescript
import { influencerService } from '../services'

function InfluencersListComponent() {
  const [influencers, setInfluencers] = useState([])

  useEffect(() => {
    const fetchInfluencers = async () => {
      try {
        const response = await influencerService.getInfluencers({
          category: 'fashion',
          minFollowers: 10000,
          location: 'Delhi',
          page: 1,
          limit: 10
        })
        setInfluencers(response.data)
      } catch (error) {
        console.error('Failed to fetch influencers:', error)
      }
    }

    fetchInfluencers()
  }, [])

  return (
    <div>
      {influencers.map(influencer => (
        <div key={influencer.id}>{influencer.user.firstName}</div>
      ))}
    </div>
  )
}
```

### Get Influencer by ID
```typescript
import { influencerService } from '../services'

function InfluencerProfileComponent({ influencerId }) {
  const [influencer, setInfluencer] = useState(null)

  useEffect(() => {
    const fetchInfluencer = async () => {
      try {
        const influencerData = await influencerService.getInfluencerById(influencerId)
        setInfluencer(influencerData)
      } catch (error) {
        console.error('Failed to fetch influencer:', error)
      }
    }

    fetchInfluencer()
  }, [influencerId])

  return <div>Influencer: {influencer?.user.firstName}</div>
}
```

### Connect Instagram
```typescript
import { influencerService } from '../services'

function ConnectInstagramComponent() {
  const handleConnectInstagram = async () => {
    try {
      const updatedProfile = await influencerService.connectInstagram({
        accessToken: 'ig_access_token',
        userId: 'ig_user_id'
      })
      console.log('Instagram connected:', updatedProfile)
    } catch (error) {
      console.error('Failed to connect Instagram:', error)
    }
  }

  return <button onClick={handleConnectInstagram}>Connect Instagram</button>
}
```

## Campaign Examples

### Create Campaign (Brand)
```typescript
import { campaignService } from '../services'

function CreateCampaignComponent() {
  const handleCreateCampaign = async () => {
    try {
      const campaign = await campaignService.createCampaign({
        title: 'Diwali Promo',
        description: 'Reels + Posts',
        budget: 50000,
        category: 'fashion',
        startDate: '2025-10-01T00:00:00Z',
        endDate: '2025-10-31T00:00:00Z'
      })
      console.log('Campaign created:', campaign)
    } catch (error) {
      console.error('Failed to create campaign:', error)
    }
  }

  return <button onClick={handleCreateCampaign}>Create Campaign</button>
}
```

### Get Campaigns
```typescript
import { campaignService } from '../services'

function CampaignsListComponent() {
  const [campaigns, setCampaigns] = useState([])

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const response = await campaignService.getCampaigns({
          category: 'fashion',
          status: 'ACTIVE',
          page: 1,
          limit: 10
        })
        setCampaigns(response.data)
      } catch (error) {
        console.error('Failed to fetch campaigns:', error)
      }
    }

    fetchCampaigns()
  }, [])

  return (
    <div>
      {campaigns.map(campaign => (
        <div key={campaign.id}>{campaign.title}</div>
      ))}
    </div>
  )
}
```

### Apply to Campaign (Influencer)
```typescript
import { campaignService } from '../services'

function ApplyCampaignComponent({ campaignId }) {
  const handleApply = async () => {
    try {
      const application = await campaignService.applyCampaign(campaignId, {
        proposedRate: 12000,
        message: 'I would love to work on this campaign!'
      })
      console.log('Application submitted:', application)
    } catch (error) {
      console.error('Failed to apply to campaign:', error)
    }
  }

  return <button onClick={handleApply}>Apply to Campaign</button>
}
```

## React Query Integration

### Using with React Query (Recommended)
```typescript
import { useQuery, useMutation } from '@tanstack/react-query'
import { influencerService, campaignService } from '../services'

function InfluencersWithQuery() {
  // Query for influencers list
  const { data: influencers, isLoading, error } = useQuery({
    queryKey: ['influencers', { category: 'fashion' }],
    queryFn: () => influencerService.getInfluencers({ category: 'fashion' })
  })

  // Mutation for connecting Instagram
  const connectInstagramMutation = useMutation({
    mutationFn: influencerService.connectInstagram,
    onSuccess: () => {
      // Refetch influencers or update cache
      console.log('Instagram connected successfully!')
    }
  })

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>

  return (
    <div>
      {influencers?.data.map(influencer => (
        <div key={influencer.id}>{influencer.user.firstName}</div>
      ))}
    </div>
  )
}
```

## Error Handling

### Global Error Handling
```typescript
// The HTTP client automatically handles common errors:
// - 401 Unauthorized: Clears auth data and dispatches 'auth:unauthorized' event
// - Other errors: Extracts error message from API response

// Listen to auth events in your components
useEffect(() => {
  const handleUnauthorized = () => {
    // Redirect to login or show notification
    console.log('User needs to login again')
  }

  window.addEventListener('auth:unauthorized', handleUnauthorized)
  return () => window.removeEventListener('auth:unauthorized', handleUnauthorized)
}, [])
```

### Custom Error Handling
```typescript
import { authService } from '../services'

async function loginWithErrorHandling(credentials) {
  try {
    const result = await authService.login(credentials)
    return { success: true, data: result }
  } catch (error) {
    return { 
      success: false, 
      error: error.message || 'Login failed' 
    }
  }
}
```

## Direct HTTP Client Usage

### For Custom Endpoints
```typescript
import { httpClient } from '../services'

// Custom API call
const customEndpoint = async () => {
  try {
    const response = await httpClient.get('/custom/endpoint', {
      params: { customParam: 'value' }
    })
    return response.data
  } catch (error) {
    console.error('Custom endpoint error:', error)
    throw error
  }
}
```

## Constants Usage

```typescript
import { USER_ROLES, HTTP_STATUS, STORAGE_KEYS } from '../services'

// Check user role
if (user.role === USER_ROLES.INFLUENCER) {
  // Show influencer specific UI
}

// Check storage
const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)

// Handle HTTP status
if (response.status === HTTP_STATUS.UNAUTHORIZED) {
  // Handle unauthorized
}
```

## Tips for Production Usage

1. **Environment Variables**: Set appropriate VITE_API_URL in your deployment
2. **Error Boundaries**: Wrap your app in error boundaries for better UX
3. **Loading States**: Always handle loading states in your components
4. **Type Safety**: Use the provided TypeScript types for better development experience
5. **Caching**: Use React Query for automatic caching and background updates
6. **Offline Support**: Consider implementing offline support with React Query
7. **Rate Limiting**: The HTTP client includes request/response logging in development

## Migration from Old API

If you have existing API calls, you can gradually migrate by:

1. Import the new services: `import { authService } from '../services'`
2. Replace direct axios calls with service methods
3. Update error handling to use the new error structure
4. Remove old API client imports

The new system is backward compatible with the existing `api` export for legacy code.
