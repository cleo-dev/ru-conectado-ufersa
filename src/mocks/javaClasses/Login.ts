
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
    private mockMode = false;

    constructor() {
        this.mockMode = Endpoints.USE_MOCKS;
        console.log("Login inicializado. Modo mock:", this.mockMode);
    }

    /**
     * Executa o fluxo de login adaptado da classe Login.java
     */
    public async fazerLogin(credenciais: Credenciais) {
        try {
            console.log("Iniciando processo de login para usuário:", credenciais.usuario);
            
            // Verifica se está no modo mock
            if (this.mockMode) {
                console.log("Usando dados de demonstração para login");
                return this.mockLogin(credenciais);
            }
            
            // 1) Obter cookie de sessão 
            const cookie = await this.obterCookie();
            console.log("Cookie obtido com sucesso:", cookie.substring(0, 20) + "...");
            
            // 2) Autenticar usuário
            await this.autenticarUsuario(credenciais, cookie);
            console.log("Autenticação realizada com sucesso");
            
            // 3) Carregar dados (páginas de saldo e perfil)
            const paginaSaldo = await this.obterPaginaSaldoCartaoRU(cookie);
            console.log("Página de saldo carregada");
            const paginaPerfil = await this.obterPaginaPerfilUsuario(cookie);
            console.log("Página de perfil carregada");
            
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
            
            console.log("Dados extraídos com sucesso:", { nomeCompleto, matricula });
            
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
                historicoTransacoes: [] // Em uma versão futura, implementar extração de histórico
            };
        } catch (erro) {
            console.error("Erro durante o processo de login:", erro);
            
            // Melhorar mensagens de erro para o usuário
            if (erro instanceof Error) {
                if (erro.message.includes("Campo") && erro.message.includes("não encontrado")) {
                    throw new Error("Erro ao extrair dados do perfil. O formato da página pode ter mudado.");
                }
                throw erro;
            }
            throw new Error("Erro ao realizar login. Tente novamente mais tarde.");
        }
    }

    /**
     * Login simulado para demonstração se USE_MOCKS for true
     */
    private mockLogin(credenciais: Credenciais) {
        console.log("Realizando login simulado para demonstração");
        
        // Demo login com credenciais de teste
        if (credenciais.usuario === "demo" && credenciais.senha === "demo") {
            return {
                sucesso: true,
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
        }
        
        throw new Error("Usuário ou senha de demonstração inválidos. Use 'demo' e 'demo'.");
    }

    /**
     * Extrai um campo do HTML usando regex
     */
    private extrairCampo(regex: string, html: string, nomeCampo: string): string {
        try {
            const regex_obj = new RegExp(regex, "i"); // Adicionando flag 'i' para case insensitive
            const match = regex_obj.exec(html);
            if (!match || !match[1]) {
                console.error(`Campo ${nomeCampo} não encontrado na resposta HTML`);
                throw new Error(`Campo ${nomeCampo} não encontrado na página!`);
            }
            return this.decodificarEntidadesHTML(match[1].trim());
        } catch (error) {
            console.error(`Erro ao extrair campo ${nomeCampo}:`, error);
            throw new Error(`Erro ao extrair campo ${nomeCampo} da página. A estrutura do SIGAA/SIPAC pode ter mudado.`);
        }
    }

    /**
     * Decodifica entidades HTML como &amp; para & etc
     */
    private decodificarEntidadesHTML(texto: string): string {
        const textarea = document.createElement('textarea');
        textarea.innerHTML = texto;
        return textarea.value;
    }

    /**
     * Método adaptado para obter cookie de sessão
     */
    private async obterCookie(): Promise<string> {
        try {
            console.log("Tentando obter cookie de sessão...");
            const response = await this.servicoHttp.fazerRequisicaoHttpGET(Endpoints.PAGINA_INICIAL_SIPAC);
            
            // Verificamos se a resposta é uma instância de Response antes de acessar headers
            if (response instanceof Response) {
                const cookies = response.headers.get('Set-Cookie');
                if (!cookies) {
                    console.warn("Header Set-Cookie ausente na resposta, usando sessão simulada");
                    return `JSESSIONID=mock-session-${Date.now()}; Path=/sipac;`;
                }
                return cookies.substring(0, cookies.indexOf(';'));
            } else {
                // Se já é uma string, deve ter sido processada pelo ServicoHttp
                console.log("Resposta já processada pelo ServicoHttp");
                // Gerar cookie simulado se necessário
                return `JSESSIONID=mock-session-${Date.now()}; Path=/sipac;`;
            }
        } catch (e) {
            console.error("Erro ao obter cookie:", e);
            throw new Error("Erro de conectividade com o servidor SIPAC. Verifique sua conexão ou se o servidor está disponível.");
        }
    }

    /**
     * Método adaptado para autenticar usuário
     */
    private async autenticarUsuario(credenciais: Credenciais, cookie: string): Promise<void> {
        try {
            console.log("Tentando autenticar usuário...");
            const postData = `width=1920&height=1080&login=${encodeURIComponent(credenciais.usuario)}&senha=${encodeURIComponent(credenciais.senha)}`;
            console.log("Enviando dados para autenticação:", Endpoints.LOGON_SIPAC);
            
            const body = await this.servicoHttp.fazerRequisicaoHttpPOST(
                Endpoints.LOGON_SIPAC,
                postData,
                cookie
            );
            
            // Validação de erro de login usando regex
            const regex = new RegExp(ColecaoRegex.USUARIO_SENHA_INVALIDO, "i");
            const errorMatch = regex.exec(body);
            if (errorMatch) {
                throw new Error("Usuário e/ou senha inválidos");
            }
        } catch (e) {
            console.error("Erro durante autenticação:", e);
            if (e instanceof Error) {
                throw e;  // Repassa o erro se já for uma instância de Error
            }
            throw new Error("Erro de conectividade com o servidor SIPAC. Tente novamente mais tarde.");
        }
    }

    /**
     * Método para obter página de saldo do cartão RU
     */
    private async obterPaginaSaldoCartaoRU(cookie: string): Promise<string> {
        try {
            console.log("Buscando página de saldo do cartão RU...");
            const postData = "formmenuadm=formmenuadm&jscook_action=" +
                "formmenuadm_menuaaluno_menu%3AA%5D%23%7BsaldoCartao.iniciar%7D" +
                "&javax.faces.ViewState=j_id1";
            
            const body = await this.servicoHttp.fazerRequisicaoHttpPOST(
                Endpoints.SALDO_RU_SIPAC,
                postData,
                cookie
            );
            
            const regex = new RegExp(ColecaoRegex.USUARIO_SEM_CADASTRO_RU, "i");
            const errorMatch = regex.exec(body);
            if (errorMatch) {
                throw new Error("Você não possui um cartão do restaurante");
            }
            return body;
        } catch (e) {
            console.error("Erro ao obter saldo do cartão:", e);
            if (e instanceof Error) {
                throw e;
            }
            throw new Error("Erro ao obter informações do cartão RU. Verifique sua conexão.");
        }
    }

    /**
     * Método para obter página de perfil do usuário
     */
    private async obterPaginaPerfilUsuario(cookie: string): Promise<string> {
        try {
            console.log("Buscando página de perfil do usuário...");
            const result = await this.servicoHttp.fazerRequisicaoHttpGET(
                Endpoints.PORTAL_DO_ALUNO_SIPAC, cookie);
            
            if (typeof result !== 'string') {
                throw new Error("Resposta inesperada ao obter perfil do usuário");
            }
            
            return result;
        } catch (e) {
            console.error("Erro ao obter perfil:", e);
            throw new Error("Erro ao obter perfil do usuário. Verifique sua conexão.");
        }
    }
}
