
//ovo je onaj gornji deo gde mozes da

import { Dete } from "./Dete.js";


export class Obdaniste{
    constructor(){

        this.listaGrupa=[];
    }

    crtaj(host)
    {
        const glavniDiv = document.createElement("div");
        glavniDiv.className ="glavni-div";
        host.appendChild(glavniDiv);


        const gornjiDiv = document.createElement("div");
        gornjiDiv.className ="gornji-div";
        glavniDiv.appendChild(gornjiDiv);

        this.crtajGornjiDeo(gornjiDiv);

        const donjiDiv = document.createElement("div");
        donjiDiv.className ="donji-div";
        glavniDiv.appendChild(donjiDiv);

        this.listaGrupa.forEach(grupa => {
             grupa.crtajGrupu(donjiDiv);
        });
       


    }

    crtajGornjiDeo(host)
    {
        //ime i prezime
        var box = document.createElement("div");
        box.className = "box-div";
        host.appendChild(box);

        var ImeIPrezime = document.createElement("label");
        ImeIPrezime.innerHTML="Ime i Prezime";
        box.appendChild(ImeIPrezime);

        var ImeIPrezimeUnos = document.createElement("input");
        box.appendChild(ImeIPrezimeUnos);


            //JMBG
        var box = document.createElement("div");
        box.className = "box-div";
        host.appendChild(box);

        var JMBG = document.createElement("label");
        JMBG.innerHTML="JMBG";
        box.appendChild(JMBG);

        var JMBGUnos = document.createElement("input");
        JMBGUnos.type = "number";
        box.appendChild(JMBGUnos);

        //Ime roditelja
        var box = document.createElement("div");
        box.className = "box-div";
        host.appendChild(box);

        var ImeRoditelja = document.createElement("label");
        ImeRoditelja.innerHTML="Ime roditelja";
        box.appendChild(ImeRoditelja);

        var ImeRoditeljaUnos = document.createElement("input");
        box.appendChild(ImeRoditeljaUnos);

        //  dugme
        var dugmeUpisi = document.createElement("button");
        dugmeUpisi.innerHTML = "Upisi dete";
        host.appendChild(dugmeUpisi);

        dugmeUpisi.onclick = async ()=>
        {

            let rez = fetch("https://localhost:7080/Ispit/UpisiDete",{
                method:"POST",
                headers:{
                    "Accept": "application/json",
                    "Content-type":"application/json"
                    
                },
                body:JSON.stringify(
                    {
                        "imeIPrezime": ImeIPrezimeUnos.value, 
                        "imeRoditelja":ImeRoditeljaUnos.value ,
                        "jmbg": JMBGUnos.value
                    })
            });

            location.reload();

            if(rez.status==200)
            {
                console.log(rez.json());
                

            }
            else{
                console.log("Puca kod dodavanja deteta brew");
            }
            

        }


    }
}