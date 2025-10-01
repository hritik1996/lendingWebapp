import React, { useEffect, useState, useRef } from 'react'
import './styles/HowItWorks.css'

interface Step {
  number: string
  title: string
  description: string
  icon: string
  color: string
  details: string[]
}

const HowItWorks: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  const steps: Step[] = [
    {
      number: '1',
      title: 'Create Your Profile',
      description: 'Sign up and build your professional profile with portfolio, audience insights, and verification.',
      icon: 'fas fa-user-plus',
      color: 'primary',
      details: [
        'Complete profile setup in minutes',
        'Upload portfolio and media samples',
        'Connect social media accounts',
        'Get verified for increased trust'
      ]
    },
    {
      number: '2',
      title: 'Discover Opportunities',
      description: 'Browse thousands of campaigns or get matched with brands that align with your niche and audience.',
      icon: 'fas fa-search',
      color: 'success',
      details: [
        'AI-powered campaign matching',
        'Filter by niche, budget, and timeline',
        'View detailed campaign requirements',
        'Apply to multiple campaigns easily'
      ]
    },
    {
      number: '3',
      title: 'Collaborate & Create',
      description: 'Work directly with brands through our platform to create authentic content that resonates.',
      icon: 'fas fa-handshake',
      color: 'warning',
      details: [
        'Built-in messaging and file sharing',
        'Content approval workflows',
        'Milestone tracking and deadlines',
        'Real-time collaboration tools'
      ]
    },
    {
      number: '4',
      title: 'Get Paid Securely',
      description: 'Receive payments automatically through our secure escrow system once milestones are completed.',
      icon: 'fas fa-credit-card',
      color: 'info',
      details: [
        'Secure escrow payment system',
        'Multiple payment methods supported',
        'Automatic milestone-based releases',
        'Transparent fee structure'
      ]
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [steps.length])

  return (
    <section className="how-it-works-section" ref={sectionRef}>
      <div className="container">
        <div className="how-it-works-header">
          <h2 className="how-it-works-title">
            Get Started in <span className="text-pink">4 Simple Steps</span>
          </h2>
          <p className="how-it-works-subtitle">
            From profile creation to getting paid, our streamlined process makes 
            influencer marketing simple and effective for everyone.
          </p>
        </div>

        <div className="how-it-works-content">
          {/* Steps Timeline */}
          <div className="steps-timeline">
            <div className="timeline-line">
              <div 
                className="timeline-progress"
                style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
              ></div>
            </div>
            
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`step-item ${index <= activeStep ? 'active' : ''} ${index === activeStep ? 'current' : ''}`}
                onClick={() => setActiveStep(index)}
              >
                <div className={`step-number step-number-${step.color}`}>
                  <span>{step.number}</span>
                </div>
                <div className="step-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Active Step Details */}
          <div className="step-details">
            <div className={`step-detail ${isVisible ? 'animate-in' : ''}`}>
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="step-info">
                    <div className={`step-icon-large step-icon-${steps[activeStep].color}`}>
                      <span className="step-number-large">{steps[activeStep].number}</span>
                    </div>
                    <h3 className="step-detail-title">{steps[activeStep].title}</h3>
                    <p className="step-detail-description">{steps[activeStep].description}</p>
                    
                    <div className="step-features">
                      <h4 className="step-features-title">What you'll do:</h4>
                      <ul className="step-features-list">
                        {steps[activeStep].details.map((detail, index) => (
                          <li key={index} className="step-feature-item">
                            
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="step-actions">
                      <a href="/register" className="btns-primary">
                        
                        Start Now
                      </a>
                      {activeStep < steps.length - 1 && (
                        <button 
                          className="button-80"
                          onClick={() => setActiveStep(activeStep + 1)}
                        >
                          <i className="fas fa-arrow-right me-2"></i>
                          Next Step
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="col-lg-6">
                  <div className="step-visual">
                    <div className="step-mockup">
                      <div className="mockup-browser">
                        <div className="browser-header">
                          <div className="browser-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                          </div>
                          <div className="browser-url">influencetie.com</div>
                        </div>
                        <div className="browser-content">
                          <div className={`step-visual-icon step-visual-icon-${steps[activeStep].color}`}>
                           <span className='step-visual-icon-text'>{steps[activeStep].number}</span>
                          </div>
                          <div className="step-visual-content">
                            <div className="visual-title">{steps[activeStep].title}</div>
                            <div className="visual-lines">
                              <div className="visual-line"></div>
                              <div className="visual-line short"></div>
                              <div className="visual-line medium"></div>
                            </div>
                            <div className="visual-features">
                              {steps[activeStep].details.slice(0, 2).map((_, index) => (
                                <div key={index} className="visual-feature">
                                  <div className="visual-dot"></div>
                                  <div className="visual-feature-line"></div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step Navigation */}
        <div className="step-navigation">
          <div className="step-nav-dots">
            {steps.map((_, index) => (
              <button
                key={index}
                className={`step-nav-dot ${activeStep === index ? 'active' : ''}`}
                onClick={() => setActiveStep(index)}
              >
                <span>{index + 1}</span>
              </button>
            ))}
          </div>
          <div className="step-nav-controls">
            <button 
              className="button-80"
              onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
              disabled={activeStep === 0}
            >
              <i className="fas fa-chevron-left"></i>
              Previous
            </button>
            <button 
              className="button-80"
              onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
              disabled={activeStep === steps.length - 1}
            >
              Next
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
