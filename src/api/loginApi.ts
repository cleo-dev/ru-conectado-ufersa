
import { Login } from '../mocks/javaClasses/Login';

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

export const loginRealUser = async (credentials: LoginCredentials): Promise<UserData> => {
  try {
    console.log("Iniciando processo de login real para usuário:", credentials.username);
    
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
    
    // Tratamento de erros específicos
    if (error instanceof Error) {
      // Repassar mensagens de erro amigáveis
      if (error.message.includes("Usuário e/ou senha inválidos")) {
        throw new Error("Usuário e/ou senha inválidos");
      } else if (error.message.includes("não possui um cartão")) {
        throw new Error("Você não possui um cartão do restaurante");
      } else if (error.message.includes("conectividade")) {
        throw new Error("Erro de conectividade com o servidor. Verifique sua conexão.");
      } else if (error.message.includes("extrair dados")) {
        throw new Error("Erro ao extrair dados do perfil. O formato da página pode ter mudado.");
      }
    }
    
    throw error;
  }
};

// Mantendo isso apenas para compatibilidade com o código existente
export const loginWithMockData = async (): Promise<never> => {
  throw new Error("Modo de demonstração desativado. Use suas credenciais reais do SIGAA/SIPAC.");
};
