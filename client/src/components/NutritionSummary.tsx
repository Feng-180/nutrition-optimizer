import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { DailyGoals } from '@/hooks/useNutrition';
import { Flame, Zap } from 'lucide-react';

interface NutritionSummaryProps {
  totals: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  };
  goals: DailyGoals;
  progress: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  };
}

export default function NutritionSummary({ totals, goals, progress }: NutritionSummaryProps) {
  const caloriesRemaining = Math.max(0, goals.calories - totals.calories);
  const isOverCalories = totals.calories > goals.calories;

  const macroItems = [
    {
      label: 'Protein',
      value: totals.protein,
      goal: goals.protein,
      unit: 'g',
      color: 'bg-red-500',
      icon: '🍗',
    },
    {
      label: 'Carbs',
      value: totals.carbs,
      goal: goals.carbs,
      unit: 'g',
      color: 'bg-amber-500',
      icon: '🌾',
    },
    {
      label: 'Fats',
      value: totals.fats,
      goal: goals.fats,
      unit: 'g',
      color: 'bg-emerald-500',
      icon: '🫒',
    },
  ];

  return (
    <div className="space-y-4">
      {/* Calories Card */}
      <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500" />
              Daily Calories
            </CardTitle>
            <span className={`text-2xl font-bold ${isOverCalories ? 'text-red-600' : 'text-emerald-600'}`}>
              {Math.round(totals.calories)}
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <Progress value={progress.calories} className="h-2" />
          <div className="flex justify-between text-sm text-gray-600">
            <span>Goal: {goals.calories} kcal</span>
            <span className={isOverCalories ? 'text-red-600 font-medium' : 'text-emerald-600 font-medium'}>
              {isOverCalories ? `+${Math.round(totals.calories - goals.calories)}` : `${Math.round(caloriesRemaining)} remaining`}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Macronutrients Grid */}
      <div className="grid grid-cols-3 gap-3">
        {macroItems.map((macro) => (
          <Card key={macro.label} className="border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-4">
              <div className="text-center space-y-2">
                <div className="text-2xl">{macro.icon}</div>
                <div className="text-xs font-medium text-gray-600">{macro.label}</div>
                <div className="text-lg font-bold text-gray-900">
                  {Math.round(macro.value)}{macro.unit}
                </div>
                <Progress value={Math.min(100, (macro.value / macro.goal) * 100)} className="h-1.5" />
                <div className="text-xs text-gray-500">
                  Goal: {Math.round(macro.goal)}{macro.unit}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Macro Ratio Visualization */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            Macronutrient Ratio
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 h-8 rounded-lg overflow-hidden">
            <div
              className="bg-red-500 transition-all"
              style={{ width: `${(totals.protein * 4) / totals.calories * 100 || 0}%` }}
              title={`Protein: ${Math.round((totals.protein * 4) / totals.calories * 100)}%`}
            />
            <div
              className="bg-amber-500 transition-all"
              style={{ width: `${(totals.carbs * 4) / totals.calories * 100 || 0}%` }}
              title={`Carbs: ${Math.round((totals.carbs * 4) / totals.calories * 100)}%`}
            />
            <div
              className="bg-emerald-500 transition-all"
              style={{ width: `${(totals.fats * 9) / totals.calories * 100 || 0}%` }}
              title={`Fats: ${Math.round((totals.fats * 9) / totals.calories * 100)}%`}
            />
            {totals.calories === 0 && <div className="bg-gray-200 flex-1" />}
          </div>
          <div className="flex gap-4 mt-3 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <span>Protein {totals.calories > 0 ? Math.round((totals.protein * 4) / totals.calories * 100) : 0}%</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-amber-500" />
              <span>Carbs {totals.calories > 0 ? Math.round((totals.carbs * 4) / totals.calories * 100) : 0}%</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Fats {totals.calories > 0 ? Math.round((totals.fats * 9) / totals.calories * 100) : 0}%</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
