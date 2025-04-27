
import { useState } from 'react';

interface MealToggleProps {
  onToggle: (mealType: 'lunch' | 'dinner') => void;
}

const MealToggle = ({ onToggle }: MealToggleProps) => {
  const [activeMeal, setActiveMeal] = useState<'lunch' | 'dinner'>('lunch');

  const handleToggle = (mealType: 'lunch' | 'dinner') => {
    setActiveMeal(mealType);
    onToggle(mealType);
  };

  return (
    <div className="flex bg-muted rounded-lg p-1 w-full max-w-xs">
      <button
        className={`ru-tab flex-1 ${activeMeal === 'lunch' ? 'ru-tab-active' : ''}`}
        onClick={() => handleToggle('lunch')}
      >
        Almoço
      </button>
      <button
        className={`ru-tab flex-1 ${activeMeal === 'dinner' ? 'ru-tab-active' : ''}`}
        onClick={() => handleToggle('dinner')}
      >
        Jantar
      </button>
    </div>
  );
};

export default MealToggle;
