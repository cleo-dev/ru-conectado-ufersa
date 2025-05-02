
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

/**
 * Faz a autenticação do usuário usando a API Java existente
 */
export const login = async (credentials: LoginCredentials): Promise<UserData> => {
  try {
    // Em um ambiente real, este seria um endpoint real da API Java
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Falha na autenticação");
    }

    const userData = await response.json();
    
    // Armazena os dados do usuário no localStorage para persistência de sessão
    localStorage.setItem("user", JSON.stringify(userData));
    
    return userData;
  } catch (error) {
    console.error("Login error:", error);
    // Usa os mesmos padrões de erro que a classe Java Login.java utilizaria
    if (error instanceof Error) {
      if (error.message.includes("Usuário e/ou senha inválidos")) {
        throw new Error("Usuário ou senha inválidos");
      } else if (error.message.includes("Você não possui um cartão do restaurante")) {
        throw new Error("Você não possui um cartão do restaurante");
      } else if (error.message.includes("conectividade")) {
        throw new Error("Erro de conectividade com o servidor");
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
