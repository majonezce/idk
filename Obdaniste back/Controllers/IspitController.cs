namespace WebTemplate.Controllers;

[ApiController]
[Route("[controller]")]
public class IspitController : ControllerBase
{
    public IspitContext Context { get; set; }

    public IspitController(IspitContext context)
    {
        Context = context;
    }


    [HttpPost("DodajObdaniste")]
    public async Task<ActionResult> DodajObdaniste([FromBody] Obdaniste obdaniste)
    {
        try
        {
           // obdaniste.ListaDece = new List<Dete>();
            var ob = await Context.Obdanista.AddAsync(obdaniste);
            
            await Context.SaveChangesAsync();

            return Ok(obdaniste);
        }
        catch (Exception e)
        {

            return BadRequest(e.Message + "Dodaj obdeniste puca");
        }
    }

    [HttpPost("UpisiDete")]
    public async Task<ActionResult> UpisiDete([FromBody] Dete dete)
    {
        try
        {
            var a = await Context.Deca.Where(p => p.JMBG == dete.JMBG).FirstOrDefaultAsync();
            if (a == null)
            {
                var obd = await Context.Obdanista
                .Include(p => p.ListaDece)
                .OrderBy(p => p.BrojDece).ThenBy(p => p.ID)
                .FirstOrDefaultAsync();

                if (obd != null)
                {
                    obd.ListaDece?.Add(dete);
                    obd.BrojDece = obd.BrojDece + 1;
                }

                var ob = await Context.Deca.AddAsync(dete);
                await Context.SaveChangesAsync();
                return Ok($"Dete {dete.ImeIPrezime} je upisano u obdaniste {obd?.ImeGrupe}");
            }
            else
            {
                return BadRequest("Vec je to dete ubaceno");
            }
        }
        catch (Exception e)
        {

            return BadRequest(e.Message + "Dodaj dete puca");
        }
    }
    

    [HttpGet("UcitajObdanista")]
    public async Task<ActionResult> UcitajObdenista()
    {
        try
        {   
           
            var ob = await Context.Obdanista.Include(p=>p.ListaDece)
            .Select(p => new
            {
                p.ID,
                p.Vaspitacica,
                p.ImeGrupe,
                p.BrojDece,
                Deca = p.ListaDece!
                .Select(d => new
                {
                    d.ID,
                    d.ImeIPrezime,
                    d.ImeRoditelja,
                    d.JMBG
                }
                )
                .ToList()
            }
            ).ToListAsync();

            return Ok(ob);
        }
        catch (Exception e)
        {

            return BadRequest(e.Message + "Get obdeniste puca");
        }
    }
}
