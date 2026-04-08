import { useState, useCallback } from 'react';

export interface NutritionItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  meal: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  quantity: number;
  unit: string;
}

export interface DailyGoals {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

const DEFAULT_GOALS: DailyGoals = {
  calories: 2000,
  protein: 150,
  carbs: 250,
  fats: 65,
};

const FOOD_DATABASE = [
  { name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fats: 3.6, unit: '100g' },
  { name: 'Brown Rice', calories: 111, protein: 2.6, carbs: 23, fats: 0.9, unit: '100g' },
  { name: 'Broccoli', calories: 34, protein: 2.8, carbs: 7, fats: 0.4, unit: '100g' },
  { name: 'Salmon', calories: 208, protein: 20, carbs: 0, fats: 13, unit: '100g' },
  { name: 'Eggs', calories: 155, protein: 13, carbs: 1.1, fats: 11, unit: '1 large' },
  { name: 'Oatmeal', calories: 150, protein: 5, carbs: 27, fats: 3, unit: '50g' },
  { name: 'Banana', calories: 89, protein: 1.1, carbs: 23, fats: 0.3, unit: '1 medium' },
  { name: 'Almonds', calories: 579, protein: 21, carbs: 22, fats: 50, unit: '100g' },
  { name: 'Greek Yogurt', calories: 59, protein: 10, carbs: 3.3, fats: 0.4, unit: '100g' },
  { name: 'Sweet Potato', calories: 86, protein: 1.6, carbs: 20, fats: 0.1, unit: '100g' },
  { name: 'Spinach', calories: 23, protein: 2.9, carbs: 3.6, fats: 0.4, unit: '100g' },
  { name: 'Beef', calories: 250, protein: 26, carbs: 0, fats: 15, unit: '100g' },
  { name: 'Pasta', calories: 131, protein: 5, carbs: 25, fats: 1.1, unit: '100g' },
  { name: 'Avocado', calories: 160, protein: 2, carbs: 9, fats: 15, unit: '100g' },
  { name: 'Milk', calories: 61, protein: 3.2, carbs: 4.8, fats: 3.3, unit: '100ml' },
];

export const useNutrition = () => {
  const [items, setItems] = useState<NutritionItem[]>([]);
  const [goals, setGoals] = useState<DailyGoals>(DEFAULT_GOALS);

  const addItem = useCallback((food: typeof FOOD_DATABASE[0], meal: NutritionItem['meal'], quantity: number = 1) => {
    const newItem: NutritionItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: food.name,
      calories: food.calories * quantity,
      protein: food.protein * quantity,
      carbs: food.carbs * quantity,
      fats: food.fats * quantity,
      meal,
      quantity,
      unit: food.unit,
    };
    setItems(prev => [...prev, newItem]);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const updateGoals = useCallback((newGoals: Partial<DailyGoals>) => {
    setGoals(prev => ({ ...prev, ...newGoals }));
  }, []);

  const clearAll = useCallback(() => {
    setItems([]);
  }, []);

  const getTotals = useCallback(() => {
    return items.reduce(
      (acc, item) => ({
        calories: acc.calories + item.calories,
        protein: acc.protein + item.protein,
        carbs: acc.carbs + item.carbs,
        fats: acc.fats + item.fats,
      }),
      { calories: 0, protein: 0, carbs: 0, fats: 0 }
    );
  }, [items]);

  const getItemsByMeal = useCallback((meal: NutritionItem['meal']) => {
    return items.filter(item => item.meal === meal);
  }, [items]);

  const getProgress = useCallback(() => {
    const totals = getTotals();
    return {
      calories: Math.min(100, (totals.calories / goals.calories) * 100),
      protein: Math.min(100, (totals.protein / goals.protein) * 100),
      carbs: Math.min(100, (totals.carbs / goals.carbs) * 100),
      fats: Math.min(100, (totals.fats / goals.fats) * 100),
    };
  }, [getTotals, goals]);

  return {
    items,
    goals,
    addItem,
    removeItem,
    updateGoals,
    clearAll,
    getTotals,
    getItemsByMeal,
    getProgress,
    foodDatabase: FOOD_DATABASE,
  };
};
