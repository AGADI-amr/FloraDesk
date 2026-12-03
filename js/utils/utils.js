export function showErrorPopUP(message) {
const errMsg = document.querySelector("#err-msg");
   errMsg.textContent = message;
   errMsg.classList.remove("hidden");
   setTimeout(() => errMsg.classList.add("hidden"), 3000);
}

export function findplantByID(plantes,plantId) {
    for (let i = 0;i < plantes.length ; i++) {
        if (plantes[i].id === plantId) {
            return i ;
        }
    }
    return -1;
}