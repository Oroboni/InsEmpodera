namespace Empodera.Services;

// Créditos do EcoRedes: quem realiza, desenvolve, colabora e apoia. Usado no login, na tela inicial
// e na página Créditos (Views/Shared/_Parceiros.cshtml). As logos ficam em wwwroot/images/parceiros.
public static class Creditos
{
    public const string EmailContato = "contato@institutoempodera.org.br";

    public sealed record Logo(string Nome, string Arquivo, string Formato);

    public sealed record Grupo(string Papel, string PapelCurto, string Descricao, string Icone, IReadOnlyList<Logo> Logos);

    // Formato: "quadrada", "larga" ou "faixa" (proporção da logo, para alinhar todas na mesma altura visual).
    public static readonly IReadOnlyList<Grupo> Grupos =
    [
        new("Realização", "Realização", "Instituto Empodera e Rede RAISSS América Latina", "fa-hands-holding-circle",
        [
            new("Instituto Empodera", "instituto-empodera.svg", "quadrada"),
            new("RAISSS — Red Americana de Intervención en Situaciones de Sufrimiento Social", "raisss.svg", "larga")
        ]),
        new("Desenvolvimento do sistema EcoRedes", "Desenvolvimento", "Fatec Sorocaba", "fa-code",
        [
            new("Fatec Sorocaba", "fatec.svg", "media")
        ]),
        new("Colaboração na Coleta de Dados", "Coleta de dados", "Coordenadoria de Extensão UniFacens", "fa-clipboard-list",
        [
            new("UniFacens", "unifacens.png", "larga")
        ]),
        new("Apoio na Disseminação da Metodologia", "Apoio", "COPOLAD III, “Financiado pela União Europeia”", "fa-earth-americas",
        [
            new("COPOLAD III — Financiado pela União Europeia", "copolad-uniao-europeia.svg", "faixa")
        ])
    ];
}
