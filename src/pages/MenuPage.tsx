
import { useState, useEffect } from 'react';
import MealToggle from '@/components/MealToggle';
import MenuTable from '@/components/MenuTable';
import { mockLunchMenu, mockDinnerMenu } from '@/data/mockData';

const MenuPage = () => {
  const [mealType, setMealType] = useState<'lunch' | 'dinner'>('lunch');
  const [activeMenu, setActiveMenu] = useState(mockLunchMenu);
  
  useEffect(() => {
    setActiveMenu(mealType === 'lunch' ? mockLunchMenu : mockDinnerMenu);
  }, [mealType]);
  
  const handleMealToggle = (type: 'lunch' | 'dinner') => {
    setMealType(type);
  };
  
  return (
    <div className="max-w-4xl mx-auto p-4 pb-24">
      <div className="flex justify-center mb-6">
        <MealToggle onToggle={handleMealToggle} />
      </div>
      
      <div className="bg-white rounded-xl shadow-md p-4">
        <MenuTable 
          weekRange={activeMenu.weekRange}
          mealType={mealType}
          menuItems={activeMenu.items}
        />
      </div>
    </div>
  );
};

export default MenuPage;
