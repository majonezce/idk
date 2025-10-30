import { Grupa } from "./Grupa.js";
import { Obdaniste} from "./Obdaniste.js";

var ob = new Obdaniste();

const Obdani = await fetch("https://localhost:7081/Ispit/UcitajObdanista");
var rez = await Obdani.json();

for(let t of rez)
{
    ob.listaGrupa.push(new Grupa(t.id,t.vaspitacica,t.imeGrupe,t.brojDece,t.deca));
    
};


ob.crtaj(document.body);