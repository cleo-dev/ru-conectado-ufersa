
// Adaptação da classe ServicoHttp.java para TypeScript
import { proxyGet, proxyPost } from '@/api/proxyApi';

export class ServicoHttp {
    private static readonly headers = {
        'Accept-Encoding': 'identity',
        'Content-Type': 'application/x-www-form-urlencoded'
    };

    private cookieStore: string = '';

    public async fazerRequisicaoHttpGET(url: string, cookie?: string): Promise<Response | string> {
        try {
            console.log(`Fazendo requisição GET para: ${url}`);
            
            if (!cookie) {
                const response = await proxyGet(url, ServicoHttp.headers);
                // Extrair e armazenar cookies da resposta
                this.extractAndStoreCookies(response);
                return response;
            } else {
                // Usar cookie fornecido e mesclar com cookieStore existente
                const mergedCookie = this.mergeCookies(cookie);
                const response = await proxyGet(url, {
                    ...ServicoHttp.headers,
                    'Cookie': mergedCookie
                });
                
                // Extrair cookies da resposta
                this.extractAndStoreCookies(response);
                
                return await response.text();
            }
        } catch (error) {
            console.error("Erro na requisição GET:", error);
            throw new Error("Erro de conectividade com o servidor SIGAA. Verifique sua conexão ou tente o modo de demonstração.");
        }
    }

    public async fazerRequisicaoHttpPOST(url: string, postBody: string, cookie: string): Promise<string> {
        try {
            console.log(`Fazendo requisição POST para: ${url} com cookie: ${cookie.substring(0, 20)}...`);
            
            // Usar cookie fornecido e mesclar com cookieStore existente
            const mergedCookie = this.mergeCookies(cookie);
            
            const response = await proxyPost(url, postBody, {
                ...ServicoHttp.headers,
                'Cookie': mergedCookie
            });
            
            // Extrair cookies da resposta
            this.extractAndStoreCookies(response);
            
            return await response.text();
        } catch (error) {
            console.error("Erro na requisição POST:", error);
            throw new Error("Erro de conectividade com o servidor SIGAA. Verifique sua conexão ou tente o modo de demonstração.");
        }
    }

    // Método para extrair e armazenar cookies da resposta
    private extractAndStoreCookies(response: Response): void {
        const setCookieHeader = response.headers.get('Set-Cookie');
        if (setCookieHeader) {
            // Apenas para logging
            console.log("Set-Cookie encontrado:", setCookieHeader.substring(0, 50) + "...");
            
            // Armazena cookies para uso futuro
            this.storeCookie(setCookieHeader);
        } else {
            // Tenta gerar um cookie simulado se não houver
            if (!this.cookieStore) {
                console.warn("Set-Cookie ausente, usando cookie simulado para testes");
                this.cookieStore = `JSESSIONID=mock-session-${Date.now()}; Path=/sipac;`;
            }
        }
    }
    
    // Método para armazenar cookies
    private storeCookie(cookieStr: string): void {
        // Armazena cookie para uso futuro
        this.cookieStore = cookieStr;
    }
    
    // Método para mesclar cookies
    private mergeCookies(cookie: string): string {
        if (!this.cookieStore) return cookie;
        if (!cookie) return this.cookieStore;
        
        // Mescla cookies disponíveis
        return `${cookie}; ${this.cookieStore}`;
    }

    public static shutdown(): void {
        // Método para compatibilidade com a API Java
        console.log("ServicoHttp shutdown");
    }
}
