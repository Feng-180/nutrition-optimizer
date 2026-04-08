import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { NutritionItem } from '@/hooks/useNutrition';

interface MealsListProps {
  items: NutritionItem[];
  onRemoveItem: (id: string) => void;
}

const MEAL_LABELS = {
  breakfast: { label: 'Breakfast', icon: '🌅', color: 'bg-orange-50 border-orange-200' },
  lunch: { label: 'Lunch', icon: '☀️', color: 'bg-amber-50 border-amber-200' },
  dinner: { label: 'Dinner', icon: '🌙', color: 'bg-indigo-50 border-indigo-200' },
  snack: { label: 'Snack', icon: '🍿', color: 'bg-green-50 border-green-200' },
};

export default function MealsList({ items, onRemoveItem }: MealsListProps) {
  const meals = ['breakfast', 'lunch', 'dinner', 'snack'] as const;

  return (
    <div className="space-y-4">
      {meals.map((meal) => {
        const mealItems = items.filter(item => item.meal === meal);
        const mealConfig = MEAL_LABELS[meal];
        const mealTotals = mealItems.reduce(
          (acc, item) => ({
            calories: acc.calories + item.calories,
            protein: acc.protein + item.protein,
            carbs: acc.carbs + item.carbs,
            fats: acc.fats + item.fats,
          }),
          { calories: 0, protein: 0, carbs: 0, fats: 0 }
        );

        return (
          <Card key={meal} className={`border ${mealConfig.color}`}>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <span className="text-xl">{mealConfig.icon}</span>
                {mealConfig.label}
                {mealItems.length > 0 && (
                  <span className="text-sm font-normal text-gray-600 ml-auto">
                    {Math.round(mealTotals.calories)} kcal
                  </span>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {mealItems.length > 0 ? (
                <div className="space-y-2">
                  {mealItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="font-medium text-sm text-gray-900">
                          {item.name}
                          <span className="text-xs text-gray-500 ml-2">
                            × {item.quantity} {item.unit}
                          </span>
                        </div>
                        <div className="text-xs text-gray-600 mt-1 space-x-3">
                          <span>{Math.round(item.calories)} kcal</span>
                          <span>P: {Math.round(item.protein)}g</span>
                          <span>C: {Math.round(item.carbs)}g</span>
                          <span>F: {Math.round(item.fats)}g</span>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onRemoveItem(item.id)}
                        className="hover:bg-red-100 hover:text-red-700 ml-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-gray-200 text-xs text-gray-600">
                    <div className="grid grid-cols-4 gap-2">
                      <div>
                        <div className="font-semibold text-gray-900">{Math.round(mealTotals.calories)}</div>
                        <div>kcal</div>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{Math.round(mealTotals.protein)}g</div>
                        <div>Protein</div>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{Math.round(mealTotals.carbs)}g</div>
                        <div>Carbs</div>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{Math.round(mealTotals.fats)}g</div>
                        <div>Fats</div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 text-gray-500 text-sm">
                  No foods added yet
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
