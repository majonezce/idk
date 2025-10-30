namespace WebTemplate.Models;

public class Obdaniste()
{
    [Key]
    public int ID { get; set; }

    public required string Vaspitacica { get; set; }
    public required string ImeGrupe{ get; set; }
    public uint BrojDece { get; set; }
    
    public List<Dete>? ListaDece { get; set; }
}