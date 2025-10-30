using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace WebTemplate.Migrations
{
    /// <inheritdoc />
    public partial class V1 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Obdanista",
                columns: table => new
                {
                    ID = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Vaspitacica = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ImeGrupe = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BrojDece = table.Column<long>(type: "bigint", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Obdanista", x => x.ID);
                });

            migrationBuilder.CreateTable(
                name: "Deca",
                columns: table => new
                {
                    ID = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ImeIPrezime = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ImeRoditelja = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    JMBG = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ObdanisteID = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Deca", x => x.ID);
                    table.ForeignKey(
                        name: "FK_Deca_Obdanista_ObdanisteID",
                        column: x => x.ObdanisteID,
                        principalTable: "Obdanista",
                        principalColumn: "ID");
                });

            migrationBuilder.CreateIndex(
                name: "IX_Deca_ObdanisteID",
                table: "Deca",
                column: "ObdanisteID");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Deca");

            migrationBuilder.DropTable(
                name: "Obdanista");
        }
    }
}
