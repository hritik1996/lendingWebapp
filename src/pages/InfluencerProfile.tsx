import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import './styles/InfluencerProfile.css'

const InfluencerProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>()

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0)
    // Log the influencer ID for debugging
    console.log('Influencer ID:', id)
  }, [])

  return (
    <div className="influencer-profile-page">
      {/* Hero Section */}
      <section className="profile-hero">
        <div className="profile-hero-background">
          <div className="profile-hero-shape profile-hero-shape-1"></div>
          <div className="profile-hero-shape profile-hero-shape-2"></div>
          <div className="profile-hero-shape profile-hero-shape-3"></div>
        </div>
        <div className="container">
          <div className="profile-hero-content">
            <div className="profile-avatar-section">
              <div className="profile-avatar-wrapper">
                <div className="profile-avatar shimmer-effect">
                  <i className="fas fa-user"></i>
                </div>
                <div className="profile-verification-badge">
                  <i className="fas fa-check-circle"></i>
                </div>
              </div>
            </div>
            
            <div className="profile-info-section">
              <div className="profile-name shimmer-effect shimmer-text">
                <h1>Sarah Johnson</h1>
              </div>
              <div className="profile-handle shimmer-effect shimmer-text">
                <span>@sarahjohnson_official</span>
              </div>
              <div className="profile-category shimmer-effect shimmer-text">
                <span className="category-badge">
                  <i className="fas fa-palette me-2"></i>
                  Lifestyle & Fashion
                </span>
              </div>
            </div>

            <div className="profile-actions">
              <button className="btn profile-follow-btn">
                <i className="fas fa-user-plus me-2"></i>
                Follow
              </button>
              <button className="btn profile-message-btn">
                <i className="fas fa-envelope me-2"></i>
                Message
              </button>
              <button className="btn profile-share-btn">
                <i className="fas fa-share-alt me-2"></i>
                Share
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="profile-stats-section">
        <div className="container">
          <div className="profile-stats-grid">
            <div className="profile-stat-card shimmer-effect">
              <div className="stat-icon">
                <i className="fas fa-users"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number">2.5M</div>
                <div className="stat-label">Followers</div>
              </div>
            </div>
            
            <div className="profile-stat-card shimmer-effect">
              <div className="stat-icon">
                <i className="fas fa-heart"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number">8.4%</div>
                <div className="stat-label">Engagement Rate</div>
              </div>
            </div>
            
            <div className="profile-stat-card shimmer-effect">
              <div className="stat-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number">156</div>
                <div className="stat-label">Collaborations</div>
              </div>
            </div>
            
            <div className="profile-stat-card shimmer-effect">
              <div className="stat-icon">
                <i className="fas fa-star"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number">4.9</div>
                <div className="stat-label">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="profile-main-content">
        <div className="container">
          <div className="row">
            {/* Left Column - About & Social */}
            <div className="col-lg-4">
              <div className="profile-sidebar">
                {/* About Section */}
                <div className="profile-about-card">
                  <div className="card-header">
                    <h3 className="card-title">
                      <i className="fas fa-info-circle me-2"></i>
                      About
                    </h3>
                  </div>
                  <div className="card-content">
                    <div className="about-text shimmer-effect shimmer-paragraph">
                      <p>
                        Passionate lifestyle and fashion content creator with over 5 years of experience. 
                        I love sharing authentic moments, style inspiration, and connecting with my amazing community.
                      </p>
                      <p>
                        Specializing in sustainable fashion, travel adventures, and wellness tips. 
                        Let's collaborate to create meaningful content that resonates with your brand values.
                      </p>
                    </div>
                    
                    <div className="profile-details">
                      <div className="detail-item shimmer-effect">
                        <i className="fas fa-map-marker-alt"></i>
                        <span>Los Angeles, CA</span>
                      </div>
                      <div className="detail-item shimmer-effect">
                        <i className="fas fa-calendar-alt"></i>
                        <span>Joined March 2019</span>
                      </div>
                      <div className="detail-item shimmer-effect">
                        <i className="fas fa-globe"></i>
                        <span>English, Spanish</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Media Links */}
                <div className="profile-social-card">
                  <div className="card-header">
                    <h3 className="card-title">
                      <i className="fas fa-share-alt me-2"></i>
                      Social Media
                    </h3>
                  </div>
                  <div className="card-content">
                    <div className="social-links">
                      <a href="#" className="social-link instagram shimmer-effect">
                        <div className="social-icon">
                          <i className="fab fa-instagram"></i>
                        </div>
                        <div className="social-info">
                          <div className="social-platform">Instagram</div>
                          <div className="social-handle">@sarahjohnson</div>
                          <div className="social-followers">2.1M followers</div>
                        </div>
                        <div className="social-arrow">
                          <i className="fas fa-external-link-alt"></i>
                        </div>
                      </a>
                      
                      <a href="#" className="social-link youtube shimmer-effect">
                        <div className="social-icon">
                          <i className="fab fa-youtube"></i>
                        </div>
                        <div className="social-info">
                          <div className="social-platform">YouTube</div>
                          <div className="social-handle">Sarah Johnson</div>
                          <div className="social-followers">450K subscribers</div>
                        </div>
                        <div className="social-arrow">
                          <i className="fas fa-external-link-alt"></i>
                        </div>
                      </a>
                      
                      <a href="#" className="social-link tiktok shimmer-effect">
                        <div className="social-icon">
                          <i className="fab fa-tiktok"></i>
                        </div>
                        <div className="social-info">
                          <div className="social-platform">TikTok</div>
                          <div className="social-handle">@sarahj_style</div>
                          <div className="social-followers">1.8M followers</div>
                        </div>
                        <div className="social-arrow">
                          <i className="fas fa-external-link-alt"></i>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Contact Card */}
                <div className="profile-contact-card">
                  <div className="card-header">
                    <h3 className="card-title">
                      <i className="fas fa-envelope me-2"></i>
                      Contact Info
                    </h3>
                  </div>
                  <div className="card-content">
                    <div className="contact-info">
                      <div className="contact-item shimmer-effect">
                        <i className="fas fa-envelope"></i>
                        <span>collaborations@sarahjohnson.com</span>
                      </div>
                      <div className="contact-item shimmer-effect">
                        <i className="fas fa-phone"></i>
                        <span>Available via platform messaging</span>
                      </div>
                      <div className="contact-item shimmer-effect">
                        <i className="fas fa-clock"></i>
                        <span>Response time: 24-48 hours</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Portfolio & Campaigns */}
            <div className="col-lg-8">
              <div className="profile-main-section">
                {/* Portfolio Gallery */}
                <div className="profile-portfolio-section">
                  <div className="section-header">
                    <h2 className="section-title">
                      <i className="fas fa-images me-2"></i>
                      Portfolio Gallery
                    </h2>
                    <button className="btn btn-outline-primary view-all-btn">
                      <i className="fas fa-expand-arrows-alt me-2"></i>
                      View All
                    </button>
                  </div>
                  
                  <div className="portfolio-grid">
                    <div className="portfolio-item shimmer-effect">
                      <div className="portfolio-image">
                        <i className="fas fa-image"></i>
                      </div>
                      <div className="portfolio-overlay">
                        <div className="portfolio-stats">
                          <span><i className="fas fa-heart"></i> 45.2K</span>
                          <span><i className="fas fa-comment"></i> 1.2K</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="portfolio-item shimmer-effect">
                      <div className="portfolio-image">
                        <i className="fas fa-image"></i>
                      </div>
                      <div className="portfolio-overlay">
                        <div className="portfolio-stats">
                          <span><i className="fas fa-heart"></i> 38.7K</span>
                          <span><i className="fas fa-comment"></i> 892</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="portfolio-item shimmer-effect">
                      <div className="portfolio-image">
                        <i className="fas fa-image"></i>
                      </div>
                      <div className="portfolio-overlay">
                        <div className="portfolio-stats">
                          <span><i className="fas fa-heart"></i> 52.1K</span>
                          <span><i className="fas fa-comment"></i> 1.5K</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="portfolio-item shimmer-effect">
                      <div className="portfolio-image">
                        <i className="fas fa-image"></i>
                      </div>
                      <div className="portfolio-overlay">
                        <div className="portfolio-stats">
                          <span><i className="fas fa-heart"></i> 41.3K</span>
                          <span><i className="fas fa-comment"></i> 967</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="portfolio-item shimmer-effect">
                      <div className="portfolio-image">
                        <i className="fas fa-image"></i>
                      </div>
                      <div className="portfolio-overlay">
                        <div className="portfolio-stats">
                          <span><i className="fas fa-heart"></i> 47.8K</span>
                          <span><i className="fas fa-comment"></i> 1.1K</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="portfolio-item shimmer-effect">
                      <div className="portfolio-image">
                        <i className="fas fa-image"></i>
                      </div>
                      <div className="portfolio-overlay">
                        <div className="portfolio-stats">
                          <span><i className="fas fa-heart"></i> 35.9K</span>
                          <span><i className="fas fa-comment"></i> 743</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Campaigns */}
                <div className="profile-campaigns-section">
                  <div className="section-header">
                    <h2 className="section-title">
                      <i className="fas fa-bullhorn me-2"></i>
                      Recent Campaigns
                    </h2>
                    <button className="btn btn-outline-primary view-all-btn">
                      <i className="fas fa-list me-2"></i>
                      View All
                    </button>
                  </div>
                  
                  <div className="campaigns-grid">
                    <div className="campaign-card shimmer-effect">
                      <div className="campaign-image">
                        <i className="fas fa-shopping-bag"></i>
                      </div>
                      <div className="campaign-content">
                        <div className="campaign-brand">Fashion Nova</div>
                        <div className="campaign-title">Summer Collection Launch</div>
                        <div className="campaign-stats">
                          <span className="campaign-reach">
                            <i className="fas fa-eye"></i> 2.1M reach
                          </span>
                          <span className="campaign-engagement">
                            <i className="fas fa-heart"></i> 180K engagements
                          </span>
                        </div>
                        <div className="campaign-date">
                          <i className="fas fa-calendar"></i> March 2024
                        </div>
                      </div>
                    </div>
                    
                    <div className="campaign-card shimmer-effect">
                      <div className="campaign-image">
                        <i className="fas fa-spa"></i>
                      </div>
                      <div className="campaign-content">
                        <div className="campaign-brand">Glossier</div>
                        <div className="campaign-title">Skincare Routine Series</div>
                        <div className="campaign-stats">
                          <span className="campaign-reach">
                            <i className="fas fa-eye"></i> 1.8M reach
                          </span>
                          <span className="campaign-engagement">
                            <i className="fas fa-heart"></i> 145K engagements
                          </span>
                        </div>
                        <div className="campaign-date">
                          <i className="fas fa-calendar"></i> February 2024
                        </div>
                      </div>
                    </div>
                    
                    <div className="campaign-card shimmer-effect">
                      <div className="campaign-image">
                        <i className="fas fa-plane"></i>
                      </div>
                      <div className="campaign-content">
                        <div className="campaign-brand">Airbnb</div>
                        <div className="campaign-title">Travel Experience Showcase</div>
                        <div className="campaign-stats">
                          <span className="campaign-reach">
                            <i className="fas fa-eye"></i> 2.5M reach
                          </span>
                          <span className="campaign-engagement">
                            <i className="fas fa-heart"></i> 220K engagements
                          </span>
                        </div>
                        <div className="campaign-date">
                          <i className="fas fa-calendar"></i> January 2024
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Reviews Section */}
                <div className="profile-reviews-section">
                  <div className="section-header">
                    <h2 className="section-title">
                      <i className="fas fa-star me-2"></i>
                      Client Reviews
                    </h2>
                    <div className="reviews-summary">
                      <span className="rating-score">4.9</span>
                      <div className="rating-stars">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                      </div>
                      <span className="rating-count">(47 reviews)</span>
                    </div>
                  </div>
                  
                  <div className="reviews-grid">
                    <div className="review-card shimmer-effect">
                      <div className="review-header">
                        <div className="reviewer-info">
                          <div className="reviewer-avatar">
                            <i className="fas fa-building"></i>
                          </div>
                          <div className="reviewer-details">
                            <div className="reviewer-name">Fashion Nova</div>
                            <div className="review-date">2 weeks ago</div>
                          </div>
                        </div>
                        <div className="review-rating">
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                        </div>
                      </div>
                      <div className="review-content">
                        "Sarah delivered exceptional content that perfectly aligned with our brand vision. 
                        Her professionalism and creativity exceeded our expectations. Highly recommended!"
                      </div>
                    </div>
                    
                    <div className="review-card shimmer-effect">
                      <div className="review-header">
                        <div className="reviewer-info">
                          <div className="reviewer-avatar">
                            <i className="fas fa-building"></i>
                          </div>
                          <div className="reviewer-details">
                            <div className="reviewer-name">Glossier</div>
                            <div className="review-date">1 month ago</div>
                          </div>
                        </div>
                        <div className="review-rating">
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                        </div>
                      </div>
                      <div className="review-content">
                        "Amazing collaboration! Sarah's authentic approach to showcasing our products 
                        resulted in incredible engagement and conversions. Looking forward to working together again."
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="profile-cta-section">
        <div className="container">
          <div className="profile-cta-content">
            <div className="cta-text">
              <h2 className="cta-title">Ready to Collaborate?</h2>
              <p className="cta-subtitle">
                Let's create amazing content together that resonates with your audience and drives real results.
              </p>
            </div>
            <div className="cta-actions">
              <button className="btn btn-primary btn-lg cta-btn">
                <i className="fas fa-handshake me-2"></i>
                Start Collaboration
              </button>
              <button className="btn btn-outline-primary btn-lg cta-btn">
                <i className="fas fa-download me-2"></i>
                Download Media Kit
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default InfluencerProfile
