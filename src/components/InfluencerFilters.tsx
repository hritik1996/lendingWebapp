import React from 'react';
import './styles/InfluencerFilters.css';

interface InfluencerFiltersProps {
  onClearFilters: () => void;
}

const InfluencerFilters: React.FC<InfluencerFiltersProps> = ({ onClearFilters }) => {
  return (
    <div className="influencer-filters">
      <div className="filters-header">
        <h3 className="filters-title">
          <i className="bi bi-funnel me-2"></i>
          Filters
        </h3>
      </div>

      <div className="filter-section">
        <h5 className="filter-label">Category</h5>
        <select className="form-select filter-select">
          <option>All Categories</option>
          <option>Fashion</option>
          <option>Technology</option>
          <option>Food</option>
          <option>Travel</option>
          <option>Fitness</option>
          <option>Beauty</option>
        </select>
      </div>

      <div className="filter-section">
        <h5 className="filter-label">Location</h5>
        <select className="form-select filter-select">
          <option>All Locations</option>
          <option>Mumbai</option>
          <option>Delhi</option>
          <option>Bangalore</option>
          <option>Chennai</option>
          <option>Hyderabad</option>
          <option>Pune</option>
        </select>
      </div>

      <div className="filter-section">
        <h5 className="filter-label">Platform</h5>
        <select className="form-select filter-select">
          <option>All Platforms</option>
          <option>Instagram</option>
          <option>YouTube</option>
          <option>Twitter</option>
          <option>TikTok</option>
          <option>LinkedIn</option>
        </select>
      </div>

      <div className="filter-section">
        <h5 className="filter-label">Min Followers</h5>
        <input 
          type="number" 
          className="form-control filter-input" 
          placeholder="e.g. 10000" 
        />
      </div>

      <div className="filter-section">
        <h5 className="filter-label">Max Rate (₹)</h5>
        <input 
          type="number" 
          className="form-control filter-input" 
          placeholder="e.g. 20000" 
        />
      </div>

      <button 
        className="button-80"
        onClick={onClearFilters}
      >
        <i className="bi bi-arrow-clockwise me-2"></i>
        Clear Filters
      </button>
    </div>
  );
};

export default InfluencerFilters;
