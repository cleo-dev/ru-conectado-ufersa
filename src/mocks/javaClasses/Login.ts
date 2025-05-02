
// Adaptação da classe Login.java para TypeScript
import { ColecaoRegex } from './ColecaoRegex';
import { Endpoints } from './Endpoints';
import { ServicoHttp } from './ServicoHttp';

interface Credenciais {
    usuario: string;
    senha: string;
}

export class Login {
    private servicoHttp = new ServicoHttp();

    /**
     * Executa o fluxo de login adaptado da classe Login.java
     */
    public async fazerLogin(credenciais: Credenciais) {
        try {
            // 1) Obter cookie de sessão 
            const cookie = await this.obterCookie();
            
            // 2) Autenticar usuário
            await this.autenticarUsuario(credenciais, cookie);
            
            // 3) Carregar dados (simplificado para o mock)
            // Aqui utilizaríamos os métodos para obter as páginas de saldo e perfil
            
            // Para fins desta implementação, retornaremos dados simulados
            return {
                sucesso: true,
                mensagem: "Login realizado com sucesso"
            };
        } catch (erro) {
            throw erro;
        }
    }

    /**
     * Método adaptado para obter cookie de sessão
     */
    private async obterCookie(): Promise<string> {
        try {
            const response = await this.servicoHttp.fazerRequisicaoHttpGET(Endpoints.PAGINA_INICIAL_SIPAC);
            
            // Verificamos se a resposta é uma instância de Response antes de acessar headers
            if (!(response instanceof Response)) {
                throw new Error("Resposta inesperada ao obter cookie");
            }
            
            const cookies = response.headers.get('Set-Cookie');
            if (!cookies) {
                throw new Error("Header Set-Cookie ausente");
            }
            return cookies.substring(0, cookies.indexOf(';'));
        } catch (e) {
            throw new Error("Erro de conectividade");
        }
    }

    /**
     * Método adaptado para autenticar usuário
     */
    private async autenticarUsuario(credenciais: Credenciais, cookie: string): Promise<void> {
        try {
            const body = await this.servicoHttp.fazerRequisicaoHttpPOST(
                Endpoints.LOGON_SIPAC + cookie.toLowerCase(),
                `width=1920&height=1080&login=${credenciais.usuario}&senha=${credenciais.senha}`,
                cookie
            );
            
            // Validação de erro de login usando regex
            const errorMatch = new RegExp(ColecaoRegex.USUARIO_SENHA_INVALIDO).exec(body);
            if (errorMatch) {
                throw new Error("Usuário e/ou senha inválidos");
            }
        } catch (e) {
            if (e instanceof Error) {
                throw e;  // Repassa o erro se já for uma instância de Error
            }
            throw new Error("Erro de conectividade");
        }
    }
}
