
// Adaptação da classe Endpoints.java para TypeScript
export class Endpoints {
    // Endpoints originais
    public static readonly PAGINA_INICIAL_SIPAC = "https://sipac.ufopa.edu.br/sipac/";
    public static readonly LOGON_SIPAC = "https://sipac.ufopa.edu.br/sipac/logon.do;";
    public static readonly SALDO_RU_SIPAC = "https://sipac.ufopa.edu.br/sipac/portal_aluno/index.jsf";
    public static readonly PORTAL_DO_ALUNO_SIPAC = "https://sipac.ufopa.edu.br/sipac/portal_aluno/index.jsf";
    
    // Configuração para produção - sem mocks
    public static readonly USE_MOCKS = false; // Forçando o uso de credenciais reais
}
