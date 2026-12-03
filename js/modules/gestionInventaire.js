import { recupererDonnesFormulaire } from "../composants/formulairePlante.js";
import { findplantByID } from "../utils/utils.js";

export function ajouter(plantes) {
    const plant = recupererDonnesFormulaire();
    plantes.push(plant)
};
export function modifier(plantes,plantId) {
  const plantIndex = findplantByID(plantes,plantId);
  if (plantIndex != -1) {
    plantes[plantIndex] = recupererDonnesFormulaire();
  }
}
export function supprimer(plantes,plantId) {
  const plantIndex = findplantByID(plantes,plantId);
  if (plantIndex != -1) {
        plantes.splice(plantIndex,1)
    }
}