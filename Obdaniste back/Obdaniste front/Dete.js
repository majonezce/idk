
//ovo se odnosi na podatke o deci ispod vrtica
export class Dete{
    
    constructor(id,imeIPrezime,imeRoditelja,jmbg)
    {
        this.id = id;
        this.ImeIPrezime = imeIPrezime;
        this.ImeRoditelja = imeRoditelja;
        this.JMBG= jmbg;

    }


    crtajDete(host)
    {

        var deteDiv = document.createElement("div");
        deteDiv.className = "dete-div";
        host.appendChild(deteDiv);
        
        var box = document.createElement("div");
        box.className = "box-div";
        deteDiv.appendChild(box);

         var ImeIPrezime = document.createElement("label");
         ImeIPrezime.innerHTML = this.ImeIPrezime +", ";
         box.appendChild(ImeIPrezime);

         var ImeIPrezimeR = document.createElement("label");
         ImeIPrezimeR.innerHTML = this.ImeRoditelja;
         box.appendChild(ImeIPrezimeR);

         var JMBG = document.createElement("label");
         JMBG.innerHTML = this.JMBG;
         deteDiv.appendChild(JMBG);
    }  
}