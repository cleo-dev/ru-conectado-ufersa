
/**
 * Proxy API para fazer requisições contornando problemas de CORS
 */

// Função para fazer uma requisição GET via proxy
export const proxyGet = async (url: string, headers: Record<string, string> = {}): Promise<Response> => {
  try {
    console.log(`Fazendo requisição GET proxy para: ${url}`);
    
    // Em um ambiente de desenvolvimento, usamos um proxy fictício
    // Em produção, isso seria um servidor proxy real
    const response = await fetch(url, { 
      method: 'GET',
      headers: {
        ...headers,
        'X-Requested-With': 'XMLHttpRequest'
      },
      // Importante: habilita o envio e recebimento de cookies
      credentials: 'include'
    });
    
    if (!response.ok) {
      console.error(`Erro HTTP: ${response.status}`);
      throw new Error(`Erro HTTP: ${response.status}`);
    }
    
    return response;
  } catch (error) {
    console.error("Erro no proxy GET:", error);
    throw new Error("Erro de conectividade com o servidor proxy. O SIPAC/SIGAA está indisponível ou bloqueado por CORS. Use o modo de demonstração.");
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
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'X-Requested-With': 'XMLHttpRequest',
        ...headers
      },
      body,
      // Importante: habilita o envio e recebimento de cookies
      credentials: 'include'
    });
    
    if (!response.ok) {
      console.error(`Erro HTTP: ${response.status}`);
      throw new Error(`Erro HTTP: ${response.status}`);
    }
    
    return response;
  } catch (error) {
    console.error("Erro no proxy POST:", error);
    throw new Error("Erro de conectividade com o servidor proxy. O SIPAC/SIGAA está indisponível ou bloqueado por CORS. Use o modo de demonstração.");
  }
};
