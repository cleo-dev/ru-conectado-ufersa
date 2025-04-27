
import { useState } from 'react';
import StudentCard from '@/components/StudentCard';
import MealToggle from '@/components/MealToggle';
import { studentData } from '@/data/mockData';

const CardPage = () => {
  const [mealType, setMealType] = useState<'lunch' | 'dinner'>('lunch');
  
  const handleMealToggle = (type: 'lunch' | 'dinner') => {
    setMealType(type);
  };
  
  return (
    <div className="flex flex-col items-center max-w-sm mx-auto pb-20 pt-4">
      <div className="w-full mb-6 px-4">
        <MealToggle onToggle={handleMealToggle} />
      </div>
      
      <div className="w-full px-4">
        <StudentCard 
          name={studentData.name}
          id={studentData.id}
          credits={studentData.credits}
          photoUrl={studentData.photoUrl}
        />
      </div>
    </div>
  );
};

export default CardPage;
