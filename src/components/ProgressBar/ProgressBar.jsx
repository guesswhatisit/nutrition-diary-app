import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ current, total, label, color, unit = 'г' }) => {
  const percentage = Math.min((current / total) * 100, 100);
  const isOver = current > total;

  return (
    <div className="progress-item">
      <div className="progress-header">
        <span className="progress-label">{label}</span>
        <span className={`progress-values ${isOver ? 'over-limit' : ''}`}>
          {current}{unit} / {total}{unit}
        </span>
      </div>
      <div className="progress-bar-container">
        <div
          className={`progress-bar-fill ${color} ${isOver ? 'over-limit-bar' : ''}`}
          style={{ width: `${percentage}%` }}
        />
        {isOver && (
          <div
            className="progress-bar-overlay"
          />
        )}
      </div>
      {isOver && (
        <div className="over-limit-warning">
          Превышение на {current - total}{unit}
        </div>
      )}
    </div>
  );
};

export default ProgressBar;