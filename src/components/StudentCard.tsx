
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Save, Eye, EyeOff, UserRound } from "lucide-react";
import QRCode from "./QRCode";
import { useToast } from "@/components/ui/use-toast";

interface StudentCardProps {
  nome: string;
  matricula: string;
  tipoVinculo: string;
  saldo: number;
  strQRCode: string;
}

const StudentCard = ({ nome, matricula, tipoVinculo, saldo, strQRCode }: StudentCardProps) => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [showCredits, setShowCredits] = useState(true);
  
  const handleViewProfile = () => {
    navigate("/profile");
  };
  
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
        aria-label={showCredits ? "Ocultar saldo" : "Mostrar saldo"}
      >
        {showCredits ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>

      <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-4 border-primary">
        <img 
          src="https://randomuser.me/api/portraits/lego/1.jpg" 
          alt={`Foto de ${nome}`} 
          className="w-full h-full object-cover"
        />
      </div>
      
      <h2 className="text-xl font-bold text-primary mb-1">{nome}</h2>
      <p className="text-sm text-gray-500 mb-4">Matrícula: {matricula}</p>
      
      <div className="my-4">
        <QRCode value={strQRCode} size={180} />
      </div>
      
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-primary/10 rounded-lg py-2 px-3 text-center">
          <p className="text-sm text-gray-600">Total</p>
          <p className="text-2xl font-bold text-primary">{formatCredits(saldo)}</p>
          <p className="text-xs text-gray-600">refeições</p>
        </div>
        
        <div className="bg-primary/10 rounded-lg py-2 px-3 text-center">
          <p className="text-sm text-gray-600">Almoço</p>
          <p className="text-2xl font-bold text-primary">-</p>
          <p className="text-xs text-gray-600">refeições</p>
        </div>
        
        <div className="bg-primary/10 rounded-lg py-2 px-3 text-center">
          <p className="text-sm text-gray-600">Jantar</p>
          <p className="text-2xl font-bold text-primary">-</p>
          <p className="text-xs text-gray-600">refeições</p>
        </div>
      </div>
      
      <div className="flex flex-col gap-2 w-full">
        <Button 
          onClick={handleSaveCard} 
          className="w-full flex items-center justify-center gap-2 bg-secondary hover:bg-secondary/90 text-black"
        >
          <Save size={18} />
          Salvar Carteirinha
        </Button>
        
        <Button 
          onClick={handleViewProfile} 
          variant="outline" 
          className="w-full flex items-center justify-center gap-2"
        >
          <UserRound size={18} />
          Ver Perfil
        </Button>
      </div>
    </div>
  );
};

export default StudentCard;
