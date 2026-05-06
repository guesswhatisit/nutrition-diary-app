import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import './MealModal.css';

const MealModal = ({ isOpen, onClose, mealType }) => {
  const { dispatch } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    calories: 0,
    proteins: 0,
    fats: 0,
    carbs: 0
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    dispatch({
      type: 'ADD_MEAL',
      payload: {
        mealType,
        meal: {
          ...formData,
          calories: Number(formData.calories),
          proteins: Number(formData.proteins),
          fats: Number(formData.fats),
          carbs: Number(formData.carbs)
        }
      }
    });

    setFormData({ name: '', calories: 0, proteins: 0, fats: 0, carbs: 0 });
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Добавить блюдо</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        
        <form onSubmit={handleSubmit} className="meal-form">
          <div className="form-group">
            <label>Название блюда</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Например: Куриная грудка"
              required
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Калории</label>
              <input
                type="number"
                name="calories"
                value={formData.calories}
                onChange={handleChange}
                min="0"
              />
            </div>
            
            <div className="form-group">
              <label>Белки (г)</label>
              <input
                type="number"
                name="proteins"
                value={formData.proteins}
                onChange={handleChange}
                min="0"
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Жиры (г)</label>
              <input
                type="number"
                name="fats"
                value={formData.fats}
                onChange={handleChange}
                min="0"
              />
            </div>
            
            <div className="form-group">
              <label>Углеводы (г)</label>
              <input
                type="number"
                name="carbs"
                value={formData.carbs}
                onChange={handleChange}
                min="0"
              />
            </div>
          </div>
          
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Отмена
            </button>
            <button type="submit" className="btn-submit">
              Добавить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MealModal;