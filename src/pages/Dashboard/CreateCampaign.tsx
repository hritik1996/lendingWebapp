import { useState } from 'react'
import PageSectionHeader from '../../components/Common/PageSectionHeader'
import CampaignSetupStep from '../../components/Campaign/CampaignSetupStep'
import CampaignDetailsStep from '../../components/Campaign/CampaignDetailsStep'
import CampaignRewardsStep from '../../components/Campaign/CampaignRewardsStep'
import CampaignReviewStep from '../../components/Campaign/CampaignReviewStep'
import CampaignProgressBar from '../../components/Campaign/CampaignProgressBar'
import '../../components/Campaign/CampaignProgressBar.css'
import './CreateCampaign.css'

interface CampaignFormData {
  // Step 1: Basic Setup
  campaignName: string
  campaignObjective: string
  description: string
  category: string[]
  
  // Step 2: Campaign Details
  platforms: string[]
  contentTypes: string[]
  influencerTiers: string[]
  targetAudience: {
    ageRange: string
    gender: string
    location: string[]
    interests: string[]
  }
  campaignGoals: string[]
  requirements: string[]
  
  // Step 3: Rewards & Budget
  budgetRange: string
  customBudget?: number
  duration: string
  startDate: string
  endDate: string
  deliverables: {
    type: string
    quantity: number
    description: string
  }[]
  
  // Step 4: Additional Details
  brandGuidelines: string
  doAndDonts: string[]
  hashtags: string[]
  links: string[]
  contactInfo: {
    email: string
    phone?: string
    preferredContact: string
  }
}

const initialFormData: CampaignFormData = {
  campaignName: '',
  campaignObjective: '',
  description: '',
  category: [],
  platforms: [],
  contentTypes: [],
  influencerTiers: [],
  targetAudience: {
    ageRange: '',
    gender: '',
    location: [],
    interests: []
  },
  campaignGoals: [],
  requirements: [],
  budgetRange: '',
  duration: '',
  startDate: '',
  endDate: '',
  deliverables: [],
  brandGuidelines: '',
  doAndDonts: [],
  hashtags: [],
  links: [],
  contactInfo: {
    email: '',
    preferredContact: 'email'
  }
}

export default function CreateCampaign() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<CampaignFormData>(initialFormData)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const totalSteps = 4

  const updateFormData = (stepData: Partial<CampaignFormData>) => {
    setFormData(prev => ({ ...prev, ...stepData }))
  }

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      // TODO: Implement API call to create campaign
      console.log('Campaign Data:', formData)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Redirect to campaigns page or show success message
      alert('Campaign created successfully!')
    } catch (error) {
      console.error('Error creating campaign:', error)
      alert('Error creating campaign. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const getStepComponent = () => {
    switch (currentStep) {
      case 1:
        return (
          <CampaignSetupStep
            data={formData}
            onUpdate={updateFormData}
            onNext={handleNext}
          />
        )
      case 2:
        return (
          <CampaignDetailsStep
            data={formData}
            onUpdate={updateFormData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )
      case 3:
        return (
          <CampaignRewardsStep
            data={formData}
            onUpdate={updateFormData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )
      case 4:
        return (
          <CampaignReviewStep
            data={formData}
            onUpdate={updateFormData}
            onSubmit={handleSubmit}
            onPrevious={handlePrevious}
            isSubmitting={isSubmitting}
          />
        )
      default:
        return null
    }
  }

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return 'Campaign Setup'
      case 2: return 'Campaign Details'
      case 3: return 'Rewards & Budget'
      case 4: return 'Review & Launch'
      default: return 'Create Campaign'
    }
  }

  const getStepDescription = () => {
    switch (currentStep) {
      case 1: return 'Define your campaign framework, establishing the foundation and target audience for your campaign.'
      case 2: return 'Provide your brand details, set clear promotional goals, and upload your campaign assets and requirements.'
      case 3: return 'Decide how you reward influencers and outline the key stages for campaign achievements without using KPIs terms.'
      case 4: return 'Review all campaign details and launch your campaign to start connecting with influencers.'
      default: return 'Create a new campaign to connect with influencers'
    }
  }

  return (
    <div className="create-campaign-container">
      <PageSectionHeader
        title="Create Campaign"
        subtitle="Launch your next influencer marketing campaign"
      />

      {/* New Progress Bar Component */}
      <CampaignProgressBar currentStep={currentStep} totalSteps={totalSteps} />

      {/* Current Step Content */}
      <div className="campaign-step-content">
        <div className="step-header">
          <h2 className="step-title">{getStepTitle()}</h2>
          <p className="step-description">{getStepDescription()}</p>
        </div>

        {getStepComponent()}
      </div>
    </div>
  )
}
