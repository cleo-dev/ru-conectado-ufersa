
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { QrCode, Calendar, User } from 'lucide-react';

const BottomNav = () => {
  const [activeTab, setActiveTab] = useState('card');

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 p-2 z-10">
      <div className="flex justify-around items-center">
        <Link 
          to="/menu" 
          className={`flex flex-col items-center p-2 ${activeTab === 'menu' ? 'text-primary' : 'text-gray-500'}`}
          onClick={() => setActiveTab('menu')}
        >
          <Calendar size={24} />
          <span className="text-xs mt-1">Cardápio</span>
        </Link>
        
        <Link 
          to="/" 
          className={`flex flex-col items-center p-2 ${activeTab === 'card' ? 'text-primary' : 'text-gray-500'}`}
          onClick={() => setActiveTab('card')}
        >
          <QrCode size={24} />
          <span className="text-xs mt-1">Carteirinha</span>
        </Link>
        
        <Link 
          to="/profile" 
          className={`flex flex-col items-center p-2 ${activeTab === 'profile' ? 'text-primary' : 'text-gray-500'}`}
          onClick={() => setActiveTab('profile')}
        >
          <User size={24} />
          <span className="text-xs mt-1">Histórico</span>
        </Link>
      </div>
    </div>
  );
};

export default BottomNav;
