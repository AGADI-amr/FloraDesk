import { afficherTableauDeBord } from "./composants/tableauDeBord.js";
import { getPlantes } from "./data/inventaire.js";
import { afficherPlantes } from "./composants/cartePlante.js";
const plantes  = await getPlantes();
async function DemarrerApplication() {
    try { 
        afficherTableauDeBord(plantes);
        // afficherPlantes(plantes)
    } catch (erreur) {
        console.error("Erreur d'initialisation :", erreur);
    }
}

DemarrerApplication()