import { afficherTableauDeBord } from "./composants/tableauDeBord.js";
import { getPlantes } from "./data/inventaire.js";
import { afficherPlantes } from "./composants/cartePlante.js";
import { afficherMeteoWidget } from "./composants/widgetMeteo.js";
const plantes  = await getPlantes();
async function DemarrerApplication() {
    try { 
        afficherTableauDeBord(plantes);
        afficherPlantes(plantes)
        await afficherMeteoWidget()
    } 
    catch (erreur) {
        console.error("Erreur d'initialisation :", erreur);
    }
}

DemarrerApplication()