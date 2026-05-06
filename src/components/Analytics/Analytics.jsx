import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import './Analytics.css';

const Analytics = () => {
  const { totals, dailyGoals } = useApp();
  const [timeRange, setTimeRange] = useState('day');

  const pieData = [
    { name: 'Белки', value: totals.proteins, color: '#f5576c' },
    { name: 'Жиры', value: totals.fats, color: '#00f2fe' },
    { name: 'Углеводы', value: totals.carbs, color: '#38f9d7' }
  ];

  const goalsData = [
    {
      name: 'Калории',
      текущее: totals.calories,
      цель: dailyGoals.calories,
      процент: Math.round((totals.calories / dailyGoals.calories) * 100)
    },
    {
      name: 'Белки',
      текущее: totals.proteins,
      цель: dailyGoals.proteins,
      процент: Math.round((totals.proteins / dailyGoals.proteins) * 100)
    },
    {
      name: 'Жиры',
      текущее: totals.fats,
      цель: dailyGoals.fats,
      процент: Math.round((totals.fats / dailyGoals.fats) * 100)
    },
    {
      name: 'Углеводы',
      текущее: totals.carbs,
      цель: dailyGoals.carbs,
      процент: Math.round((totals.carbs / dailyGoals.carbs) * 100)
    }
  ];

  return (
    <div className="analytics-container">
      <h2 className="analytics-title">АНАЛИТИКА ПИТАНИЯ</h2>
      
      <div className="time-range-selector">
        {['day', 'week', 'month'].map((range) => (
          <button
            key={range}
            className={`range-btn ${timeRange === range ? 'active' : ''}`}
            onClick={() => setTimeRange(range)}
          >
            {range === 'day' ? 'День' : range === 'week' ? 'Неделя' : 'Месяц'}
          </button>
        ))}
      </div>

      <div className="chart-container">
        <h3>Распределение макронутриентов</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                background: 'rgba(20, 20, 40, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="pie-legend">
          {pieData.map((item) => (
            <div key={item.name} className="legend-item">
              <div className="legend-color" style={{ background: item.color }} />
              <span className="legend-label">{item.name}</span>
              <span className="legend-value">{item.value}г</span>
            </div>
          ))}
        </div>
      </div>

      <div className="chart-container">
        <h3>Выполнение дневных целей</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={goalsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="name" stroke="#6c6c8a" />
            <YAxis stroke="#6c6c8a" />
            <Tooltip
              contentStyle={{
                background: 'rgba(20, 20, 40, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Bar dataKey="текущее" fill="#667eea" radius={[8, 8, 0, 0]} />
            <Bar dataKey="цель" fill="rgba(102, 126, 234, 0.3)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="goals-progress">
        <h3>Прогресс по целям</h3>
        {goalsData.map((goal) => (
          <div key={goal.name} className="goal-item">
            <div className="goal-header">
              <span className="goal-name">{goal.name}</span>
              <span className="goal-percentage">{goal.процент}%</span>
            </div>
            <div className="goal-bar">
              <div
                className={`goal-fill ${goal.процент > 100 ? 'over' : ''}`}
                style={{ width: `${Math.min(goal.процент, 100)}%` }}
              />
            </div>
            <div className="goal-values">
              {goal.текущее} / {goal.цель}
              {goal.name === 'Калории' ? ' ккал' : 'г'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Analytics;