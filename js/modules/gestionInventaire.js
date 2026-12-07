import { findplantByID, showErrorPopUP } from "../utils/utils.js";

export function supprimer(plantes,plantId) {
  const plantIndex = findplantByID(plantes,plantId);
  if (plantIndex != -1) {
    plantes.splice(plantIndex,1)
  } 
 else {
  showErrorPopUP("Erreur : Échec lors de la suppression")
 } 
  return plantes
}