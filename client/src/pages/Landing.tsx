import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { ArrowRight, Zap, TrendingUp, Target, BarChart3 } from 'lucide-react';

export default function Landing() {
  const [, navigate] = useLocation();

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Real-time Tracking',
      description: 'Track your calories and macronutrients instantly as you add foods',
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Customizable Goals',
      description: 'Set your daily nutrition targets based on your health objectives',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Progress Visualization',
      description: 'See your macronutrient breakdown with beautiful charts and progress bars',
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Meal Organization',
      description: 'Organize foods by meals: breakfast, lunch, dinner, and snacks',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-3xl">🥗</div>
            <span className="text-xl font-bold text-gray-900">Nutrition Optimizer</span>
          </div>
          <Button
            onClick={() => navigate('/app')}
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 leading-tight">
              Optimize Your
              <span className="block text-emerald-600">Nutrition Today</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Track your daily nutrition intake, monitor macronutrients, and achieve your health goals with our intuitive nutrition optimizer.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              onClick={() => navigate('/app')}
              size="lg"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-lg px-8 flex items-center gap-2"
            >
              Start Tracking <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-gray-300 hover:bg-gray-50"
            >
              Learn More
            </Button>
          </div>

          {/* Hero Image */}
          <div className="mt-12 rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663343923337/iL5wvcyVcLNyJWAsLKcApU/hero-nutrition-YyY8q9qFz2cvaQsT2DFaXZ.webp"
              alt="Healthy nutrition"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600">Everything you need to take control of your nutrition</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-emerald-600 mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-emerald-600 mb-2">15+</div>
              <p className="text-gray-600">Foods in Database</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-emerald-600 mb-2">100%</div>
              <p className="text-gray-600">Local Storage</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-emerald-600 mb-2">4</div>
              <p className="text-gray-600">Meal Categories</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-emerald-600">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold text-white">Ready to optimize your nutrition?</h2>
          <p className="text-xl text-emerald-100">Start tracking your daily intake now and see the difference</p>
          <Button
            onClick={() => navigate('/app')}
            size="lg"
            className="bg-white hover:bg-gray-100 text-emerald-600 text-lg px-8"
          >
            Get Started Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center text-gray-600 text-sm">
          <p>© 2024 Nutrition Optimizer. All data is stored locally in your browser.</p>
        </div>
      </footer>
    </div>
  );
}
