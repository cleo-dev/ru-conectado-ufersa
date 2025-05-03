
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, LogIn } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import QRCode from "@/components/QRCode";

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleBackToCard = () => {
    navigate("/");
  };
  
  return (
    <div className="container max-w-md mx-auto p-4 animate-fade-in">
      <Button 
        onClick={handleBackToCard} 
        variant="ghost" 
        className="mb-4 pl-0 flex items-center gap-1"
      >
        <ArrowLeft size={16} />
        Voltar à carteirinha
      </Button>
      
      <div className="text-center mb-6 pt-2">
        <h1 className="text-2xl font-bold text-primary">Perfil do Usuário</h1>
      </div>
      
      <div className="ru-card mb-6">
        <div className="flex items-center justify-center mb-6">
          <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-primary">
            <img 
              src={user?.urlFoto || "https://randomuser.me/api/portraits/lego/1.jpg"} 
              alt="Foto de perfil" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <div className="w-full space-y-5">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-center">{user?.nomeCompleto || "Nome do Usuário"}</h2>
            <div className="text-sm text-gray-500 text-center">{user?.tipoDeVinculo || "Tipo de Vínculo"}</div>
          </div>
          
          <Separator />
          
          <div className="grid gap-4">
            <div className="border rounded-lg p-3">
              <div className="text-xs text-gray-500">Matrícula</div>
              <div className="font-medium">{user?.matricula || "N/A"}</div>
            </div>
            
            <div className="border rounded-lg p-3">
              <div className="text-xs text-gray-500">Situação</div>
              <div className="font-medium">{user?.situacaoDoVinculo || "N/A"}</div>
            </div>
            
            <div className="border rounded-lg p-3">
              <div className="text-xs text-gray-500">Código da Carteira</div>
              <div className="font-medium">{user?.codigoCarteira || "N/A"}</div>
            </div>

            <div className="border rounded-lg p-3">
              <div className="text-xs text-gray-500">QR Code</div>
              <div className="flex justify-center mt-2">
                {user?.strQRCode ? (
                  <QRCode value={user.strQRCode} size={120} />
                ) : (
                  <div className="text-gray-400">QR Code não disponível</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Button 
        onClick={handleLogout}
        className="w-full gap-2"
        variant="outline"
      >
        Sair <LogIn className="h-4 w-4 rotate-180" />
      </Button>
    </div>
  );
};

export default ProfilePage;
