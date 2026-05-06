import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import ProgressBar from '../ProgressBar/ProgressBar';
import MealModal from '../MealModal/MealModal';
import './Diary.css';

const Diary = () => {
  const { meals, totals, dailyGoals, dispatch } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedMealType, setSelectedMealType] = useState('breakfast');
  const [expandedSection, setExpandedSection] = useState('breakfast');

  const mealTypes = [
    { id: 'breakfast', label: 'ЗАВТРАК', icon: '🌅', time: '7:00 - 10:00' },
    { id: 'lunch', label: 'ОБЕД', icon: '☀️', time: '12:00 - 14:00' },
    { id: 'dinner', label: 'УЖИН', icon: '🌆', time: '18:00 - 20:00' },
    { id: 'snacks', label: 'ПЕРЕКУСЫ', icon: '🍎', time: 'В течение дня' }
  ];

  const handleAddMeal = (mealType) => {
    setSelectedMealType(mealType);
    setModalOpen(true);
  };

  const handleRemoveMeal = (mealType, mealId) => {
    dispatch({
      type: 'REMOVE_MEAL',
      payload: { mealType, mealId }
    });
  };

  const toggleSection = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  const getTotalCaloriesForMealType = (mealType) => {
    return meals[mealType].reduce((sum, meal) => sum + meal.calories, 0);
  };

  return (
    <div className="diary-container">
      <div className="diary-header">
        <h1 className="main-title">МОЙ РАЦИОН: СЕГОДНЯ</h1>
        <button 
          className="clear-day-btn"
          onClick={() => {
            if (window.confirm('Очистить все данные за сегодня?')) {
              dispatch({ type: 'CLEAR_DAY' });
            }
          }}
        >
          Очистить день
        </button>
      </div>

      <div className="nutrition-summary">
        <div className="summary-grid">
          <div className="summary-card calories">
            <div className="summary-value">{totals.calories}</div>
            <div className="summary-label">ККАЛ</div>
            <div className="summary-goal">из {dailyGoals.calories}</div>
          </div>
          <div className="summary-card proteins">
            <div className="summary-value">{totals.proteins}г</div>
            <div className="summary-label">БЕЛКИ</div>
            <div className="summary-goal">из {dailyGoals.proteins}г</div>
          </div>
          <div className="summary-card fats">
            <div className="summary-value">{totals.fats}г</div>
            <div className="summary-label">ЖИРЫ</div>
            <div className="summary-goal">из {dailyGoals.fats}г</div>
          </div>
          <div className="summary-card carbs">
            <div className="summary-value">{totals.carbs}г</div>
            <div className="summary-label">УГЛЕВОДЫ</div>
            <div className="summary-goal">из {dailyGoals.carbs}г</div>
          </div>
        </div>
      </div>

      <div className="progress-section">
        <ProgressBar
          current={totals.calories}
          total={dailyGoals.calories}
          label="Калории"
          color="calories"
          unit=""
        />
        <ProgressBar
          current={totals.proteins}
          total={dailyGoals.proteins}
          label="Белки"
          color="protein"
        />
        <ProgressBar
          current={totals.fats}
          total={dailyGoals.fats}
          label="Жиры"
          color="fat"
        />
        <ProgressBar
          current={totals.carbs}
          total={dailyGoals.carbs}
          label="Углеводы"
          color="carb"
        />
      </div>

      <div className="meals-section">
        {mealTypes.map((mealType) => (
          <div key={mealType.id} className="meal-category">
            <div 
              className="meal-category-header"
              onClick={() => toggleSection(mealType.id)}
            >
              <div className="meal-category-info">
                <span className="meal-category-icon">{mealType.icon}</span>
                <div>
                  <h3 className="meal-category-title">{mealType.label}</h3>
                  <span className="meal-category-time">{mealType.time}</span>
                </div>
              </div>
              <div className="meal-category-right">
                <span className="meal-category-calories">
                  {getTotalCaloriesForMealType(mealType.id)} ккал
                </span>
                <span className={`expand-icon ${expandedSection === mealType.id ? 'expanded' : ''}`}>
                  ▼
                </span>
              </div>
            </div>

            {expandedSection === mealType.id && (
              <div className="meal-items">
                {meals[mealType.id].map((meal) => (
                  <div key={meal.id} className="meal-item">
                    <div className="meal-item-info">
                      <span className="meal-item-name">{meal.name}</span>
                      <span className="meal-item-macros">
                        Б: {meal.proteins}г • Ж: {meal.fats}г • У: {meal.carbs}г
                      </span>
                    </div>
                    <div className="meal-item-right">
                      <span className="meal-item-calories">{meal.calories} ккал</span>
                      <button
                        className="remove-meal-btn"
                        onClick={() => handleRemoveMeal(mealType.id, meal.id)}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  className="add-meal-btn"
                  onClick={() => handleAddMeal(mealType.id)}
                >
                  + Добавить блюдо
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <MealModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        mealType={selectedMealType}
      />
    </div>
  );
};

export default Diary;