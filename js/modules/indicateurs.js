export function calculerNtotalReferences(plantes) {
    plantes = plantes.filter((p) => {
        return p.quantity > 0;
    } )
    const total = plantes.length;
    return total;
}

export function calculerQuantiteGlobal(plantes) {
    console.log(plantes)
    const total = plantes.reduce((quantite,plant) => {
      return quantite + plant.quantity;
    } ,0)
    return total;
}

export function calculerValeurFinanciaretotale(plantes) {
const total = plantes.reduce((valeur,plant) => {
      return valeur +(plant.price * plant.quantity) ;
    } ,0)
return total;
}
export function checkCritique(plant) {
    if (plant.quantite < 5) {
        return true ;
    }
else {
    return false;
}
}