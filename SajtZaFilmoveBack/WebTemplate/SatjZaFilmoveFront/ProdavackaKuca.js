import { Film } from "./Film.js";

export class ProdavackaKuca
{
    constructor(id,naziv,listaFilmova,listaKategorija)
    {
        this.id = id;
        this.naziv = naziv;
       // this.listaFilmova = listaFilmova;
        this.listaKategorija = listaKategorija;
        this.listaFilmova = [];

        listaFilmova.forEach(f=>{

            this.listaFilmova.push(new Film(f.id,f.naziv,f.kategorija, f.brojOcena, f.prosecnaOcena, f.listaOcena));

        });

         this.MinMidMaxImena = ["ja","ti", "on"];
        this.MinMidMaxOcena = [1,2,3];
    }


    crtaj(host)
    {
        var kucaDiv = document.createElement("div");
        kucaDiv.className = "kuca-div";
        host.appendChild(kucaDiv);

        var naslov = document.createElement("h2");
        naslov.innerHTML = this.naziv;
        kucaDiv.appendChild(naslov);

        //kategorija 

        var box = document.createElement("div");
        box.className = "box-div";
        kucaDiv.appendChild(box);

        var labelaKategorija = document.createElement("label");
        labelaKategorija.innerHTML = "Kategorija:";
        box.appendChild(labelaKategorija);

        var selectKategorija = document.createElement("select");
        this.listaKategorija.forEach(k => {
            var opcija = document.createElement("option");
            opcija.innerHTML = k;

            selectKategorija.appendChild(opcija);
            
        });
        box.appendChild(selectKategorija);

        // film
        box = document.createElement("div");
        box.className = "box-div";
        kucaDiv.appendChild(box);

        var labelaFilm = document.createElement("label");
        labelaFilm.innerHTML = "Film:";
        box.appendChild(labelaFilm);

        var selectFilm = document.createElement("select");
        selectKategorija.onchange= async p=>{

            //Update selectFilm  kad se selektuje u selectKategorija
        selectFilm.innerHTML = "";

       var ob = this;
        
            this.listaFilmova.forEach(f=>{

            if(f.kategorija== selectKategorija.value)
            {
                var opcija = document.createElement("option");
                opcija.innerHTML = f.naziv;
                opcija.value = f.id;
                selectFilm.appendChild(opcija);
            }
        });


            // MinMidMax

             var rez = await fetch(`https://localhost:7080/Ispit/MinMidMax/${selectKategorija.value}`,{
                    method:"GET",
                    headers:{
                       "accept":"application/json",
                       "content-type":"application/json"
                    }
                    });

            if(rez.status==200)
            {
                var rezData =await rez.json();
              
                
                var i =0;

                for(let a of rezData)
                {
                    ob.MinMidMaxImena[i] = a.naziv;
                    ob.MinMidMaxOcena[i] = a.prosecnaOcena;  
                    i++;
                }
                
                this.crtajGraf(grafDiv);

    
            }
            else
            {
                console.log("Ne radim");
            }
        };
       
        

        box.appendChild(selectFilm);

        // ocena

        box = document.createElement("div");
        box.className = "box-div";
        kucaDiv.appendChild(box);

        var labelaOcena = document.createElement("label");
        labelaOcena.innerHTML = "Ocena:";
        box.appendChild(labelaOcena);

        var inputOcena = document.createElement("input");
        inputOcena.type = "number";
        box.appendChild(inputOcena);

         // dugme

        box = document.createElement("div");
        box.className = "box-div";
        kucaDiv.appendChild(box);
        
        var eto = document.createElement("label");
        box.appendChild(eto);
        
        var dugme = document.createElement("button");
        dugme.innerHTML="Snimi ocenu";
        box.appendChild(dugme);

        dugme.onclick = async ()=>
            {
               
                var data = await fetch(`https://localhost:7080/Ispit/OceniFilm/${inputOcena.value}/${selectFilm.value}`,{
                    method:"PUT",
                    headers:{
                       "accept":"application/json",
                       "content-type":"application/json"
                    }
                });
               location.reload();

                if(data.status==200)
                {
                    
                   alert("Uspesno ocenjen film  sa id "+selectFilm.value+" ocenom " + inputOcena.value );
                
                }
            }

              const grafDiv =document.createElement("div");
            grafDiv.className = "graf-div";
            kucaDiv.appendChild(grafDiv);


                this.crtajGraf(grafDiv);
               selectKategorija.onchange();
               
          
            

    }

     crtajGraf(grafDiv)
           {
            //min
            grafDiv.innerHTML ="";
            
            var minDiv =document.createElement("div");
            minDiv.className = "min-div";
            grafDiv.appendChild(minDiv);

            var brojLabela1 = document.createElement("label");
            brojLabela1.innerHTML = this.MinMidMaxOcena[0];
            minDiv.appendChild(brojLabela1);

            var crtaMin = document.createElement("div");
            crtaMin.className = "crta-min";
            crtaMin.style.height = `${this.MinMidMaxOcena[0] *10}px `;
            minDiv.appendChild(crtaMin);

            var NazivLabela1 = document.createElement("label");
            NazivLabela1.innerHTML = this.MinMidMaxImena[0];
            minDiv.appendChild(NazivLabela1);




            // srednji

            var srednjiDiv =document.createElement("div");
            srednjiDiv.className = "srednji-div";
            grafDiv.appendChild(srednjiDiv);

             var brojLabela2 = document.createElement("label");
            brojLabela2.innerHTML = this.MinMidMaxOcena[1];
            srednjiDiv.appendChild(brojLabela2);

            var crtaMid = document.createElement("div");
            crtaMid.className = "crta-mid";
            crtaMid.style.height = `${this.MinMidMaxOcena[1]* 10}px` ;
            srednjiDiv.appendChild(crtaMid);

            var NazivLabela2 = document.createElement("label");
            NazivLabela2.innerHTML =  this.MinMidMaxImena[1];
            srednjiDiv.appendChild(NazivLabela2);


            //max
            var maxDiv =document.createElement("div");
            maxDiv.className = "max-div";
            grafDiv.appendChild(maxDiv);

             var brojLabela3 = document.createElement("label");
            brojLabela3.innerHTML = this.MinMidMaxOcena[2];
            maxDiv.appendChild(brojLabela3);

            var crtaMax = document.createElement("div");
            crtaMax.className = "crta-max";
            crtaMax.style.height = `${this.MinMidMaxOcena[2] *10}px` ;
            maxDiv.appendChild(crtaMax);

            var NazivLabela3 = document.createElement("label");
            NazivLabela3.innerHTML =  this.MinMidMaxImena[2];
            maxDiv.appendChild(NazivLabela3);

           }




}