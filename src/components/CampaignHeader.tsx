import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './styles/CampaignHeader.css';

interface CampaignHeaderProps {
  onCreateCampaign: () => void;
}

const CampaignHeader: React.FC<CampaignHeaderProps> = ({ onCreateCampaign }) => {
  const headerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Animate header content on mount
    const headerContent = headerRef.current?.querySelector('.campaign-header-content');
    if (headerContent) {
      // Staggered animation for header elements
      const badge = headerContent.querySelector('.campaign-badge');
      const title = headerContent.querySelector('.campaign-main-title');
      const description = headerContent.querySelector('.campaign-description');
      const button = headerContent.querySelector('.campaign-create-btn');
      
      setTimeout(() => badge?.classList.add('animate-in'), 200);
      setTimeout(() => title?.classList.add('animate-in'), 400);
      setTimeout(() => description?.classList.add('animate-in'), 600);
      setTimeout(() => button?.classList.add('animate-in'), 800);
    }
  }, []);

  return (
    <div className="campaign-header bg-gradient-primary" ref={headerRef}>
      <div className="campaign-header-content">
        <div className="campaign-header-text">
          <div className="campaign-badge">
            <span className="badge text-white px-4 py-2 mb-3 fw-medium platform-badge">
              <i className="bi bi-megaphone-fill me-2 text-warning"></i>
              Campaign Management
            </span>
          </div>
          
          <h1 className="campaign-main-title">
            Manage Your
            <span className="d-block">Campaigns</span>
          </h1>
          
          <p className="campaign-description">
            Create and manage your influencer campaigns with powerful tools and real-time analytics
          </p>
        </div>
        
        <div className="campaign-header-actions">
          <button 
            className="button-80 d-flex align-items-center gap-2"
            onClick={() => {
              console.log('Create Campaign clicked');
              if (onCreateCampaign) {
                onCreateCampaign();
              } else {
                // Default behavior: navigate to create campaign wizard inside dashboard
                navigate('/dashboard/campaigns/create');
              }
            }}
          >
            <i className="bi bi-plus-circle-fill"></i>
            Create Campaign
          </button>
        </div>
      </div>
    </div>
  );
};

export default CampaignHeader;
