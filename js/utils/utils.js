export function showErrorPopUP(message) {
const errMsg = document.querySelector("#err-msg");
   errMsg.textContent = `Erreur : ${message}`;
   errMsg.classList.remove("hidden");
   setTimeout(() => errMsg.classList.add("hidden"), 4000);
}

export function findplantByID(plantes,plantId) {
    for (let i = 0;i < plantes.length ; i++) {
        if (plantes[i].id === plantId) {
            return i ;
        }
    }
    return -1;
}
export function checkCritique(plant) {
    if (plant.quantity < 5) {
        return true ;
    }
else {
    return false;
}
}