import { useState } from 'react';
import Hero1 from './Hero1';
import Hero2 from './Hero2';
import Hero3 from './Hero3';

const HeroSelector = () => {
  const [currentHero, setCurrentHero] = useState(1);

  const renderHero = () => {
    switch (currentHero) {
      case 1:
        return <Hero1 />;
      case 2:
        return <Hero2 />;
      case 3:
        return <Hero3 />;
      default:
        return <Hero1 />;
    }
  };

  return (
    <>
      {/* Style Selector - Only visible in development */}
      <div className="fixed top-20 right-4 z-50 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-200 dark:border-gray-700">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
          Choose Homepage Style:
        </h3>
        <div className="space-y-2">
          <button
            onClick={() => setCurrentHero(1)}
            className={`w-full px-3 py-2 text-sm rounded-md transition-colors ${
              currentHero === 1
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            Style 1: Classic
          </button>
          <button
            onClick={() => setCurrentHero(2)}
            className={`w-full px-3 py-2 text-sm rounded-md transition-colors ${
              currentHero === 2
                ? 'bg-purple-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            Style 2: Split Layout
          </button>
          <button
            onClick={() => setCurrentHero(3)}
            className={`w-full px-3 py-2 text-sm rounded-md transition-colors ${
              currentHero === 3
                ? 'bg-pink-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            Style 3: Animated
          </button>
        </div>
      </div>

      {/* Render Selected Hero */}
      {renderHero()}
    </>
  );
};

export default HeroSelector;
