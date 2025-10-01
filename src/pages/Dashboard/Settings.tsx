import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import PageSectionHeader from '../../components/Common/PageSectionHeader'
import './Settings.css'

interface SettingsSection {
  id: string
  title: string
  icon: string
  description: string
}

const settingsSections: SettingsSection[] = [
  {
    id: 'profile',
    title: 'Profile Settings',
    icon: 'bi-person-circle',
    description: 'Manage your personal information and public profile'
  },
  {
    id: 'notifications',
    title: 'Notifications',
    icon: 'bi-bell',
    description: 'Control email and push notification preferences'
  },
  {
    id: 'integrations',
    title: 'Integrations',
    icon: 'bi-link-45deg',
    description: 'Connect your social media accounts and third-party tools'
  },
  {
    id: 'billing',
    title: 'Billing & Payments',
    icon: 'bi-credit-card',
    description: 'Manage payment methods and billing information'
  },
  {
    id: 'privacy',
    title: 'Privacy & Security',
    icon: 'bi-shield-check',
    description: 'Control your privacy settings and account security'
  },
  {
    id: 'preferences',
    title: 'Preferences',
    icon: 'bi-sliders',
    description: 'Customize your dashboard and platform experience'
  }
]

export default function Settings() {
  const { user } = useAuth()
  const [activeSection, setActiveSection] = useState('profile')
  const [settings, setSettings] = useState({
    notifications: {
      emailCampaigns: true,
      emailMessages: true,
      emailReports: false,
      pushCampaigns: true,
      pushMessages: true,
      pushReports: false
    },
    privacy: {
      profileVisibility: 'public',
      showEmail: false,
      showPhone: false,
      allowDirectMessages: true
    },
    preferences: {
      theme: 'light',
      language: 'en',
      timezone: 'UTC',
      dashboardLayout: 'default'
    }
  })

  const handleSettingChange = (section: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value
      }
    }))
  }

  const renderProfileSettings = () => (
    <div className="settings-content">
      <div className="settings-form">
        <div className="form-section">
          <h4>Basic Information</h4>
          <div className="row">
            <div className="col-md-6">
              <div className="form-group">
                <label>First Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  defaultValue={user?.firstName || ''} 
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-group">
                <label>Last Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  defaultValue={user?.lastName || ''} 
                />
              </div>
            </div>
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              className="form-control" 
              defaultValue={user?.email || ''} 
              disabled 
            />
            <small className="form-text text-muted">Contact support to change your email address</small>
          </div>
          <div className="form-group">
            <label>Bio</label>
            <textarea 
              className="form-control" 
              rows={4} 
              placeholder="Tell us about yourself..."
            />
          </div>
        </div>

        <div className="form-section">
          <h4>Profile Picture</h4>
          <div className="profile-picture-section">
            <div className="current-picture">
              <div className="avatar-placeholder">
                <i className="bi bi-person-circle"></i>
              </div>
            </div>
            <div className="picture-actions">
              <button className="btn btn-outline">Change Picture</button>
              <button className="btn btn-outline-danger">Remove</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderNotificationSettings = () => (
    <div className="settings-content">
      <div className="settings-form">
        <div className="form-section">
          <h4>Email Notifications</h4>
          <div className="notification-item">
            <div className="notification-info">
              <strong>Campaign Updates</strong>
              <p>Receive updates about your campaigns and proposals</p>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.notifications.emailCampaigns}
                onChange={(e) => handleSettingChange('notifications', 'emailCampaigns', e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="notification-item">
            <div className="notification-info">
              <strong>Messages</strong>
              <p>Get notified when you receive new messages</p>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.notifications.emailMessages}
                onChange={(e) => handleSettingChange('notifications', 'emailMessages', e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="notification-item">
            <div className="notification-info">
              <strong>Reports & Analytics</strong>
              <p>Weekly reports and performance insights</p>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.notifications.emailReports}
                onChange={(e) => handleSettingChange('notifications', 'emailReports', e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        <div className="form-section">
          <h4>Push Notifications</h4>
          <div className="notification-item">
            <div className="notification-info">
              <strong>Campaign Updates</strong>
              <p>Real-time updates about your campaigns</p>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.notifications.pushCampaigns}
                onChange={(e) => handleSettingChange('notifications', 'pushCampaigns', e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="notification-item">
            <div className="notification-info">
              <strong>Messages</strong>
              <p>Instant notifications for new messages</p>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.notifications.pushMessages}
                onChange={(e) => handleSettingChange('notifications', 'pushMessages', e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )

  const renderIntegrationSettings = () => (
    <div className="settings-content">
      <div className="integrations-grid">
        <div className="integration-card">
          <div className="integration-header">
            <div className="integration-icon instagram">
              <i className="bi bi-instagram"></i>
            </div>
            <div className="integration-info">
              <h4>Instagram</h4>
              <p>Connect your Instagram account</p>
            </div>
          </div>
          <button className="btn btn-primary">Connect</button>
        </div>

        <div className="integration-card">
          <div className="integration-header">
            <div className="integration-icon youtube">
              <i className="bi bi-youtube"></i>
            </div>
            <div className="integration-info">
              <h4>YouTube</h4>
              <p>Link your YouTube channel</p>
            </div>
          </div>
          <button className="btn btn-primary">Connect</button>
        </div>

        <div className="integration-card">
          <div className="integration-header">
            <div className="integration-icon tiktok">
              <i className="bi bi-tiktok"></i>
            </div>
            <div className="integration-info">
              <h4>TikTok</h4>
              <p>Connect your TikTok account</p>
            </div>
          </div>
          <button className="btn btn-primary">Connect</button>
        </div>

        <div className="integration-card">
          <div className="integration-header">
            <div className="integration-icon twitter">
              <i className="bi bi-twitter"></i>
            </div>
            <div className="integration-info">
              <h4>Twitter</h4>
              <p>Link your Twitter account</p>
            </div>
          </div>
          <button className="btn btn-primary">Connect</button>
        </div>

        <div className="integration-card">
          <div className="integration-header">
            <div className="integration-icon facebook">
              <i className="bi bi-facebook"></i>
            </div>
            <div className="integration-info">
              <h4>Facebook</h4>
              <p>Connect your Facebook page</p>
            </div>
          </div>
          <button className="btn btn-primary">Connect</button>
        </div>

        <div className="integration-card">
          <div className="integration-header">
            <div className="integration-icon linkedin">
              <i className="bi bi-linkedin"></i>
            </div>
            <div className="integration-info">
              <h4>LinkedIn</h4>
              <p>Connect your LinkedIn profile</p>
            </div>
          </div>
          <button className="btn btn-primary">Connect</button>
        </div>
      </div>
    </div>
  )

  const renderBillingSettings = () => (
    <div className="settings-content">
      <div className="settings-form">
        <div className="form-section">
          <h4>Payment Methods</h4>
          <div className="payment-methods">
            <div className="payment-method-card">
              <div className="payment-info">
                <i className="bi bi-credit-card"></i>
                <div>
                  <strong>•••• •••• •••• 4242</strong>
                  <p>Expires 12/25</p>
                </div>
              </div>
              <div className="payment-actions">
                <button className="btn btn-outline">Edit</button>
                <button className="btn btn-outline-danger">Remove</button>
              </div>
            </div>
            <button className="btn btn-outline add-payment">
              <i className="bi bi-plus"></i> Add Payment Method
            </button>
          </div>
        </div>

        <div className="form-section">
          <h4>Billing Information</h4>
          <div className="row">
            <div className="col-md-6">
              <div className="form-group">
                <label>Company Name</label>
                <input type="text" className="form-control" />
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-group">
                <label>Tax ID</label>
                <input type="text" className="form-control" />
              </div>
            </div>
          </div>
          <div className="form-group">
            <label>Billing Address</label>
            <input type="text" className="form-control" />
          </div>
          <div className="row">
            <div className="col-md-4">
              <div className="form-group">
                <label>City</label>
                <input type="text" className="form-control" />
              </div>
            </div>
            <div className="col-md-4">
              <div className="form-group">
                <label>State</label>
                <input type="text" className="form-control" />
              </div>
            </div>
            <div className="col-md-4">
              <div className="form-group">
                <label>ZIP Code</label>
                <input type="text" className="form-control" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderPrivacySettings = () => (
    <div className="settings-content">
      <div className="settings-form">
        <div className="form-section">
          <h4>Profile Visibility</h4>
          <div className="form-group">
            <label>Who can see your profile?</label>
            <select 
              className="form-control"
              value={settings.privacy.profileVisibility}
              onChange={(e) => handleSettingChange('privacy', 'profileVisibility', e.target.value)}
            >
              <option value="public">Public - Anyone can see</option>
              <option value="brands">Brands Only - Only verified brands</option>
              <option value="private">Private - Only you</option>
            </select>
          </div>
          
          <div className="privacy-item">
            <div className="privacy-info">
              <strong>Show Email Address</strong>
              <p>Allow others to see your email address</p>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.privacy.showEmail}
                onChange={(e) => handleSettingChange('privacy', 'showEmail', e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="privacy-item">
            <div className="privacy-info">
              <strong>Show Phone Number</strong>
              <p>Display your phone number on your profile</p>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.privacy.showPhone}
                onChange={(e) => handleSettingChange('privacy', 'showPhone', e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="privacy-item">
            <div className="privacy-info">
              <strong>Allow Direct Messages</strong>
              <p>Let brands send you direct messages</p>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.privacy.allowDirectMessages}
                onChange={(e) => handleSettingChange('privacy', 'allowDirectMessages', e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        <div className="form-section">
          <h4>Account Security</h4>
          <div className="security-actions">
            <button className="btn btn-outline">
              <i className="bi bi-key"></i> Change Password
            </button>
            <button className="btn btn-outline">
              <i className="bi bi-shield-check"></i> Enable 2FA
            </button>
            <button className="btn btn-outline-danger">
              <i className="bi bi-trash"></i> Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  const renderPreferencesSettings = () => (
    <div className="settings-content">
      <div className="settings-form">
        <div className="form-section">
          <h4>Appearance</h4>
          <div className="form-group">
            <label>Theme</label>
            <select 
              className="form-control"
              value={settings.preferences.theme}
              onChange={(e) => handleSettingChange('preferences', 'theme', e.target.value)}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto (System)</option>
            </select>
          </div>
        </div>

        <div className="form-section">
          <h4>Localization</h4>
          <div className="row">
            <div className="col-md-6">
              <div className="form-group">
                <label>Language</label>
                <select 
                  className="form-control"
                  value={settings.preferences.language}
                  onChange={(e) => handleSettingChange('preferences', 'language', e.target.value)}
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-group">
                <label>Timezone</label>
                <select 
                  className="form-control"
                  value={settings.preferences.timezone}
                  onChange={(e) => handleSettingChange('preferences', 'timezone', e.target.value)}
                >
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">Eastern Time</option>
                  <option value="America/Chicago">Central Time</option>
                  <option value="America/Denver">Mountain Time</option>
                  <option value="America/Los_Angeles">Pacific Time</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h4>Dashboard</h4>
          <div className="form-group">
            <label>Default Layout</label>
            <select 
              className="form-control"
              value={settings.preferences.dashboardLayout}
              onChange={(e) => handleSettingChange('preferences', 'dashboardLayout', e.target.value)}
            >
              <option value="default">Default</option>
              <option value="compact">Compact</option>
              <option value="detailed">Detailed</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'profile':
        return renderProfileSettings()
      case 'notifications':
        return renderNotificationSettings()
      case 'integrations':
        return renderIntegrationSettings()
      case 'billing':
        return renderBillingSettings()
      case 'privacy':
        return renderPrivacySettings()
      case 'preferences':
        return renderPreferencesSettings()
      default:
        return renderProfileSettings()
    }
  }

  return (
    <div className="settings-container">
      <PageSectionHeader
        title="Settings"
        subtitle="Manage your account preferences and platform settings"
        icon="bi bi-gear"
      />

      <div className="settings-layout">
        {/* Settings Navigation */}
        <div className="settings-sidebar">
          <nav className="settings-nav">
            {settingsSections.map((section) => (
              <button
                key={section.id}
                className={`settings-nav-item ${activeSection === section.id ? 'active' : ''}`}
                onClick={() => setActiveSection(section.id)}
              >
                <i className={`settings-nav-icon ${section.icon}`}></i>
                <div className="settings-nav-content">
                  <span className="settings-nav-title">{section.title}</span>
                  <span className="settings-nav-description">{section.description}</span>
                </div>
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="settings-main">
          <div className="settings-section">
            <div className="settings-header">
              <h3>{settingsSections.find(s => s.id === activeSection)?.title}</h3>
              <p>{settingsSections.find(s => s.id === activeSection)?.description}</p>
            </div>
            
            {renderSectionContent()}

            <div className="settings-actions">
              <button className="btn btn-primary">Save Changes</button>
              <button className="btn btn-outline">Cancel</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
