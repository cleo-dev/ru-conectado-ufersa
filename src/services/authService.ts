
import { toast } from "sonner";

interface LoginCredentials {
  username: string;
  password: string;
}

interface UserData {
  nomeCompleto: string;
  matricula: string;
  tipoDeVinculo: string;
  situacaoDoVinculo: string;
  urlFoto: string;
  codigoCarteira: string;
  saldo: number;
  strQRCode: string;
  historicoTransacoes: any[];
}

export const login = async (credentials: LoginCredentials): Promise<UserData> => {
  // In a real integration, we would call the Java API
  // This is a mock implementation to simulate the behavior
  
  // Call simulated API endpoint
  try {
    // In a production environment, we would make an actual API call to the Java backend
    // For now, we'll simulate the API response based on the Java backend's structure
    
    if (!credentials.username || !credentials.password) {
      throw new Error("Credenciais inválidas");
    }
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Success response with mock data
    // In real implementation, this would come from the Java API
    return {
      nomeCompleto: "Estudante de Teste",
      matricula: "202301234",
      tipoDeVinculo: "DISCENTE",
      situacaoDoVinculo: "ATIVO",
      urlFoto: "https://randomuser.me/api/portraits/lego/1.jpg", 
      codigoCarteira: "RU32156",
      saldo: 10,
      strQRCode: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAAEsCAMAAABOo35HAAAAA1BMVEUAAACnej3aAAAASElEQVR4nO3BMQEAAADCoPVPbQdvoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOA8XFAAFeol+kAAAAAElFTkSuQmCC",
      historicoTransacoes: []
    };
  } catch (error) {
    console.error("Login error:", error);
    throw new Error(error instanceof Error ? error.message : "Falha na autenticação");
  }
};

export const checkAuthStatus = (): UserData | null => {
  const storedUser = localStorage.getItem("user");
  if (!storedUser) return null;
  
  try {
    return JSON.parse(storedUser) as UserData;
  } catch (e) {
    localStorage.removeItem("user");
    return null;
  }
};

export const logout = () => {
  localStorage.removeItem("user");
  toast("Logout realizado com sucesso");
};
