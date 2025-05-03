
// Adaptação da classe ServicoHttp.java para TypeScript
import { proxyGet, proxyPost } from '@/api/proxyApi';

export class ServicoHttp {
    private static readonly headers = {
        'Accept-Encoding': 'identity',
        'Content-Type': 'application/x-www-form-urlencoded'
    };

    public async fazerRequisicaoHttpGET(url: string, cookie?: string): Promise<Response | string> {
        try {
            if (!cookie) {
                return await proxyGet(url, ServicoHttp.headers);
            } else {
                const response = await proxyGet(url, {
                    ...ServicoHttp.headers,
                    'Cookie': cookie
                });
                
                return await response.text();
            }
        } catch (error) {
            console.error("Erro na requisição GET:", error);
            throw new Error("Erro de conectividade com o servidor SIGAA. Verifique sua conexão.");
        }
    }

    public async fazerRequisicaoHttpPOST(url: string, postBody: string, cookie: string): Promise<string> {
        try {
            const response = await proxyPost(url, postBody, {
                ...ServicoHttp.headers,
                'Cookie': cookie
            });
            
            return await response.text();
        } catch (error) {
            console.error("Erro na requisição POST:", error);
            throw new Error("Erro de conectividade com o servidor SIGAA. Verifique sua conexão.");
        }
    }

    public static shutdown(): void {
        // Método para compatibilidade com a API Java
        console.log("ServicoHttp shutdown");
    }
}
