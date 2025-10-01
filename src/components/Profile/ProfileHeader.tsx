import { useState, useRef } from 'react'
import './ProfileHeader.css'

interface ProfileHeaderProps {
  user: any
  profileData: any
  onPhotoUpdate: (photo: string) => void
}

export default function ProfileHeader({ user, profileData, onPhotoUpdate }: ProfileHeaderProps) {
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handlePhotoClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setIsUploading(true)
      // Simulate upload
      setTimeout(() => {
        const photoUrl = URL.createObjectURL(file)
        onPhotoUpdate(photoUrl)
        setIsUploading(false)
      }, 1000)
    }
  }

  const getInitials = () => {
    const firstName = profileData.firstName || user?.firstName || ''
    const lastName = profileData.lastName || user?.lastName || ''
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
  }

  const getUserDisplayName = () => {
    const firstName = profileData.firstName || user?.firstName || ''
    const lastName = profileData.lastName || user?.lastName || ''
    return `${firstName} ${lastName}`.trim() || 'User'
  }

  const getLocationDisplay = () => {
    return profileData.location || 'Location not set'
  }

  const getCompanyDisplay = () => {
    if (user?.role === 'BRAND') {
      return profileData.companyName || user?.companyName || 'Company not set'
    }
    return null
  }

  return (
    <div className="profile-header">
      <div className="profile-header-bg">
        <div className="profile-header-pattern"></div>
      </div>
      
      <div className="profile-header-content">
        <div className="profile-photo-section">
          <div className="profile-photo-container">
            <div 
              className={`profile-photo ${isUploading ? 'uploading' : ''}`}
              onClick={handlePhotoClick}
            >
              {profileData.profilePhoto ? (
                <img 
                  src={profileData.profilePhoto} 
                  alt="Profile" 
                  className="profile-photo-img"
                />
              ) : (
                <div className="profile-photo-placeholder">
                  {isUploading ? (
                    <div className="upload-spinner">
                      <i className="bi bi-arrow-clockwise"></i>
                    </div>
                  ) : (
                    <span className="profile-initials">{getInitials()}</span>
                  )}
                </div>
              )}
              <div className="profile-photo-overlay">
                <i className="bi bi-camera"></i>
                <span>Update photo</span>
              </div>
            </div>
          </div>
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            style={{ display: 'none' }}
          />
        </div>

        <div className="profile-info-section">
          <div className="profile-main-info">
            <h1 className="profile-name">{getUserDisplayName()}</h1>
            <div className="profile-meta">
              <div className="profile-location">
                <i className="bi bi-geo-alt"></i>
                <span>{getLocationDisplay()}</span>
              </div>
              {getCompanyDisplay() && (
                <div className="profile-company">
                  <i className="bi bi-building"></i>
                  <span>{getCompanyDisplay()}</span>
                </div>
              )}
              <div className="profile-role">
                <i className="bi bi-person-badge"></i>
                <span className={`role-badge role-${user?.role?.toLowerCase()}`}>
                  {user?.role}
                </span>
              </div>
            </div>
            
            {profileData.username && (
              <div className="profile-username">
                <span className="username-label">Username:</span>
                <span className="username-value">@{profileData.username}</span>
              </div>
            )}
          </div>

          <div className="profile-stats">
            {user?.role === 'INFLUENCER' ? (
              <>
                <div className="stat-item followers">
                  <div className="stat-icon">
                    <i className="bi bi-people"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value">12.5K</div>
                    <div className="stat-label">Followers</div>
                    <div className="stat-trend positive">
                      <i className="bi bi-arrow-up"></i>
                      <span>+2.3%</span>
                    </div>
                  </div>
                </div>
                <div className="stat-item posts">
                  <div className="stat-icon">
                    <i className="bi bi-grid-3x3"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value">156</div>
                    <div className="stat-label">Posts</div>
                    <div className="stat-trend positive">
                      <i className="bi bi-arrow-up"></i>
                      <span>+12</span>
                    </div>
                  </div>
                </div>
                <div className="stat-item engagement">
                  <div className="stat-icon">
                    <i className="bi bi-heart"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value">4.2%</div>
                    <div className="stat-label">Engagement</div>
                    <div className="stat-trend positive">
                      <i className="bi bi-arrow-up"></i>
                      <span>+0.8%</span>
                    </div>
                  </div>
                </div>
                <div className="stat-item reach">
                  <div className="stat-icon">
                    <i className="bi bi-eye"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value">85.2K</div>
                    <div className="stat-label">Avg. Reach</div>
                    <div className="stat-trend positive">
                      <i className="bi bi-arrow-up"></i>
                      <span>+5.1K</span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="stat-item campaigns">
                  <div className="stat-icon">
                    <i className="bi bi-megaphone"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value">28</div>
                    <div className="stat-label">Campaigns</div>
                    <div className="stat-trend positive">
                      <i className="bi bi-arrow-up"></i>
                      <span>+3</span>
                    </div>
                  </div>
                </div>
                <div className="stat-item reach">
                  <div className="stat-icon">
                    <i className="bi bi-graph-up"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value">1.2M</div>
                    <div className="stat-label">Total Reach</div>
                    <div className="stat-trend positive">
                      <i className="bi bi-arrow-up"></i>
                      <span>+15.3%</span>
                    </div>
                  </div>
                </div>
                <div className="stat-item conversions">
                  <div className="stat-icon">
                    <i className="bi bi-arrow-return-right"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value">8.5%</div>
                    <div className="stat-label">Conversion</div>
                    <div className="stat-trend positive">
                      <i className="bi bi-arrow-up"></i>
                      <span>+1.2%</span>
                    </div>
                  </div>
                </div>
                <div className="stat-item roi">
                  <div className="stat-icon">
                    <i className="bi bi-currency-rupee"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value">3.2x</div>
                    <div className="stat-label">Avg. ROI</div>
                    <div className="stat-trend positive">
                      <i className="bi bi-arrow-up"></i>
                      <span>+0.4x</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="profile-actions-section">
          <div className="profile-completion">
            <div className="completion-info">
              <span className="completion-label">Profile Completion</span>
              <span className="completion-percentage">75%</span>
            </div>
            <div className="completion-bar">
              <div className="completion-progress" style={{ width: '75%' }}></div>
            </div>
          </div>
          
          <div className="profile-quick-actions">
            <button className="quick-action-btn primary">
              <i className="bi bi-share"></i>
              <span>Share Profile</span>
            </button>
            <button className="quick-action-btn secondary">
              <i className="bi bi-download"></i>
              <span>Export Data</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
