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


    //Ovde dodajes Film u odgovarajucu produkcijsku kucu
    [HttpPost("DodajFilm/{KucaId}")]
    public async Task<ActionResult> DodajFilm([FromBody] Film film,int KucaId) //unesemo i id kuce u koju hocemo da ubacimo film
    {
        try
        {

            //Proverimo da li postoji ta kuce
            var kuca = await Context.ProdukcijskeKuce.Include(p=> p.ListaFilmova)
                                                     .Where(p=>p.ID==KucaId)
                                                     .FirstOrDefaultAsync();
            if (kuca == null)
            {
                return BadRequest("Ne postoji ta kuca");
            }

            //dodamo taj film u listuFilmova te kuce
            kuca.ListaFilmova?.Add(film);

            //Ako u listi nema ni jedan kategorija
            if (kuca.ListaKategorija == null)
            {
                kuca.ListaKategorija = [film.Kategorija];
            }
            //Ako ima kategorija u listi
            else
            {
                bool VecPostoji = false;
                foreach (var kat in kuca.ListaKategorija)
                {
                    if (kat == film.Kategorija)
                    {
                        VecPostoji = true;
                        break;
                    }
                }
                if (!VecPostoji)
                {
                    kuca.ListaKategorija?.Add(film.Kategorija);
                }
            }          
        
            //dodas film u tabelu Filmova
            await Context.Filmovi.AddAsync(film);
            await Context.SaveChangesAsync();
            return Ok($"Uspesno je dodat film {film.Naziv} sa id {film.ID}");
        }
        catch (Exception e)
        {
            return BadRequest(e.Message + "DodajFilm puca");
        }



    }

    [HttpPost("DodajProdukcijskuKucu")]
    public async Task<ActionResult> DodajProdukcijskuKucu([FromBody] ProdukcijskaKuca kuca)
    {
        try
        {
            await Context.ProdukcijskeKuce.AddAsync(kuca);
            await Context.SaveChangesAsync();
            return Ok($"Uspesno dodata kuca {kuca.Naziv} sa id {kuca.ID}");
        }
        catch (Exception e)
        {
            return BadRequest(e.Message + "DodajProdukcijskuKucu puca");
        }



    }

    [HttpPut("OceniFilm/{Ocena}/{FilmId}")]
    public async Task<ActionResult> OceniFilm(int Ocena, int FilmId)
    {
        try
        {
            var film = await Context.Filmovi.FindAsync(FilmId);
            if (film == null)
            {
                return BadRequest("Ne postoji film sa tim id");
            }

            if (Ocena > 10 || Ocena < 1)
                return BadRequest("Ocena mora biti u opsegu 1-10");

            film.BrojOcena++;
            if (film.ListaOcena == null)
            {
                film.ListaOcena = [Ocena];
            }
            else
            {
                film.ListaOcena.Add(Ocena);
            }
            double ukupno = 0;
            film.ListaOcena.ForEach(o => ukupno += o);
            film.ProsecnaOcena = ukupno /film.BrojOcena;
            

            await Context.SaveChangesAsync();
            return Ok($"Uspesno ocenjen film {film.Naziv} ocenom {Ocena}, on sada ima {film.BrojOcena} a prosecna ocena je {film.ProsecnaOcena}");
        }
        catch (Exception e)
        {
            return BadRequest(e.Message + "OceniFIlm puca");
        }



    }

    [HttpGet("UcitajProdukcijskeKuce")]
    public async Task<ActionResult> UcitajProdukcijskeKuce()
    {
        try
        {
            var kuce = await Context.ProdukcijskeKuce.Include(p => p.ListaFilmova).ToListAsync();

            return Ok(kuce);
        }
        catch (Exception e)
        {
            return BadRequest(e.Message + "UcitajProdukcijskeKuce puca");
        }



    }
    

     [HttpGet("MinMidMax/{kategorija}")]
    public async Task<ActionResult> MinMidMax(string kategorija)
    {
        try
        {
            var filmovi = await Context.Filmovi.Where(p => p.Kategorija == kategorija).ToListAsync();

            var maks = filmovi.MaxBy(p => p.ProsecnaOcena);
            var min = filmovi.MinBy(p => p.ProsecnaOcena);
            Film mid;


            var uredjeni = filmovi.OrderBy(p => p.ProsecnaOcena).ToArray();
            var n = filmovi.Count();
                 mid = uredjeni[n/2];

           

            List<Film> svi = [min, mid,maks];

            return Ok(svi);
        }
        catch (Exception e)
        {
            return BadRequest(e.Message + "MinMidMix puca");
        }



    }
}
