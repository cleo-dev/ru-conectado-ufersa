
// Adaptação da classe ColecaoRegex.java para TypeScript
export class ColecaoRegex {
    // NOME_COMPLETO: captura "Nome:" (com ou sem acento)
    public static readonly NOME_COMPLETO: string =
        "(?i)<th[^>]*>\\s*Nome:?\\s*</th>\\s*<td[^>]*>\\s*([^<]+?)\\s*</td>";

    // MATRICULA: captura "Matrícula" (com "í" ou entidade &#237;)
    public static readonly MATRICULA: string =
        "(?i)<td[^>]*>\\s*Matr(?:í|&#237;)cula:\\s*</td>\\s*<td[^>]*>\\s*(\\d+)\\s*</td>";

    // CODIGO: captura "Código" (com "ó" ou entidade &#243;)
    public static readonly CODIGO: string =
        "(?i)<th[^>]*>C(?:ó|&#243;)digo:?\\s*</th>\\s*<td[^>]*>\\s*(\\d+)\\s*</td>";

    // Resto dos regex simplificado para brevidade
    public static readonly SITUACAO: string =
        "(?i)<th[^>]*>Situa(?:ç|&#231;)(?:ã|&#227;)o:?\\s*</th>\\s*<td[^>]*>\\s*([^<]+?)\\s*</td>";

    public static readonly TIPO_DE_VINCULO: string =
        "(?i)<th[^>]*>Tipo de V(?:í|&#237;)nculo:?\\s*</th>\\s*<td[^>]*>\\s*([^<]+?)\\s*</td>";

    public static readonly SALDO: string =
        "(?i)<th[^>]*>Total de Refei(?:ç|&#231;)(?:õ|&#245;)es:?\\s*</th>\\s*<td[^>]*>\\s*<span[^>]*>(\\d+)</span>\\s*</td>";

    public static readonly STRING_QRCODE: string =
        "/sipac/QRCode\\?codigo=(.+?)&tamanho=";

    public static readonly FOTO_DE_PERFIL: string =
        "<img\\s+[^>]*src\\s*=\\s*[\"'](https?://[^\"']+\\.(?:jpeg|jpg|gif|png|bmp))[\"'][^>]*>";

    public static readonly USUARIO_SENHA_INVALIDO: string =
        "<b>\\s+(Usuário e/ou senha inválidos)\\s+</b>";

    public static readonly USUARIO_SEM_CADASTRO_RU: string =
        "<em>(Voc(?:ê|&#234;) não possui um cartão do restaurante)\\.</em>";
}
