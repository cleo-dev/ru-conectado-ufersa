
import { useState } from "react";
import StudentCard from "@/components/StudentCard";
import { useAuth } from "@/context/AuthContext";

const CardPage = () => {
  const { user } = useAuth();
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="container max-w-md mx-auto p-4 animate-fade-in">
      <div className="text-center mb-6 pt-6">
        <h1 className="text-2xl font-bold text-primary">Bem-vindo, {user?.nomeCompleto.split(" ")[0] || "Usuário"}!</h1>
        <p className="text-muted-foreground">Matrícula: {user?.matricula || "N/A"}</p>
      </div>

      <StudentCard 
        key={refreshKey} 
        nome={user?.nomeCompleto || "Nome do Usuário"} 
        matricula={user?.matricula || "000000000"} 
        tipoVinculo={user?.tipoDeVinculo || "DISCENTE"} 
        saldo={user?.saldo || 0} 
        strQRCode={user?.strQRCode || ""} 
      />
    </div>
  );
};

export default CardPage;
