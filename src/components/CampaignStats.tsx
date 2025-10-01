import React, { useEffect, useRef } from 'react';
import './styles/CampaignStats.css';

interface StatItem {
  icon: string;
  value: string;
  label: string;
  color: string;
  trend?: string;
}

interface CampaignStatsProps {
  stats: StatItem[];
}

const CampaignStats: React.FC<CampaignStatsProps> = ({ stats }) => {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate stats cards on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const statCards = entry.target.querySelectorAll('.campaign-stat-card');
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
    <div className="campaign-stats" ref={statsRef}>
      <div className="campaign-stats-grid">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className="campaign-stat-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="stat-card-content">
              <div className="stat-icon-container">
                <div className={`stat-icon stat-icon-${stat.color}`}>
                  <i className={stat.icon}></i>
                </div>
              </div>
              
              <div className="stat-info">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                {stat.trend && (
                  <div className="stat-trend">
                    <i className="bi bi-arrow-up"></i>
                    {stat.trend}
                  </div>
                )}
              </div>
            </div>
            
            <div className="stat-card-glow"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CampaignStats;
