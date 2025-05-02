
import { toast } from "sonner";
import { simulateJavaLogin } from "./javaAPIProxy";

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
  try {
    // Chama nossa implementação que simula o comportamento da API Java
    const userData = await simulateJavaLogin(credentials);
    return userData;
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
