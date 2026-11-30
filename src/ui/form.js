import {
    ajouterSerie,
    modifierSerie,
    supprimerSerie
} from "../services/serieService.js";
import { setEditId } from "../data/store.js";


const form = document.querySelector("#formSerie");
const btnmodifier = document.querySelector("#btnmodifier");
const btnajouter = document.querySelector("#ajouter");

export async function ajouter() {
    const serie = {
    "name": document.querySelector("#nom").value,
    "genres": document.querySelector("#genre").value.split(","),
    "language":document.querySelector("#langue").value,
    "summary":document.querySelector("#description").value
    };
    await ajouterSerie(serie);
    
    form.reset();
    alert("Série ajoutée");
    return serie;
}
export function edit (serie){
        setEditId(serie.id);
        document.querySelector("#nom").value = serie.name;
        document.querySelector("#genre").value = serie.genres;
        document.querySelector("#langue").value = serie.language;
        document.querySelector("#description").value = serie.summary;
        btnmodifier.classList.toggle("hidden");
        btnajouter.classList.toggle("hidden");
}

export async function modifier(id) {
    const serie = {
        "name": document.querySelector("#nom").value,
        "genres": document.querySelector("#genre").value,
        "language":document.querySelector("#langue").value,
        "summary":document.querySelector("#description").value
    };

    await modifierSerie(id, serie);

    form.reset();
    alert("Série modifiée");
}

export async function supprimer(id) {
    await supprimerSerie(id);

    alert("Série supprimée");
}