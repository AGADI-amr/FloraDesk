import { supprimer } from "../modules/gestionInventaire.js";
import { checkCritique, showErrorPopUP} from "../utils/utils.js";
import { recupererFormulaire , remplirFormulaire} from "./formulairePlante.js";
import { findplantByID } from "../utils/utils.js";
import { filtrerPlantes } from "../modules/rechercheFiltres.js";
import { trierPlantes } from "../modules/tri.js";
const modal = document.querySelector("#Modal-overlay")
const form = document.querySelector("#form-modal")
const annuler = document.querySelector("#closeBtn");
const searchInput = document.querySelector("#search-input")
const filterInput = document.querySelector("#filter-category")
const sortInput =document.querySelector("#sort-select")
const InventaireContainer = document.querySelector("#plantes-grid")
const confirmPopUp = document.querySelector("#confirm");
const yes = document.querySelector("#confirm-yes");
const no = document.querySelector("#confirm-no");
let deleteId = null; 
let plantes = []
let editId = null;
let search = searchInput.value;
let filterBy = filterInput.value
let sortBy = sortInput.value
function afficherInventaireVide() {
  InventaireContainer.innerHTML = `
    <div class="col-span-full flex flex-col items-center justify-center gap-4 py-16 text-center">
      <div class="flex h-24 w-24 items-center justify-center rounded-full bg-emerald-600/30 text-emerald-800">
        <i class="fa-solid fa-exclamation text-5xl" aria-hidden="true"></i>
      </div>
      <p class="text-lg font-semibold text-emerald-900">Aucune plante trouvée</p>
    </div>
  `;
}
function creerCartePlante(plante) {
  const article = document.createElement("article");
  article.className =
    "group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-emerald-600/30 shadow-sm transition hover:shadow-md plante-carte";
  article.dataset.id = plante.id;

  const prix = Number(plante.price).toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  article.innerHTML = `
    <div class="aspect-[4/3] w-full overflow-hidden bg-emerald-50">
      <img
        src="${plante.image}"
        alt="${plante.name}"
        class="h-full w-full object-cover transition duration-300 group-hover:scale-105">
    </div>

    <div class="flex flex-1 flex-col justify-between p-5">
      <div>
        <h3 class="text-base font-bold text-slate-900">${plante.name}</h3>
        <p class="text-xs italic text-slate-500">${plante.scientificName}</p>

        <dl class="mt-4 space-y-2 border-t border-stone-100 pt-3 text-sm">
          <div class="flex items-center justify-between">
            <dt class="text-slate-500">Catégorie</dt>
            <dd class="font-medium text-slate-800">${plante.category}</dd>
          </div>
          <div class="flex items-center justify-between">
            <dt class="text-slate-500">Exposition</dt>
            <dd class="font-medium text-slate-800">${plante.exposition}</dd>
          </div>
          <div class="flex items-center justify-between">
            <dt class="text-slate-500">Arrosage</dt>
            <dd class="font-medium text-slate-800">${plante.watering}</dd>
          </div>
          <div class="flex items-center justify-between">
            <dt class="text-slate-500">Quantité</dt>
            <dd id="quantity-desc" class="font-semibold text-slate-900">${plante.quantity} unités</dd>
          </div>
          <div class="flex items-center justify-between">
            <dt class="text-slate-500">Prix unitaire</dt>
            <dd class="font-bold text-emerald-700">${prix} DH</dd>
          </div>
        </dl>
      </div>

      <div class="mt-5 flex items-center gap-2 border-t border-stone-100 pt-4">
        <button
          type="button"
          class="btn-modifier flex-1 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-emerald-600"
        >
          Modifier
        </button>
        <button
          type="button"
          class="btn-supprimer rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500"
          aria-label="Supprimer ${plante.name}"
        >
          Supprimer
        </button>
      </div>
    </div>
  `;

return article;
}
function creerCarteAjout() {
  const article = document.createElement("article");
  article.className =
    "ajouter flex min-h-[320px] flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md";

  article.innerHTML = `
    <button
      type="button"
      id="btn-ajouter-plante"
      class="flex flex-1 flex-col items-center justify-center gap-3 p-5 text-slate-500 transition hover:text-emerald-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-emerald-600"
    >
      <i class="fa-solid fa-plus text-5xl" aria-hidden="true"></i>
      <p class="text-sm font-medium">Ajouter une nouvelle plante</p>
    </button>
  `;

  return article;
}
export function afficherPlantes(plants) {
plantes = plants;
let listePlantes = filtrerPlantes(plantes,search,filterBy);
console.log(listePlantes)
listePlantes = trierPlantes(listePlantes,sortBy);
InventaireContainer.innerHTML=""
if (listePlantes.length > 0) {
listePlantes.forEach(p => {
    const plantCard = creerCartePlante(p);
    if (checkCritique(p)) {
      const quantite = plantCard.querySelector("#quantity-desc")
      quantite.classList.remove("text-slate-900")
      quantite.classList.add("text-red-500")
    } 
    InventaireContainer.appendChild(plantCard);
}) 
}
else {
 afficherInventaireVide()
 return
}
const emptyCard = creerCarteAjout()
emptyCard.addEventListener("click",(e) => { 
  editId=null;
  form.reset();
modal.classList.remove("hidden")
})
InventaireContainer.appendChild(emptyCard) 
}
InventaireContainer.addEventListener("click", (e)=> {
      if (e.target.classList.contains("btn-supprimer")) {
        const carte = e.target.closest(".plante-carte")
    deleteId = carte.dataset.id;
    confirmPopUp.classList.remove("hidden");
      }
      else if (e.target.classList.contains("btn-modifier")) {
        const carte = e.target.closest(".plante-carte")
        const index = findplantByID(plantes, carte.dataset.id);
        if (index === -1) {
        showErrorPopUP("Erreur : plante introuvable");
          return;
          }
        editId = plantes[index].id;
        remplirFormulaire(plantes[index]);
        modal.classList.remove("hidden");
      }
      else {
        return
      }
      afficherPlantes(plantes)
    })
yes.addEventListener("click", () => {
  plantes = supprimer(plantes, deleteId);
  deleteId = null;
  confirmPopUp.classList.add("hidden");
  afficherPlantes(plantes);
});

no.addEventListener("click", () => {
  deleteId = null;
  confirmPopUp.classList.add("hidden");
});
form.addEventListener('submit',(e) => {
e.preventDefault();
const data = recupererFormulaire();
if (!data) {
  return
}
  if (editId) {
    const index = findplantByID(plantes, editId);
    if (index === -1) return;
    Object.assign(plantes[index], data)
  }
  else {
    plantes.push({ id: `plt-${Date.now()}`, scientificName: data.name, ...data });
  }
  editId = null ;
  form.reset()
  modal.classList.add("hidden")
  afficherPlantes(plantes)
})

annuler.addEventListener('click',(e) => {
    modal.classList.add("hidden")
})
searchInput.addEventListener("input",(e)=> {
  search=searchInput.value;
  afficherPlantes(plantes)
})
filterInput.addEventListener("change",(e) => {
  filterBy=filterInput.value;
  afficherPlantes(plantes)
})
sortInput.addEventListener("change",(e) => {
  sortBy=sortInput.value;
  afficherPlantes(plantes);
})
