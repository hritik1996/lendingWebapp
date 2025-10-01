import React, { useEffect, useRef } from 'react';
import './styles/CampaignFilters.css';

interface FilterOption {
  id: string;
  label: string;
  icon: string;
  count?: number;
  active?: boolean;
}

interface CampaignFiltersProps {
  filters: FilterOption[];
  activeFilter: string;
  onFilterChange: (filterId: string) => void;
}

const CampaignFilters: React.FC<CampaignFiltersProps> = ({ 
  filters, 
  activeFilter, 
  onFilterChange 
}) => {
  const filtersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate filter buttons on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const filterBtns = entry.target.querySelectorAll('.campaign-filter-btn');
            filterBtns.forEach((btn, index) => {
              setTimeout(() => {
                btn.classList.add('animate-in');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (filtersRef.current) {
      observer.observe(filtersRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="campaign-filters" ref={filtersRef}>
      <div className="campaign-filters-container">
        {filters.map((filter) => (
          <button
            key={filter.id}
            className={`campaign-filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
            onClick={() => onFilterChange(filter.id)}
          >
            <div className="filter-btn-content">
              <i className={filter.icon}></i>
              <span className="filter-label">{filter.label}</span>
              {filter.count !== undefined && (
                <span className="filter-count">{filter.count}</span>
              )}
            </div>
            <div className="filter-btn-glow"></div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CampaignFilters;
