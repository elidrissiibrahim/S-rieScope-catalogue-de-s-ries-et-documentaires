import { api } from "./api.js";

export async function recuperationData() {
    const response = await api.get("/series");
    return response.data;
}

export async function ajouterSerie(serie) {
    const response = await api.post("/series", serie);
    return response.data;
}

export async function modifierSerie(id, serie) {
    const response = await api.put(`/series/${id}`, serie);
    return response.data;
}

export async function supprimerSerie(id) {
    const response = await api.delete(`/series/${id}`);
    return response.data;
}