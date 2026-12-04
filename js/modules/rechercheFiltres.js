function filterPlantesParCategEtRecherche(plantes,recherche,filterBy) {
    const ReposFiltered = plantes.filter(plant => {
        if (recherche.trim() ==="") {
            return filterBy === "Tous" || plant.categorie === filterBy;
        }
        else {
            return plant.name.toLowerCase().includes(recherche.toLowerCase()) &&
            filterBy === "Tous" || plant.categorie === filterBy ;
        }
    })
}