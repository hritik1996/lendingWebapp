import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageSectionHeader from '../../components/Common/PageSectionHeader'
import './InfluencerDiscovery.css'

interface InfluencerFilters {
  platform: 'instagram' | 'youtube' | 'tiktok'
  followers: { min: number; max: number }
  engagementRate: { min: number; max: number }
  averageReelsPlay: { min: number; max: number }
  location: string[]
  fakeFollowers: { min: number; max: number }
  language: string[]
  partnerships: string[]
  interest: string[]
  gender: string[]
  age: { min: number; max: number }
}

interface InfluencerProfile {
  id: string
  name: string
  handle: string
  platform: string
  avatar: string
  followers: string
  engagementRate: string
  verified: boolean
  location: string
  category: string[]
}

const mockInfluencers: InfluencerProfile[] = [
  {
    id: '1',
    name: 'Instagram',
    handle: 'instagram',
    platform: 'Instagram',
    avatar: '',
    followers: '678.5M',
    engagementRate: '0.02 %',
    verified: true,
    location: 'Global',
    category: ['Social Media', 'Technology']
  },
  {
    id: '2',
    name: 'Cristiano Ronaldo',
    handle: 'cristiano',
    platform: 'Instagram',
    avatar: '',
    followers: '641.3M',
    engagementRate: '1.21 %',
    verified: true,
    location: 'Portugal',
    category: ['Sports', 'Football']
  },
  {
    id: '3',
    name: 'Leo Messi',
    handle: 'leomessi',
    platform: 'Instagram',
    avatar: '',
    followers: '504.3M',
    engagementRate: '0.69 %',
    verified: true,
    location: 'Argentina',
    category: ['Sports', 'Football']
  },
  {
    id: '4',
    name: 'Selena Gomez',
    handle: 'selenagomez',
    platform: 'Instagram',
    avatar: '',
    followers: '423.9M',
    engagementRate: '0.61 %',
    verified: true,
    location: 'United States',
    category: ['Entertainment', 'Music']
  },
  {
    id: '5',
    name: 'Kylie',
    handle: 'kyliejenner',
    platform: 'Instagram',
    avatar: '',
    followers: '396.3M',
    engagementRate: '0.58 %',
    verified: true,
    location: 'United States',
    category: ['Beauty', 'Fashion']
  }
]

const platforms = [
  { id: 'instagram', name: 'Instagram', icon: 'bi-instagram' },
  { id: 'youtube', name: 'Youtube', icon: 'bi-youtube' },
  { id: 'tiktok', name: 'Tiktok', icon: 'bi-tiktok' }
]

const locations = [
  'India', 'United States', 'United Kingdom', 'Canada', 'Australia',
  'Germany', 'France', 'Brazil', 'Japan', 'South Korea'
]

const languages = [
  'English', 'Hindi', 'Spanish', 'French', 'German', 'Portuguese',
  'Japanese', 'Korean', 'Arabic', 'Russian'
]

const interests = [
  'Fashion', 'Beauty', 'Lifestyle', 'Travel', 'Food', 'Fitness',
  'Technology', 'Gaming', 'Music', 'Sports', 'Entertainment', 'Business'
]

const genders = ['Male', 'Female', 'Non-binary']

export default function InfluencerDiscovery() {
  const navigate = useNavigate()
  const [selectedPlatform, setSelectedPlatform] = useState<'instagram' | 'youtube' | 'tiktok'>('instagram')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedInfluencers, setSelectedInfluencers] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(true)
  
  // Debug log
  console.log('InfluencerDiscovery component rendering...')
  
  const [filters, setFilters] = useState<InfluencerFilters>({
    platform: 'instagram',
    followers: { min: 0, max: 1000000000 },
    engagementRate: { min: 0, max: 100 },
    averageReelsPlay: { min: 0, max: 1000000000 },
    location: [],
    fakeFollowers: { min: 0, max: 100 },
    language: [],
    partnerships: [],
    interest: [],
    gender: [],
    age: { min: 13, max: 65 }
  })

  const handleInfluencerSelect = (id: string) => {
    setSelectedInfluencers(prev => 
      prev.includes(id) 
        ? prev.filter(i => i !== id)
        : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedInfluencers.length === mockInfluencers.length) {
      setSelectedInfluencers([])
    } else {
      setSelectedInfluencers(mockInfluencers.map(i => i.id))
    }
  }


  return (
    <div className="influencer-discovery">
      {/* Header */}
      <PageSectionHeader
        title="Influencer Discovery"
        subtitle="Find and connect with top influencers across platforms"
        icon="bi bi-search"
        badge={`${mockInfluencers.length.toLocaleString()} profiles`}
        actions={(
          <>
            <button className="btn btn-outline">
              <i className="bi bi-download"></i>
              Export
            </button>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/dashboard/campaigns/create')}
            >
              <i className="bi bi-plus"></i>
              Create Campaign
            </button>
          </>
        )}
      />

      {/* Platform Tabs */}
      <div className="platform-tabs">
        {platforms.map(platform => (
          <button
            key={platform.id}
            className={`platform-tab ${selectedPlatform === platform.id ? 'active' : ''}`}
            onClick={() => setSelectedPlatform(platform.id as any)}
          >
            <i className={platform.icon}></i>
            {platform.name}
          </button>
        ))}
      </div>

      {/* Search and Actions Bar */}
      <div className="search-actions-bar">
        <div className="search-section">
          <div className="search-box">
            <i className="bi bi-search search-icon"></i>
            <input
              type="text"
              placeholder="Search users"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="actions-section">
          <div className="bulk-actions">
            <label className="select-all">
              <input
                type="checkbox"
                checked={selectedInfluencers.length === mockInfluencers.length}
                onChange={handleSelectAll}
              />
              Select Influencer
            </label>
            <button className="btn btn-outline">Export</button>
            <button className="btn btn-outline">Invite Selected</button>
            <button className="btn btn-primary">Add to list</button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="discovery-main">
        {/* Filters Sidebar */}
        <div className="filters-sidebar">
          <div className="filter-header">
            <h3>Filter By</h3>
            <button 
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <i className={`bi ${showFilters ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
            </button>
          </div>

          <div className={`filters-content ${showFilters ? 'expanded' : ''}`}>
            {/* Followers Filter */}
            <div className="filter-group">
              <label className="filter-label">
                Followers
                <i className="bi bi-chevron-down"></i>
              </label>
              <div className="range-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.followers.min || ''}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    followers: { ...prev.followers, min: Number(e.target.value) }
                  }))}
                />
                <span>-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.followers.max === 1000000000 ? '' : filters.followers.max}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    followers: { ...prev.followers, max: Number(e.target.value) || 1000000000 }
                  }))}
                />
              </div>
            </div>

            {/* Engagement Rate Filter */}
            <div className="filter-group">
              <label className="filter-label">
                Engagement Rate
                <i className="bi bi-info-circle"></i>
                <i className="bi bi-chevron-down"></i>
              </label>
              <div className="range-inputs">
                <input
                  type="number"
                  placeholder="Min %"
                  value={filters.engagementRate.min || ''}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    engagementRate: { ...prev.engagementRate, min: Number(e.target.value) }
                  }))}
                />
                <span>-</span>
                <input
                  type="number"
                  placeholder="Max %"
                  value={filters.engagementRate.max === 100 ? '' : filters.engagementRate.max}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    engagementRate: { ...prev.engagementRate, max: Number(e.target.value) || 100 }
                  }))}
                />
              </div>
            </div>

            {/* Average Reels Play Filter */}
            <div className="filter-group">
              <label className="filter-label">
                Average Reels Play
                <i className="bi bi-info-circle"></i>
                <i className="bi bi-chevron-down"></i>
              </label>
              <div className="range-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.averageReelsPlay.min || ''}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    averageReelsPlay: { ...prev.averageReelsPlay, min: Number(e.target.value) }
                  }))}
                />
                <span>-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.averageReelsPlay.max === 1000000000 ? '' : filters.averageReelsPlay.max}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    averageReelsPlay: { ...prev.averageReelsPlay, max: Number(e.target.value) || 1000000000 }
                  }))}
                />
              </div>
            </div>

            {/* Location Filter */}
            <div className="filter-group">
              <label className="filter-label">
                Location
                <i className="bi bi-chevron-down"></i>
              </label>
              <div className="checkbox-list">
                {locations.map(location => (
                  <label key={location} className="checkbox-item">
                    <input
                      type="checkbox"
                      checked={filters.location.includes(location)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFilters(prev => ({
                            ...prev,
                            location: [...prev.location, location]
                          }))
                        } else {
                          setFilters(prev => ({
                            ...prev,
                            location: prev.location.filter(l => l !== location)
                          }))
                        }
                      }}
                    />
                    {location}
                  </label>
                ))}
              </div>
            </div>

            {/* Fake Followers Filter */}
            <div className="filter-group">
              <label className="filter-label">
                Fake Followers
                <i className="bi bi-info-circle"></i>
                <i className="bi bi-chevron-down"></i>
              </label>
              <div className="range-inputs">
                <input
                  type="number"
                  placeholder="Min %"
                  value={filters.fakeFollowers.min || ''}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    fakeFollowers: { ...prev.fakeFollowers, min: Number(e.target.value) }
                  }))}
                />
                <span>-</span>
                <input
                  type="number"
                  placeholder="Max %"
                  value={filters.fakeFollowers.max === 100 ? '' : filters.fakeFollowers.max}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    fakeFollowers: { ...prev.fakeFollowers, max: Number(e.target.value) || 100 }
                  }))}
                />
              </div>
            </div>

            {/* Language Filter */}
            <div className="filter-group">
              <label className="filter-label">
                Language
                <i className="bi bi-chevron-down"></i>
              </label>
              <div className="checkbox-list">
                {languages.map(language => (
                  <label key={language} className="checkbox-item">
                    <input
                      type="checkbox"
                      checked={filters.language.includes(language)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFilters(prev => ({
                            ...prev,
                            language: [...prev.language, language]
                          }))
                        } else {
                          setFilters(prev => ({
                            ...prev,
                            language: prev.language.filter(l => l !== language)
                          }))
                        }
                      }}
                    />
                    {language}
                  </label>
                ))}
              </div>
            </div>

            {/* Partnerships Filter */}
            <div className="filter-group">
              <label className="filter-label">
                Partnerships
                <i className="bi bi-info-circle"></i>
                <i className="bi bi-chevron-down"></i>
              </label>
            </div>

            {/* Interest Filter */}
            <div className="filter-group">
              <label className="filter-label">
                Interest
                <i className="bi bi-chevron-down"></i>
              </label>
              <div className="checkbox-list">
                {interests.map(interest => (
                  <label key={interest} className="checkbox-item">
                    <input
                      type="checkbox"
                      checked={filters.interest.includes(interest)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFilters(prev => ({
                            ...prev,
                            interest: [...prev.interest, interest]
                          }))
                        } else {
                          setFilters(prev => ({
                            ...prev,
                            interest: prev.interest.filter(i => i !== interest)
                          }))
                        }
                      }}
                    />
                    {interest}
                  </label>
                ))}
              </div>
            </div>

            {/* Gender Filter */}
            <div className="filter-group">
              <label className="filter-label">
                Gender
                <i className="bi bi-chevron-down"></i>
              </label>
              <div className="checkbox-list">
                {genders.map(gender => (
                  <label key={gender} className="checkbox-item">
                    <input
                      type="checkbox"
                      checked={filters.gender.includes(gender)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFilters(prev => ({
                            ...prev,
                            gender: [...prev.gender, gender]
                          }))
                        } else {
                          setFilters(prev => ({
                            ...prev,
                            gender: prev.gender.filter(g => g !== gender)
                          }))
                        }
                      }}
                    />
                    {gender}
                  </label>
                ))}
              </div>
            </div>

            {/* Age Filter */}
            <div className="filter-group">
              <label className="filter-label">
                Age
                <i className="bi bi-chevron-down"></i>
              </label>
              <div className="range-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.age.min || ''}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    age: { ...prev.age, min: Number(e.target.value) }
                  }))}
                />
                <span>-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.age.max === 65 ? '' : filters.age.max}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    age: { ...prev.age, max: Number(e.target.value) || 65 }
                  }))}
                />
              </div>
            </div>

            {/* Apply Button */}
            <div className="filter-actions">
              <button className="btn btn-primary w-100">Apply</button>
            </div>
          </div>
        </div>

        {/* Influencers List */}
        <div className="influencers-list">
          <div className="list-header">
            <div className="results-summary">
              <div className="results-info">
                <span className="results-text">
                  Showing <span className="results-range">1 - 10</span> of <span className="results-total">128.1M</span> profiles
                </span>
                <div className="results-badge">
                  <i className="bi bi-people-fill me-1"></i>
                  <span className="badge-text">Premium Influencers</span>
                </div>
              </div>
            </div>
            <div className="list-controls">
              <div className="control-group">
                <label className="control-label">Rows per page:</label>
                <div className="select-wrapper">
                  <select className="rows-select">
                    <option value="10">10</option>
                    <option value="25">25</option>
                    <option value="50">50</option>
                  </select>
                  <i className="bi bi-chevron-down select-icon"></i>
                </div>
              </div>
            </div>
          </div>

          <div className="influencers-table">
            <div className="table-header">
              <div className="header-cell checkbox-cell">
                <input
                  type="checkbox"
                  checked={selectedInfluencers.length === mockInfluencers.length}
                  onChange={handleSelectAll}
                />
              </div>
              <div className="header-cell">Influencers</div>
              <div className="header-cell">Followers</div>
              <div className="header-cell">Engagement Rate</div>
              <div className="header-cell">Action</div>
            </div>

            {mockInfluencers.map(influencer => (
              <div key={influencer.id} className="table-row">
                <div className="table-cell checkbox-cell">
                  <input
                    type="checkbox"
                    checked={selectedInfluencers.includes(influencer.id)}
                    onChange={() => handleInfluencerSelect(influencer.id)}
                  />
                </div>
                <div className="table-cell influencer-cell">
                  <div className="influencer-info">
                    <div className="influencer-avatar">
                      <div className="avatar-placeholder">
                        {influencer.name.charAt(0)}
                      </div>
                    </div>
                    <div className="influencer-details">
                      <div className="influencer-name">{influencer.name}</div>
                      <div className="influencer-handle">{influencer.handle}</div>
                    </div>
                  </div>
                </div>
                <div className="table-cell">{influencer.followers}</div>
                <div className="table-cell">{influencer.engagementRate}</div>
                <div className="table-cell action-cell">
                  <button className="btn btn-primary btn-sm">
                    INVITE
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="pagination">
            <span>1-10 of 128.1M</span>
            <div className="pagination-controls">
              <button className="pagination-btn" disabled>
                <i className="bi bi-chevron-left"></i>
              </button>
              <button className="pagination-btn">
                <i className="bi bi-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
