import artisans from "../data/artisans.json";

function normalizeText(value = "") {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function getAllArtisans() {
  return artisans;
}

export function getTopArtisans() {
  return artisans
    .filter((artisan) => artisan.top)
    .slice(0, 3);
}

export function getArtisanById(id) {
  return artisans.find(
    (artisan) => String(artisan.id) === String(id)
  );
}

export function getArtisansByCategory(category) {
  return artisans.filter(
    (artisan) =>
      normalizeText(artisan.category) === normalizeText(category)
  );
}

export function searchArtisans(query) {
  const search = normalizeText(query);

  return artisans.filter((artisan) =>
    [artisan.name, artisan.specialty, artisan.location].some(
      (value) => normalizeText(value).includes(search)
    )
  );
}