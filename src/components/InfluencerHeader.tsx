import React, { useEffect, useRef } from 'react';
import './styles/InfluencerHeader.css';

interface InfluencerHeaderProps {
  totalInfluencers: number;
  sortBy: string;
  onSortChange: (value: string) => void;
}


const InfluencerHeader: React.FC<InfluencerHeaderProps> = ({ 
  totalInfluencers, 
  sortBy, 
  onSortChange 
}) => {
  const headerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate header content on mount
    const headerContent = headerRef.current?.querySelector('.header-content');
    if (headerContent) {
      // Staggered animation for header elements
      const badge = headerContent.querySelector('.influencer-badge');
      const title = headerContent.querySelector('.page-main-title');
      const description = headerContent.querySelector('.page-description');
      const sortSection = headerContent.querySelector('.sort-section');
      
      setTimeout(() => badge?.classList.add('animate-in'), 200);
      setTimeout(() => title?.classList.add('animate-in'), 400);
      setTimeout(() => description?.classList.add('animate-in'), 600);
      setTimeout(() => sortSection?.classList.add('animate-in'), 800);
    }

    // Animate stats cards on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const statCards = entry.target.querySelectorAll('.stat-card');
            statCards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('animate-in');
              }, index * 150);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="influencer-header bg-gradient-primary" ref={headerRef}>
      <div className="header-content">
        <div className="header-title-section">
          <div className="influencer-badge">
            <span className="badge text-white px-4 py-2 mb-3 fw-medium platform-badge">
              <i className="bi bi-people-fill me-2 text-warning"></i>
              Influencer Discovery
            </span>
          </div>
          
          <h1 className="page-main-title">
            Discover <span className="">Influencers</span>
          </h1>
          
          <p className="page-description">
            {totalInfluencers} influencer{totalInfluencers !== 1 ? 's' : ''} found
          </p>
        </div>
        
        <div className="header-actions">
          <div className="sort-section">
            <label htmlFor="sort-select" className="sort-label">
              Sort by
            </label>
            <select 
              id="sort-select"
              className="form-select sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
            >
              <option value="followers">Followers</option>
              <option value="engagement">Engagement Rate</option>
              <option value="rate">Price (Low to High)</option>
              <option value="rate-desc">Price (High to Low)</option>
              <option value="name">Name (A-Z)</option>
            </select>
          </div>
        </div>
      </div>
      
      <div className="header-stats" ref={statsRef}>
        <div className="stat-card">
          <div className="stat-icon">
            <i className="bi bi-people"></i>
          </div>
          <div className="stat-info">
            <div className="stat-number text-white">50K+</div>
            <div className="stat-text">Verified Influencers</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <i className="bi bi-heart-fill"></i>
          </div>
          <div className="stat-info">
            <div className="stat-number text-white">10M+</div>
            <div className="stat-text">Total Reach</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <i className="bi bi-graph-up-arrow"></i>
          </div>
          <div className="stat-info">
            <div className="stat-number text-white">4.8%</div>
            <div className="stat-text">Avg Engagement</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <i className="bi bi-check-circle-fill"></i>
          </div>
          <div className="stat-info">
            <div className="stat-number text-white">98%</div>
            <div className="stat-text">Success Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfluencerHeader;
