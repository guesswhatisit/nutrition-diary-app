import React from 'react';
import './Navigation.css';

const Navigation = ({ activeTab, onTabChange }) => {
  const navigationItems = [
    { id: 'diary', label: 'ДНЕВНИК', icon: '📔' },
    { id: 'analytics', label: 'АНАЛИТИКА', icon: '📊' },
    { id: 'items', label: 'ПРОДУКТЫ', icon: '🥗' },
    { id: 'films', label: 'РЕЦЕПТЫ', icon: '🍳' }
  ];

  return (
    <nav className="bottom-navigation">
      {navigationItems.map((item) => (
        <button
          key={item.id}
          className={`nav-button ${activeTab === item.id ? 'active' : ''}`}
          onClick={() => onTabChange(item.id)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
          {activeTab === item.id && <div className="nav-indicator" />}
        </button>
      ))}
    </nav>
  );
};

export default Navigation;