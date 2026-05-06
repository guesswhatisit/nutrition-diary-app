import React from 'react';
import './Items.css';

const Items = () => {
  return (
    <div className="items-container">
      <h2 className="items-title">🥗 БАЗА ПРОДУКТОВ</h2>
      <p className="items-description">Здесь будет база продуктов с поиском и фильтрацией</p>
      <div className="items-placeholder">
        <div className="placeholder-icon">🔍</div>
        <p>Функция в разработке</p>
      </div>
    </div>
  );
};

export default Items;