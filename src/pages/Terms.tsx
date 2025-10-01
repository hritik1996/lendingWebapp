import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './styles/Terms.css'

export default function Terms() {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0)
  }, [])

  const lastUpdated = "December 15, 2024"
  const effectiveDate = "January 1, 2024"

  return (
    <div className="terms-page">
      {/* Hero Section */}
      <div className="terms-hero cta-gradient">
        <div className="terms-hero-background">
          <div className="terms-hero-shape terms-hero-shape-1"></div>
          <div className="terms-hero-shape terms-hero-shape-2"></div>
        </div>
        
        <div className="container-fluid px-0">
          <div className="inner-padding">
            <div className="terms-hero-content">
              <div className="terms-hero-badge">
                <span className="badge text-white rounded-pill px-4 py-2 fw-medium">
                  <i className="bi bi-file-text me-2 text-warning"></i>
                  Legal Terms
                </span>
              </div>
              
              <h1 className="terms-hero-title">
                Terms & Conditions
              </h1>
              
              <p className="terms-hero-subtitle">
                Please read these terms carefully before using our platform. By accessing InfluenceTie, you agree to be bound by these terms.
              </p>
              
              <div className="terms-hero-meta">
                <div className="terms-meta-item">
                  <i className="bi bi-calendar-check text-white me-2"></i>
                  <span>Last updated: {lastUpdated}</span>
                </div>
                <div className="terms-meta-item">
                  <i className="bi bi-calendar-event text-white me-2"></i>
                  <span>Effective: {effectiveDate}</span>
                </div>
                <div className="terms-meta-item">
                  <i className="bi bi-clock text-white me-2"></i>
                  <span>12 min read</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="terms-content">
        <div className="container-fluid px-0">
          <div className="inner-padding">
            <div className="row">
              <div className="col-12">
                <div className="terms-content-wrapper">
                  
                  {/* Table of Contents */}
                  <div className="terms-toc">
                    <h3 className="terms-toc-title">
                      <i className="bi bi-list-ul me-2"></i>
                      Table of Contents
                    </h3>
                    <div className="terms-toc-list">
                      <a href="#acceptance" className="terms-toc-link">
                        <span className="terms-toc-number">1</span>
                        Acceptance of Terms
                      </a>
                      <a href="#platform-description" className="terms-toc-link">
                        <span className="terms-toc-number">2</span>
                        Platform Description
                      </a>
                      <a href="#user-accounts" className="terms-toc-link">
                        <span className="terms-toc-number">3</span>
                        User Accounts
                      </a>
                      <a href="#user-conduct" className="terms-toc-link">
                        <span className="terms-toc-number">4</span>
                        User Conduct
                      </a>
                      <a href="#content-ownership" className="terms-toc-link">
                        <span className="terms-toc-number">5</span>
                        Content & Ownership
                      </a>
                      <a href="#payments" className="terms-toc-link">
                        <span className="terms-toc-number">6</span>
                        Payments & Fees
                      </a>
                      <a href="#termination" className="terms-toc-link">
                        <span className="terms-toc-number">7</span>
                        Termination
                      </a>
                      <a href="#disclaimers" className="terms-toc-link">
                        <span className="terms-toc-number">8</span>
                        Disclaimers
                      </a>
                      <a href="#limitation-liability" className="terms-toc-link">
                        <span className="terms-toc-number">9</span>
                        Limitation of Liability
                      </a>
                      <a href="#governing-law" className="terms-toc-link">
                        <span className="terms-toc-number">10</span>
                        Governing Law
                      </a>
                    </div>
                  </div>

                  {/* Introduction */}
                  <div className="terms-section terms-intro">
                    <div className="terms-intro-content">
                      <h2 className="terms-intro-title">Welcome to InfluenceTie</h2>
                      <p className="terms-intro-text">
                        These Terms and Conditions ("Terms") govern your use of the InfluenceTie platform, website, and services. 
                        By creating an account or using our services, you acknowledge that you have read, understood, and agree 
                        to be bound by these Terms.
                      </p>
                      <div className="terms-intro-highlight">
                        <i className="bi bi-exclamation-triangle text-warning me-2"></i>
                        <span>Please read these terms carefully. If you do not agree with any part of these terms, you may not use our platform.</span>
                      </div>
                    </div>
                  </div>

                  {/* Section 1: Acceptance of Terms */}
                  <div className="terms-section" id="acceptance">
                    <div className="terms-section-header">
                      <div className="terms-section-number">1</div>
                      <h2 className="terms-section-title">Acceptance of Terms</h2>
                    </div>
                    
                    <p>By accessing or using InfluenceTie, you agree to comply with and be bound by these Terms. These Terms apply to all users of the platform, including:</p>
                    
                    <div className="terms-user-types">
                      <div className="terms-user-type">
                        <div className="terms-user-icon">
                        <i className="bi bi-person-check"></i> 
                        </div>
                        <div className="terms-user-content">
                          <h4>Influencers</h4>
                          <p>Content creators who promote brands and products</p>
                        </div>
                      </div>
                      <div className="terms-user-type">
                        <div className="terms-user-icon">
                          <i className="bi bi-building"></i>
                        </div>
                        <div className="terms-user-content">
                          <h4>Brands</h4>
                          <p>Companies seeking influencer marketing services</p>
                        </div>
                      </div>
                      <div className="terms-user-type">
                        <div className="terms-user-icon">
                          <i className="bi bi-eye"></i>
                        </div>
                        <div className="terms-user-content">
                          <h4>Visitors</h4>
                          <p>Anyone browsing or accessing our platform</p>
                        </div>
                      </div>
                    </div>

                    <div className="terms-highlight-box">
                      <div className="terms-highlight-icon">
                        <i className="bi bi-info-circle"></i>
                      </div>
                      <div className="terms-highlight-content">
                        <h4>Important Notice</h4>
                        <p>We may update these Terms from time to time. Continued use of our platform after changes constitutes acceptance of the new Terms.</p>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Platform Description */}
                  <div className="terms-section" id="platform-description">
                    <div className="terms-section-header">
                      <div className="terms-section-number">2</div>
                      <h2 className="terms-section-title">Platform Description</h2>
                    </div>
                    
                    <p>InfluenceTie is an influencer marketing platform that connects brands with content creators. Our services include:</p>
                    
                    <div className="terms-services-grid">
                      <div className="terms-service-card">
                        <div className="terms-service-icon">
                          <i className="bi bi-search"></i>
                        </div>
                        <h4>Discovery</h4>
                        <p>Find and connect with relevant influencers or brands</p>
                      </div>
                      <div className="terms-service-card">
                        <div className="terms-service-icon">
                          <i className="bi bi-megaphone"></i>
                        </div>
                        <h4>Campaign Management</h4>
                        <p>Create, manage, and track marketing campaigns</p>
                      </div>
                      <div className="terms-service-card">
                        <div className="terms-service-icon">
                          <i className="bi bi-chat-dots"></i>
                        </div>
                        <h4>Communication</h4>
                        <p>Secure messaging and collaboration tools</p>
                      </div>
                      <div className="terms-service-card">
                        <div className="terms-service-icon">
                          <i className="bi bi-credit-card"></i>
                        </div>
                        <h4>Payment Processing</h4>
                        <p>Secure payment handling and escrow services</p>
                      </div>
                      <div className="terms-service-card">
                        <div className="terms-service-icon">
                          <i className="bi bi-graph-up"></i>
                        </div>
                        <h4>Analytics</h4>
                        <p>Performance tracking and reporting tools</p>
                      </div>
                      <div className="terms-service-card">
                        <div className="terms-service-icon">
                          <i className="bi bi-shield-check"></i>
                        </div>
                        <h4>Verification</h4>
                        <p>Identity and authenticity verification services</p>
                      </div>
                    </div>
                  </div>

                  {/* Section 3: User Accounts */}
                  <div className="terms-section" id="user-accounts">
                    <div className="terms-section-header">
                      <div className="terms-section-number">3</div>
                      <h2 className="terms-section-title">User Accounts</h2>
                    </div>
                    
                    <div className="terms-subsection">
                      <h3 className="terms-subsection-title">
                        <i className="bi bi-person-plus me-2"></i>
                        Account Registration
                      </h3>
                      <p>To use our platform, you must create an account by providing accurate and complete information:</p>
                      <ul className="terms-list">
                        <li>Valid email address</li>
                        <li>Accurate personal or business information</li>
                        <li>Secure password meeting our requirements</li>
                        <li>Agreement to these Terms and Privacy Policy</li>
                      </ul>
                    </div>

                    <div className="terms-subsection">
                      <h3 className="terms-subsection-title">
                        <i className="bi bi-shield-lock me-2"></i>
                        Account Security
                      </h3>
                      <p>You are responsible for maintaining the security of your account:</p>
                      <ul className="terms-list">
                        <li>Keep your login credentials confidential</li>
                        <li>Notify us immediately of any unauthorized access</li>
                        <li>Use strong, unique passwords</li>
                        <li>Enable two-factor authentication when available</li>
                      </ul>
                    </div>

                    <div className="terms-warning-box">
                      <div className="terms-warning-icon">
                        <i className="bi bi-exclamation-triangle"></i>
                      </div>
                      <div className="terms-warning-content">
                        <h4>Account Responsibility</h4>
                        <p>You are fully responsible for all activities that occur under your account, whether authorized by you or not.</p>
                      </div>
                    </div>
                  </div>

                  {/* Section 4: User Conduct */}
                  <div className="terms-section" id="user-conduct">
                    <div className="terms-section-header">
                      <div className="terms-section-number">4</div>
                      <h2 className="terms-section-title">User Conduct</h2>
                    </div>
                    
                    <p>When using our platform, you agree to:</p>
                    
                    <div className="terms-conduct-grid">
                      <div className="terms-conduct-item allowed">
                        <div className="terms-conduct-header">
                          <i className="bi bi-check-circle-fill text-success"></i>
                          <h4>Allowed Activities</h4>
                        </div>
                        <ul className="terms-conduct-list">
                          <li>Create authentic, original content</li>
                          <li>Provide accurate information about yourself</li>
                          <li>Communicate professionally and respectfully</li>
                          <li>Honor campaign agreements and deadlines</li>
                          <li>Report suspicious or inappropriate behavior</li>
                          <li>Follow applicable laws and regulations</li>
                        </ul>
                      </div>
                      
                      <div className="terms-conduct-item prohibited">
                        <div className="terms-conduct-header">
                          <i className="bi bi-x-circle-fill text-danger"></i>
                          <h4>Prohibited Activities</h4>
                        </div>
                        <ul className="terms-conduct-list">
                          <li>Create fake accounts or impersonate others</li>
                          <li>Use bots or automated systems</li>
                          <li>Share inappropriate or offensive content</li>
                          <li>Violate intellectual property rights</li>
                          <li>Engage in fraudulent activities</li>
                          <li>Spam or harass other users</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Section 5: Content & Ownership */}
                  <div className="terms-section" id="content-ownership">
                    <div className="terms-section-header">
                      <div className="terms-section-number">5</div>
                      <h2 className="terms-section-title">Content & Ownership</h2>
                    </div>
                    
                    <div className="terms-content-types">
                      <div className="terms-content-type">
                        <div className="terms-content-icon">
                          <i className="bi bi-person-circle"></i>
                        </div>
                        <div className="terms-content-details">
                          <h4>Your Content</h4>
                          <p>You retain ownership of content you create and upload. By using our platform, you grant us a license to display, distribute, and promote your content as necessary to provide our services.</p>
                        </div>
                      </div>
                      
                      <div className="terms-content-type">
                        <div className="terms-content-icon">
                          <i className="bi bi-globe"></i>
                        </div>
                        <div className="terms-content-details">
                          <h4>Platform Content</h4>
                          <p>All platform features, design, text, graphics, and other materials are owned by InfluenceTie and protected by intellectual property laws.</p>
                        </div>
                      </div>
                      
                      <div className="terms-content-type">
                        <div className="terms-content-icon">
                          <i className="bi bi-people"></i>
                        </div>
                        <div className="terms-content-details">
                          <h4>Campaign Content</h4>
                          <p>Content created for specific campaigns may be subject to additional terms agreed upon between influencers and brands.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 6: Payments & Fees */}
                  <div className="terms-section" id="payments">
                    <div className="terms-section-header">
                      <div className="terms-section-number">6</div>
                      <h2 className="terms-section-title">Payments & Fees</h2>
                    </div>
                    
                    <div className="terms-payment-info">
                      <div className="terms-payment-card">
                        <div className="terms-payment-header">
                          <i className="bi bi-credit-card text-primary"></i>
                          <h4>Platform Fees</h4>
                        </div>
                        <p>We charge a service fee for successful transactions processed through our platform. Current fee structure:</p>
                        <ul className="terms-fee-list">
                          <li>Influencer fee: 5% of campaign value</li>
                          <li>Brand processing fee: 3% of campaign value</li>
                          <li>Payment processing: Standard rates apply</li>
                        </ul>
                      </div>
                      
                      <div className="terms-payment-card">
                        <div className="terms-payment-header">
                          <i className="bi bi-calendar-event text-success"></i>
                          <h4>Payment Terms</h4>
                        </div>
                        <p>Payment processing and timing:</p>
                        <ul className="terms-fee-list">
                          <li>Payments held in escrow until campaign completion</li>
                          <li>Release within 7 days of deliverable approval</li>
                          <li>Disputes may extend payment timeline</li>
                          <li>Refunds processed according to our policy</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Section 7: Termination */}
                  <div className="terms-section" id="termination">
                    <div className="terms-section-header">
                      <div className="terms-section-number">7</div>
                      <h2 className="terms-section-title">Termination</h2>
                    </div>
                    
                    <div className="terms-termination-grid">
                      <div className="terms-termination-type">
                        <h4>
                          <i className="bi bi-person-x text-warning me-2"></i>
                          By You
                        </h4>
                        <p>You may terminate your account at any time by:</p>
                        <ul className="terms-list">
                          <li>Using the account deletion feature</li>
                          <li>Contacting our support team</li>
                          <li>Completing any ongoing campaigns first</li>
                        </ul>
                      </div>
                      
                      <div className="terms-termination-type">
                        <h4>
                          <i className="bi bi-shield-x text-danger me-2"></i>
                          By Us
                        </h4>
                        <p>We may suspend or terminate accounts for:</p>
                        <ul className="terms-list">
                          <li>Violation of these Terms</li>
                          <li>Fraudulent or illegal activities</li>
                          <li>Repeated policy violations</li>
                          <li>Extended inactivity</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Section 8: Disclaimers */}
                  <div className="terms-section" id="disclaimers">
                    <div className="terms-section-header">
                      <div className="terms-section-number">8</div>
                      <h2 className="terms-section-title">Disclaimers</h2>
                    </div>
                    
                    <div className="terms-disclaimer-box">
                      <div className="terms-disclaimer-content">
                        <h4>Service Availability</h4>
                        <p>Our platform is provided "as is" without warranties of any kind. We do not guarantee uninterrupted service or error-free operation.</p>
                      </div>
                    </div>
                    
                    <div className="terms-disclaimer-box">
                      <div className="terms-disclaimer-content">
                        <h4>User Interactions</h4>
                        <p>We are not responsible for the actions, content, or conduct of users. All interactions between users are at their own risk.</p>
                      </div>
                    </div>
                    
                    <div className="terms-disclaimer-box">
                      <div className="terms-disclaimer-content">
                        <h4>Third-Party Services</h4>
                        <p>Our platform may integrate with third-party services. We are not responsible for their availability, accuracy, or performance.</p>
                      </div>
                    </div>
                  </div>

                  {/* Section 9: Limitation of Liability */}
                  <div className="terms-section" id="limitation-liability">
                    <div className="terms-section-header">
                      <div className="terms-section-number">9</div>
                      <h2 className="terms-section-title">Limitation of Liability</h2>
                    </div>
                    
                    <div className="terms-liability-content">
                      <p>To the maximum extent permitted by law, InfluenceTie shall not be liable for:</p>
                      
                      <div className="terms-liability-grid">
                        <div className="terms-liability-item">
                          <i className="bi bi-exclamation-circle text-warning"></i>
                          <h4>Indirect Damages</h4>
                          <p>Loss of profits, data, or business opportunities</p>
                        </div>
                        <div className="terms-liability-item">
                          <i className="bi bi-x-octagon text-danger"></i>
                          <h4>Service Interruptions</h4>
                          <p>Downtime, technical issues, or service unavailability</p>
                        </div>
                        <div className="terms-liability-item">
                          <i className="bi bi-people text-info"></i>
                          <h4>User Actions</h4>
                          <p>Content, conduct, or actions of other platform users</p>
                        </div>
                        <div className="terms-liability-item">
                          <i className="bi bi-link-45deg text-secondary"></i>
                          <h4>Third Parties</h4>
                          <p>Actions or services provided by external parties</p>
                        </div>
                      </div>
                      
                      <div className="terms-liability-limit">
                        <h4>Maximum Liability</h4>
                        <p>Our total liability for any claims shall not exceed the amount paid by you to InfluenceTie in the 12 months preceding the claim.</p>
                      </div>
                    </div>
                  </div>

                  {/* Section 10: Governing Law */}
                  <div className="terms-section" id="governing-law">
                    <div className="terms-section-header">
                      <div className="terms-section-number">10</div>
                      <h2 className="terms-section-title">Governing Law</h2>
                    </div>
                    
                    <div className="terms-legal-content">
                      <div className="terms-legal-item">
                        <h4>
                          <i className="bi bi-geo-alt text-primary me-2"></i>
                          Jurisdiction
                        </h4>
                        <p>These Terms are governed by the laws of India. Any disputes will be resolved in the courts of Mumbai, Maharashtra.</p>
                      </div>
                      
                      <div className="terms-legal-item">
                        <h4>
                          <i className="bi bi-chat-square-text text-success me-2"></i>
                          Dispute Resolution
                        </h4>
                        <p>We encourage resolving disputes through direct communication. If unsuccessful, disputes may be subject to binding arbitration.</p>
                      </div>
                      
                      <div className="terms-legal-item">
                        <h4>
                          <i className="bi bi-file-earmark-text text-info me-2"></i>
                          Severability
                        </h4>
                        <p>If any provision of these Terms is found invalid, the remaining provisions will continue to be enforceable.</p>
                      </div>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="terms-footer-actions">
                    <div className="terms-footer-content">
                      <div className="terms-footer-text">
                        <h3>Questions about these terms?</h3>
                        <p>Our legal team is available to help clarify any aspects of these Terms and Conditions.</p>
                      </div>
                      <div className="terms-footer-buttons">
                        <Link to="/contact" className="btns-primary">
                          <i className="bi bi-envelope me-2"></i>
                          Contact Legal Team
                        </Link>
                        <Link to="/privacy" className="button-80 d-flex align-items-center">
                          <i className="bi bi-shield-check me-2"></i>
                          Privacy Policy
                        </Link>
                        <Link to="/" className="button-80 d-flex align-items-center">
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
