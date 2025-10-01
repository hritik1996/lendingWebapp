import React, { useState, useEffect } from 'react'
import './styles/Contact.css'
import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa";

const Data = [
  {
    "title": " What payment methods do you accept?",
    "content": "  We accept all major credit cards, debit cards, UPI, net banking, and digital wallets for seamless transactions."
  },
  {
    "title": "Is my data secure on your platform?",
    "content": " Yes, we use industry-standard encryption and security measures to protect your personal and business information."
  },
  {
    "title": " How do campaign collaborations work?",
    "content": " Brands post campaigns, influencers apply, and once matched, both parties collaborate through our secure platform with built-in communication tools."
  },
  {
    "title": "  Can I track campaign performance?",
    "content": " Absolutely! Our dashboard provides detailed analytics on reach, engagement, conversions, and ROI for all your campaigns."
  },
  {
    "title": "What support do you offer?",
    "content": "We provide 24/7 customer support via email, live chat, and phone. Our team helps with technical issues, campaign guidance, and platform navigation."
  }
]

const Contact: React.FC = () => {

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

 


  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0)
  }, [])
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Reset form on success
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      })
      setSubmitStatus('success')
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero cta-gradient">
        <div className="contact-hero-background">
          <div className="contact-hero-shape contact-hero-shape-1"></div>
          <div className="contact-hero-shape contact-hero-shape-2"></div>
          <div className="contact-hero-shape contact-hero-shape-3"></div>
        </div>
        <div className="container">
          <div className="contact-hero-content">
            <div className="contact-hero-badge">
              <span className="badge">
                <i className="fas fa-envelope me-2"></i>
                Get in Touch
              </span>
            </div>
            <h1 className="contact-hero-title">
              We'd Love to <span className="">Hear From You</span>
            </h1>
            <p className="contact-hero-subtitle">
              Have questions about our platform? Need help with your campaigns? 
              Our team is here to support your influencer marketing journey.
            </p>
            <div className="contact-hero-stats">
              <div className="contact-stat-item">
                <i className="fas fa-clock"></i>
                <span>24h Response Time</span>
              </div>
              <div className="contact-stat-item">
                <i className="fas fa-users"></i>
                <span>Dedicated Support Team</span>
              </div>
              <div className="contact-stat-item">
                <i className="fas fa-globe"></i>
                <span>Global Coverage</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="contact-content">
        <div className="container">
          <div className="contact-content-wrapper">
            <div className="row">
              {/* Contact Form */}
              <div className="col-lg-8">
                <div className="contact-form-section">
                  <div className="contact-form-header">
                    <h2 className="contact-form-title">                   
                      Send us a Message
                    </h2>
                    <p className="contact-form-subtitle">
                      Fill out the form below and we'll get back to you as soon as possible.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="contact-form">
                    <div className="row">
                      <div className="col-md-6">
                        <div className="contact-form-group">
                          <label htmlFor="name" className="contact-form-label">
                            <i className="fas fa-user me-2"></i>
                            Full Name
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="contact-form-input"
                            placeholder="Enter your full name"
                            required
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="contact-form-group">
                          <label htmlFor="email" className="contact-form-label">
                            <i className="fas fa-envelope me-2"></i>
                            Email Address
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="contact-form-input"
                            placeholder="Enter your email address"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="contact-form-group">
                      <label htmlFor="subject" className="contact-form-label">
                        <i className="fas fa-tag me-2"></i>
                        Subject
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="contact-form-select"
                        required
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="support">Technical Support</option>
                        <option value="partnership">Partnership Opportunity</option>
                        <option value="billing">Billing & Payments</option>
                        <option value="campaign">Campaign Management</option>
                        <option value="account">Account Issues</option>
                        <option value="feedback">Feedback & Suggestions</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="contact-form-group">
                      <label htmlFor="message" className="contact-form-label">
                        <i className="fas fa-comment-alt me-2"></i>
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        className="contact-form-textarea"
                        placeholder="Tell us more about your inquiry..."
                        rows={6}
                        required
                      ></textarea>
                    </div>

                    {/* Submit Status Messages */}
                    {submitStatus === 'success' && (
                      <div className="contact-status-message contact-status-success">
                        <i className="fas fa-check-circle me-2"></i>
                        Thank you! Your message has been sent successfully. We'll get back to you soon.
                      </div>
                    )}

                    {submitStatus === 'error' && (
                      <div className="contact-status-message contact-status-error">
                        <i className="fas fa-exclamation-circle me-2"></i>
                        Sorry, there was an error sending your message. Please try again.
                      </div>
                    )}

                    <div className="contact-form-actions">
                      <button
                        type="submit"
                        className="btns-primary d-flex align-items-center justify-content-center"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <i className="fas fa-spinner fa-spin me-2"></i>
                            Sending Message...
                          </>
                        ) : (
                          <>
                            <i className="fas fa-paper-plane me-2"></i>
                            Send Message
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Contact Information */}
              <div className="col-lg-4">
                <div className="contact-info-section">
                  <div className="contact-info-header">
                    <h3 className="contact-info-title">
                      Contact Information
                    </h3>
                    <p className="contact-info-subtitle">
                      Reach out to us through any of these channels.
                    </p>
                  </div>

                  <div className="contact-info-items">
                    <div className="contact-info-item">
                      <div className="contact-info-icon">
                      <i className="bi bi-envelope"></i>
                      </div>
                      <div className="contact-info-content">
                        <h4>Email Address</h4>
                        <p>support@influencetie.com</p>
                        <p>partnerships@influencetie.com</p>
                      </div>
                    </div>

                    <div className="contact-info-item">
                      <div className="contact-info-icon">
                      <i className="bi bi-telephone"></i>
                      </div>
                      <div className="contact-info-content">
                        <h4>Phone Number</h4>
                        <p>+91 98765 43210</p>
                        <p>Mon - Fri, 9:00 AM - 6:00 PM IST</p>
                      </div>
                    </div>

                    <div className="contact-info-item">
                      <div className="contact-info-icon">
                      <i className="bi bi-geo-alt"></i>
                      </div>
                      <div className="contact-info-content">
                        <h4>Office Address</h4>
                        <p>123 Business District</p>
                        <p>Mumbai, Maharashtra 400001</p>
                        <p>India</p>
                      </div>
                    </div>

                    <div className="contact-info-item">
                      <div className="contact-info-icon">
                      <i className="bi bi-clock"></i>
                      </div>
                      <div className="contact-info-content">
                        <h4>Business Hours</h4>
                        <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                        <p>Saturday: 10:00 AM - 4:00 PM</p>
                        <p>Sunday: Closed</p>
                      </div>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="contact-social-section">
                    <h4 className="contact-social-title">Follow Us</h4>
                    <div className="contact-social-links">
                      <a href="#" className="contact-social-link">
                      <i className="bi bi-twitter"></i>
                      </a>
                      <a href="#" className="contact-social-link">
                      <i className="bi bi-linkedin"></i>
                      </a>
                      <a href="#" className="contact-social-link">
                      <i className="bi bi-instagram"></i>
                      </a>
                      <a href="#" className="contact-social-link">
                      <i className="bi bi-facebook"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="contact-faq-section">
        <div className="container">
          <div className="contact-faq-header">
            <h2 className="contact-faq-title">
              <i className="fas fa-question-circle me-3"></i>
              Frequently Asked Questions
            </h2>
            <p className="contact-faq-subtitle">
              Quick answers to common questions. Can't find what you're looking for? Contact us!
            </p>
          </div>
          <div className="text-center">
        {Data.map((item,index)=>{
            return <div className="toogle-box mt-2">
            <div className="d-flex justify-content-between p-3">
             
              <h4 className={`${activeIndex === index ? "text-red" : ""} text-medium mb-0`}>
                {item.title}
              </h4>
              <div>
              {activeIndex === index ? (
                  <FaMinus
                    className="text-sm text-red"
                    onClick={() => handleToggle(index)}
                  />
                ) : (
                  <FaPlus
                    className="text-sm"
                    onClick={() => handleToggle(index)}
                  />
                )}
              </div>
            </div>
           <div className={`content-box ${activeIndex === index ? "show" : ""}`}>
              <p className="mb-0 p-3 text-start">
              {item.content}
              </p>
            </div>
            
          </div>
        })}
        
      </div>
         

        </div>
      </section>

      {/* CTA Section */}
      <section className="contact-cta-section cta-gradient">
        <div className="container">
          <div className="contact-cta-content">
            <div className="contact-cta-text">
              <h2 className="contact-cta-title">Ready to Get Started?</h2>
              <p className="contact-cta-subtitle">
                Join thousands of influencers and brands already using our platform to create successful partnerships.
              </p>
            </div>
            <div className="contact-cta-actions">
              <a href="/register" className="btn btn-primary btn-lg contact-cta-btn">
                <i className="fas fa-rocket me-2"></i>
                Start Your Journey
              </a>
              <a href="/privacy" className="btn btn-outline-light btn-lg contact-cta-btn">
                <i className="fas fa-shield-alt me-2"></i>
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
