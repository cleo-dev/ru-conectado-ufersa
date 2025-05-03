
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

// Implementação de mock para desenvolvimento em ambiente local
export const loginWithMockData = async (credentials: LoginCredentials): Promise<UserData> => {
  // Simular uma pequena espera para parecer um login real
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Verificar credenciais (para testes apenas)
  if (credentials.username !== "demo" || credentials.password !== "demo") {
    throw new Error("Usuário e/ou senha inválidos");
  }
  
  // Dados simulados
  return {
    nomeCompleto: "Usuário de Demonstração",
    matricula: "20230001",
    tipoDeVinculo: "Estudante",
    situacaoDoVinculo: "Ativo",
    urlFoto: "https://i.pravatar.cc/150?img=3",
    codigoCarteira: "123456789",
    saldo: 10,
    strQRCode: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=123456789",
    historicoTransacoes: []
  };
};
