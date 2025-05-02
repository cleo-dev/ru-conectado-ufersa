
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
            
            // 3) Carregar dados (páginas de saldo e perfil)
            const paginaSaldo = await this.obterPaginaSaldoCartaoRU(cookie);
            const paginaPerfil = await this.obterPaginaPerfilUsuario(cookie);
            
            // 4) Extrair informações das páginas
            const nomeCompleto = this.extrairCampo(ColecaoRegex.NOME_COMPLETO, paginaSaldo, "NOME COMPLETO");
            const matricula = this.extrairCampo(ColecaoRegex.MATRICULA, paginaPerfil, "MATRÍCULA").replace(" ", "");
            const tipoVinculo = this.extrairCampo(ColecaoRegex.TIPO_DE_VINCULO, paginaSaldo, "TIPO DE VÍNCULO");
            const situacao = this.extrairCampo(ColecaoRegex.SITUACAO, paginaSaldo, "SITUAÇÃO DO VÍNCULO");
            const codigoCarteira = this.extrairCampo(ColecaoRegex.CODIGO, paginaSaldo, "CÓDIGO DA CARTEIRA");
            const saldoStr = this.extrairCampo(ColecaoRegex.SALDO, paginaSaldo, "SALDO");
            const saldo = parseInt(saldoStr, 10);
            const strQRCode = this.extrairCampo(ColecaoRegex.STRING_QRCODE, paginaSaldo, "QRCODE");
            const urlFoto = this.extrairCampo(ColecaoRegex.FOTO_DE_PERFIL, paginaPerfil, "URL DA FOTO");
            
            // 5) Retornar dados do usuário
            return {
                sucesso: true,
                nomeCompleto,
                matricula,
                tipoDeVinculo: tipoVinculo,
                situacaoDoVinculo: situacao,
                urlFoto,
                codigoCarteira,
                saldo,
                strQRCode,
                historicoTransacoes: []
            };
        } catch (erro) {
            throw erro;
        }
    }

    /**
     * Extrai um campo do HTML usando regex
     */
    private extrairCampo(regex: string, html: string, nomeCampo: string): string {
        const regex_obj = new RegExp(regex);
        const match = regex_obj.exec(html);
        if (!match || !match[1]) {
            throw new Error(`Campo ${nomeCampo} não encontrado na página!`);
        }
        return match[1].trim();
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
            const regex = new RegExp(ColecaoRegex.USUARIO_SENHA_INVALIDO);
            const errorMatch = regex.exec(body);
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

    /**
     * Método para obter página de saldo do cartão RU
     */
    private async obterPaginaSaldoCartaoRU(cookie: string): Promise<string> {
        try {
            const body = await this.servicoHttp.fazerRequisicaoHttpPOST(
                Endpoints.SALDO_RU_SIPAC,
                "formmenuadm=formmenuadm&jscook_action=" +
                "formmenuadm_menuaaluno_menu%3AA%5D%23%7BsaldoCartao.iniciar%7D" +
                "&javax.faces.ViewState=j_id1",
                cookie
            );
            
            const regex = new RegExp(ColecaoRegex.USUARIO_SEM_CADASTRO_RU);
            const errorMatch = regex.exec(body);
            if (errorMatch) {
                throw new Error("Você não possui um cartão do restaurante");
            }
            return body;
        } catch (e) {
            if (e instanceof Error) {
                throw e;
            }
            throw new Error("Erro de conectividade");
        }
    }

    /**
     * Método para obter página de perfil do usuário
     */
    private async obterPaginaPerfilUsuario(cookie: string): Promise<string> {
        try {
            return await this.servicoHttp.fazerRequisicaoHttpGET(
                Endpoints.PORTAL_DO_ALUNO_SIPAC, cookie) as string;
        } catch (e) {
            throw new Error("Erro de conectividade");
        }
    }
}
