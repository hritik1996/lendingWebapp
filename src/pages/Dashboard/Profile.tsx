import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import ProfileHeader from '../../components/Profile/ProfileHeader'
import BasicInfoSection from '../../components/Profile/BasicInfoSection'
import ContactInfoSection from '../../components/Profile/ContactInfoSection'
import CompanyInfoSection from '../../components/Profile/CompanyInfoSection'
import BioSection from '../../components/Profile/BioSection'
import LocationSection from '../../components/Profile/LocationSection'
import SocialLinksSection from '../../components/Profile/SocialLinksSection'
import ProfileAnalytics from '../../components/Profile/ProfileAnalytics'
import ProfileAchievements from '../../components/Profile/ProfileAchievements'
import './Profile.css'

export default function Profile() {
  const { user } = useAuth()
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [profileData, setProfileData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    username: '',
    website: '',
    companyName: user?.companyName || '',
    companyType: user?.role === 'BRAND' ? 'Brand' : '',
    companySize: '',
    bio: '',
    location: '',
    address: '',
    socialLinks: {
      instagram: '',
      twitter: '',
      youtube: '',
      tiktok: '',
      linkedin: ''
    }
  })

  const isInfluencer = user?.role === 'INFLUENCER'
  const isBrand = user?.role === 'BRAND'

  const handleSectionEdit = (sectionId: string) => {
    setActiveSection(activeSection === sectionId ? null : sectionId)
  }

  const handleDataUpdate = (_section: string, data: any) => {
    setProfileData(prev => ({
      ...prev,
      ...data
    }))
    setActiveSection(null)
  }

  const profileSections = [
    {
      id: 'basic-info',
      title: 'Basic Information',
      component: (
        <BasicInfoSection
          data={profileData}
          isEditing={activeSection === 'basic-info'}
          onEdit={() => handleSectionEdit('basic-info')}
          onSave={(data) => handleDataUpdate('basic-info', data)}
          onCancel={() => setActiveSection(null)}
          userRole={user?.role || ''}
        />
      )
    },
    {
      id: 'contact-info',
      title: 'Contact Information',
      component: (
        <ContactInfoSection
          data={profileData}
          isEditing={activeSection === 'contact-info'}
          onEdit={() => handleSectionEdit('contact-info')}
          onSave={(data) => handleDataUpdate('contact-info', data)}
          onCancel={() => setActiveSection(null)}
        />
      )
    },
    ...(isBrand ? [{
      id: 'company-info',
      title: 'Company Information',
      component: (
        <CompanyInfoSection
          data={profileData}
          isEditing={activeSection === 'company-info'}
          onEdit={() => handleSectionEdit('company-info')}
          onSave={(data) => handleDataUpdate('company-info', data)}
          onCancel={() => setActiveSection(null)}
        />
      )
    }] : []),
    {
      id: 'bio',
      title: 'Bio',
      component: (
        <BioSection
          data={profileData}
          isEditing={activeSection === 'bio'}
          onEdit={() => handleSectionEdit('bio')}
          onSave={(data) => handleDataUpdate('bio', data)}
          onCancel={() => setActiveSection(null)}
          userRole={user?.role || ''}
        />
      )
    },
    {
      id: 'location',
      title: 'Location',
      component: (
        <LocationSection
          data={profileData}
          isEditing={activeSection === 'location'}
          onEdit={() => handleSectionEdit('location')}
          onSave={(data) => handleDataUpdate('location', data)}
          onCancel={() => setActiveSection(null)}
        />
      )
    },
    ...(isInfluencer ? [{
      id: 'social-links',
      title: 'Social Media Links',
      component: (
        <SocialLinksSection
          data={profileData}
          isEditing={activeSection === 'social-links'}
          onEdit={() => handleSectionEdit('social-links')}
          onSave={(data) => handleDataUpdate('social-links', data)}
          onCancel={() => setActiveSection(null)}
        />
      )
    }] : [])
  ]

  return (
    <div className="profile-page">
      <div className="profile-container">
        {/* Profile Header */}
        <ProfileHeader
          user={user}
          profileData={profileData}
          onPhotoUpdate={(photo) => handleDataUpdate('photo', { profilePhoto: photo })}
        />

        {/* Profile Sections */}
        <div className="profile-sections">
          {profileSections.map((section) => (
            <div key={section.id} className="profile-section">
              {section.component}
            </div>
          ))}
        </div>

        {/* Analytics Section - Only for Influencers */}
        {isInfluencer && (
          <div className="profile-section">
            <ProfileAnalytics user={user} />
          </div>
        )}

        {/* Achievements Section */}
        <div className="profile-section">
          <ProfileAchievements user={user} />
        </div>

        {/* Save All Button */}
        <div className="profile-actions">
          <button className="btn btn-primary btn-lg">
            <i className="bi bi-check-lg me-2"></i>
            Save All Changes
          </button>
          <button className="btn btn-outline-secondary btn-lg">
            <i className="bi bi-arrow-clockwise me-2"></i>
            Reset Changes
          </button>
        </div>
      </div>
    </div>
  )
}
