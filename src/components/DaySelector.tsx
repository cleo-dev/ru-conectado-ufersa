
interface DaySelectorProps {
  activeDay: string;
  onDayChange: (day: string) => void;
}

const DaySelector = ({ activeDay, onDayChange }: DaySelectorProps) => {
  const days = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'];
  
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      {days.map((day) => (
        <button
          key={day}
          onClick={() => onDayChange(`${day}-Feira`)}
          className={`px-6 py-2 rounded-full transition-all duration-300 whitespace-nowrap
            ${activeDay === `${day}-Feira`
              ? 'bg-[#8ab84d] text-white shadow-lg scale-105'
              : 'bg-white text-gray-700 border hover:border-[#8ab84d]'
            }`}
        >
          {day}
        </button>
      ))}
    </div>
  );
};

export default DaySelector;
