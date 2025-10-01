import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import VerticalTextAnimation from './VerticalTextAnimation'
import './styles/HeroSection.css'

import bannervideo from '../assets/image/video/banner-video.mp4'

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)


  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="hero-gradient position-relative overflow-hidden">
      <div className="container-fluid position-relative px-0" style={{ zIndex: 2 }}>
        <div className="inner-padding">
        <div className="row align-items-center min-vh-75 py-2 pt-3 pt-md-5 mt-md-5">
          {/* Left Content */}
          <div className="col-lg-6 text-white">
            <div className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
              <div className="mb-3">
                <span className="badge text-black rounded-pill px-4 py-2 mb-3 fw-medium platform-badge" 
                      style={{
                        fontSize: '0.9rem',
                        letterSpacing: '0.5px'
                      }}>
                  <i className="bi bi-star-fill me-2 text-warning"></i>
                  India's #1 Influencer Marketing Platform
                </span>
              </div>
              
              <h1 className="display-3 fw-bold mb-4 text-black">
                <VerticalTextAnimation 
                  text="Transform Your Brand with Authentic Influence"
                  animationType="slideUp"
                  delay={10}
                  speed={0.8}
                  splitBy="word"
                  className="hero-text-animation"
                />
              </h1>

              {/* <div className="container">
                <div className="text-container">
                  <p className="static-text">Hi, I'm a</p>
                  <ul className="dynamic-text">
                    <li className="item">web developer</li>
                    <li className="item">mobile developer</li>
                    <li className="item">UX/UI designer</li>
                    <li className="item">content creator</li>
                    <li className="item">professor</li>
                  </ul>
                </div>
              </div> */}
              <p className="lead mb-5 opacity-90 fs-5 text-black">
                <VerticalTextAnimation 
                  text="Connect with India's top influencers, create impactful campaigns, and drive real results. From micro-influencers to celebrities - find your perfect brand ambassadors."
                  animationType="fade"
                  delay={100}
                  speed={0.6}
                  splitBy="word"
                  className="hero-subtitle-animation"
                />
              </p>

              <div className="d-flex flex-column flex-sm-row gap-3">
                <Link 
                  to="/register" 
                  className="btns-primary"
                >
                  <i className="bi bi-rocket-takeoff me-2"></i>
                  Start Free Campaign
                </Link>
                <Link 
                  to="/influencers" 
                  className="button-80 d-flex align-items-center justify-content-center"
                >
                  <i className="bi bi-search me-2"></i>
                  Discover Influencers
                </Link>
              </div>
            
              {/* Trust Indicators */}
              <div className="d-flex flex-wrap align-items-center md:gap-4 gap-2 text-medium text-xs opacity-85 mt-3 mb-3 mb-md-0">
                <div className="d-flex align-items-center text-black">
                  <i className="bi bi-shield-check me-2"></i>
                  Secure Payments
                </div>
                <div className="d-flex align-items-center text-black">
                  <i className="bi bi-clock me-2"></i>
                  24/7 Support
                </div>
                <div className="d-flex align-items-center text-black">
                  <i className="bi bi-award me-2"></i>
                  Verified Creators
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Stats Cards */}
          <div className="col-lg-6 d-flex">
            <div className="position-relative">
            <video
                src={bannervideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-100 h-100 video-section"
                />    
              {/* Dashboard Preview */}
              {/* <div className="mt-4 d-none d-lg-block">
                <div className="bg-white rounded-4 shadow-xl p-4 hover-lift animate-scale-in dashboard-card" 
                     style={{ 
                       width: '100%', 
                       maxWidth: '320px',
                       marginLeft: 'auto',
                       marginRight: '0',
                       animationDelay: '1.2s'
                     }}>
                  <div className="d-flex align-items-center mb-3">
                    <div className="rounded-circle d-flex align-items-center justify-content-center me-3 dashboard-icon grow-sec" 
                        >
                      <i className="bi bi-graph-up text-white fs-5"></i>
                    </div>
                    <div>
                      <h6 className="mb-1 text-dark fw-bold">Campaign Analytics</h6>
                      <small className="text-muted">Real-time insights</small>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <small className="text-muted fw-medium">Engagement Rate</small>
                      <small className="fw-bold text-primary fs-6">8.2%</small>
                    </div>
                    <div className="progress" style={{ height: '5px', borderRadius: '10px' }}>
                      <div className="progress-bar progress-bar-animated" 
                           style={{ 
                             width: '82%',
                             background: 'linear-gradient(90deg, #E4004B  0%, #CC0043  100%)',
                             borderRadius: '10px'
                           }}></div>
                    </div>
                  </div>

                  <div className="row g-2">
                    <div className="col-6">
                      <div className="text-center p-2 bg-light rounded-3">
                        <div className="fw-bold text-success">↗ 12.5%</div>
                        <small className="text-muted">Growth</small>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="text-center p-2 bg-light rounded-3">
                        <div className="fw-bold text-warning">4.2K</div>
                        <small className="text-muted">Reach</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        </div>
      </div>
    </section>
  )
}
