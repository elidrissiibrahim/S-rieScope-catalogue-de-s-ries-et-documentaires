import { edit } from "./form.js";

const section = document.getElementById("filmes");

function creerElement(tag, classList = "", content = "", src = null) {
    const element = document.createElement(tag);
    element.classList = classList
    element.textContent = content
    if (tag == "img") {
        element.setAttribute("src", src);
    }
    return element;
}

export function affecher(movies ) {
    section.textContent = "";

    movies.forEach(element => {
        const article = creerElement("article", "border-1 border-white rounded-2xl", "", "");
        const div = creerElement("div", "w-full rounded-t-2xl", "", "");
        const img = creerElement("img", "w-full rounded-t-2xl", "", element.image ? element.image.medium : "./assets/movie.png" );
        div.append(img);
        article.append(div);
        const div2 = creerElement("div", "text-white", "", "");
        const h2 = creerElement("h2", "text-white text-xl font-bold m-[10px]", element.name, "");
        const divbtn = creerElement("div", "flex justify-around m-[10px]" ,"","" );
        const btnmodifier = creerElement("button","border border-white rounded-2xl p-[5px] bg-white text-black ","modifier","");
            btnmodifier.addEventListener("click", ()=>{
                edit(element);
            })

        const btnsuprimer = creerElement("button","border border-white rounded-2xl p-[5px] bg-white text-black ","suprimer","")

        divbtn.append(btnmodifier , btnsuprimer);

        const p = creerElement("p", "text-white m-[10px]", "", "", "");
        p.innerHTML = element.summary;

        const divgenres = creerElement("div", "flex justify-around m-[10px]")
        element.genres.forEach(genre => {
        const pgenre = creerElement("p", "gap-4 bg-[#292929] rounded-xl pr-[5px] pl-[5px]", genre);

            divgenres.append(pgenre);
        });

        div2.append(h2, divgenres,divbtn,p );
        article.append(div2);
        section.append(article);
    });
}