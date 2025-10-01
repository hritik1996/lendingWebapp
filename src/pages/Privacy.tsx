import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './styles/Privacy.css'

export default function Privacy() {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0)
  }, [])

  const lastUpdated = "December 15, 2024"

  return (
    <div className="privacy-page">
      {/* Hero Section */}
      <div className="privacy-hero cta-gradient ">
        <div className="privacy-hero-background">
          <div className="privacy-hero-shape privacy-hero-shape-1"></div>
          <div className="privacy-hero-shape privacy-hero-shape-2"></div>
        </div>
        
        <div className="container-fluid px-0">
          <div className="inner-padding">
            <div className="privacy-hero-content">
              <div className="privacy-hero-badge">
                <span className="badge text-white rounded-pill px-4 py-2 fw-medium">
                  <i className="bi bi-shield-check me-2 text-warning"></i>
                  Privacy & Security
                </span>
              </div>
              
              <h1 className="privacy-hero-title">
                Privacy Policy
              </h1>
              
              <p className="privacy-hero-subtitle">
                Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
              </p>
              
              <div className="privacy-hero-meta">
                <div className="privacy-meta-item">
                  <i className="bi bi-calendar-check text-white me-2"></i>
                  <span>Last updated: {lastUpdated}</span>
                </div>
                <div className="privacy-meta-item">
                  <i className="bi bi-clock text-white me-2"></i>
                  <span>10 min read</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="privacy-content">
        <div className="container-fluid px-0">
          <div className="inner-padding">
            <div className="row">
              <div className="col-12">
                <div className="privacy-content-wrapper">
                  
                  {/* Table of Contents */}
                  <div className="privacy-toc">
                    <h3 className="privacy-toc-title">
                      <i className="bi bi-list-ul me-2"></i>
                      Table of Contents
                    </h3>
                    <div className="privacy-toc-list">
                      <a href="#information-collection" className="privacy-toc-link">
                        <span className="privacy-toc-number">1</span>
                        Information We Collect
                      </a>
                      <a href="#information-use" className="privacy-toc-link">
                        <span className="privacy-toc-number">2</span>
                        How We Use Your Information
                      </a>
                      <a href="#information-sharing" className="privacy-toc-link">
                        <span className="privacy-toc-number">3</span>
                        Information Sharing
                      </a>
                      <a href="#data-security" className="privacy-toc-link">
                        <span className="privacy-toc-number">4</span>
                        Data Security
                      </a>
                      <a href="#cookies" className="privacy-toc-link">
                        <span className="privacy-toc-number">5</span>
                        Cookies and Tracking
                      </a>
                      <a href="#user-rights" className="privacy-toc-link">
                        <span className="privacy-toc-number">6</span>
                        Your Rights
                      </a>
                      <a href="#contact" className="privacy-toc-link">
                        <span className="privacy-toc-number">7</span>
                        Contact Us
                      </a>
                    </div>
                  </div>

                  {/* Introduction */}
                  <div className="privacy-section privacy-intro">
                    <div className="privacy-intro-content">
                      <h2 className="privacy-intro-title">Welcome to InfluenceTie</h2>
                      <p className="privacy-intro-text">
                        At InfluenceTie, we are committed to protecting your privacy and ensuring the security of your personal information. 
                        This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our 
                        influencer marketing platform.
                      </p>
                      <div className="privacy-intro-highlight">
                        <i className="bi bi-info-circle text-primary me-2"></i>
                        <span>By using InfluenceTie, you agree to the collection and use of information in accordance with this policy.</span>
                      </div>
                    </div>
                  </div>

                  {/* Section 1: Information Collection */}
                  <div className="privacy-section" id="information-collection">
                    <div className="privacy-section-header">
                      <div className="privacy-section-number">1</div>
                      <h2 className="privacy-section-title">Information We Collect</h2>
                    </div>
                    
                    <div className="privacy-subsection">
                      <h3 className="privacy-subsection-title">
                        <i className="bi bi-person-circle me-2"></i>
                        Personal Information
                      </h3>
                      <p>We collect information you provide directly to us, including:</p>
                      <ul className="privacy-list">
                        <li>Name, email address, and contact information</li>
                        <li>Profile information and bio</li>
                        <li>Social media handles and account details</li>
                        <li>Payment and billing information</li>
                        <li>Communication preferences</li>
                      </ul>
                    </div>

                    <div className="privacy-subsection">
                      <h3 className="privacy-subsection-title">
                        <i className="bi bi-graph-up me-2"></i>
                        Usage Information
                      </h3>
                      <p>We automatically collect certain information about your use of our platform:</p>
                      <ul className="privacy-list">
                        <li>Device information (IP address, browser type, operating system)</li>
                        <li>Usage patterns and interaction data</li>
                        <li>Campaign performance metrics</li>
                        <li>Log files and analytics data</li>
                      </ul>
                    </div>

                    <div className="privacy-highlight-box">
                      <div className="privacy-highlight-icon">
                        <i className="bi bi-shield-check"></i>
                      </div>
                      <div className="privacy-highlight-content">
                        <h4>Data Minimization</h4>
                        <p>We only collect information that is necessary to provide and improve our services.</p>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Information Use */}
                  <div className="privacy-section" id="information-use">
                    <div className="privacy-section-header">
                      <div className="privacy-section-number">2</div>
                      <h2 className="privacy-section-title">How We Use Your Information</h2>
                    </div>
                    
                    <div className="privacy-use-grid">
                      <div className="privacy-use-card">
                        <div className="privacy-use-icon">
                          <i className="bi bi-gear"></i>
                        </div>
                        <h4>Service Provision</h4>
                        <p>To provide, maintain, and improve our platform services</p>
                      </div>
                      <div className="privacy-use-card">
                        <div className="privacy-use-icon">
                          <i className="bi bi-people"></i>
                        </div>
                        <h4>Matching</h4>
                        <p>To connect influencers with relevant brands and campaigns</p>
                      </div>
                      <div className="privacy-use-card">
                        <div className="privacy-use-icon">
                          <i className="bi bi-chat-dots"></i>
                        </div>
                        <h4>Communication</h4>
                        <p>To send you updates, notifications, and marketing communications</p>
                      </div>
                      <div className="privacy-use-card">
                        <div className="privacy-use-icon">
                          <i className="bi bi-shield-lock"></i>
                        </div>
                        <h4>Security</h4>
                        <p>To protect against fraud and ensure platform security</p>
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Information Sharing */}
                  <div className="privacy-section" id="information-sharing">
                    <div className="privacy-section-header">
                      <div className="privacy-section-number">3</div>
                      <h2 className="privacy-section-title">Information Sharing</h2>
                    </div>
                    
                    <p>We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:</p>
                    
                    <div className="privacy-sharing-list">
                      <div className="privacy-sharing-item">
                        <div className="privacy-sharing-icon">
                        <i className="bi bi-person-hearts text-white"></i>
                        </div>
                        <div className="privacy-sharing-content">
                          <h4>With Your Consent</h4>
                          <p>When you explicitly agree to share information with brands or other users</p>
                        </div>
                      </div>
                      <div className="privacy-sharing-item">
                        <div className="privacy-sharing-icon">
                          <i className="bi bi-tools"></i>
                        </div>
                        <div className="privacy-sharing-content">
                          <h4>Service Providers</h4>
                          <p>With trusted third-party service providers who assist in platform operations</p>
                        </div>
                      </div>
                      <div className="privacy-sharing-item">
                        <div className="privacy-sharing-icon">
                          <i className="bi bi-exclamation-triangle"></i>
                        </div>
                        <div className="privacy-sharing-content">
                          <h4>Legal Requirements</h4>
                          <p>When required by law or to protect our rights and safety</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 4: Data Security */}
                  <div className="privacy-section" id="data-security">
                    <div className="privacy-section-header">
                      <div className="privacy-section-number">4</div>
                      <h2 className="privacy-section-title">Data Security</h2>
                    </div>
                    
                    <div className="privacy-security-grid">
                      <div className="privacy-security-feature">
                        <i className="bi bi-lock-fill"></i>
                        <h4>Encryption</h4>
                        <p>All data is encrypted in transit and at rest using industry-standard protocols</p>
                      </div>
                      <div className="privacy-security-feature">
                        <i className="bi bi-server"></i>
                        <h4>Secure Infrastructure</h4>
                        <p>Our servers are hosted in secure, certified data centers with 24/7 monitoring</p>
                      </div>
                      <div className="privacy-security-feature">
                        <i className="bi bi-person-check"></i>
                        <h4>Access Control</h4>
                        <p>Strict access controls ensure only authorized personnel can access your data</p>
                      </div>
                      <div className="privacy-security-feature">
                        <i className="bi bi-arrow-clockwise"></i>
                        <h4>Regular Audits</h4>
                        <p>We conduct regular security audits and vulnerability assessments</p>
                      </div>
                    </div>
                  </div>

                  {/* Section 5: Cookies */}
                  <div className="privacy-section" id="cookies">
                    <div className="privacy-section-header">
                      <div className="privacy-section-number">5</div>
                      <h2 className="privacy-section-title">Cookies and Tracking</h2>
                    </div>
                    
                    <p>We use cookies and similar technologies to enhance your experience on our platform:</p>
                    
                    <div className="privacy-cookies-types">
                      <div className="privacy-cookie-type">
                        <div className="privacy-cookie-header">
                          <i className="bi bi-gear-fill text-primary"></i>
                          <h4>Essential Cookies</h4>
                        </div>
                        <p>Required for basic platform functionality and security</p>
                      </div>
                      <div className="privacy-cookie-type">
                        <div className="privacy-cookie-header">
                          <i className="bi bi-graph-up text-success"></i>
                          <h4>Analytics Cookies</h4>
                        </div>
                        <p>Help us understand how users interact with our platform</p>
                      </div>
                      <div className="privacy-cookie-type">
                        <div className="privacy-cookie-header">
                          <i className="bi bi-bullseye text-warning"></i>
                          <h4>Marketing Cookies</h4>
                        </div>
                        <p>Used to deliver relevant advertisements and track campaign effectiveness</p>
                      </div>
                    </div>
                  </div>

                  {/* Section 6: User Rights */}
                  <div className="privacy-section" id="user-rights">
                    <div className="privacy-section-header">
                      <div className="privacy-section-number">6</div>
                      <h2 className="privacy-section-title">Your Rights</h2>
                    </div>
                    
                    <p>You have the following rights regarding your personal information:</p>
                    
                    <div className="privacy-rights-grid">
                      <div className="privacy-right-item">
                        <i className="bi bi-eye"></i>
                        <h4>Access</h4>
                        <p>Request access to your personal data</p>
                      </div>
                      <div className="privacy-right-item">
                        <i className="bi bi-pencil"></i>
                        <h4>Correction</h4>
                        <p>Update or correct your information</p>
                      </div>
                      <div className="privacy-right-item">
                        <i className="bi bi-trash"></i>
                        <h4>Deletion</h4>
                        <p>Request deletion of your data</p>
                      </div>
                      <div className="privacy-right-item">
                        <i className="bi bi-download"></i>
                        <h4>Portability</h4>
                        <p>Export your data in a portable format</p>
                      </div>
                      <div className="privacy-right-item">
                        <i className="bi bi-x-circle"></i>
                        <h4>Opt-out</h4>
                        <p>Unsubscribe from marketing communications</p>
                      </div>
                      <div className="privacy-right-item">
                        <i className="bi bi-pause-circle"></i>
                        <h4>Restriction</h4>
                        <p>Limit how we process your data</p>
                      </div>
                    </div>
                  </div>

                  {/* Section 7: Contact */}
                  <div className="privacy-section" id="contact">
                    <div className="privacy-section-header">
                      <div className="privacy-section-number">7</div>
                      <h2 className="privacy-section-title">Contact Us</h2>
                    </div>
                    
                    <div className="privacy-contact-content">
                      <p>If you have any questions about this Privacy Policy or our data practices, please contact us:</p>
                      
                      <div className="privacy-contact-methods">
                        <div className="privacy-contact-method">
                          <i className="bi bi-envelope-fill"></i>
                          <div>
                            <h4>Email</h4>
                            <a href="mailto:privacy@influencetie.com">privacy@influencetie.com</a>
                          </div>
                        </div>
                        <div className="privacy-contact-method">
                          <i className="bi bi-telephone-fill"></i>
                          <div>
                            <h4>Phone</h4>
                            <a href="tel:+911234567890">+91 123 456 7890</a>
                          </div>
                        </div>
                        <div className="privacy-contact-method">
                          <i className="bi bi-geo-alt-fill"></i>
                          <div>
                            <h4>Address</h4>
                            <p>InfluenceTie Technologies Pvt. Ltd.<br />
                            123 Business District, Mumbai, India 400001</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="privacy-footer-actions">
                    <div className="privacy-footer-content">
                      <div className="privacy-footer-text">
                        <h3>Questions about your privacy?</h3>
                        <p>Our team is here to help you understand how we protect your data.</p>
                      </div>
                      <div className="privacy-footer-buttons d-flex gap-2">
                        <Link to="/contact" className=" btns-primary">
                          <i className="bi bi-chat-dots me-2"></i>
                          Contact Support
                        </Link>
                        <Link to="/" className="button-80 d-flex align-items-center justify-content-center">
                          <i className="bi bi-house me-2"></i>
                          Back to Home
                        </Link>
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
  )
}
