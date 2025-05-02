
import { http, HttpResponse } from 'msw'
import { setupWorker } from 'msw/browser'

// Importando as classes simuladas do Java
import { ColecaoRegex } from './javaClasses/ColecaoRegex';
import { Endpoints } from './javaClasses/Endpoints';
import { Login } from './javaClasses/Login';
import { ServicoHttp } from './javaClasses/ServicoHttp';

// Lista de usuários para teste - simulando o banco de dados
const usuariosValidos: Record<string, { senha: string; dados: any }> = {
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

// Adaptando a lógica de autenticação da classe Login.java
const handlers = [
  http.post('/api/auth/login', async ({ request }) => {
    const formData = await request.json();
    const { username, password } = formData as { username: string, password: string };

    // Simulando as verificações da classe Login.java
    if (!username || !password) {
      return new HttpResponse(
        JSON.stringify({ message: "Usuário ou senha não informados" }),
        {
          status: 400,
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
    }

    const usuario = usuariosValidos[username];
    
    if (!usuario) {
      return new HttpResponse(
        JSON.stringify({ message: "Usuário não cadastrado no sistema" }),
        {
          status: 401,
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
    }
    
    if (usuario.senha !== password) {
      return new HttpResponse(
        JSON.stringify({ message: "Senha incorreta" }),
        {
          status: 401,
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
    }

    // Login bem-sucedido
    return HttpResponse.json(usuario.dados, { status: 200 });
  }),
];

export const worker = setupWorker(...handlers);
