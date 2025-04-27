
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import QRCode from "./QRCode";
import { useToast } from "@/components/ui/use-toast";

interface StudentCardProps {
  name: string;
  id: string;
  credits: number;
  photoUrl: string;
}

const StudentCard = ({ name, id, credits, photoUrl }: StudentCardProps) => {
  const { toast } = useToast();
  
  const handleSaveCard = () => {
    // In a real app, this would generate a PDF or image
    toast({
      title: "Carteirinha salva!",
      description: "Sua carteirinha foi salva com sucesso.",
      duration: 3000,
    });
  };

  return (
    <div className="ru-card">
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
      
      <div className="bg-primary/10 rounded-lg py-2 px-4 text-center mb-4">
        <p className="text-sm text-gray-600">Você tem</p>
        <p className="text-3xl font-bold text-primary">{credits}</p>
        <p className="text-sm text-gray-600">refeições restantes</p>
      </div>
      
      <Button 
        onClick={handleSaveCard} 
        className="w-full flex items-center justify-center gap-2 bg-secondary hover:bg-secondary/90 text-black"
      >
        <Save size={18} />
        Salvar Carteirinha
      </Button>
    </div>
  );
};

export default StudentCard;
