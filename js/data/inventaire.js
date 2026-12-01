export async function getPlantes() {
try {
const res = await fetch("./data/inventaire.js") ;
if (!res.ok) {
throw new Error("Erreur du serveur : " + response.status)
}
const data = await res.json()
const plantes = data.plantes
return plantes 
} 
catch (err) {
console.error(err)
}
}
