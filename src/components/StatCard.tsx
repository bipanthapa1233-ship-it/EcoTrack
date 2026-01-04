import React from 'react';
import { FaArrowUp, FaArrowDown } from 'react-icons/fa';
import '../styles/StatCard.css';

interface StatCardProps {
  title: string;
  value: string;
  percentage: number;
  trend: 'up' | 'down';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, percentage, trend }) => {
  return (
    <div className={`stat-card trend-${trend}`}>
      <div className="stat-header">
        <h3>{title}</h3>
        <div className={`trend-badge ${trend}`}>
          {trend === 'down' ? <FaArrowDown /> : <FaArrowUp />}
          {Math.abs(percentage)}%
        </div>
      </div>
      <div className="stat-value">{value}</div>
      <p className="stat-description">
        {trend === 'down' ? 'Decreased' : 'Increased'} from last period
      </p>
    </div>
  );
};

export default StatCard;
