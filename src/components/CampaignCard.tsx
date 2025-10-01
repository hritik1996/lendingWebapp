import React from 'react';
import './styles/CampaignCard.css';

interface Campaign {
  id: string;
  title: string;
  brand: string;
  budget: number;
  status: 'Draft' | 'Active' | 'Completed' | 'Paused';
  applicants: number;
  deadline: string;
  category: string;
  description: string;
  deliverables: string[];
}

interface CampaignCardProps {
  campaign: Campaign;
  onEdit?: (campaign: Campaign) => void;
  onDelete?: (campaignId: string) => void;
  onView?: (campaign: Campaign) => void;
}

const CampaignCard: React.FC<CampaignCardProps> = ({ 
  campaign, 
  onEdit, 
  onDelete, 
  onView 
}) => {

  const formatBudget = (budget: number) => {
    if (budget >= 100000) {
      return `₹${(budget / 100000).toFixed(1)}L`;
    }
    return `₹${(budget / 1000).toFixed(0)}K`;
  };

  const formatDeadline = (deadline: string) => {
    const date = new Date(deadline);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Expired';
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    return `${diffDays} days left`;
  };

  return (
    <div className="campaign-card" tabIndex={0} role="article">
      {/* Top Row: Title + Status */}
      <div className="campaign-card-header">
        <h3 className="campaign-title" title={campaign.title}>
          {campaign.title}
        </h3>
        <span className={`status-pill status-${campaign.status.toLowerCase()}`}>
          {campaign.status}
        </span>
      </div>

      {/* Description */}
      <div className="campaign-description">
        <p className="description-text">{campaign.description}</p>
      </div>

      {/* Meta Information */}
      <div className="campaign-meta">
        <div className="meta-item">
          <i className="bi bi-building meta-icon" aria-hidden="true"></i>
          <span className="meta-text">{campaign.brand}</span>
        </div>
        
        <div className="meta-item">
          <i className="bi bi-currency-rupee meta-icon" aria-hidden="true"></i>
          <span className="meta-text">{formatBudget(campaign.budget)}</span>
        </div>
        
        <div className="meta-item">
          <i className="bi bi-collection meta-icon" aria-hidden="true"></i>
          <span className="meta-text">{campaign.deliverables.length} deliverable{campaign.deliverables.length !== 1 ? 's' : ''}</span>
        </div>
        
        <div className="meta-item">
          <i className="bi bi-calendar-event meta-icon" aria-hidden="true"></i>
          <span className="meta-text">{formatDeadline(campaign.deadline)}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="campaign-actions">
        <button 
          className="btn-primary campaign-btn"
          onClick={() => onView?.(campaign)}
          aria-label={`View details for ${campaign.title}`}
        >
          <i className="bi bi-eye me-1" aria-hidden="true"></i>
          View
        </button>
        
        <div className="dropdown">
          <button 
            className="btn-secondary campaign-btn dropdown-toggle" 
            data-bs-toggle="dropdown"
            aria-label={`More actions for ${campaign.title}`}
          >
            <i className="bi bi-three-dots" aria-hidden="true"></i>
          </button>
          <ul className="dropdown-menu dropdown-menu-end">
            <li>
              <button 
                className="dropdown-item" 
                onClick={() => onEdit?.(campaign)}
              >
                <i className="bi bi-pencil me-2" aria-hidden="true"></i>
                Edit
              </button>
            </li>
            <li>
              <button 
                className="dropdown-item text-danger" 
                onClick={() => onDelete?.(campaign.id)}
              >
                <i className="bi bi-trash me-2" aria-hidden="true"></i>
                Delete
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CampaignCard;
