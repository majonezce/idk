namespace WebTemplate.Models;
public class ProdukcijskaKuca()
{
    [Key]
    public int ID { get; set; }
    public required string Naziv { get; set; }

    public List<Film>? ListaFilmova { get; set; }

    public List<string>? ListaKategorija { get; set; }
}