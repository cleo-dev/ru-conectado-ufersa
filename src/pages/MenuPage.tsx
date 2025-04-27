
import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockLunchMenu, mockDinnerMenu } from '@/data/mockData';
import DaySelector from '@/components/DaySelector';
import MealDetails from '@/components/MealDetails';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { CircleUser, Clock, Menu } from 'lucide-react';

const MenuPage = () => {
  const [mealType, setMealType] = useState<'lunch' | 'dinner'>('lunch');
  const [activeDay, setActiveDay] = useState<string>('Segunda-Feira');
  const [activeMenu, setActiveMenu] = useState(mockLunchMenu);
  const [dietType, setDietType] = useState<'regular' | 'vegetarian'>('regular');
  
  useEffect(() => {
    setActiveMenu(mealType === 'lunch' ? mockLunchMenu : mockDinnerMenu);
  }, [mealType]);
  
  const activeDayMenu = activeMenu.items.find(item => item.day === activeDay);
  
  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 bg-background border-b z-10">
        <div className="max-w-4xl mx-auto p-4">
          <div className="flex items-center gap-3 mb-6">
            <CircleUser className="w-10 h-10 text-primary animate-pulse" />
            <div className="text-left">
              <p className="text-muted-foreground text-sm">Bem vindo(a), João da Silva</p>
              <h1 className="text-lg font-medium text-primary">Matrícula: 20230001234</h1>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <Menu className="h-6 w-6 text-primary animate-fade-in" />
            
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-2 px-4 py-2 rounded-lg border hover:bg-accent/10 transition-colors">
                <Clock size={18} className="text-primary animate-spin-slow" />
                <span className="text-sm font-medium">{dietType === 'regular' ? 'Regular' : 'Vegetariano'}</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-44 bg-popover">
                <DropdownMenuItem onClick={() => setDietType('regular')}>
                  Regular
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDietType('vegetarian')}>
                  Vegetariano
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="pt-36 pb-24 px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <Tabs defaultValue="lunch" className="w-full" onValueChange={(v) => setMealType(v as 'lunch' | 'dinner')}>
            <TabsList className="grid w-full grid-cols-2 h-12">
              <TabsTrigger 
                value="lunch" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-lg"
              >
                Almoço
              </TabsTrigger>
              <TabsTrigger 
                value="dinner"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-lg"
              >
                Jantar
              </TabsTrigger>
            </TabsList>
          </Tabs>
          
          <DaySelector activeDay={activeDay} onDayChange={setActiveDay} />
          
          {activeDayMenu && (
            <div className="mt-6 animate-fade-in">
              <MealDetails meal={activeDayMenu} dietType={dietType} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default MenuPage;
