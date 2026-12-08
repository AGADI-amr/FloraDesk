import * as Indicateurs from '../modules/indicateurs.js'
export function afficherTableauDeBord(plantes) {
const qte = document.querySelector("#kpi-total-qte")
const ref = document.querySelector("#kpi-total-ref")
const val = document.querySelector("#kpi-total-val")
qte.textContent = ""
qte.textContent = Indicateurs.calculerQuantiteGlobal(plantes)
val.textContent = ""
val.textContent = `${Indicateurs.calculerValeurFinanciaretotale(plantes)} DH`
ref.textContent =""
ref.textContent= Indicateurs.calculerNtotalReferences(plantes);
}

