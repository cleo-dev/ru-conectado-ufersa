
import { format, addDays, startOfWeek } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Calendar } from 'lucide-react';

interface DaySelectorProps {
  activeDay: string;
  onDayChange: (day: string) => void;
}

const DaySelector = ({ activeDay, onDayChange }: DaySelectorProps) => {
  const startDate = startOfWeek(new Date(), { weekStartsOn: 1 }); // Start from Monday
  const days = Array.from({ length: 5 }).map((_, index) => {
    const date = addDays(startDate, index);
    return {
      fullName: `${format(date, 'EEEE', { locale: ptBR })}`,
      display: format(date, 'd MMM', { locale: ptBR }),
      date: date
    };
  });
  
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      {days.map((day) => (
        <button
          key={day.fullName}
          onClick={() => onDayChange(`${day.fullName}-Feira`)}
          className={`px-6 py-3 rounded-xl transition-all duration-300 flex flex-col items-center min-w-[120px] group
            ${activeDay === `${day.fullName}-Feira`
              ? 'bg-primary text-primary-foreground shadow-lg scale-105'
              : 'bg-card text-card-foreground border hover:border-primary'
            }`}
        >
          <Calendar className={`h-4 w-4 mb-1 transition-transform group-hover:rotate-12 ${
            activeDay === `${day.fullName}-Feira` ? 'text-primary-foreground' : 'text-primary'
          }`} />
          <span className="text-sm font-medium">{day.fullName}</span>
          <span className="text-xs opacity-75">{day.display}</span>
        </button>
      ))}
    </div>
  );
};

export default DaySelector;
