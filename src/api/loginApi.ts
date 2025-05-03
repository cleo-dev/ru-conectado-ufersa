
import { Login } from '../mocks/javaClasses/Login';
import { Endpoints } from '../mocks/javaClasses/Endpoints';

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
export const loginRealUser = async (credentials: LoginCredentials): Promise<UserData> => {
  try {
    console.log("Iniciando processo de login real para usuário:", credentials.username);
    
    // Verifica se as credenciais foram fornecidas
    if (!credentials.username || !credentials.password) {
      throw new Error("Nome de usuário e senha são obrigatórios");
    }
    
    const loginHandler = new Login();
    const result = await loginHandler.fazerLogin({
      usuario: credentials.username,
      senha: credentials.password,
    });
    
    console.log("Login bem-sucedido para:", result.nomeCompleto);
    
    // Se chegou aqui, o login foi bem-sucedido
    return {
      nomeCompleto: result.nomeCompleto,
      matricula: result.matricula,
      tipoDeVinculo: result.tipoDeVinculo,
      situacaoDoVinculo: result.situacaoDoVinculo,
      urlFoto: result.urlFoto,
      codigoCarteira: result.codigoCarteira,
      saldo: result.saldo,
      strQRCode: result.strQRCode,
      historicoTransacoes: result.historicoTransacoes
    };
  } catch (error) {
    console.error("Erro no login real:", error);
    
    // Verificar se estamos no modo de demonstração
    if (Endpoints.USE_MOCKS && credentials.username === "demo" && credentials.password === "demo") {
      console.log("Redirecionando para modo de demonstração");
      return loginWithMockData();
    }
    
    // Tratamento de erros específicos
    if (error instanceof Error) {
      // Repassar mensagens de erro amigáveis
      if (error.message.includes("Usuário e/ou senha inválidos")) {
        throw new Error("Usuário e/ou senha inválidos");
      } else if (error.message.includes("não possui um cartão")) {
        throw new Error("Você não possui um cartão do restaurante");
      } else if (error.message.includes("conectividade")) {
        throw new Error("Erro de conectividade com o servidor. Verifique sua conexão ou tente usando as credenciais de demonstração (demo/demo)");
      } else if (error.message.includes("extrair dados")) {
        throw new Error("Erro ao extrair dados do perfil. O formato da página pode ter mudado.");
      }
    }
    
    throw error;
  }
};

// Dados de demonstração para testes
export const loginWithMockData = async (): Promise<UserData> => {
  console.log("Usando dados de demonstração para login");
  
  return {
    nomeCompleto: "Usuário de Demonstração",
    matricula: "20230001",
    tipoDeVinculo: "DISCENTE",
    situacaoDoVinculo: "ATIVO",
    urlFoto: "https://randomuser.me/api/portraits/lego/1.jpg",
    codigoCarteira: "RU32156",
    saldo: 10,
    strQRCode: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=DEMO-USER-20230001",
    historicoTransacoes: []
  };
};
