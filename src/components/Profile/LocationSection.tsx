import { useForm } from 'react-hook-form'

interface LocationSectionProps {
  data: any
  isEditing: boolean
  onEdit: () => void
  onSave: (data: any) => void
  onCancel: () => void
}

export default function LocationSection({ 
  data, 
  isEditing, 
  onEdit, 
  onSave, 
  onCancel 
}: LocationSectionProps) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      location: data.location || '',
      address: data.address || ''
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
            <i className="bi bi-geo-alt section-icon"></i>
            Location
          </h3>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="section-form">
          <div className="form-group">
            <label>City/Location</label>
            <input
              {...register('location')}
              type="text"
              placeholder="Enter your city or location"
            />
            {errors.location && (
              <span className="error-message">{errors.location.message as string}</span>
            )}
          </div>
          
          <div className="form-group">
            <label>Full Address (Optional)</label>
            <textarea
              {...register('address')}
              rows={3}
              placeholder="Enter your full address"
            />
            {errors.address && (
              <span className="error-message">{errors.address.message as string}</span>
            )}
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
          <i className="bi bi-geo-alt section-icon"></i>
          Location
        </h3>
        <button onClick={onEdit} className="section-edit-btn">
          <i className="bi bi-pencil"></i>
          Edit
        </button>
      </div>
      <div className="section-content">
        <div className="info-grid">
          <div className="info-item">
            <label>Location</label>
            <span>{data.location || 'Not specified'}</span>
          </div>
          {data.address && (
            <div className="info-item full-width">
              <label>Address</label>
              <span>{data.address}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}