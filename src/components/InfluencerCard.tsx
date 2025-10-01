import React from 'react';
import { Link } from 'react-router-dom';
import './styles/InfluencerCard.css';

interface Influencer {
  id: string;
  name: string;
  username: string;
  avatar: string;
  followers: number;
  engagement: number;
  category: string;
  location: string;
  rate: number;
  platforms: string[];
}

interface InfluencerCardProps {
  influencer: Influencer;
}

const InfluencerCard: React.FC<InfluencerCardProps> = ({ influencer }) => {
  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const formatRate = (rate: number): string => {
    if (rate >= 1000) {
      return (rate / 1000).toFixed(1) + 'K';
    }
    return rate.toString();
  };

  const getCategoryColor = (category: string): string => {
    const colors: { [key: string]: string } = {
      'Fashion': '#FF6B9D',
      'Technology': '#4285F4',
      'Food': '#FF8A65',
      'Travel': '#26A69A',
      'Fitness': '#66BB6A',
      'Beauty': '#AB47BC'
    };
    return colors[category] || '#5B6CFF';
  };

  const getPlatformIcon = (platform: string): string => {
    const icons: { [key: string]: string } = {
      'Instagram': 'bi-instagram',
      'YouTube': 'bi-youtube',
      'Twitter': 'bi-twitter',
      'TikTok': 'bi-tiktok',
      'LinkedIn': 'bi-linkedin'
    };
    return icons[platform] || 'bi-globe';
  };

  return (
    <div className="influencer-card">
      <div className="influencer-card-header">
        <div className="influencer-avatar-container">
          <img 
            src={influencer.avatar} 
            alt={influencer.name}
            className="influencer-avatar"
          />
          <div className="influencer-status-badge"></div>
        </div>
        
        <div className="influencer-basic-info">
          <h4 className="influencer-name">{influencer.name}</h4>
          <p className="influencer-username">{influencer.username}</p>
        </div>
      </div>

      <div className="influencer-category-location">
        <span 
          className="influencer-category-badge"
          style={{ backgroundColor: getCategoryColor(influencer.category) }}
        >
          {influencer.category}
        </span>
        <div className="influencer-location">
          <i className="bi bi-geo-alt-fill"></i>
          <span>{influencer.location}</span>
        </div>
      </div>

      <div className="influencer-stats">
        <div className="stat-item">
          <div className="stat-values">{formatNumber(influencer.followers)}</div>
          <div className="stat-labels">Followers</div>
        </div>
        <div className="stat-item">
          <div className="stat-values">{influencer.engagement}%</div>
          <div className="stat-s">Engagement</div>
        </div>
        <div className="stat-item">
          <div className="stat-values">₹{formatRate(influencer.rate)}</div>
          <div className="stat-labels">Per Post</div>
        </div>
      </div>

      <div className="influencer-platforms">
        {influencer.platforms.map((platform, index) => (
          <span key={index} className="platform-badge">
            <i className={getPlatformIcon(platform)}></i>
            {platform}
          </span>
        ))}
      </div>

      <div className="influencer-card-actions">
        <Link 
          to={`/influencer/${influencer.id}`}
          className="button-80"
        >
          <i className="bi bi-person me-1"></i>
          View Profile
        </Link>
        <button className="btns-primary">
          <i className="bi bi-chat-dots me-1"></i>
          Contact
        </button>
      </div>
    </div>
  );
};

export default InfluencerCard;
