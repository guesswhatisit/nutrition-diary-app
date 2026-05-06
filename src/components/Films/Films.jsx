import React from 'react';
import './Films.css';

const Films = () => {
  return (
    <div className="films-container">
      <h2 className="films-title">🍳 БАЗА РЕЦЕПТОВ</h2>
      <p className="films-description">Здесь будет коллекция рецептов</p>
      <div className="films-placeholder">
        <div className="placeholder-icon">📖</div>
        <p>Функция в разработке</p>
      </div>
    </div>
  );
};

export default Films;