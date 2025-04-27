
import { Card } from '@/components/ui/card';
import type { MenuItem } from '@/types/menu';
import { Utensils } from 'lucide-react';

interface MealDetailsProps {
  meal: MenuItem;
  dietType: 'regular' | 'vegetarian';
}

const MealDetails = ({ meal, dietType }: MealDetailsProps) => {
  if (meal.mainDish === "FERIADO") {
    return (
      <Card className="p-6 text-center">
        <h3 className="text-xl font-semibold text-gray-600">Feriado</h3>
        <p className="text-gray-500">Não há refeições disponíveis neste dia</p>
      </Card>
    );
  }

  const mainDish = dietType === 'regular' ? meal.mainDish : meal.vegetarianOption;

  return (
    <div className="space-y-6 animate-fade-in">
      <Card className="overflow-hidden">
        <div className="p-6">
          <div className="mb-6">
            <div className="flex items-center gap-2 text-[#8ab84d] mb-2">
              <Utensils size={20} />
              <p className="font-medium">Prato Principal</p>
            </div>
            <h3 className="text-2xl font-semibold mb-2">{mainDish}</h3>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-[#8ab84d] font-medium mb-4">Acompanhamentos</h4>
              <div className="space-y-2">
                {meal.sides?.map((side, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#8ab84d]"></span>
                    <span>{side}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[#8ab84d] font-medium mb-4">Complementos</h4>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Bebida</p>
                  <p>{meal.drink}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500 mb-1">Sobremesa</p>
                  <p>{meal.dessert}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default MealDetails;
