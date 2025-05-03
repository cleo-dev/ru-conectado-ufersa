
// Adaptação da classe ServicoHttp.java para TypeScript
export class ServicoHttp {
    private static readonly headers = {
        'Accept-Encoding': 'identity',
        'Content-Type': 'application/x-www-form-urlencoded'
    };

    public async fazerRequisicaoHttpGET(url: string, cookie?: string): Promise<Response | string> {
        try {
            // Usar uma proxy para evitar problemas de CORS
            const proxyUrl = `/api/proxy?url=${encodeURIComponent(url)}`;
            
            if (!cookie) {
                return fetch(proxyUrl, {
                    headers: ServicoHttp.headers
                });
            } else {
                const response = await fetch(proxyUrl, {
                    headers: {
                        ...ServicoHttp.headers,
                        'Cookie': cookie
                    }
                });
                return await response.text();
            }
        } catch (error) {
            console.error("Erro na requisição GET:", error);
            throw new Error("Erro de conectividade");
        }
    }

    public async fazerRequisicaoHttpPOST(url: string, postBody: string, cookie: string): Promise<string> {
        try {
            // Usar uma proxy para evitar problemas de CORS
            const proxyUrl = `/api/proxy?url=${encodeURIComponent(url)}`;
            
            const response = await fetch(proxyUrl, {
                method: 'POST',
                headers: {
                    ...ServicoHttp.headers,
                    'Cookie': cookie
                },
                body: postBody
            });
            return await response.text();
        } catch (error) {
            console.error("Erro na requisição POST:", error);
            throw new Error("Erro de conectividade");
        }
    }

    public static shutdown(): void {
        // Método para compatibilidade com a API Java
        console.log("ServicoHttp shutdown");
    }
}
