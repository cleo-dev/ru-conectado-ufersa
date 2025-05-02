
// Adaptação da classe ServicoHttp.java para TypeScript
export class ServicoHttp {
    private static readonly headers = {
        'Accept-Encoding': 'identity',
        'Content-Type': 'application/x-www-form-urlencoded'
    };

    public async fazerRequisicaoHttpGET(url: string, cookie?: string): Promise<Response | string> {
        try {
            if (!cookie) {
                return fetch(url, {
                    headers: ServicoHttp.headers
                });
            } else {
                const response = await fetch(url, {
                    headers: {
                        ...ServicoHttp.headers,
                        'Cookie': cookie
                    }
                });
                return await response.text();
            }
        } catch (error) {
            console.error("Erro na requisição GET:", error);
            throw error;
        }
    }

    public async fazerRequisicaoHttpPOST(url: string, postBody: string, cookie: string): Promise<string> {
        try {
            const response = await fetch(url, {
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
            throw error;
        }
    }

    public static shutdown(): void {
        // Método para compatibilidade com a API Java
        console.log("ServicoHttp shutdown");
    }
}
