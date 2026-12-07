import { showErrorPopUP } from "./utils.js";
export function validerFormulaire(nom, prix, quantite, img, categorie, exposition, watering) {
const ErrMsg = document.querySelector("#form-err-msg")
  try {
    validerNom(nom);
    validerPrix(prix);
    validerQuantite(quantite);
    validerImage(img);
    validerSelect(categorie, "une catégorie");
    validerSelect(exposition, "une exposition");
    validerSelect(watering, "un arrosage");
    return true;
  } catch (err) {
    console.log(err)
    showErrorPopUP(err.message);
    return false;
  }
}
function validerNom(nom) {
const nameRgex = /^[a-zA-ZÀ-ÿ]{3,45}(?: [a-zA-ZÀ-ÿ]{3,45})*$/;
    if (nom.value.trim() ==="") {
      let err="le champ du nom est obligatoire"
        throw new Error(err);
    }
    else if (!nameRgex.test(nom.value.trim())) {
        let err="le nom est invalide"
        throw new Error(err);
    }
    else return 
}
function validerQuantite(quantite) {

const qteRgex = /^\d+$/;
    if (quantite.value.trim() ==="") {
        let err="le champ du quntite est obligatoire"
        throw new Error(err);
    }
    else if (!qteRgex.test(quantite.value.trim())) {
       let err="la quantite est invalide"
        throw new Error(err);
    }
    else return 
}
function validerPrix(prix) {
const PrixRgex = /^\d+(?:[.,]\d{0,2})?$/;
    if (prix.value.trim() ==="") {
        let err = "le champ du prix est obligatoire"
        throw new Error(err);
    }
    else if (!PrixRgex.test(prix.value.trim())) {
        let err="le prix est invalide"
        throw new Error(err);
    }
    else return 
}
let  imagedef = "assets/imagedef.avif"

function validerImage(img) {
    const valid = /^https?:\/\/[^\s/]+(?:\/\S*)?$/i;
    if (img.value.trim() === "") {
        img.value = imagedef;
        return
    }
    else if (!valid.test(img.value.trim())) {
        let err="url de l'image est invalide"
        throw new Error(err)
    }
}

function validerSelect(select, label) {
  if (select.value === "") {
    throw new Error(`veuillez choisir ${label}`);
  }
}