
import StudentCard from '@/components/StudentCard';
import { studentData } from '@/data/mockData';

const CardPage = () => {
  return (
    <div className="flex flex-col items-center max-w-sm mx-auto pb-20 pt-4">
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
