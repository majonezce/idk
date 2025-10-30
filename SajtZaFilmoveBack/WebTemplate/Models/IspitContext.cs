namespace WebTemplate.Models;

public class IspitContext : DbContext
{
    // DbSet kolekcije!

    public DbSet<Film> Filmovi { get; set; }
    public DbSet<ProdukcijskaKuca> ProdukcijskeKuce { get; set; }

    public IspitContext(DbContextOptions options) : base(options)
    {
        
    }
}
