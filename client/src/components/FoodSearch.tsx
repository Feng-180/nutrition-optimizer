import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Search } from 'lucide-react';
import { NutritionItem } from '@/hooks/useNutrition';

interface FoodSearchProps {
  foodDatabase: Array<{ name: string; calories: number; protein: number; carbs: number; fats: number; unit: string }>;
  onAddFood: (food: any, meal: NutritionItem['meal'], quantity: number) => void;
}

export default function FoodSearch({ foodDatabase, onAddFood }: FoodSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMeal, setSelectedMeal] = useState<NutritionItem['meal']>('breakfast');
  const [selectedQuantity, setSelectedQuantity] = useState('1');

  const filteredFoods = foodDatabase.filter(food =>
    food.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddFood = (food: typeof foodDatabase[0]) => {
    onAddFood(food, selectedMeal, parseFloat(selectedQuantity) || 1);
    setSearchTerm('');
    setSelectedQuantity('1');
  };

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Add Food</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search foods..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Meal Selection */}
        <Select value={selectedMeal} onValueChange={(value: any) => setSelectedMeal(value)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="breakfast">Breakfast</SelectItem>
            <SelectItem value="lunch">Lunch</SelectItem>
            <SelectItem value="dinner">Dinner</SelectItem>
            <SelectItem value="snack">Snack</SelectItem>
          </SelectContent>
        </Select>

        {/* Quantity Input */}
        <Input
          type="number"
          placeholder="Quantity"
          value={selectedQuantity}
          onChange={(e) => setSelectedQuantity(e.target.value)}
          min="0.1"
          step="0.1"
        />

        {/* Food List */}
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {filteredFoods.length > 0 ? (
            filteredFoods.map((food) => (
              <div
                key={food.name}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1">
                  <div className="font-medium text-sm text-gray-900">{food.name}</div>
                  <div className="text-xs text-gray-500">
                    {Math.round(food.calories * parseFloat(selectedQuantity || '1'))} kcal · {food.unit}
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleAddFood(food)}
                  className="hover:bg-emerald-100 hover:text-emerald-700"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            ))
          ) : (
            <div className="text-center py-6 text-gray-500 text-sm">
              {searchTerm ? 'No foods found' : 'Start typing to search'}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
