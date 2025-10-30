namespace WebTemplate.Models;

public class IspitContext : DbContext
{
    // DbSet kolekcije!

   public DbSet<Dete> Deca { get; set; }
    public DbSet<Obdaniste> Obdanista { get; set; }
    public IspitContext(DbContextOptions options) : base(options)
    {

    }
}
