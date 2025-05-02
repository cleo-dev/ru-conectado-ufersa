
import { toast } from "sonner";

// Interface que representa as credenciais como na classe Java
interface LoginCredentials {
  username: string;
  password: string;
}

// Interface que representa a resposta do servidor Java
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

// Lista de usuários para teste
const usuariosValidos: Record<string, { senha: string; dados: UserData }> = {
  "admin": {
    senha: "admin",
    dados: {
      nomeCompleto: "Administrador do Sistema",
      matricula: "20230001",
      tipoDeVinculo: "TÉCNICO",
      situacaoDoVinculo: "ATIVO",
      urlFoto: "https://randomuser.me/api/portraits/men/1.jpg",
      codigoCarteira: "RU10001",
      saldo: 20,
      strQRCode: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAAEsCAMAAABOo35HAAAAA1BMVEUAAACnej3aAAAASElEQVR4nO3BMQEAAADCoPVPbQdvoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOA8XFAAFeol+kAAAAAElFTkSuQmCC",
      historicoTransacoes: []
    }
  },
  "aluno": {
    senha: "aluno",
    dados: {
      nomeCompleto: "Estudante de Teste",
      matricula: "202301234",
      tipoDeVinculo: "DISCENTE",
      situacaoDoVinculo: "ATIVO",
      urlFoto: "https://randomuser.me/api/portraits/lego/1.jpg",
      codigoCarteira: "RU32156",
      saldo: 10,
      strQRCode: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAAEsCAMAAABOo35HAAAAA1BMVEUAAACnej3aAAAASElEQVR4nO3BMQEAAADCoPVPbQdvoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOA8XFAAFeol+kAAAAAElFTkSuQmCC",
      historicoTransacoes: []
    }
  },
  "professor": {
    senha: "professor",
    dados: {
      nomeCompleto: "Professor Universitário",
      matricula: "20220099",
      tipoDeVinculo: "DOCENTE",
      situacaoDoVinculo: "ATIVO",
      urlFoto: "https://randomuser.me/api/portraits/men/32.jpg",
      codigoCarteira: "RU50089",
      saldo: 15,
      strQRCode: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAAEsCAMAAABOo35HAAAAA1BMVEUAAACnej3aAAAASElEQVR4nO3BMQEAAADCoPVPbQdvoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOA8XFAAFeol+kAAAAAElFTkSuQmCC",
      historicoTransacoes: []
    }
  }
};

/**
 * Esta função simula o comportamento da classe Login.java
 * Ela verifica as credenciais e retorna os dados do usuário se for válido
 */
export const simulateJavaLogin = async (credentials: LoginCredentials): Promise<UserData> => {
  // Simula o delay de rede de uma chamada real
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Verifica se as credenciais estão vazias (similar à validação no Java)
  if (!credentials.username || !credentials.password) {
    console.error("Credenciais vazias");
    throw new Error("Usuário ou senha não informados");
  }

  // Verifica se o usuário existe e a senha está correta
  const usuario = usuariosValidos[credentials.username];
  
  if (!usuario) {
    console.error("Usuário não encontrado");
    throw new Error("Usuário não cadastrado no sistema");
  }
  
  if (usuario.senha !== credentials.password) {
    console.error("Senha inválida");
    throw new Error("Senha incorreta");
  }

  // Retorna os dados do usuário (similar ao que aconteceria em Login.java)
  console.log("Login bem-sucedido para: " + credentials.username);
  return usuario.dados;
};

// Funções adicionais que simulam as outras funcionalidades da API Java
export const checkStatus = (): UserData | null => {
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
