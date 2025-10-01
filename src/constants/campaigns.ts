// Campaign Creation Constants - Optimized like Woob
export const CAMPAIGN_OBJECTIVES = [
  { value: 'content_creation', label: 'Content Creation', description: 'Get custom content created for your brand' },
  { value: 'influencer_marketing', label: 'Influencer Marketing', description: 'Partner with influencers to promote your brand' },
  { value: 'product_launch', label: 'Product Launch', description: 'Launch new products with influencer support' },
  { value: 'brand_awareness', label: 'Brand Awareness', description: 'Increase visibility and recognition' }
] as const

export const CAMPAIGN_CATEGORIES = [
  'Fashion & Beauty',
  'Technology', 
  'Food & Beverage',
  'Travel & Lifestyle',
  'Health & Fitness',
  'Gaming',
  'Business',
  'Entertainment',
  'Home & Living',
  'Automotive',
  'Parenting'
] as const

export const SOCIAL_PLATFORMS = [
  { value: 'instagram', label: 'Instagram', icon: 'bi-instagram' },
  { value: 'youtube', label: 'YouTube', icon: 'bi-youtube' },
  { value: 'facebook', label: 'Facebook', icon: 'bi-facebook' },
  { value: 'twitter', label: 'Twitter', icon: 'bi-twitter' },
  { value: 'linkedin', label: 'LinkedIn', icon: 'bi-linkedin' }
] as const

export const CONTENT_TYPES = [
  { value: 'video_content', label: 'Video Content', description: 'Video posts, reels, stories' },
  { value: 'image_content', label: 'Image Content', description: 'Photo posts and carousels' },
  { value: 'review', label: 'Product Review', description: 'Detailed product review' },
  { value: 'unboxing', label: 'Unboxing Video', description: 'Product unboxing content' }
] as const

export const BUDGET_RANGES = [
  { value: '10000-25000', label: '₹10,000 - ₹25,000', description: 'Starter campaigns' },
  { value: '25000-75000', label: '₹25,000 - ₹75,000', description: 'Standard campaigns' },
  { value: '75000-200000', label: '₹75,000 - ₹2,00,000', description: 'Premium campaigns' },
  { value: '200000+', label: '₹2,00,000+', description: 'Enterprise campaigns' }
] as const

export const CAMPAIGN_DURATION = [
  { value: '1-week', label: '1 Week', description: 'Quick campaign' },
  { value: '1-month', label: '1 Month', description: 'Standard campaign' },
  { value: '3-months', label: '3 Months', description: 'Long-term campaign' },
  { value: 'ongoing', label: 'Ongoing', description: 'Continuous partnership' }
] as const

export const INFLUENCER_TIERS = [
  { value: 'micro', label: 'Micro (10K-100K)', description: 'Good engagement, targeted reach' },
  { value: 'mid', label: 'Mid-tier (100K-1M)', description: 'Balanced reach and engagement' },
  { value: 'macro', label: 'Macro (1M+)', description: 'Large reach, brand awareness' }
] as const

export const CAMPAIGN_GOALS = [
  { value: 'brand_awareness', label: 'Brand Awareness', icon: 'bi-eye' },
  { value: 'engagement', label: 'Engagement', icon: 'bi-heart' },
  { value: 'sales', label: 'Sales & Conversions', icon: 'bi-cart' },
  { value: 'content_creation', label: 'Content Creation', icon: 'bi-camera' }
] as const

export const CAMPAIGN_REQUIREMENTS = [
  { value: 'brand_mention', label: 'Brand Mention Required', description: 'Must mention brand name' },
  { value: 'hashtag_required', label: 'Specific Hashtags', description: 'Use provided hashtags' },
  { value: 'disclosure_required', label: 'Disclosure Required', description: '#ad or #sponsored disclosure' },
  { value: 'approval_required', label: 'Content Approval', description: 'Content must be approved before posting' }
] as const

export const CAMPAIGN_STATUS = {
  DRAFT: 'draft',
  ACTIVE: 'active',
  PAUSED: 'paused',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
} as const

export const CAMPAIGN_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent'
} as const
