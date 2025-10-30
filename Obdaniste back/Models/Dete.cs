namespace WebTemplate.Models;
public class Dete()
{
    [Key]
    public int ID { get; set; }
    public required string ImeIPrezime { get; set; }
    public required string ImeRoditelja { get; set; }

    [RegularExpression(@"^\d{13}$", ErrorMessage = "13 karaktera za JMBG")]
    public required string JMBG { get; set; }
}