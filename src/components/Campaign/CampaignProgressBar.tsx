interface CampaignProgressBarProps {
  currentStep: number
  totalSteps: number
}

export default function CampaignProgressBar({ currentStep, totalSteps }: CampaignProgressBarProps) {
  const steps = [
    { id: 1, label: 'Setup', icon: '⚙️' },
    { id: 2, label: 'Details', icon: '📝' },
    { id: 3, label: 'Budget', icon: '💰' },
    { id: 4, label: 'Review', icon: '✅' }
  ]

  return (
    <div className="campaign-progress-bar">
      {/* Compact Progress Track */}
      <div className="progress-track-container">
        {steps.map((step, index) => (
          <div key={step.id} className="progress-step-wrapper">
            <div className={`progress-dot ${
              currentStep === step.id ? 'active' : 
              currentStep > step.id ? 'completed' : 'pending'
            }`}>
              <span className="step-icon">{step.icon}</span>
            </div>
            <span className="step-label">{step.label}</span>
            {index < steps.length - 1 && (
              <div className={`progress-line ${currentStep > step.id ? 'filled' : ''}`} />
            )}
          </div>
        ))}
        <div className="progress-info">
          <span className="current-step">Step {currentStep}</span>
          <span className="total-steps">of {totalSteps}</span>
        </div>
      </div>
    </div>
  )
}
