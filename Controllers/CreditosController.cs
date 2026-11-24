using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Empodera.Controllers;

// Página de créditos: aberta também antes do login (link na tela de entrada).
[AllowAnonymous]
public sealed class CreditosController : Controller
{
    [HttpGet]
    public IActionResult Index() => View();
}
