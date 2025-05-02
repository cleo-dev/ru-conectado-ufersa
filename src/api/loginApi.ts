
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
    const loginHandler = new Login();
    const result = await loginHandler.fazerLogin({
      usuario: credentials.username,
      senha: credentials.password,
    });
    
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
    throw error;
  }
};
