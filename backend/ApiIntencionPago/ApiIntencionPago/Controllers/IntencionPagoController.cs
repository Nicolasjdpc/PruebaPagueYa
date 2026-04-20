using ApiIntencionPago.Models;
using Microsoft.AspNetCore.Mvc;


namespace ApiIntencionPago.Controllers
{
	[ApiController]
	[Route("[controller]")]
	public class IntencionPagoController : ControllerBase
	{
		private static List<IntencionPago> data = new();

		[HttpPost]
		public IActionResult Post([FromBody] IntencionPago intencionPago)
		{
			data.Add(intencionPago);
			return Ok(
				new {
					mensaje = "Intencion de pago registrada correctamente",
					data = intencionPago
				});
		}
		
		[HttpGet]
		public IActionResult Get() {
			return Ok(data);
		}
		
	}
}
