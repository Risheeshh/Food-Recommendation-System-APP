import { useState, useEffect } from 'react';

export const useSavedFoods = () => {
  const [savedFoods, setSavedFoods] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('ai_saved_foods');
    if (saved) {
      try {
        setSavedFoods(JSON.parse(saved));
      } catch (e) {
        setSavedFoods([]);
      }
    }
  }, []);

  const isSaved = (foodId) => {
    return savedFoods.some(f => f.food_id === foodId);
  };

  const toggleSave = (food) => {
    setSavedFoods(prev => {
      let next;
      if (prev.some(f => f.food_id === food.food_id)) {
        next = prev.filter(f => f.food_id !== food.food_id);
      } else {
        next = [...prev, food];
      }
      localStorage.setItem('ai_saved_foods', JSON.stringify(next));
      return next;
    });
  };

  return { savedFoods, isSaved, toggleSave };
};
