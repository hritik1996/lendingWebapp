import { useForm } from 'react-hook-form'

interface BioSectionProps {
  data: any
  isEditing: boolean
  onEdit: () => void
  onSave: (data: any) => void
  onCancel: () => void
  userRole: string
}

export default function BioSection({ 
  data, 
  isEditing, 
  onEdit, 
  onSave, 
  onCancel,
  userRole 
}: BioSectionProps) {
  const { register, handleSubmit, watch } = useForm({
    defaultValues: {
      bio: data.bio
    }
  })

  const bioValue = watch('bio')
  const bioLength = bioValue?.length || 0
  const maxLength = 500

  const onSubmit = (formData: any) => {
    onSave(formData)
  }

  const getBioPlaceholder = () => {
    if (userRole === 'INFLUENCER') {
      return 'Tell us a bit about you, your interests, your profile and your social media channels. Example: Fashion enthusiast with 50K+ followers on Instagram. Specializing in sustainable fashion and lifestyle content...'
    }
    return 'Tell us about your company, your brand values, and what kind of influencer partnerships you\'re looking for. Example: We are a sustainable fashion brand looking to partner with eco-conscious influencers...'
  }

  if (isEditing) {
    return (
      <div className="profile-section">
        <div className="section-header">
          <h3 className="section-title">
            <i className="bi bi-chat-text section-icon"></i>
            Bio
          </h3>
        </div>
        
        <div className="section-content section-edit">
          <form onSubmit={handleSubmit(onSubmit)} className="edit-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  About {userRole === 'INFLUENCER' ? 'You' : 'Your Company'}
                </label>
                <textarea
                  className="form-textarea"
                  rows={6}
                  maxLength={maxLength}
                  placeholder={getBioPlaceholder()}
                  {...register('bio')}
                />
                <div className="form-help">
                  <div className="bio-counter">
                    <span className={bioLength > maxLength * 0.9 ? 'text-warning' : 'text-muted'}>
                      {bioLength}/{maxLength} characters
                    </span>
                  </div>
                  <div className="bio-tips">
                    <strong>Tips:</strong> Include your specialties, audience demographics, 
                    {userRole === 'INFLUENCER' 
                      ? ' engagement rates, and content style' 
                      : ' brand values, target market, and collaboration goals'
                    }
                  </div>
                </div>
              </div>
            </div>

            <div className="edit-actions">
              <button type="button" className="btn-cancel" onClick={onCancel}>
                Cancel
              </button>
              <button type="submit" className="btn-save">
                <i className="bi bi-check-lg me-1"></i>
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="profile-section">
      <div className="section-header">
        <h3 className="section-title">
          <i className="bi bi-chat-text section-icon"></i>
          Bio
        </h3>
        <button className="section-edit-btn" onClick={onEdit}>
          <i className="bi bi-pencil"></i>
          Edit
        </button>
      </div>
      
      <div className="section-content">
        <div className="section-view">
          <div className="field-group">
            <div className="field-label">
              About {userRole === 'INFLUENCER' ? 'You' : 'Your Company'}
            </div>
            <div className="field-value">
              {data.bio ? (
                <div className="bio-content">
                  <p>{data.bio}</p>
                  <div className="bio-meta">
                    <small className="text-muted">{data.bio.length} characters</small>
                  </div>
                </div>
              ) : (
                <span className="empty">
                  {getBioPlaceholder()}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
