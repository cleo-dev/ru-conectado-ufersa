
/**
 * Proxy API para fazer requisições contornando problemas de CORS
 */

// Função para fazer uma requisição GET via proxy
export const proxyGet = async (url: string, headers: Record<string, string> = {}): Promise<Response> => {
  try {
    console.log(`Fazendo requisição GET proxy para: ${url}`);
    
    // Define um proxy server real para contornar CORS
    // Em produção, isso deve apontar para um servidor proxy real
    const proxyUrl = `/api/proxy?url=${encodeURIComponent(url)}`;
    
    const response = await fetch(proxyUrl, { 
      method: 'GET',
      headers: {
        ...headers,
        'X-Requested-With': 'XMLHttpRequest'
      }
    });
    
    if (!response.ok) {
      console.error(`Erro HTTP: ${response.status}`);
      throw new Error(`Erro HTTP: ${response.status}`);
    }
    
    return response;
  } catch (error) {
    console.error("Erro no proxy GET:", error);
    throw new Error("Erro de conectividade com o servidor proxy. Verifique se o servidor está disponível ou se há firewall bloqueando conexões.");
  }
};

// Função para fazer uma requisição POST via proxy
export const proxyPost = async (
  url: string, 
  body: string,
  headers: Record<string, string> = {}
): Promise<Response> => {
  try {
    console.log(`Fazendo requisição POST proxy para: ${url}`);
    
    // Define um proxy server real para contornar CORS
    const proxyUrl = `/api/proxy?url=${encodeURIComponent(url)}`;
    
    const response = await fetch(proxyUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'X-Requested-With': 'XMLHttpRequest',
        ...headers
      },
      body
    });
    
    if (!response.ok) {
      console.error(`Erro HTTP: ${response.status}`);
      throw new Error(`Erro HTTP: ${response.status}`);
    }
    
    return response;
  } catch (error) {
    console.error("Erro no proxy POST:", error);
    throw new Error("Erro de conectividade com o servidor proxy. Verifique se o servidor está disponível ou se há firewall bloqueando conexões.");
  }
};
