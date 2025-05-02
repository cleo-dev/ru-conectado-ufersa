
// Adaptação da classe ColecaoRegex.java para TypeScript
export class ColecaoRegex {
    public static readonly NOME_COMPLETO = 
        "(?i)<th[^>]*>\\s*Nome:?\\s*</th>\\s*<td[^>]*>\\s*([^<]+?)\\s*</td>";

    public static readonly MATRICULA = 
        "(?i)<td[^>]*>\\s*Matr(?:í|&#237;)cula:\\s*</td>\\s*<td[^>]*>\\s*(\\d+)\\s*</td>";

    public static readonly CODIGO = 
        "(?i)<th[^>]*>C(?:ó|&#243;)digo:?\\s*</th>\\s*<td[^>]*>\\s*(\\d+)\\s*</td>";

    public static readonly SITUACAO = 
        "(?i)<th[^>]*>Situa(?:ç|&#231;)(?:ã|&#227;)o:?\\s*</th>\\s*<td[^>]*>\\s*([^<]+?)\\s*</td>";

    public static readonly TIPO_DE_VINCULO = 
        "(?i)<th[^>]*>Tipo de V(?:í|&#237;)nculo:?\\s*</th>\\s*<td[^>]*>\\s*([^<]+?)\\s*</td>";

    public static readonly SALDO = 
        "(?i)<th[^>]*>Total de Refei(?:ç|&#231;)(?:õ|&#245;)es:?\\s*</th>\\s*<td[^>]*>\\s*<span[^>]*>(\\d+)</span>\\s*</td>";

    public static readonly STRING_QRCODE = 
        "/sipac/QRCode\\?codigo=(.+?)&tamanho=";

    public static readonly FOTO_DE_PERFIL = 
        "<img\\s+[^>]*src\\s*=\\s*[\"'](https?://[^\"']+\\.(?:jpeg|jpg|gif|png|bmp))[\"'][^>]*>";

    public static readonly USUARIO_SENHA_INVALIDO = 
        "<b>\\s+(Usuário e/ou senha inválidos)\\s+</b>";

    public static readonly USUARIO_SEM_CADASTRO_RU = 
        "<em>(Voc(?:ê|&#234;) não possui um cartão do restaurante)\\.</em>";
}
