export function afficherTableauDeBord(plantes) {
const qte = document.querySelector("#kpi-total-qte")
const ref = document.querySelector("#kpi-total-ref")
const val = document.querySelector("#kpi-total-val")
qte.textContent = ""
qte.textContent = calculerQuantiteGlobal(plantes)
val.textContent = ""
val.textContent = `${calculerValeurFinanciaretotale(plantes)} DH`
ref.textContent =""
ref.textContent= calculerNtotalReferences(plantes);
}

function calculerNtotalReferences(plantes) {
    plantes = plantes.filter((p) => {
        return p.quantity > 0;
    } )
    const total = plantes.length;
    return total;
}

function calculerQuantiteGlobal(plantes) {
    console.log(plantes)
    const total = plantes.reduce((quantite,plant) => {
      return quantite + plant.quantity;
    } ,0)
    return total;
}

function calculerValeurFinanciaretotale(plantes) {
const total = plantes.reduce((valeur,plant) => {
      return valeur +(plant.price * plant.quantity) ;
    } ,0)
return total ;
}

