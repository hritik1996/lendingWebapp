import { useState } from 'react'
import FilterCard from '../../components/Common/FilterCard'
import DataTable from '../../components/Common/DataTable'
import './SearchInfluencers.css'
import PageSectionHeader from '../../components/Common/PageSectionHeader'
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
interface InfluencerSearchFilters {
  search: string
  category: string[]
  followerRange: { min: number; max: number }
  engagementRange: { min: number; max: number }
  location: string
  platform: string[]
  verified: boolean
  priceRange: { min: number; max: number }
}

interface Influencer {
  id: string
  name: string
  handle: string
  avatar: string
  followers: number
  engagement: number
  category: string[]
  location: string
  platforms: string[]
  verified: boolean
  rate: number
  lastActive: string
}

const mockInfluencers: Influencer[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    handle: '@priyasharma',
    avatar: '',
    followers: 125000,
    engagement: 4.2,
    category: ['Fashion', 'Lifestyle'],
    location: 'Mumbai, India',
    platforms: ['Instagram', 'YouTube'],
    verified: true,
    rate: 15000,
    lastActive: '2 hours ago'
  },
  {
    id: '2',
    name: 'Rahul Verma',
    handle: '@rahulverma',
    avatar: '',
    followers: 89000,
    engagement: 3.8,
    category: ['Tech', 'Gaming'],
    location: 'Bangalore, India',
    platforms: ['Instagram', 'TikTok'],
    verified: false,
    rate: 12000,
    lastActive: '1 day ago'
  },
  {
    id: '3',
    name: 'Sneha Patel',
    handle: '@snehapatel',
    avatar: '',
    followers: 256000,
    engagement: 5.1,
    category: ['Beauty', 'Fashion'],
    location: 'Delhi, India',
    platforms: ['Instagram', 'YouTube', 'TikTok'],
    verified: true,
    rate: 25000,
    lastActive: '5 hours ago'
  }
]

const categoryOptions = [
  { id: 'fashion', label: 'Fashion', value: 'Fashion', count: 1250 },
  { id: 'beauty', label: 'Beauty', value: 'Beauty', count: 890 },
  { id: 'lifestyle', label: 'Lifestyle', value: 'Lifestyle', count: 2100 },
  { id: 'tech', label: 'Technology', value: 'Tech', count: 650 },
  { id: 'travel', label: 'Travel', value: 'Travel', count: 780 },
  { id: 'food', label: 'Food', value: 'Food', count: 560 },
  { id: 'fitness', label: 'Fitness', value: 'Fitness', count: 340 },
  { id: 'gaming', label: 'Gaming', value: 'Gaming', count: 290 }
]

const locationOptions = [
  { id: 'mumbai', label: 'Mumbai', value: 'Mumbai', count: 450 },
  { id: 'delhi', label: 'Delhi', value: 'Delhi', count: 380 },
  { id: 'bangalore', label: 'Bangalore', value: 'Bangalore', count: 320 },
  { id: 'hyderabad', label: 'Hyderabad', value: 'Hyderabad', count: 180 },
  { id: 'chennai', label: 'Chennai', value: 'Chennai', count: 150 },
  { id: 'kolkata', label: 'Kolkata', value: 'Kolkata', count: 120 }
]

const platformOptions = [
  { id: 'instagram', label: 'Instagram', value: 'Instagram', count: 2100 },
  { id: 'youtube', label: 'YouTube', value: 'YouTube', count: 1200 },
  { id: 'tiktok', label: 'TikTok', value: 'TikTok', count: 850 },
  { id: 'twitter', label: 'Twitter', value: 'Twitter', count: 650 }
]

export default function SearchInfluencers() {
  const [filters, setFilters] = useState<InfluencerSearchFilters>({
    search: '',
    category: [],
    followerRange: { min: 0, max: 0 },
    engagementRange: { min: 0, max: 0 },
    location: '',
    platform: [],
    verified: false,
    priceRange: { min: 0, max: 0 }
  })
  
  const [influencers] = useState<Influencer[]>(mockInfluencers)
  const [loading] = useState(false)
  const [sortColumn, setSortColumn] = useState<string>('')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')

  const handleFilterChange = (key: keyof InfluencerSearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleSort = (column: string, direction: 'asc' | 'desc') => {
    setSortColumn(column)
    setSortDirection(direction)
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const tableColumns = [
    {
      id: 'influencer',
      label: 'Influencer',
      sortable: true,
      width: '300px',
      render: (_value: any, row: Influencer) => (
        <div className="influencer-cell">
          <div className="influencer-avatar">
            {row.avatar ? (
              <img src={row.avatar} alt={row.name} />
            ) : (
              <div className="avatar-placeholder">
                {row.name.split(' ').map(n => n[0]).join('').toUpperCase()}
              </div>
            )}
            {row.verified && <i className="bi bi-patch-check-fill verified-badge"></i>}
          </div>
          <div className="influencer-info">
          <Tippy
        placement="top"
        animation="scale"
        interactive={true}
        content={
          <div>
            <div className="influencer-handle font-semibold">{row.handle}</div>
            <div className="influencer-categories flex gap-2 mt-1">
              {row.category.slice(0, 2).map((cat) => (
                <span key={cat} className="category-tag bg-gray-200 px-2 py-1 rounded text-xs">
                  {cat}
                </span>
              ))}
            </div>
          </div>
        }
      >
       
        <div className="name cursor-pointer">{row.name}</div>
      </Tippy>
          </div>
        </div>
      )
    },
    {
      id: 'followers',
      label: 'Followers',
      sortable: true,
      align: 'center' as const,
      render: (_value: any, row: Influencer) => (
        <div className="metric-cell">
          <div className="">{formatNumber(row.followers)}</div>
          <div className="metric-platforms">
            {row.platforms.map(platform => (
              <i key={platform} className={`bi bi-${platform.toLowerCase()}`}></i>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 'engagement',
      label: 'Engagement',
      sortable: true,
      align: 'center' as const,
      render: (_value: any, row: Influencer) => (
        <div className="engagement-cell">
          <div className="engagement-value">{row.engagement}%</div>
          <div className={`engagement-bar ${row.engagement >= 4 ? 'high' : row.engagement >= 2 ? 'medium' : 'low'}`}>
            <div 
              className="engagement-fill" 
              style={{ width: `${Math.min(row.engagement * 20, 100)}%` }}
            ></div>
          </div>
        </div>
      )
    },
    {
      id: 'location',
      label: 'Location',
      sortable: true,
      render: (_value: any, row: Influencer) => (
        <div className="location-cell">
          <i className="bi bi-geo-alt-fill"></i>
          {row.location}
        </div>
      )
    },
    {
      id: 'rate',
      label: 'Rate/Post',
      sortable: true,
      align: 'right' as const,
      render: (_value: any, row: Influencer) => (
        <div className="rate-cell">
          {formatCurrency(row.rate)}
        </div>
      )
    },
    {
      id: 'actions',
      label: 'Actions',
      align: 'center' as const,
      render: (_value: any, _row: Influencer) => (
        <>
        <div className="action-buttons">
        <Tippy content="View Influencer Details" placement="top" animation="scale">
        <button className="btn btn-outline-primary btn-sm">
          <i className="bi bi-eye"></i>
        </button>
      </Tippy>

      <Tippy content="Connect with Influencer" placement="top" animation="scale">
        <button className="btn btn-primary btn-sm" style={{ marginLeft: "10px" }}>
          <i className="bi bi-plus"></i>
        </button>
      </Tippy>
</div>
        </>
      )
    }
  ]

  return (
    <div className="search-influencers-page">
      
      <PageSectionHeader
        title="Search Influencers"
        subtitle="Discover and connect with top influencers for your campaigns"
        icon="bi bi-search"
        actions={(
          <>
            <button className="btn btn-outline"><i className="bi bi-funnel"></i> Advanced Filters</button>
            <button className="btn btn-primary"><i className="bi bi-bookmark-plus"></i> Save Search</button>
          </>
        )}
      />

      {/* Main Content */}
      <div className="search-content">
        {/* Filters Sidebar */}
        <div className="search-sidebar">
          <div className="filters-section">
            <div className="filters-header">
              <h3>Filters</h3>
              
              <button className="clear-filters-btn">
                <i className="bi bi-arrow-clockwise"></i> Clear All
              </button>
            </div>

            <FilterCard
              title="Search"
              type="search"
              placeholder="Search by name or handle..."
              value={filters.search}
              onChange={(value) => handleFilterChange('search', value)}
            />

            <FilterCard
              title="Category"
              type="multiselect"
              options={categoryOptions}
              value={filters.category}
              onChange={(value) => handleFilterChange('category', value)}
            />

            <FilterCard
              title="Followers"
              type="range"
              value={filters.followerRange}
              onChange={(value) => handleFilterChange('followerRange', value)}
              min={1000}
              max={10000000}
              step={1000}
              suffix="followers"
            />

            <FilterCard
              title="Engagement Rate"
              type="range"
              value={filters.engagementRange}
              onChange={(value) => handleFilterChange('engagementRange', value)}
              min={0}
              max={20}
              step={0.1}
              suffix="%"
            />

            <FilterCard
              title="Location"
              type="select"
              options={locationOptions}
              value={filters.location}
              onChange={(value) => handleFilterChange('location', value)}
              placeholder="Select location"
            />

            <FilterCard
              title="Platforms"
              type="multiselect"
              options={platformOptions}
              value={filters.platform}
              onChange={(value) => handleFilterChange('platform', value)}
            />

            <FilterCard
              title="Price Range"
              type="range"
              value={filters.priceRange}
              onChange={(value) => handleFilterChange('priceRange', value)}
              min={1000}
              max={100000}
              step={1000}
              suffix="₹"
            />
          </div>
        </div>

        {/* Results Section */}
        <div className="search-results">
          <div className="results-header">
            <div className="results-count">
              {influencers.length} influencers found
            </div>
            <div className="results-actions">
              <div className="view-toggle">
                <button className="view-btn active">
                  <i className="bi bi-list"></i>
                </button>
                <button className="view-btn">
                  <i className="bi bi-grid"></i>
                </button>
              </div>
              <select className="sort-select">
                <option>Sort by Relevance</option>
                <option>Followers (High to Low)</option>
                <option>Followers (Low to High)</option>
                <option>Engagement (High to Low)</option>
                <option>Price (Low to High)</option>
              </select>
            </div>
          </div>

          <div className="results-content">
            <DataTable
              columns={tableColumns}
              data={influencers}
              loading={loading}
              onSort={handleSort}
              sortColumn={sortColumn}
              sortDirection={sortDirection}
              emptyMessage="No influencers found matching your criteria"
              pagination={{
                currentPage: 1,
                totalPages: 5,
                pageSize: 10,
                totalItems: 50,
                onPageChange: (page) => console.log('Page:', page)
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
