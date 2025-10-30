import { Dete } from "./Dete.js";

//ovde se pravi delovi za grupe, odatle se poziva i dodaje grupi dete.js

export class Grupa{
    constructor(id,vaspitacica,imeGrupe,brojDece,deca){

        this.id = id;
        this.vaspitacica = vaspitacica;
        this.imeGrupe = imeGrupe;
        this.brojDece = brojDece;

        this.listaDece = [];

        deca.forEach(d => {

            this.listaDece.push(new Dete(d.id,d.imeIPrezime, d.imeRoditelja, d.jmbg));
        });

       
    }


    crtajGrupu(host)
    {
        var grupaDiv = document.createElement("div");
        grupaDiv.className = "grupa-div";
        host.appendChild(grupaDiv);


        //Vaspitac
        var box = document.createElement("div");
        box.className = "box-div";
        grupaDiv.appendChild(box);

        var Vaspitac = document.createElement("label");
        Vaspitac.innerHTML="Vaspitac:";
        box.appendChild(Vaspitac);

        var VaspitacUnos = document.createElement("label");
        VaspitacUnos.innerHTML = this.vaspitacica;
        box.appendChild(VaspitacUnos);

        //Ime grupe
        var box = document.createElement("div");
        box.className = "box-div";
        grupaDiv.appendChild(box);

        var ImeGrupe = document.createElement("label");
        ImeGrupe.innerHTML="Ime Grupe";
        box.appendChild(ImeGrupe);

        var ImeGrupeUnos = document.createElement("label");
        ImeGrupeUnos.innerHTML = this.imeGrupe;
        box.appendChild(ImeGrupeUnos);

         //Broj dece
        var box = document.createElement("div");
        box.className = "box-div";
        grupaDiv.appendChild(box);

        var brojDece = document.createElement("label");
        brojDece.innerHTML="Broj dece";
        box.appendChild(brojDece);

        var brojDeceUnos = document.createElement("label");
        brojDeceUnos.innerHTML = this.brojDece;
        box.appendChild(brojDeceUnos);

       switch(this.imeGrupe)
       {
        case "Pcelica": grupaDiv.style.backgroundColor= "lemonchiffon"  ;break;
        case "Leptiric": grupaDiv.style.backgroundColor="lightblue"   ;break;
        case "Pecurka": grupaDiv.style.backgroundColor= "lightcoral" ;break;
            default:console.log("Promenio si naziv a nisi ovde za boju");
       }
        
        this.listaDece.forEach(dete => {
            dete.crtajDete(grupaDiv);
        });
    }
}