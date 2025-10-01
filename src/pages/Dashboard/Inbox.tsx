import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageSectionHeader from '../../components/Common/PageSectionHeader'
import './Inbox.css'

interface Message {
  id: string
  sender: {
    name: string
    company?: string
    avatar?: string
    role: 'brand' | 'influencer' | 'admin'
  }
  subject: string
  preview: string
  timestamp: string
  isRead: boolean
  isStarred: boolean
  priority: 'normal' | 'high' | 'urgent'
  attachments?: number
  campaign?: {
    title: string
    status: 'proposal' | 'negotiation' | 'approved' | 'ongoing' | 'completed'
  }
}

const mockMessages: Message[] = [
  {
    id: '1',
    sender: {
      name: 'Sarah Johnson',
      company: 'Fashion Hub',
      role: 'brand'
    },
    subject: 'Collaboration Proposal - Summer Collection 2024',
    preview: 'Hi! We love your content and would like to collaborate with you for our upcoming summer collection campaign...',
    timestamp: '2024-11-10T10:30:00Z',
    isRead: false,
    isStarred: true,
    priority: 'high',
    attachments: 2,
    campaign: {
      title: 'Summer Fashion Collection 2024',
      status: 'proposal'
    }
  },
  {
    id: '2',
    sender: {
      name: 'Michael Chen',
      company: 'TechCorp',
      role: 'brand'
    },
    subject: 'Campaign Update & Next Steps',
    preview: 'Thank you for accepting our proposal! Here are the next steps for the campaign execution...',
    timestamp: '2024-11-09T15:45:00Z',
    isRead: true,
    isStarred: false,
    priority: 'normal',
    campaign: {
      title: 'Tech Product Launch',
      status: 'approved'
    }
  },
  {
    id: '3',
    sender: {
      name: 'InfluenceTie Support',
      role: 'admin'
    },
    subject: 'Payment Processed Successfully',
    preview: 'Your payment of ₹15,000 for the Beauty Campaign has been processed successfully. View details...',
    timestamp: '2024-11-08T09:15:00Z',
    isRead: true,
    isStarred: false,
    priority: 'normal'
  },
  {
    id: '4',
    sender: {
      name: 'Amanda Rodriguez',
      company: 'FitLife',
      role: 'brand'
    },
    subject: 'Content Approval Required',
    preview: 'We have reviewed your submitted content and have some feedback. Please check the attached comments...',
    timestamp: '2024-11-07T14:20:00Z',
    isRead: false,
    isStarred: false,
    priority: 'urgent',
    attachments: 1,
    campaign: {
      title: 'Fitness Challenge 2024',
      status: 'ongoing'
    }
  },
  {
    id: '5',
    sender: {
      name: 'David Park',
      company: 'WanderLust',
      role: 'brand'
    },
    subject: 'Rate Negotiation - Travel Campaign',
    preview: 'Thank you for your interest in our travel campaign. We would like to discuss the proposed rate...',
    timestamp: '2024-11-06T11:00:00Z',
    isRead: true,
    isStarred: true,
    priority: 'normal',
    campaign: {
      title: 'Travel Destination Campaign',
      status: 'negotiation'
    }
  }
]

export default function Inbox() {
  const [messages] = useState<Message[]>(mockMessages)
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [activeFilter, setActiveFilter] = useState<'all' | 'unread' | 'starred' | 'proposals' | 'campaigns'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 1) return 'Today'
    if (diffDays === 2) return 'Yesterday'
    if (diffDays <= 7) return `${diffDays - 1} days ago`
    
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short'
    })
  }

  const getPriorityIcon = (priority: Message['priority']) => {
    switch (priority) {
      case 'urgent': return '🔴'
      case 'high': return '🟡'
      default: return ''
    }
  }

  const getSenderInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  const filteredMessages = messages.filter(message => {
    // Search filter
    if (searchQuery) {
      const searchLower = searchQuery.toLowerCase()
      const matchesSearch = 
        message.subject.toLowerCase().includes(searchLower) ||
        message.sender.name.toLowerCase().includes(searchLower) ||
        message.preview.toLowerCase().includes(searchLower) ||
        message.sender.company?.toLowerCase().includes(searchLower)
      
      if (!matchesSearch) return false
    }

    // Status filter
    switch (activeFilter) {
      case 'unread': return !message.isRead
      case 'starred': return message.isStarred
      case 'proposals': return message.campaign?.status === 'proposal'
      case 'campaigns': return message.campaign !== undefined
      default: return true
    }
  })

  const stats = {
    total: messages.length,
    unread: messages.filter(m => !m.isRead).length,
    starred: messages.filter(m => m.isStarred).length,
    proposals: messages.filter(m => m.campaign?.status === 'proposal').length
  }

  return (
    <div className="inbox-page" data-testid="inbox-page">
      <PageSectionHeader
        title="Inbox"
        subtitle="Manage your conversations with brands and track campaign communications"
        icon="bi bi-envelope"
        badge={`${stats.unread} Unread`}
        actions={(
          <>
            <button className="btn btn-outline">
              <i className="bi bi-archive"></i> Archive
            </button>
            <Link to="/dashboard/sent" className="btn btn-primary">
              <i className="bi bi-send"></i> Compose
            </Link>
          </>
        )}
      />

      <div className="inbox-content">
        {/* Inbox Stats */}
        <div className="inbox-stats">
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg">
              <i className="bi bi-envelope"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.total}</div>
              <div className="stat-label text-white">Total Messages</div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg">
              <i className="bi bi-envelope-open"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.unread}</div>
              <div className="stat-label text-white">Unread</div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon starred icon-color-bg">
              <i className="bi bi-star-fill"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.starred}</div>
              <div className="stat-label text-white">Starred</div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg">
              <i className="bi bi-file-text"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.proposals}</div>
              <div className="stat-label text-white">New Proposals</div>
            </div>
          </div>
        </div>

        <div className="inbox-main">
          {/* Sidebar with message list */}
          <div className="messages-sidebar">
            {/* Search and Filters */}
            <div className="messages-header">
              <div className="search-box">
                <i className="bi bi-search search-icon"></i>
                <input
                  type="text"
                  placeholder="Search messages..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </div>
              
              <div className="message-filters">
                {[
                  { key: 'all', label: 'All', count: stats.total },
                  { key: 'unread', label: 'Unread', count: stats.unread },
                  { key: 'starred', label: 'Starred', count: stats.starred },
                  { key: 'proposals', label: 'Proposals', count: stats.proposals },
                  { key: 'campaigns', label: 'Campaigns', count: messages.filter(m => m.campaign).length }
                ].map(filter => (
                  <button
                    key={filter.key}
                    className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
                    onClick={() => setActiveFilter(filter.key as any)}
                  >
                    {filter.label} ({filter.count})
                  </button>
                ))}
              </div>
            </div>

            {/* Messages List */}
            <div className="messages-list">
              {filteredMessages.length === 0 ? (
                <div className="empty-messages">
                  <i className="bi bi-inbox empty-icon"></i>
                  <p>No messages found</p>
                </div>
              ) : (
                filteredMessages.map(message => (
                  <div
                    key={message.id}
                    className={`message-item ${!message.isRead ? 'unread' : ''} ${selectedMessage?.id === message.id ? 'selected' : ''}`}
                    onClick={() => setSelectedMessage(message)}
                  >
                    <div className="message-avatar">
                      {message.sender.avatar ? (
                        <img src={message.sender.avatar} alt={message.sender.name} />
                      ) : (
                        <div className={`avatar-placeholder ${message.sender.role}`}>
                          {getSenderInitials(message.sender.name)}
                        </div>
                      )}
                    </div>

                    <div className="message-content">
                      <div className="message-header">
                        <div className="sender-info">
                          <span className="sender-name">{message.sender.name}</span>
                          {message.sender.company && (
                            <span className="sender-company">from {message.sender.company}</span>
                          )}
                        </div>
                        <div className="message-meta">
                          {getPriorityIcon(message.priority)}
                          {message.isStarred && <i className="bi bi-star-fill starred-icon"></i>}
                          <span className="timestamp">{formatTimestamp(message.timestamp)}</span>
                        </div>
                      </div>

                      <div className="message-subject">
                        {message.subject}
                        {message.attachments && (
                          <i className="bi bi-paperclip attachment-icon" title={`${message.attachments} attachments`}></i>
                        )}
                      </div>

                      <div className="message-preview">{message.preview}</div>

                      {message.campaign && (
                        <div className="campaign-tag">
                          <i className="bi bi-tag"></i>
                          <span>{message.campaign.title}</span>
                          <span className={`campaign-status status-${message.campaign.status}`}>
                            {message.campaign.status}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Message Detail View */}
          <div className="message-detail">
            {selectedMessage ? (
              <div className="message-view">
                <div className="message-detail-header">
                  <div className="sender-details">
                    <div className="sender-avatar-large">
                      {selectedMessage.sender.avatar ? (
                        <img src={selectedMessage.sender.avatar} alt={selectedMessage.sender.name} />
                      ) : (
                        <div className={`avatar-placeholder ${selectedMessage.sender.role}`}>
                          {getSenderInitials(selectedMessage.sender.name)}
                        </div>
                      )}
                    </div>
                    <div className="sender-info-detail">
                      <h3>{selectedMessage.sender.name}</h3>
                      {selectedMessage.sender.company && (
                        <p className="company-name">{selectedMessage.sender.company}</p>
                      )}
                      <span className={`role-badge ${selectedMessage.sender.role}`}>
                        {selectedMessage.sender.role}
                      </span>
                    </div>
                  </div>
                  
                  <div className="message-actions">
                    <button className="action-btn">
                      <i className="bi bi-reply"></i> Reply
                    </button>
                    <button className="action-btn">
                      <i className="bi bi-star"></i> Star
                    </button>
                    <button className="action-btn">
                      <i className="bi bi-archive"></i> Archive
                    </button>
                    <button className="action-btn danger">
                      <i className="bi bi-trash"></i> Delete
                    </button>
                  </div>
                </div>

                <div className="message-body">
                  <div className="message-subject-detail">
                    <h2>{selectedMessage.subject}</h2>
                    <div className="message-meta-detail">
                      <span className="timestamp-detail">
                        {new Date(selectedMessage.timestamp).toLocaleString('en-IN')}
                      </span>
                      {selectedMessage.priority !== 'normal' && (
                        <span className={`priority-badge ${selectedMessage.priority}`}>
                          {selectedMessage.priority} priority
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="message-content-detail">
                    <p>{selectedMessage.preview}</p>
                    <p>Thank you for your interest in collaborating with us. We have been following your content and believe you would be a perfect fit for our upcoming campaign.</p>
                    <p>We would love to discuss the details with you, including:</p>
                    <ul>
                      <li>Campaign objectives and deliverables</li>
                      <li>Timeline and milestones</li>
                      <li>Compensation and terms</li>
                      <li>Content guidelines and approval process</li>
                    </ul>
                    <p>Please let us know if you are interested and we can schedule a call to discuss further.</p>
                    <p>Best regards,<br/>{selectedMessage.sender.name}</p>
                  </div>

                  {selectedMessage.attachments && (
                    <div className="message-attachments">
                      <h4>Attachments ({selectedMessage.attachments})</h4>
                      <div className="attachment-list">
                        <div className="attachment-item">
                          <i className="bi bi-file-earmark-pdf"></i>
                          <span>Campaign_Brief.pdf</span>
                          <button className="download-btn">
                            <i className="bi bi-download"></i>
                          </button>
                        </div>
                        {selectedMessage.attachments > 1 && (
                          <div className="attachment-item">
                            <i className="bi bi-file-earmark-image"></i>
                            <span>Brand_Guidelines.jpg</span>
                            <button className="download-btn">
                              <i className="bi bi-download"></i>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {selectedMessage.campaign && (
                    <div className="related-campaign">
                      <h4>Related Campaign</h4>
                      <div className="campaign-card">
                        <div className="campaign-info">
                          <h5>{selectedMessage.campaign.title}</h5>
                          <span className={`status-badge status-${selectedMessage.campaign.status}`}>
                            {selectedMessage.campaign.status}
                          </span>
                        </div>
                        <Link to={`/dashboard/campaigns/${selectedMessage.id}`} className="view-campaign-btn">
                          View Campaign
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="no-message-selected">
                <i className="bi bi-envelope-open no-message-icon"></i>
                <h3>Select a message to read</h3>
                <p>Choose a message from the list to view its contents</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
