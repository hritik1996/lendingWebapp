import { useState, useEffect, useRef } from 'react'
import CampaignHeader from '../components/CampaignHeader'
import CampaignStats from '../components/CampaignStats'
import CampaignFilters from '../components/CampaignFilters'
import CampaignCard from '../components/CampaignCard'
import './styles/Campaigns.css'

interface Campaign {
  id: string
  title: string
  brand: string
  budget: number
  status: 'Draft' | 'Active' | 'Completed' | 'Paused'
  applicants: number
  deadline: string
  category: string
  description: string
  deliverables: string[]
}

const mockCampaigns: Campaign[] = [
  {
    id: '1',
    title: 'Summer Fashion Collection Launch',
    brand: 'StyleHub India',
    budget: 250000,
    status: 'Active',
    applicants: 24,
    deadline: '2024-02-15',
    category: 'Fashion',
    description: 'Promote our new summer collection with authentic lifestyle content',
    deliverables: ['2 Instagram Posts', '1 Reel', '3 Stories']
  },
  {
    id: '2',
    title: 'Tech Product Review Campaign',
    brand: 'TechnoMax',
    budget: 180000,
    status: 'Active',
    applicants: 18,
    deadline: '2024-02-20',
    category: 'Technology',
    description: 'Honest review of our latest smartphone with unboxing content',
    deliverables: ['1 YouTube Video', '2 Instagram Posts', '5 Stories']
  },
  {
    id: '3',
    title: 'Healthy Food Recipe Series',
    brand: 'NutriLife',
    budget: 120000,
    status: 'Draft',
    applicants: 0,
    deadline: '2024-02-25',
    category: 'Food & Health',
    description: 'Create engaging recipe content featuring our organic ingredients',
    deliverables: ['3 Recipe Videos', '6 Instagram Posts', '10 Stories']
  }
]

const statsData = [
  {
    icon: 'bi-play-circle-fill',
    value: '12',
    label: 'Active Campaigns',
    color: 'primary',
    trend: '+15%'
  },
  {
    icon: 'bi-people-fill',
    value: '156',
    label: 'Total Applications',
    color: 'success',
    trend: '+23%'
  },
  {
    icon: 'bi-currency-rupee',
    value: '₹8.5L',
    label: 'Total Budget',
    color: 'warning',
    trend: '+12%'
  },
  {
    icon: 'bi-graph-up-arrow',
    value: '89%',
    label: 'Success Rate',
    color: 'info',
    trend: '+5%'
  }
]

const filterOptions = [
  { id: 'all', label: 'All Campaigns', icon: 'bi-grid-3x3-gap', count: 12 },
  { id: 'active', label: 'Active', icon: 'bi-play-circle', count: 8 },
  { id: 'draft', label: 'Draft', icon: 'bi-pencil-square', count: 3 },
  { id: 'completed', label: 'Completed', icon: 'bi-check-circle', count: 15 }
]

export default function Campaigns() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const campaignGridRef = useRef<HTMLDivElement>(null)

  const handleCreateCampaign = () => {
    setShowCreateModal(true)
  }

  const handleFilterChange = (filterId: string) => {
    setActiveFilter(filterId)
  }

  const handleEditCampaign = (campaign: Campaign) => {
    console.log('Edit campaign:', campaign)
  }

  const handleDeleteCampaign = (campaignId: string) => {
    console.log('Delete campaign:', campaignId)
  }

  const handleViewCampaign = (campaign: Campaign) => {
    console.log('View campaign:', campaign)
  }

  const filteredCampaigns = activeFilter === 'all' 
    ? mockCampaigns 
    : mockCampaigns.filter(campaign => 
        campaign.status.toLowerCase() === activeFilter
      )

  useEffect(() => {
    // Animate campaign cards on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const campaignCards = entry.target.querySelectorAll('.campaign-card');
            campaignCards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('animate-in');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (campaignGridRef.current) {
      observer.observe(campaignGridRef.current);
    }

    return () => observer.disconnect();
  }, [filteredCampaigns])

  return (
    <div className="campaigns-page">
      <div className="container-fluid px-0 pb-5">
        <CampaignHeader onCreateCampaign={handleCreateCampaign} />
        
        <div className="inner-padding">
          <CampaignStats stats={statsData} />
          
          {/* Modern Campaigns Section Header */}
          <div className="campaigns-section">
            <div className="campaigns-section-header">
              <div className="section-title-area">
                <h2 className="section-title">Campaigns</h2>
                <span className="section-subtitle">{filteredCampaigns.length} results</span>
              </div>
              
              <div className="section-controls">
                <div className="search-control">
                  <div className="search-input-wrapper">
                    <i className="bi bi-search search-icon"></i>
                    <input 
                      type="text" 
                      className="search-input"
                      placeholder="Search campaigns..."
                      aria-label="Search campaigns"
                    />
                  </div>
                </div>
                
                <div className="sort-control">
                  <select className="sort-select" aria-label="Sort campaigns">
                    <option value="newest">Newest</option>
                    <option value="budget-high">Budget (High→Low)</option>
                    <option value="budget-low">Budget (Low→High)</option>
                    <option value="deadline">Deadline (Sooner)</option>
                    <option value="applicants">Most Applied</option>
                  </select>
                  <i className="bi bi-chevron-down sort-icon"></i>
                </div>
                
                <div className="view-toggle">
                  <button className="view-btn active" aria-label="Grid view" title="Grid view">
                    <i className="bi bi-grid-3x3-gap"></i>
                  </button>
                  <button className="view-btn" aria-label="List view" title="List view">
                    <i className="bi bi-list"></i>
                  </button>
                </div>
              </div>
            </div>
            
            <CampaignFilters 
              filters={filterOptions}
              activeFilter={activeFilter}
              onFilterChange={handleFilterChange}
            />
            
            <div className="campaigns-grid" ref={campaignGridRef}>
              {filteredCampaigns.map((campaign) => (
                <CampaignCard
                  key={campaign.id}
                  campaign={campaign}
                  onEdit={handleEditCampaign}
                  onDelete={handleDeleteCampaign}
                  onView={handleViewCampaign}
                />
              ))}
            </div>
          </div>
          
          {filteredCampaigns.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-content">
                <i className="bi bi-inbox empty-state-icon"></i>
                <h3 className="empty-state-title">No campaigns found</h3>
                <p className="empty-state-text">
                  {activeFilter === 'all' 
                    ? 'Create your first campaign to get started'
                    : `No ${activeFilter} campaigns available`
                  }
                </p>
                <button 
                  className="btn btn-primary-gradient"
                  onClick={handleCreateCampaign}
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Create Campaign
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create Campaign Modal Placeholder */}
      {showCreateModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Create New Campaign</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowCreateModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>Campaign creation form will be implemented here.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}