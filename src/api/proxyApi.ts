
/**
 * Proxy API para fazer requisições contornando problemas de CORS
 */

// Função para fazer uma requisição GET via proxy
export const proxyGet = async (url: string, headers: Record<string, string> = {}): Promise<Response> => {
  try {
    // Em um ambiente de produção, isso seria uma chamada para um servidor proxy real
    // Por enquanto, vamos simular como se estivesse funcionando
    console.log(`Fazendo requisição GET proxy para: ${url}`);
    
    // Simula a resposta do servidor para testes
    const mockResponse = await fetch(url, { 
      headers,
      mode: 'no-cors' // Tentativa de contornar CORS em ambiente de desenvolvimento
    });
    
    return mockResponse;
  } catch (error) {
    console.error("Erro no proxy GET:", error);
    throw new Error("Erro de conectividade com o servidor proxy");
  }
};

// Função para fazer uma requisição POST via proxy
export const proxyPost = async (
  url: string, 
  body: string,
  headers: Record<string, string> = {}
): Promise<Response> => {
  try {
    // Em um ambiente de produção, isso seria uma chamada para um servidor proxy real
    console.log(`Fazendo requisição POST proxy para: ${url}`);
    
    // Simula a resposta do servidor para testes
    const mockResponse = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        ...headers
      },
      body,
      mode: 'no-cors' // Tentativa de contornar CORS em ambiente de desenvolvimento
    });
    
    return mockResponse;
  } catch (error) {
    console.error("Erro no proxy POST:", error);
    throw new Error("Erro de conectividade com o servidor proxy");
  }
};
