import { useState } from 'react'
import PageSectionHeader from '../../components/Common/PageSectionHeader'
import './Media.css'

interface MediaItem {
  id: string
  name: string
  type: 'image' | 'video' | 'gif' | 'audio'
  url: string
  thumbnail?: string
  size: number
  dimensions?: {
    width: number
    height: number
  }
  duration?: number
  uploadDate: string
  lastUsed?: string
  campaigns: string[]
  tags: string[]
  folder: string
  description?: string
  status: 'processing' | 'ready' | 'failed'
  downloadCount: number
  views: number
}

interface MediaFolder {
  id: string
  name: string
  itemCount: number
  size: number
  color: string
  createdDate: string
}

const mockMediaFolders: MediaFolder[] = [
  {
    id: '1',
    name: 'Campaign Assets',
    itemCount: 45,
    size: 256000000,
    color: '#e91e63',
    createdDate: '2024-01-15'
  },
  {
    id: '2',
    name: 'Instagram Posts',
    itemCount: 128,
    size: 892000000,
    color: '#3b82f6',
    createdDate: '2024-02-20'
  },
  {
    id: '3',
    name: 'YouTube Thumbnails',
    itemCount: 32,
    size: 145000000,
    color: '#f59e0b',
    createdDate: '2024-03-10'
  },
  {
    id: '4',
    name: 'Brand Resources',
    itemCount: 67,
    size: 423000000,
    color: '#10b981',
    createdDate: '2024-03-25'
  },
  {
    id: '5',
    name: 'Behind the Scenes',
    itemCount: 89,
    size: 1200000000,
    color: '#8b5cf6',
    createdDate: '2024-04-05'
  }
]

const mockMediaItems: MediaItem[] = [
  {
    id: '1',
    name: 'Summer_Fashion_Hero.jpg',
    type: 'image',
    url: '/api/media/summer_fashion_hero.jpg',
    thumbnail: '/api/media/thumbs/summer_fashion_hero_thumb.jpg',
    size: 2456789,
    dimensions: { width: 1920, height: 1080 },
    uploadDate: '2024-10-25T10:30:00Z',
    lastUsed: '2024-11-01T14:20:00Z',
    campaigns: ['Summer Fashion Collection', 'Brand Partnership'],
    tags: ['fashion', 'summer', 'outfit', 'lifestyle'],
    folder: 'Campaign Assets',
    description: 'Hero image for summer fashion campaign featuring sustainable clothing brands',
    status: 'ready',
    downloadCount: 15,
    views: 245
  },
  {
    id: '2',
    name: 'Tech_Review_Video.mp4',
    type: 'video',
    url: '/api/media/tech_review_video.mp4',
    thumbnail: '/api/media/thumbs/tech_review_thumb.jpg',
    size: 45678901,
    dimensions: { width: 1920, height: 1080 },
    duration: 180,
    uploadDate: '2024-10-22T16:45:00Z',
    lastUsed: '2024-10-30T09:15:00Z',
    campaigns: ['Tech Product Launch'],
    tags: ['tech', 'review', 'unboxing', 'gadget'],
    folder: 'YouTube Thumbnails',
    description: 'Comprehensive tech product review and unboxing video',
    status: 'ready',
    downloadCount: 8,
    views: 156
  },
  {
    id: '3',
    name: 'Workout_Routine.gif',
    type: 'gif',
    url: '/api/media/workout_routine.gif',
    size: 3456789,
    dimensions: { width: 600, height: 600 },
    uploadDate: '2024-10-20T12:00:00Z',
    campaigns: ['Fitness Challenge 2024'],
    tags: ['fitness', 'workout', 'exercise', 'health'],
    folder: 'Instagram Posts',
    description: 'Animated workout routine demonstration for fitness challenge',
    status: 'ready',
    downloadCount: 22,
    views: 389
  },
  {
    id: '4',
    name: 'Brand_Logo_Collection.zip',
    type: 'image',
    url: '/api/media/brand_logo_collection.zip',
    size: 12345678,
    uploadDate: '2024-10-18T08:30:00Z',
    campaigns: ['Multiple Campaigns'],
    tags: ['logo', 'brand', 'assets', 'vector'],
    folder: 'Brand Resources',
    description: 'Collection of brand logos and assets in various formats',
    status: 'ready',
    downloadCount: 45,
    views: 78
  },
  {
    id: '5',
    name: 'BTS_Photoshoot.mp4',
    type: 'video',
    url: '/api/media/bts_photoshoot.mp4',
    thumbnail: '/api/media/thumbs/bts_photoshoot_thumb.jpg',
    size: 67890123,
    dimensions: { width: 1080, height: 1920 },
    duration: 240,
    uploadDate: '2024-10-15T14:20:00Z',
    campaigns: [],
    tags: ['bts', 'photoshoot', 'behind-scenes', 'process'],
    folder: 'Behind the Scenes',
    description: 'Behind the scenes footage from recent brand photoshoot',
    status: 'processing',
    downloadCount: 3,
    views: 67
  },
  {
    id: '6',
    name: 'Instagram_Story_Template.jpg',
    type: 'image',
    url: '/api/media/instagram_story_template.jpg',
    thumbnail: '/api/media/thumbs/instagram_story_thumb.jpg',
    size: 1234567,
    dimensions: { width: 1080, height: 1920 },
    uploadDate: '2024-10-12T11:15:00Z',
    lastUsed: '2024-10-28T16:45:00Z',
    campaigns: ['Social Media Templates'],
    tags: ['instagram', 'story', 'template', 'social'],
    folder: 'Instagram Posts',
    description: 'Reusable Instagram story template with brand elements',
    status: 'ready',
    downloadCount: 31,
    views: 512
  }
]

export default function Media() {
  const [mediaItems] = useState<MediaItem[]>(mockMediaItems)
  const [mediaFolders] = useState<MediaFolder[]>(mockMediaFolders)
  const [selectedFolder, setSelectedFolder] = useState<string>('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState<'all' | 'image' | 'video' | 'gif' | 'audio'>('all')
  const [sortBy, setSortBy] = useState<'name' | 'date' | 'size' | 'views'>('date')
  const [showUploadModal, setShowUploadModal] = useState(false)

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getFileIcon = (type: MediaItem['type']) => {
    switch (type) {
      case 'image': return '🖼️'
      case 'video': return '🎥'
      case 'gif': return '🎬'
      case 'audio': return '🎵'
      default: return '📄'
    }
  }

  const getStatusBadge = (status: MediaItem['status']) => {
    const statusConfig = {
      processing: { label: 'Processing', className: 'status-processing', icon: '⏳' },
      ready: { label: 'Ready', className: 'status-ready', icon: '✅' },
      failed: { label: 'Failed', className: 'status-failed', icon: '❌' }
    }
    
    const config = statusConfig[status]
    return (
      <span className={`status-badge ${config.className}`}>
        {/* <span className="status-icon">{config.icon}</span> */}
        {config.label}
      </span>
    )
  }

  const filteredItems = mediaItems.filter(item => {
    // Folder filter
    if (selectedFolder !== 'all' && item.folder !== selectedFolder) return false
    
    // Type filter
    if (selectedType !== 'all' && item.type !== selectedType) return false
    
    // Search filter
    if (searchQuery) {
      const searchLower = searchQuery.toLowerCase()
      const matchesSearch = 
        item.name.toLowerCase().includes(searchLower) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchLower)) ||
        item.description?.toLowerCase().includes(searchLower)
      
      if (!matchesSearch) return false
    }
    
    return true
  }).sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name)
      case 'size':
        return b.size - a.size
      case 'views':
        return b.views - a.views
      case 'date':
      default:
        return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
    }
  })

  const totalSize = mediaItems.reduce((acc, item) => acc + item.size, 0)
  const totalItems = mediaItems.length
  const usedItems = mediaItems.filter(item => item.lastUsed).length

  return (
    <div className="media-page" data-testid="media-page">
      <PageSectionHeader
        title="Media Library"
        subtitle="Manage your content assets, images, videos, and creative resources"
        icon="bi bi-collection"
        badge={`${totalItems} Files`}
        actions={(
          <>
            <div className="view-controls">
              <button 
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                <i className="bi bi-grid-3x3"></i>
              </button>
              <button 
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                <i className="bi bi-list"></i>
              </button>
            </div>
            <button className="btn btn-outline">
              <i className="bi bi-folder-plus"></i> New Folder
            </button>
            <button 
              className="btn btn-primary"
              onClick={() => setShowUploadModal(true)}
            >
              <i className="bi bi-upload"></i> Upload Media
            </button>
          </>
        )}
      />

      <div className="media-content">
        {/* Media Stats */}
        <div className="media-stats">
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg total">
              <i className="bi bi-files"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{totalItems}</div>
              <div className="stat-label text-white">Total Files</div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg storage">
              <i className="bi bi-hdd"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{formatFileSize(totalSize)}</div>
              <div className="stat-label text-white">Storage Used</div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg folders">
              <i className="bi bi-folder"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{mediaFolders.length}</div>
              <div className="stat-label text-white">Folders</div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg used">
              <i className="bi bi-check-circle"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{usedItems}</div>
              <div className="stat-label text-white">In Use</div>
            </div>
          </div>
        </div>

        {/* Media Folders */}
        <div className="media-folders-section">
          <h3>Folders</h3>
          <div className="folders-grid">
            <button 
              className={`folder-card ${selectedFolder === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedFolder('all')}
            >
              <div className="folder-icon all-folders">
                <i className="bi bi-collection"></i>
              </div>
              <div className="folder-info">
                <div className="folder-name">All Files</div>
                <div className="folder-count">{totalItems} items</div>
              </div>
            </button>
            
            {mediaFolders.map(folder => (
              <button 
                key={folder.id}
                className={`folder-card ${selectedFolder === folder.name ? 'active' : ''}`}
                onClick={() => setSelectedFolder(folder.name)}
              >
                <div className="folder-icon" style={{ backgroundColor: folder.color }}>
                  <i className="bi bi-folder"></i>
                </div>
                <div className="folder-info">
                  <div className="folder-name">{folder.name}</div>
                  <div className="folder-count">{folder.itemCount} items • {formatFileSize(folder.size)}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Media Filters */}
        <div className="media-filters">
          <div className="filters-header">
            <h3>Filter & Search</h3>
            <div className="sort-controls">
              <label>Sort by:</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)}>
                <option value="date">Upload Date</option>
                <option value="name">Name</option>
                <option value="size">File Size</option>
                <option value="views">Views</option>
              </select>
            </div>
          </div>
          
          <div className="filter-controls">
            <div className="search-box mb-0">
              <i className="bi bi-search search-icon"></i>
              <input
                type="text"
                placeholder="Search media files..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
            
            <div className="type-filters">
              {[
                { key: 'all', label: 'All Types', icon: 'bi bi-files' },
                { key: 'image', label: 'Images', icon: 'bi bi-image' },
                { key: 'video', label: 'Videos', icon: 'bi bi-camera-video' },
                { key: 'gif', label: 'GIFs', icon: 'bi bi-film' },
                { key: 'audio', label: 'Audio', icon: 'bi bi-music-note' }
              ].map(filter => (
                <button
                  key={filter.key}
                  className={`type-filter ${selectedType === filter.key ? 'active' : ''}`}
                  onClick={() => setSelectedType(filter.key as any)}
                >
                  <i className={filter.icon}></i>
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Media Grid/List */}
        <div className="media-library">
          <div className="library-header">
            <h3>
              {selectedFolder === 'all' ? 'All Files' : selectedFolder}
              <span className="item-count">({filteredItems.length} items)</span>
            </h3>
          </div>
          
          <div className={`media-grid ${viewMode}`}>
            {filteredItems.map(item => (
              <div key={item.id} className="media-item">
                <div className="media-preview">
                  {item.type === 'video' ? (
                    <div className="video-preview">
                      <div className="video-thumbnail">
                        <div className="video-placeholder">
                          <i className="bi bi-play-circle"></i>
                        </div>
                        {item.duration && (
                          <div className="video-duration">
                            {formatDuration(item.duration)}
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="file-preview">
                      <div className="file-icon">
                        {getFileIcon(item.type)}
                      </div>
                    </div>
                  )}
                  
                  <div className="media-overlay">
                    <button className="overlay-btn">
                      <i className="bi bi-eye"></i>
                    </button>
                    <button className="overlay-btn">
                      <i className="bi bi-download"></i>
                    </button>
                    <button className="overlay-btn">
                      <i className="bi bi-share"></i>
                    </button>
                  </div>
                </div>
                
                <div className="media-info">
                  <div className="media-header">
                    <h4 className="media-name" title={item.name}>
                      {item.name}
                    </h4>
                    {getStatusBadge(item.status)}
                  </div>
                  
                  <div className="media-details">
                    <div className="detail-row">
                      <span className="detail-label">Size:</span>
                      <span className="detail-value">{formatFileSize(item.size)}</span>
                    </div>
                    
                    {item.dimensions && (
                      <div className="detail-row">
                        <span className="detail-label">Dimensions:</span>
                        <span className="detail-value">
                          {item.dimensions.width} × {item.dimensions.height}
                        </span>
                      </div>
                    )}
                    
                    <div className="detail-row">
                      <span className="detail-label">Views:</span>
                      <span className="detail-value">{item.views}</span>
                    </div>
                    
                    <div className="detail-row">
                      <span className="detail-label">Downloads:</span>
                      <span className="detail-value">{item.downloadCount}</span>
                    </div>
                  </div>
                  
                  {item.tags.length > 0 && (
                    <div className="media-tags">
                      {item.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                      {item.tags.length > 3 && (
                        <span className="tag-more">+{item.tags.length - 3}</span>
                      )}
                    </div>
                  )}
                  
                  {item.campaigns.length > 0 && (
                    <div className="media-campaigns">
                      <span className="campaigns-label">Used in:</span>
                      <span className="campaigns-count">
                        {item.campaigns.length} campaign{item.campaigns.length > 1 ? 's' : ''}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {filteredItems.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">
                <i className="bi bi-folder-x"></i>
              </div>
              <h3>No media found</h3>
              <p>Try adjusting your filters or upload some new files to get started.</p>
              <button 
                className="btn btn-primary"
                onClick={() => setShowUploadModal(true)}
              >
                <i className="bi bi-upload"></i> Upload Media
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="upload-modal-overlay" onClick={() => setShowUploadModal(false)}>
          <div className="upload-modal" onClick={e => e.stopPropagation()}>
            <div className="upload-header">
              <h3>Upload Media</h3>
              <button 
                className="close-btn"
                onClick={() => setShowUploadModal(false)}
              >
                <i className="bi bi-x"></i>
              </button>
            </div>
            
            <div className="upload-body">
              <div className="upload-area">
                <div className="upload-icon">
                  <i className="bi bi-cloud-upload"></i>
                </div>
                <h4>Drag & drop files here</h4>
                <p>or click to browse and select files</p>
                <button className="btn btn-outline">
                  <i className="bi bi-folder"></i> Choose Files
                </button>
              </div>
              
              <div className="upload-options">
                <div className="upload-field">
                  <label>Folder:</label>
                  <select>
                    <option value="">Select folder</option>
                    {mediaFolders.map(folder => (
                      <option key={folder.id} value={folder.name}>
                        {folder.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="upload-field">
                  <label>Tags (comma separated):</label>
                  <input type="text" placeholder="fashion, summer, campaign" />
                </div>
                
                <div className="upload-field">
                  <label>Description:</label>
                  <textarea 
                    rows={3} 
                    placeholder="Describe your media file..."
                  ></textarea>
                </div>
              </div>
              
              <div className="upload-actions">
                <button className="btn btn-outline" onClick={() => setShowUploadModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-primary">
                  <i className="bi bi-upload"></i> Start Upload
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
