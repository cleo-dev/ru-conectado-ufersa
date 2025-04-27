
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Save, Eye, EyeOff } from "lucide-react";
import QRCode from "./QRCode";
import { useToast } from "@/components/ui/use-toast";

interface StudentCardProps {
  name: string;
  id: string;
  credits: {
    total: number;
    lunch: number;
    dinner: number;
  };
  photoUrl: string;
}

const StudentCard = ({ name, id, credits, photoUrl }: StudentCardProps) => {
  const { toast } = useToast();
  const [showCredits, setShowCredits] = useState(true);
  
  const handleSaveCard = () => {
    toast({
      title: "Carteirinha salva!",
      description: "Sua carteirinha foi salva com sucesso.",
      duration: 3000,
    });
  };

  const formatCredits = (value: number) => {
    return showCredits ? value.toString() : '***';
  };

  return (
    <div className="ru-card relative">
      <button 
        onClick={() => setShowCredits(!showCredits)}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
      >
        {showCredits ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>

      <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-4 border-primary">
        <img 
          src={photoUrl} 
          alt={`Foto de ${name}`} 
          className="w-full h-full object-cover"
        />
      </div>
      
      <h2 className="text-xl font-bold text-primary mb-1">{name}</h2>
      <p className="text-sm text-gray-500 mb-4">ID: {id}</p>
      
      <div className="my-4">
        <QRCode value={id} size={180} />
      </div>
      
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-primary/10 rounded-lg py-2 px-3 text-center">
          <p className="text-sm text-gray-600">Total</p>
          <p className="text-2xl font-bold text-primary">{formatCredits(credits.total)}</p>
          <p className="text-xs text-gray-600">refeições</p>
        </div>
        
        <div className="bg-primary/10 rounded-lg py-2 px-3 text-center">
          <p className="text-sm text-gray-600">Almoço</p>
          <p className="text-2xl font-bold text-primary">{formatCredits(credits.lunch)}</p>
          <p className="text-xs text-gray-600">refeições</p>
        </div>
        
        <div className="bg-primary/10 rounded-lg py-2 px-3 text-center">
          <p className="text-sm text-gray-600">Jantar</p>
          <p className="text-2xl font-bold text-primary">{formatCredits(credits.dinner)}</p>
          <p className="text-xs text-gray-600">refeições</p>
        </div>
      </div>
      
      <Button 
        onClick={handleSaveCard} 
        className="w-full flex items-center justify-center gap-2 bg-secondary hover:bg-secondary/90 text-black animate-fade-in"
      >
        <Save size={18} />
        Salvar Carteirinha
      </Button>
    </div>
  );
};

export default StudentCard;
