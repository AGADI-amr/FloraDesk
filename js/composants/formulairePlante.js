import * as Valid from '../utils/validation.js'
   const name = document.querySelector("#name-input") 
   const category = document.querySelector("#category-select");
   const exposition = document.querySelector("#exposition-select");
   const watering = document.querySelector("#watering-select");
   const quantity = document.querySelector("#quantity-input");
   const price = document.querySelector("#price-input");
    const image = document.querySelector("#imgUrl")
export function recupererFormulaire() {
const valid = Valid.validerFormulaire(name,price,quantity,image,category,exposition,watering)
    if (valid) {
        return {
            name : name.value,
            scientificName : name.value,
            category : category.value,
            exposition : exposition.value,
            watering : watering.value,
            quantity : Number(quantity.value),
            price : Number(price.value.replace(",", ".")),
            image : image.value
        } 
    }
    else {
        return false;
    } 
}

export function remplirFormulaire(p) {
  name.value = p.name;
  category.value = p.category;
  exposition.value = p.exposition;
  watering.value = p.watering;
  quantity.value = p.quantity;
  price.value = p.price;
  imgUrl.value = p.image;
}
    //      "name": "Persil Plat",
    //   "scientificName": "Petroselinum crispum",
    //   "category": "Aromatique",
    //   "exposition": "Mi-ombre",
    //   "watering": "Modéré",
    //   "quantity"
    //   "price"