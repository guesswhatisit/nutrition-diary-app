import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  meals: {
    breakfast: [
      { id: '1', name: 'Овсянка с ягодами', calories: 250, proteins: 8, fats: 5, carbs: 45 },
      { id: '2', name: 'Яичница из 2 яиц', calories: 200, proteins: 14, fats: 15, carbs: 2 },
      { id: '3', name: 'Кофе с молоком', calories: 50, proteins: 2, fats: 2, carbs: 4 }
    ],
    lunch: [],
    dinner: [],
    snacks: []
  },
  dailyGoals: {
    calories: 2000,
    proteins: 120,
    fats: 68,
    carbs: 250
  },
  selectedDate: new Date().toISOString().split('T')[0],
  theme: 'dark'
};

const calculateTotals = (meals) => {
  const allMeals = [
    ...meals.breakfast,
    ...meals.lunch,
    ...meals.dinner,
    ...meals.snacks
  ];
  
  return {
    calories: allMeals.reduce((sum, meal) => sum + meal.calories, 0),
    proteins: allMeals.reduce((sum, meal) => sum + meal.proteins, 0),
    fats: allMeals.reduce((sum, meal) => sum + meal.fats, 0),
    carbs: allMeals.reduce((sum, meal) => sum + meal.carbs, 0)
  };
};

const saveToLocalStorage = (state) => {
  try {
    const savedData = {
      meals: state.meals,
      dailyGoals: state.dailyGoals,
      selectedDate: state.selectedDate,
      theme: state.theme
    };
    localStorage.setItem('nutritionApp', JSON.stringify(savedData));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

const loadFromLocalStorage = () => {
  try {
    const saved = localStorage.getItem('nutritionApp');
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...initialState, ...parsed };
    }
  } catch (error) {
    console.error('Error loading from localStorage:', error);
  }
  return initialState;
};

function appReducer(state, action) {
  let newState;
  
  switch (action.type) {
    case 'ADD_MEAL':
      newState = {
        ...state,
        meals: {
          ...state.meals,
          [action.payload.mealType]: [
            ...state.meals[action.payload.mealType],
            { ...action.payload.meal, id: Date.now().toString() }
          ]
        }
      };
      saveToLocalStorage(newState);
      return newState;

    case 'REMOVE_MEAL':
      newState = {
        ...state,
        meals: {
          ...state.meals,
          [action.payload.mealType]: state.meals[action.payload.mealType].filter(
            meal => meal.id !== action.payload.mealId
          )
        }
      };
      saveToLocalStorage(newState);
      return newState;

    case 'UPDATE_GOALS':
      newState = {
        ...state,
        dailyGoals: action.payload
      };
      saveToLocalStorage(newState);
      return newState;

    case 'SET_DATE':
      newState = {
        ...state,
        selectedDate: action.payload
      };
      saveToLocalStorage(newState);
      return newState;

    case 'CLEAR_DAY':
      newState = {
        ...state,
        meals: {
          breakfast: [],
          lunch: [],
          dinner: [],
          snacks: []
        }
      };
      saveToLocalStorage(newState);
      return newState;

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, loadFromLocalStorage());

  useEffect(() => {
    saveToLocalStorage(state);
  }, [state]);

  const totals = calculateTotals(state.meals);

  const value = {
    ...state,
    totals,
    dispatch
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}