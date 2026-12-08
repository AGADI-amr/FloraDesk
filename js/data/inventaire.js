export async function getPlantes() {
try {
const res = await fetch("../../data/plants.json") ;
if (!res.ok) {
throw new Error("Erreur du serveur : " + res.status)
}
const data = await res.json()
return data.plants
} 
catch (err) {
    console.log(err)
}
}
