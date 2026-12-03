import { showError } from "./utils";
export function validerFormulaire(donnees) { 
const ErrMsg = document.querySelector("#form-err-msg")
try {
    validerNom(nom)
    validerCategorie(categorie)
    validerExposition(exposition)
    validerWatering(watering)
    validerPrix(prix)
    validerQuantite(quantite)
    return true;
}
catch (err) {
    console.log(err)
    ErrMsg.textContent="";
    ErrMsg.textContent=`Erreur : ${err}`;
    return false;
    }
}
function validerNom(nom) {
const nameRgex = /^[a-zA-Z]{3,45}(?: [a-zA-Z]{3,45})*$/;
    if (nom.value.trim() ==="") {
        err="le champ du nom est obligatoire"
        throw new Error(err);
    }
    else if (!nameRgex.test(nom.value.trim())) {
        err="le nom est invalide"
        throw new Error(err);
    }
    else return nom.value.trim
}
function validerCategorie(select) {
        if (select.value === "") {
        throw new Error("veuillez selectioner un option");
        return;
    }
    return select.value;
}
function validerExposition(select) {
        if (select.value === "") {
        throw new Error ("veuillez selectioner un option") ;
    }
    return select.value;
}
function validerWatering(select) {
       if (select.value === "") {
        throw new Error("")
    }
    return select.value; 
}
function validerQuantite(quantite) {

const qteRgex = /^(?:0\.\d*[1-9]\d*|[1-9]\d*(?:\.\d+)?)$/;
    if (quantite.value.trim() ==="") {
        err="le champ du quntite est obligatoire"
        throw new Error(err);
    }
    else if (!qteRgex.test(quantite.value.trim())) {
        err="la quantite est invalide"
        throw new Error(err);
    }
    else return quantite.value.trim
}
function validerPrix(prix) {
const PrixRgex = /^(?:0\.\d*[1-9]\d*|[1-9]\d*(?:\.\d+)?)$/;
    if (prix.value.trim() ==="") {
        err="le champ du prix est obligatoire"
        throw new Error(err);
    }
    else if (!PrixRgex.test(nom.value.trim())) {
        err="le prix est invalide"
        throw new Error(err);
    }
    else return prix.value.trim
}