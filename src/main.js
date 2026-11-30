import { affecher } from "./ui/cards.js";
import {ajouter , modifier , supprimer} from "./ui/form.js";
import { recuperationData } from "./services/serieService.js"
import { filtrer } from "./ui/filters.js";
import { editId } from "./data/store.js";


const section = document.getElementById("filmes");
const chercher = document.getElementById("cherche");
const select = document.getElementById("genrefilter");
const nom = document.getElementById("nom");
const genre = document.getElementById("genre");
const description = document.getElementById("description");
const btnAjouter = document.getElementById("ajouter");
const reset = document.getElementById("reset");
const btnmodifier = document.querySelector("#btnmodifier");


async function data(){
    const data = await recuperationData();
    console.log(data);
    
    affecher(data , section);

    chercher.addEventListener("input", () => {
        const resultcherche = filtrer(data , chercher);
        affecher(resultcherche );
    });

    select.addEventListener("change", () => {
        const resultselect = filtrer(data , select);
        affecher(resultselect , section);
    });

    btnAjouter.addEventListener("click", async (e) => {
        e.preventDefault();
        const serie =await ajouter();
        data.push(serie)
        affecher(data);
    });

    btnmodifier.addEventListener("click",()=>{
        modifier(editId);
    })

    


}
data();
