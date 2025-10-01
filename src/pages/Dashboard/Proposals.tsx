import { useState } from 'react'
import { formatDistanceToNow } from 'date-fns'
import PageSectionHeader from '../../components/Common/PageSectionHeader'
import './Proposals.css'

interface Proposal {
  id: string
  campaignTitle: string
  brandName: string
  brandLogo: string
  submittedDate: string
  status: 'pending' | 'accepted' | 'rejected' | 'in_review' | 'shortlisted'
  budget: { min: number; max: number }
  duration: string
  platforms: string[]
  category: string[]
  proposalText: string
  requirements: string[]
  deadline: string
  responseTime: string
}

const mockProposals: Proposal[] = [
  {
    id: '1',
    campaignTitle: 'Summer Fashion Collection 2024',
    brandName: 'Fashion Brand X',
    brandLogo: '',
    submittedDate: '2024-01-10T14:30:00Z',
    status: 'pending',
    budget: { min: 15000, max: 25000 },
    duration: '2 weeks',
    platforms: ['Instagram', 'YouTube'],
    category: ['Fashion', 'Lifestyle'],
    proposalText: 'I would love to collaborate on your summer collection. My audience aligns perfectly with your target demographic...',
    requirements: ['10K+ followers', 'Fashion niche', 'High engagement'],
    deadline: '2024-02-15',
    responseTime: '3-5 business days'
  },
  {
    id: '2',
    campaignTitle: 'Tech Product Launch Campaign',
    brandName: 'TechCorp',
    brandLogo: '',
    submittedDate: '2024-01-08T10:15:00Z',
    status: 'shortlisted',
    budget: { min: 20000, max: 35000 },
    duration: '3 weeks',
    platforms: ['Instagram', 'YouTube', 'TikTok'],
    category: ['Technology', 'Gadgets'],
    proposalText: 'As a tech enthusiast with 50K+ engaged followers, I can create compelling content for your smartphone launch...',
    requirements: ['Tech enthusiast', '50K+ followers', 'Video content'],
    deadline: '2024-02-20',
    responseTime: '1-2 weeks'
  },
  {
    id: '3',
    campaignTitle: 'Beauty Brand Collaboration',
    brandName: 'GlowUp Cosmetics',
    brandLogo: '',
    submittedDate: '2024-01-05T16:45:00Z',
    status: 'accepted',
    budget: { min: 18000, max: 28000 },
    duration: '2 weeks',
    platforms: ['Instagram', 'YouTube'],
    category: ['Beauty', 'Makeup'],
    proposalText: 'I specialize in beauty tutorials and product reviews. My audience trusts my recommendations...',
    requirements: ['Beauty content creator', '15K+ followers', 'Tutorial skills'],
    deadline: '2024-02-25',
    responseTime: 'Accepted'
  },
  {
    id: '4',
    campaignTitle: 'Fitness Equipment Promotion',
    brandName: 'FitLife',
    brandLogo: '',
    submittedDate: '2024-01-03T09:20:00Z',
    status: 'rejected',
    budget: { min: 12000, max: 18000 },
    duration: '1 week',
    platforms: ['Instagram', 'TikTok'],
    category: ['Fitness', 'Health'],
    proposalText: 'I can showcase your fitness equipment through workout videos and lifestyle content...',
    requirements: ['Fitness niche', 'Active lifestyle', '25K+ followers'],
    deadline: '2024-02-10',
    responseTime: 'Not selected'
  },
  {
    id: '5',
    campaignTitle: 'Travel Destination Campaign',
    brandName: 'WanderLust Travel',
    brandLogo: '',
    submittedDate: '2024-01-12T11:30:00Z',
    status: 'in_review',
    budget: { min: 30000, max: 45000 },
    duration: '1 month',
    platforms: ['Instagram', 'YouTube'],
    category: ['Travel', 'Lifestyle'],
    proposalText: 'I love creating travel content and have experience with destination marketing...',
    requirements: ['Travel content', '20K+ followers', 'High-quality photos'],
    deadline: '2024-03-01',
    responseTime: 'Under review'
  }
]

const statusConfig = {
  pending: { 
    class: 'status-pending', 
    text: 'Pending Review', 
    icon: 'bi-clock',
    description: 'Your proposal is waiting for brand review'
  },
  in_review: { 
    class: 'status-review', 
    text: 'Under Review', 
    icon: 'bi-eye',
    description: 'Brand is currently reviewing your proposal'
  },
  shortlisted: { 
    class: 'status-shortlisted', 
    text: 'Shortlisted', 
    icon: 'bi-star',
    description: 'Congratulations! You\'ve been shortlisted'
  },
  accepted: { 
    class: 'status-accepted', 
    text: 'Accepted', 
    icon: 'bi-check-circle',
    description: 'Your proposal has been accepted!'
  },
  rejected: { 
    class: 'status-rejected', 
    text: 'Not Selected', 
    icon: 'bi-x-circle',
    description: 'Unfortunately, your proposal was not selected'
  }
}

export default function Proposals() {
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProposals = mockProposals.filter(proposal => {
    const matchesStatus = selectedStatus === 'all' || proposal.status === selectedStatus
    const matchesSearch = proposal.campaignTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         proposal.brandName.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const formatBudget = (amount: number) => {
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`
    if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`
    return `₹${amount}`
  }

  const getStatusStats = () => {
    const stats = {
      total: mockProposals.length,
      pending: mockProposals.filter(p => p.status === 'pending').length,
      accepted: mockProposals.filter(p => p.status === 'accepted').length,
      shortlisted: mockProposals.filter(p => p.status === 'shortlisted').length,
      rejected: mockProposals.filter(p => p.status === 'rejected').length
    }
    return stats
  }

  const stats = getStatusStats()

  return (
    <div className="proposals-page">
      <div className="proposals-content">
        {/* Header */}
        <PageSectionHeader
          title="My Proposals"
          subtitle="Track your collaboration proposals and their status"
          icon="bi bi-file-text"
          badge={`${stats.total} Proposals`}
          actions={(
            <>
              <button className="btn btn-outline">
                <i className="bi bi-download"></i>
                Export
              </button>
              <button className="btn btn-primary">
                <i className="bi bi-search"></i>
                Find More Offers
              </button>
            </>
          )}
        />

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon">
            <i className="bi bi-file-text-fill"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Proposals</div>
          </div>
        </div>
        <div className="stat-card pending">
          <div className="stat-icon">
            <i className="bi bi-clock-fill"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.pending}</div>
            <div className="stat-label">Pending Review</div>
          </div>
        </div>
        <div className="stat-card accepted">
          <div className="stat-icon">
            <i className="bi bi-check-circle-fill"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.accepted}</div>
            <div className="stat-label">Accepted</div>
          </div>
        </div>
        <div className="stat-card shortlisted">
          <div className="stat-icon">
            <i className="bi bi-star-fill"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.shortlisted}</div>
            <div className="stat-label">Shortlisted</div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="proposals-controls">
        {/* Search Section */}
        <div className="search-section">
          <div className="search-box">
            <i className="bi bi-search search-icon"></i>
            <input
              type="text"
              placeholder="Search by brand or campaign..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* Filter Section */}
        <div className="filter-section">
          <label className="filter-label">Filter by Status</label>
          <div className="status-filters">
          <button
            className={`filter-btn ${selectedStatus === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedStatus('all')}
          >
            All Proposals
          </button>
          <button
            className={`filter-btn ${selectedStatus === 'pending' ? 'active' : ''}`}
            onClick={() => setSelectedStatus('pending')}
          >
            Pending ({stats.pending})
          </button>
          <button
            className={`filter-btn ${selectedStatus === 'accepted' ? 'active' : ''}`}
            onClick={() => setSelectedStatus('accepted')}
          >
            Accepted ({stats.accepted})
          </button>
          <button
            className={`filter-btn ${selectedStatus === 'shortlisted' ? 'active' : ''}`}
            onClick={() => setSelectedStatus('shortlisted')}
          >
            Shortlisted ({stats.shortlisted})
          </button>
          <button
            className={`filter-btn ${selectedStatus === 'rejected' ? 'active' : ''}`}
            onClick={() => setSelectedStatus('rejected')}
          >
            Rejected ({stats.rejected})
          </button>
          </div>
        </div>
      </div>

      {/* Proposals List */}
      <div className="proposals-list">
        {filteredProposals.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <i className="bi bi-file-text"></i>
            </div>
            <h3>No proposals found</h3>
            <p>
              {selectedStatus === 'all' 
                ? "You haven't submitted any proposals yet. Start by searching for campaign offers!"
                : `No ${selectedStatus} proposals found. Try adjusting your filters.`
              }
            </p>
            <button className="btn btn-primary">
              <i className="bi bi-search me-2"></i>
              Find Campaign Offers
            </button>
          </div>
        ) : (
          filteredProposals.map(proposal => (
            <div key={proposal.id} className="proposal-card">
              <div className="proposal-header">
                <div className="brand-info">
                  <div className="brand-logo">
                    {proposal.brandName.charAt(0)}
                  </div>
                  <div className="campaign-info">
                    <h3 className="campaign-title">{proposal.campaignTitle}</h3>
                    <p className="brand-name">{proposal.brandName}</p>
                  </div>
                </div>
                <div className={`status-badge ${statusConfig[proposal.status].class}`}>
                  <i className={statusConfig[proposal.status].icon}></i>
                  <span>{statusConfig[proposal.status].text}</span>
                </div>
              </div>

              <div className="proposal-details">
                <div className="detail-row">
                  <div className="detail-item">
                    <i className="bi bi-currency-rupee"></i>
                    <span>{formatBudget(proposal.budget.min)} - {formatBudget(proposal.budget.max)}</span>
                  </div>
                  <div className="detail-item">
                    <i className="bi bi-clock"></i>
                    <span>{proposal.duration}</span>
                  </div>
                  <div className="detail-item">
                    <i className="bi bi-calendar"></i>
                    <span>Submitted {formatDistanceToNow(new Date(proposal.submittedDate), { addSuffix: true })}</span>
                  </div>
                </div>
              </div>

              <div className="proposal-content">
                <div className="proposal-text">
                  <h4>Your Proposal:</h4>
                  <p>{proposal.proposalText}</p>
                </div>
              </div>

              <div className="proposal-meta">
                <div className="categories">
                  {proposal.category.map(cat => (
                    <span key={cat} className="category-tag">{cat}</span>
                  ))}
                </div>
                <div className="platforms">
                  {proposal.platforms.map(platform => (
                    <span key={platform} className="platform-icon" title={platform}>
                      <i className={`bi bi-${platform.toLowerCase()}`}></i>
                    </span>
                  ))}
                </div>
              </div>

              <div className="proposal-actions">
                <button className="btn btn-outline-secondary btn-sm">
                  <i className="bi bi-eye me-1"></i>
                  View Details
                </button>
                {proposal.status === 'pending' && (
                  <button className="btn btn-outline-warning btn-sm">
                    <i className="bi bi-pencil me-1"></i>
                    Edit Proposal
                  </button>
                )}
                {proposal.status === 'accepted' && (
                  <button className="btn btn-success btn-sm">
                    <i className="bi bi-chat-dots me-1"></i>
                    Message Brand
                  </button>
                )}
                <button className="btn btn-outline-danger btn-sm">
                  <i className="bi bi-trash me-1"></i>
                  Withdraw
                </button>
              </div>

              <div className="status-description">
                <i className={statusConfig[proposal.status].icon}></i>
                <span>{statusConfig[proposal.status].description}</span>
              </div>
            </div>
          ))
        )}
      </div>
      </div>
    </div>
  )
}
