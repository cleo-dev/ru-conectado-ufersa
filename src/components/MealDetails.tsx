
import { Card } from '@/components/ui/card';
import type { MenuItem } from '@/types/menu';
import { Utensils, Coffee, List } from 'lucide-react';

interface MealDetailsProps {
  meal: MenuItem;
  dietType: 'regular' | 'vegetarian';
}

const MealDetails = ({ meal, dietType }: MealDetailsProps) => {
  if (meal.mainDish === "FERIADO") {
    return (
      <Card className="p-6 text-center animate-fade-in">
        <h3 className="text-xl font-semibold text-muted-foreground">Feriado</h3>
        <p className="text-muted-foreground">Não há refeições disponíveis neste dia</p>
      </Card>
    );
  }

  const mainDish = dietType === 'regular' ? meal.mainDish : meal.vegetarianOption;

  return (
    <div className="space-y-6 animate-fade-in">
      <Card className="overflow-hidden">
        <div className="p-6">
          <div className="mb-6">
            <div className="flex items-center gap-2 text-primary mb-2">
              <Utensils size={20} className="animate-bounce" />
              <p className="font-medium">Prato Principal</p>
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-foreground">{mainDish}</h3>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 text-primary mb-4">
                <List size={18} className="animate-pulse" />
                <h4 className="font-medium">Acompanhamentos</h4>
              </div>
              <div className="space-y-2">
                {meal.sides?.map((side, index) => (
                  <div key={index} className="flex items-center gap-2 group">
                    <span className="w-2 h-2 rounded-full bg-primary transition-transform group-hover:scale-125"></span>
                    <span className="text-card-foreground">{side}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-primary mb-4">
                <Coffee size={18} className="animate-bounce" />
                <h4 className="font-medium">Complementos</h4>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Bebida</p>
                  <p className="text-card-foreground">{meal.drink}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Sobremesa</p>
                  <p className="text-card-foreground">{meal.dessert}</p>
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
