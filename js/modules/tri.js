
export function trierPlantes(plantes,sortBy) {
switch (sortBy) {
    case "name-asc":
        return [...plantes].sort((a, b) => a.name.localeCompare(b.name, "fr"));
    case "name-desc":
        return [...plantes].sort((a, b) => b.name.localeCompare(a.name, "fr"));
    case "price-asc":
        return [...plantes].sort((a, b) => a.price - b.price);
    case "price-desc":
        return [...plantes].sort((a, b) => b.price - a.price);
    case "qty-asc":
        return [...plantes].sort((a, b) => a.quantity - b.quantity);
    default:
        return plantes
        break;
    }
}
