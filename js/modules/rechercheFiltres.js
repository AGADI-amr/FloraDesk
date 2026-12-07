export function filtrerPlantes(plantes, recherche, filterBy) {
  const search = recherche.trim().toLowerCase();
  const filteredPlantes = plantes.filter(plant => {
    const RechercheFilter =
      plant.name.toLowerCase().includes(search) ||
      plant.scientificName.toLowerCase().includes(search);

    const CategorieFilter = filterBy === "all" || plant.category === filterBy;

    return RechercheFilter && CategorieFilter;
  });
  return filteredPlantes;
}
