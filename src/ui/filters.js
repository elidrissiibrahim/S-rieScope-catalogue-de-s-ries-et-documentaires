const section = document.getElementById("filmes");
const chercher = document.getElementById("cherche");
const select = document.getElementById("genrefilter");
const nom = document.getElementById("nom");


export function filtrer(data) {
    const resultat = data.filter(e =>
        e.name.toLowerCase().includes(chercher.value.toLowerCase()) 
        &&(select.value === "" || e.genres.includes(select.value))
    );
    return resultat;
}