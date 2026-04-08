import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { DailyGoals } from '@/hooks/useNutrition';
import { Settings } from 'lucide-react';

interface GoalsSettingsProps {
  goals: DailyGoals;
  onUpdateGoals: (goals: Partial<DailyGoals>) => void;
}

export default function GoalsSettings({ goals, onUpdateGoals }: GoalsSettingsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [tempGoals, setTempGoals] = useState(goals);

  const handleSave = () => {
    onUpdateGoals(tempGoals);
    setIsOpen(false);
  };

  const handleCancel = () => {
    setTempGoals(goals);
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <Card className="border-0 shadow-sm">
        <CardContent className="pt-6">
          <Button
            onClick={() => setIsOpen(true)}
            variant="outline"
            className="w-full flex items-center justify-center gap-2"
          >
            <Settings className="w-4 h-4" />
            Edit Daily Goals
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Daily Goals
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Daily Calories (kcal)
          </label>
          <Input
            type="number"
            value={tempGoals.calories}
            onChange={(e) => setTempGoals({ ...tempGoals, calories: parseFloat(e.target.value) || 0 })}
            min="500"
            max="5000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Daily Protein (g)
          </label>
          <Input
            type="number"
            value={tempGoals.protein}
            onChange={(e) => setTempGoals({ ...tempGoals, protein: parseFloat(e.target.value) || 0 })}
            min="0"
            max="500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Daily Carbs (g)
          </label>
          <Input
            type="number"
            value={tempGoals.carbs}
            onChange={(e) => setTempGoals({ ...tempGoals, carbs: parseFloat(e.target.value) || 0 })}
            min="0"
            max="500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Daily Fats (g)
          </label>
          <Input
            type="number"
            value={tempGoals.fats}
            onChange={(e) => setTempGoals({ ...tempGoals, fats: parseFloat(e.target.value) || 0 })}
            min="0"
            max="300"
          />
        </div>

        <div className="flex gap-2 pt-2">
          <Button onClick={handleSave} className="flex-1 bg-emerald-600 hover:bg-emerald-700">
            Save
          </Button>
          <Button onClick={handleCancel} variant="outline" className="flex-1">
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
