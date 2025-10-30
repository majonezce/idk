import { ProdavackaKuca } from "./ProdavackaKuca.js";
import { Sajt } from "./Sajt.js";

var sajt = new Sajt();

 var kuce = await fetch("https://localhost:7080/Ispit/UcitajProdukcijskeKuce");
 var kuceData = await  kuce.json();

 for(let k of kuceData)
 {
   // console.log(k);
    sajt.listaKuca.push(new ProdavackaKuca(k.id,k.naziv,k.listaFilmova,k.listaKategorija));
 }


sajt.crtaj(document.body);