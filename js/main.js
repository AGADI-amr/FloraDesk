import { afficherTableauDeBord } from "./composants/tableauDeBord.js";
import { getPlantes } from "./data/inventaire.js";
const plantes  = await getPlantes();
async function DemarrerApplication() {
    try { 
        afficherTableauDeBord(plantes);
    } catch (erreur) {
        console.error("Erreur d'initialisation :", erreur);
    }
}

DemarrerApplication()