import React from 'react';
import { FaLeaf, FaChartLine, FaCog, FaSignOutAlt } from 'react-icons/fa';
import '../styles/Header.css';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: 'dashboard' | 'tracker' | 'settings') => void;
  userName?: string | null;
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage, userName, onLogout }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <FaLeaf className="logo-icon" />
          <h1>EcoTrack</h1>
          <p className="tagline">Monitor Your Energy Consumption</p>
        </div>
        
        <nav className="navigation">
          <button
            className={`nav-btn ${currentPage === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentPage('dashboard')}
          >
            <FaChartLine /> Dashboard
          </button>
          <button
            className={`nav-btn ${currentPage === 'tracker' ? 'active' : ''}`}
            onClick={() => setCurrentPage('tracker')}
          >
            <FaLeaf /> Tracker
          </button>
          <button
            className={`nav-btn ${currentPage === 'settings' ? 'active' : ''}`}
            onClick={() => setCurrentPage('settings')}
          >
            <FaCog /> Settings
          </button>
          {userName && (
            <div className="user-section">
              <span className="user-name">👤 {userName}</span>
              <button
                className="btn-logout"
                onClick={onLogout}
                title="Sign out"
              >
                <FaSignOutAlt /> Logout
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
