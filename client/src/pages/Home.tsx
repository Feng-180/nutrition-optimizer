import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useNutrition } from '@/hooks/useNutrition';
import NutritionSummary from '@/components/NutritionSummary';
import FoodSearch from '@/components/FoodSearch';
import MealsList from '@/components/MealsList';
import GoalsSettings from '@/components/GoalsSettings';
import { RotateCcw, Menu, X } from 'lucide-react';

export default function Home() {
  const nutrition = useNutrition();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const totals = nutrition.getTotals();
  const progress = nutrition.getProgress();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🥗</div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Nutrition Optimizer</h1>
                <p className="text-xs text-gray-600">Track your daily nutrition intake</p>
              </div>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Controls */}
          <div className={`lg:col-span-1 space-y-4 ${isMobileMenuOpen ? 'block' : 'hidden lg:block'}`}>
            <FoodSearch foodDatabase={nutrition.foodDatabase} onAddFood={nutrition.addItem} />
            <GoalsSettings goals={nutrition.goals} onUpdateGoals={nutrition.updateGoals} />
            <div className="flex gap-2">
              <Button
                onClick={nutrition.clearAll}
                variant="outline"
                className="flex-1 flex items-center justify-center gap-2 hover:bg-red-50 hover:text-red-700 hover:border-red-300"
              >
                <RotateCcw className="w-4 h-4" />
                Clear All
              </Button>
            </div>
          </div>

          {/* Right Content - Summary and Meals */}
          <div className="lg:col-span-2 space-y-6">
            {/* Summary Cards */}
            <NutritionSummary totals={totals} goals={nutrition.goals} progress={progress} />

            {/* Meals List */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Your Meals</h2>
              <MealsList items={nutrition.items} onRemoveItem={nutrition.removeItem} />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-gray-600">
            <p>Nutrition Optimizer • Track your daily nutrition intake and achieve your health goals</p>
            <p className="mt-2 text-xs text-gray-500">All data is stored locally in your browser</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
