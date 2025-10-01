import { useForm } from 'react-hook-form'

interface SocialLinksSectionProps {
  data: any
  isEditing: boolean
  onEdit: () => void
  onSave: (data: any) => void
  onCancel: () => void
}

const socialPlatforms = [
  { key: 'instagram', label: 'Instagram', icon: 'bi bi-instagram', placeholder: 'https://instagram.com/username' },
  { key: 'youtube', label: 'YouTube', icon: 'bi bi-youtube', placeholder: 'https://youtube.com/channel/...' },
  { key: 'tiktok', label: 'TikTok', icon: 'bi bi-tiktok', placeholder: 'https://tiktok.com/@username' },
  { key: 'twitter', label: 'Twitter/X', icon: 'bi bi-twitter', placeholder: 'https://twitter.com/username' },
  { key: 'linkedin', label: 'LinkedIn', icon: 'bi bi-linkedin', placeholder: 'https://linkedin.com/in/username' }
]

export default function SocialLinksSection({ 
  data, 
  isEditing, 
  onEdit, 
  onSave, 
  onCancel 
}: SocialLinksSectionProps) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      socialLinks: {
        instagram: data.socialLinks?.instagram || '',
        youtube: data.socialLinks?.youtube || '',
        tiktok: data.socialLinks?.tiktok || '',
        twitter: data.socialLinks?.twitter || '',
        linkedin: data.socialLinks?.linkedin || ''
      }
    }
  })

  const onSubmit = (formData: any) => {
    onSave(formData)
  }

  if (isEditing) {
    return (
      <div className="section-card editing">
        <div className="section-header">
          <h3 className="section-title">
            <i className="bi bi-share section-icon"></i>
            Social Media Links
          </h3>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="section-form">
          <div className="form-grid">
            {socialPlatforms.map((platform) => (
              <div key={platform.key} className="form-group">
                <label>
                  <i className={platform.icon}></i>
                  {platform.label}
                </label>
                <input
                  {...register(`socialLinks.${platform.key}` as any)}
                  type="url"
                  placeholder={platform.placeholder}
                />
                {(errors as any).socialLinks?.[platform.key] && (
                  <span className="error-message">
                    {(errors as any).socialLinks[platform.key]?.message}
                  </span>
                )}
              </div>
            ))}
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              <i className="bi bi-check"></i>
              Save Changes
            </button>
            <button type="button" onClick={onCancel} className="btn btn-secondary">
              <i className="bi bi-x"></i>
              Cancel
            </button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className="section-card">
      <div className="section-header">
        <h3 className="section-title">
          <i className="bi bi-share section-icon"></i>
          Social Media Links
        </h3>
        <button onClick={onEdit} className="section-edit-btn">
          <i className="bi bi-pencil"></i>
          Edit
        </button>
      </div>
      <div className="section-content">
        <div className="social-links-grid">
          {socialPlatforms.map((platform) => {
            const link = data.socialLinks?.[platform.key]
            return (
              <div key={platform.key} className="social-link-item">
                <div className="social-icon">
                  <i className={platform.icon}></i>
                </div>
                <div className="social-info">
                  <label>{platform.label}</label>
                  {link ? (
                    <a href={link} target="_blank" rel="noopener noreferrer" className="social-url">
                      {link}
                    </a>
                  ) : (
                    <span className="social-placeholder">Not connected</span>
                  )}
                </div>
                {link && (
                  <a href={link} target="_blank" rel="noopener noreferrer" className="social-visit-btn">
                    <i className="bi bi-arrow-up-right"></i>
                  </a>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}