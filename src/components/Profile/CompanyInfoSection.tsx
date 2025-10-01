import { useForm } from 'react-hook-form'

interface CompanyInfoSectionProps {
  data: any
  isEditing: boolean
  onEdit: () => void
  onSave: (data: any) => void
  onCancel: () => void
}

const companyTypes = [
  'Brand',
  'Agency',
  'E-commerce',
  'Technology',
  'Fashion',
  'Beauty',
  'Food & Beverage',
  'Health & Fitness',
  'Travel',
  'Automotive',
  'Finance',
  'Real Estate',
  'Education',
  'Entertainment',
  'Non-profit',
  'Other'
]

const companySizes = [
  '1-10',
  '11-50',
  '51-200',
  '201-500',
  '501-1000',
  '1000+'
]

export default function CompanyInfoSection({ 
  data, 
  isEditing, 
  onEdit, 
  onSave, 
  onCancel 
}: CompanyInfoSectionProps) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      companyName: data.companyName,
      companyType: data.companyType,
      companySize: data.companySize
    }
  })

  const onSubmit = (formData: any) => {
    onSave(formData)
  }

  if (isEditing) {
    return (
      <div className="profile-section">
        <div className="section-header">
          <h3 className="section-title">
            <i className="bi bi-building section-icon"></i>
            Company Information
          </h3>
        </div>
        
        <div className="section-content section-edit">
          <form onSubmit={handleSubmit(onSubmit)} className="edit-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Company Name *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Your company name"
                  {...register('companyName', { required: 'Company name is required' })}
                />
                {errors.companyName && (
                  <span className="text-danger text-sm">{errors.companyName.message as string}</span>
                )}
              </div>
            </div>

            <div className="form-row two-cols">
              <div className="form-group">
                <label className="form-label">Company Type</label>
                <select
                  className="form-select"
                  {...register('companyType')}
                >
                  <option value="">Select company type</option>
                  {companyTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Company Size</label>
                <select
                  className="form-select"
                  {...register('companySize')}
                >
                  <option value="">Select company size</option>
                  {companySizes.map(size => (
                    <option key={size} value={size}>{size} employees</option>
                  ))}
                </select>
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
          <i className="bi bi-building section-icon"></i>
          Company Information
        </h3>
        <button className="section-edit-btn" onClick={onEdit}>
          <i className="bi bi-pencil"></i>
          Edit
        </button>
      </div>
      
      <div className="section-content">
        <div className="section-view">
          <div className="field-group">
            <div className="field-label">Company Name</div>
            <div className="field-value">
              {data.companyName || <span className="empty">Company name not set</span>}
            </div>
          </div>

          <div className="field-group">
            <div className="field-label">Company Type</div>
            <div className="field-value">
              {data.companyType || <span className="empty">Company type not set</span>}
            </div>
          </div>

          <div className="field-group">
            <div className="field-label">Company Size</div>
            <div className="field-value">
              {data.companySize ? (
                `${data.companySize} employees`
              ) : (
                <span className="empty">Company size not set</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
