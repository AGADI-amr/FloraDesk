import * as Valid from '../utils/validation.js'
    const form = document.querySelector("#form-modal") 
   const name = document.querySelector("#name-input") 
   const scientificName = document.querySelector("#scientificName-input");
   const category = document.querySelector("#category-select");
   const exposition = document.querySelector("#exposition-select");
   const watering = document.querySelector("#watering-select");
   const quantity = document.querySelector("#quantity-input");
   const price = document.querySelector("#price-input");
export function recupererFormulaire() {
form.classList.remove('hidden');
form.addEventListener("submit",(e) => { 
    if (Valid.validerFormulaire()) {
        return {name : name.value,
            scientificName : scientificName.value,
            category : category.value,
            exposition : exposition.value,
            watering : watering.value,
            quantity : quantity.value,
            price : price.value
        } 
    }
})
}
    //      "name": "Persil Plat",
    //   "scientificName": "Petroselinum crispum",
    //   "category": "Aromatique",
    //   "exposition": "Mi-ombre",
    //   "watering": "Modéré",
    //   "quantity"
    //   "price"