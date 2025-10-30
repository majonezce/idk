namespace WebTemplate.Models;
public class Film()
{
    [Key]
    public int ID { get; set; }

    public required string Naziv { get; set; }
    public required string Kategorija { get; set; }
    public uint BrojOcena { get; set; } = 0;
    public double ProsecnaOcena { get; set; }
    public List<int>? ListaOcena { get; set; }

}