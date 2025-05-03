
import { toast } from "sonner";
import { loginRealUser, loginWithMockData } from "../api/loginApi";
import { Endpoints } from "../mocks/javaClasses/Endpoints";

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

/**
 * Faz a autenticação do usuário usando a API Java existente
 */
export const login = async (credentials: LoginCredentials): Promise<UserData> => {
  try {
    console.log("Tentando autenticar com credenciais fornecidas");
    
    let userData;
    
    // Define se usamos autenticação real ou mock
    if (Endpoints.USE_MOCKS) {
      // Para desenvolvimento local - usar credenciais demo/demo para testar
      userData = await loginWithMockData(credentials);
    } else {
      // Usa o loginRealUser para autenticar diretamente no SIPAC/SIGAA
      userData = await loginRealUser(credentials);
    }
    
    // Armazena os dados do usuário no localStorage para persistência de sessão
    localStorage.setItem("user", JSON.stringify(userData));
    
    console.log("Login bem-sucedido para:", userData.nomeCompleto);
    return userData;
  } catch (error) {
    console.error("Login error:", error);
    // Usa os mesmos padrões de erro que a classe Java Login.java utilizaria
    if (error instanceof Error) {
      if (error.message.includes("Usuário e/ou senha inválidos")) {
        throw new Error("Usuário ou senha inválidos");
      } else if (error.message.includes("não possui um cartão do restaurante")) {
        throw new Error("Você não possui um cartão do restaurante");
      } else if (error.message.includes("conectividade")) {
        throw new Error("Erro de conectividade com o servidor. Verifique sua conexão.");
      }
    }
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
