
import type { MenuItem } from '@/types/menu';
import { Card } from '@/components/ui/card';

interface MealDetailsProps {
  meal: MenuItem;
}

const MealDetails = ({ meal }: MealDetailsProps) => {
  if (meal.mainDish === "FERIADO") {
    return (
      <Card className="p-6 text-center">
        <h3 className="text-xl font-semibold text-gray-600">Feriado</h3>
        <p className="text-gray-500">Não há refeições disponíveis neste dia</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <Card className="overflow-hidden">
        <img
          src="/lovable-uploads/654aa248-b43a-4345-bef8-969069cc6be7.png"
          alt="Prato principal"
          className="w-full h-48 object-cover"
        />
        
        <div className="p-6">
          <div className="mb-6">
            <p className="text-[#8ab84d] font-medium mb-1">Prato Principal</p>
            <h3 className="text-2xl font-semibold mb-2">{meal.mainDish}</h3>
            {meal.mainDish !== "FERIADO" && (
              <p className="text-gray-600">
                Uma deliciosa refeição preparada com ingredientes selecionados.
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-[#8ab84d] font-medium mb-4">Acompanhamentos</h4>
              <div className="space-y-2">
                {[
                  { icon: "🍚", name: "Arroz" },
                  { icon: "🫘", name: "Feijão" },
                  { icon: "🍝", name: "Macarrão" },
                  { icon: "🥗", name: "Salada" },
                ].map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span>{item.icon}</span>
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[#8ab84d] font-medium mb-4">Bebida</h4>
              <div className="flex items-center gap-2">
                <span>🥤</span>
                <span>Suco de Maracujá</span>
              </div>
              
              <h4 className="text-[#8ab84d] font-medium mt-6 mb-4">Sobremesa</h4>
              <div className="flex items-center gap-2">
                <span>🍊</span>
                <span>Laranja</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default MealDetails;
