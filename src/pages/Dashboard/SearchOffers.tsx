import { useState } from 'react'
import './SearchOffers.css'

interface OfferSearchFilters {
  search: string
  category: string[]
  budgetRange: { min: number; max: number }
  duration: string
  platform: string[]
  location: string
}

interface CampaignOffer {
  id: string
  title: string
  brand: string
  brandLogo: string
  description: string
  category: string[]
  budget: { min: number; max: number }
  duration: string
  platforms: string[]
  location: string
  requirements: string[]
  deadline: string
  applicants: number
  status: 'active' | 'closing_soon' | 'new'
}

const mockOffers: CampaignOffer[] = [
  {
    id: '1',
    title: 'Summer Fashion Collection 2024',
    brand: 'Fashion Brand X',
    brandLogo: '',
    description: 'Promote our latest summer collection with authentic lifestyle content',
    category: ['Fashion', 'Lifestyle'],
    budget: { min: 15000, max: 25000 },
    duration: '2 weeks',
    platforms: ['Instagram', 'YouTube'],
    location: 'Mumbai, India',
    requirements: ['10K+ followers', 'Fashion niche', 'High engagement'],
    deadline: '2024-02-15',
    applicants: 23,
    status: 'active'
  },
  {
    id: '2',
    title: 'Tech Product Launch Campaign',
    brand: 'TechCorp',
    brandLogo: '',
    description: 'Create engaging content for our new smartphone launch',
    category: ['Technology', 'Gadgets'],
    budget: { min: 20000, max: 35000 },
    duration: '3 weeks',
    platforms: ['Instagram', 'YouTube', 'TikTok'],
    location: 'Bangalore, India',
    requirements: ['Tech enthusiast', '50K+ followers', 'Video content'],
    deadline: '2024-02-20',
    applicants: 45,
    status: 'new'
  },
  {
    id: '3',
    title: 'Fitness Equipment Promotion',
    brand: 'FitLife',
    brandLogo: '',
    description: 'Showcase our premium fitness equipment in action',
    category: ['Fitness', 'Health'],
    budget: { min: 12000, max: 18000 },
    duration: '1 week',
    platforms: ['Instagram', 'TikTok'],
    location: 'Delhi, India',
    requirements: ['Fitness niche', 'Active lifestyle', '25K+ followers'],
    deadline: '2024-02-10',
    applicants: 67,
    status: 'closing_soon'
  },
  {
    id: '4',
    title: 'Beauty Brand Collaboration',
    brand: 'GlowUp Cosmetics',
    brandLogo: '',
    description: 'Create tutorials and reviews for our new makeup line',
    category: ['Beauty', 'Makeup'],
    budget: { min: 18000, max: 28000 },
    duration: '2 weeks',
    platforms: ['Instagram', 'YouTube'],
    location: 'Any location',
    requirements: ['Beauty content creator', '15K+ followers', 'Tutorial skills'],
    deadline: '2024-02-25',
    applicants: 34,
    status: 'active'
  }
]

const categories = [
  'Fashion', 'Beauty', 'Lifestyle', 'Technology', 'Fitness', 
  'Food', 'Travel', 'Gaming', 'Health', 'Education'
]

const platforms = ['Instagram', 'YouTube', 'TikTok', 'Twitter', 'Facebook']

export default function SearchOffers() {
  const [filters, setFilters] = useState<OfferSearchFilters>({
    search: '',
    category: [],
    budgetRange: { min: 0, max: 100000 },
    duration: '',
    platform: [],
    location: ''
  })

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const handleFilterChange = (key: keyof OfferSearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleCategoryToggle = (category: string) => {
    setFilters(prev => ({
      ...prev,
      category: prev.category.includes(category)
        ? prev.category.filter(c => c !== category)
        : [...prev.category, category]
    }))
  }

  const handlePlatformToggle = (platform: string) => {
    setFilters(prev => ({
      ...prev,
      platform: prev.platform.includes(platform)
        ? prev.platform.filter(p => p !== platform)
        : [...prev.platform, platform]
    }))
  }

  const formatBudget = (amount: number) => {
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`
    if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`
    return `₹${amount}`
  }

  const getStatusBadge = (status: string) => {
    const badges = {
      active: { class: 'status-active', text: 'Active' },
      new: { class: 'status-new', text: 'New' },
      closing_soon: { class: 'status-closing', text: 'Closing Soon' }
    }
    return badges[status as keyof typeof badges] || badges.active
  }

  return (
    <div className="search-offers">
      {/* Header */}
      <div className="search-header">
        <div className="search-title-section">
          <div className="search-icon">
            <i className="bi bi-search"></i>
          </div>
          <div>
            <h1 className="search-title">Search Offers</h1>
            <p className="search-subtitle">Discover amazing collaboration opportunities from top brands</p>
          </div>
        </div>
        <div className="search-actions">
          <button className="btn btn-outline-secondary">
            <i className="bi bi-funnel me-2"></i>
            Advanced Filters
          </button>
          <button className="btn btn-primary">
            <i className="bi bi-bookmark me-2"></i>
            Save Search
          </button>
        </div>
      </div>

      <div className="search-content">
        {/* Sidebar Filters */}
        <div className="search-sidebar">
          <div className="filters-section">
            <div className="filters-header">
              <h3>Filters</h3>
              <button className="clear-filters-btn">
                <i className="bi bi-arrow-clockwise me-1"></i>
                Clear All
              </button>
            </div>

            {/* Search Input */}
            <div className="filter-group">
              <label className="filter-label">Search</label>
              <div className="search-input-wrapper">
                <i className="bi bi-search search-input-icon"></i>
                <input
                  type="text"
                  className="form-control search-input"
                  placeholder="Search by brand or campaign..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="filter-group">
              <label className="filter-label">Category</label>
              <div className="category-filters">
                {categories.map(category => (
                  <label key={category} className="category-checkbox">
                    <input
                      type="checkbox"
                      checked={filters.category.includes(category)}
                      onChange={() => handleCategoryToggle(category)}
                    />
                    <span className="category-name">{category}</span>
                    <span className="category-count">(12)</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Budget Range */}
            <div className="filter-group">
              <label className="filter-label">Budget Range</label>
              <div className="budget-inputs">
                <input
                  type="number"
                  className="form-control budget-input"
                  placeholder="Min"
                  value={filters.budgetRange.min || ''}
                  onChange={(e) => handleFilterChange('budgetRange', {
                    ...filters.budgetRange,
                    min: parseInt(e.target.value) || 0
                  })}
                />
                <span className="budget-separator">to</span>
                <input
                  type="number"
                  className="form-control budget-input"
                  placeholder="Max"
                  value={filters.budgetRange.max || ''}
                  onChange={(e) => handleFilterChange('budgetRange', {
                    ...filters.budgetRange,
                    max: parseInt(e.target.value) || 100000
                  })}
                />
              </div>
            </div>

            {/* Platform Filter */}
            <div className="filter-group">
              <label className="filter-label">Platforms</label>
              <div className="platform-filters">
                {platforms.map(platform => (
                  <button
                    key={platform}
                    className={`platform-tag ${filters.platform.includes(platform) ? 'active' : ''}`}
                    onClick={() => handlePlatformToggle(platform)}
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="search-main">
          {/* Results Header */}
          <div className="results-header">
            <div className="results-info">
              <span className="results-count">{mockOffers.length} offers found</span>
            </div>
            <div className="results-controls">
              <div className="view-toggle">
                <button
                  className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  <i className="bi bi-list"></i>
                </button>
                <button
                  className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  <i className="bi bi-grid-3x3"></i>
                </button>
              </div>
              <select className="form-select sort-select">
                <option>Sort by Relevance</option>
                <option>Sort by Budget (High to Low)</option>
                <option>Sort by Budget (Low to High)</option>
                <option>Sort by Deadline</option>
                <option>Sort by Applicants</option>
              </select>
            </div>
          </div>

          {/* Results Grid */}
          <div className={`offers-grid ${viewMode}`}>
            {mockOffers.map(offer => (
              <div key={offer.id} className="offer-card">
                <div className="offer-header">
                  <div className="brand-info">
                    <div className="brand-logo">
                      {offer.brand.charAt(0)}
                    </div>
                    <div>
                      <h3 className="offer-title">{offer.title}</h3>
                      <p className="brand-name">{offer.brand}</p>
                    </div>
                  </div>
                  <div className={`status-badge ${getStatusBadge(offer.status).class}`}>
                    {getStatusBadge(offer.status).text}
                  </div>
                </div>

                <p className="offer-description">{offer.description}</p>

                <div className="offer-details">
                  <div className="detail-item">
                    <i className="bi bi-currency-rupee"></i>
                    <span>{formatBudget(offer.budget.min)} - {formatBudget(offer.budget.max)}</span>
                  </div>
                  <div className="detail-item">
                    <i className="bi bi-clock"></i>
                    <span>{offer.duration}</span>
                  </div>
                  <div className="detail-item">
                    <i className="bi bi-geo-alt"></i>
                    <span>{offer.location}</span>
                  </div>
                  <div className="detail-item">
                    <i className="bi bi-people"></i>
                    <span>{offer.applicants} applicants</span>
                  </div>
                </div>

                <div className="offer-categories">
                  {offer.category.map(cat => (
                    <span key={cat} className="category-tag">{cat}</span>
                  ))}
                </div>

                <div className="offer-platforms">
                  {offer.platforms.map(platform => (
                    <span key={platform} className="platform-icon">
                      <i className={`bi bi-${platform.toLowerCase()}`}></i>
                    </span>
                  ))}
                </div>

                <div className="offer-actions">
                  <button className="btn btn-outline-primary btn-sm">
                    <i className="bi bi-eye me-1"></i>
                    View Details
                  </button>
                  <button className="btn btn-primary btn-sm">
                    <i className="bi bi-send me-1"></i>
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
