
export class Sajt
{
   constructor()
   {

    this.listaKuca = [];
   }


crtaj(host)
{

    var glavniDiv = document.createElement("div");
    glavniDiv.className = "glavni-div";
    host.appendChild(glavniDiv);
    
    this.listaKuca.forEach(k => {
        k.crtaj(glavniDiv);
        
    });
}

}