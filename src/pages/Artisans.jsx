import { Link, useParams, useSearchParams } from "react-router-dom";
import ArtisanCard from "../components/ArtisanCard.jsx";
import {
  getAllArtisans,
  getArtisansByCategory,
  searchArtisans
} from "../services/artisanService.js";

import NotFound from "./NotFound.jsx";

const categories = {
  batiment: "Bâtiment",
  services: "Services",
  fabrication: "Fabrication",
  alimentation: "Alimentation"
};

function Artisans() {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("recherche")?.trim() || "";

  if (category && !Object.hasOwn(categories, category)) {
    return <NotFound />;
  }

  let artisans = getAllArtisans();
  let title = "Tous les artisans";

  if (category) {
    artisans = getArtisansByCategory(categories[category]);
    title = `Artisans — ${categories[category]}`;
  } else if (query) {
    artisans = searchArtisans(query);
    title = "Résultats de recherche";
  }

  return (
    <main className="artisans-page">

      <section className="page-banner">
        <div className="container">
          <nav aria-label="Fil d'Ariane">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Accueil</Link>
              </li>

              <li
                className="breadcrumb-item active"
                aria-current="page"
              >
                {category ? categories[category] : "Artisans"}
              </li>
            </ol>
          </nav>

          <h1>{title}</h1>

          {query && !category && (
            <p>Votre recherche : « {query} »</p>
          )}

          <p>
            Découvrez les professionnels de la région
            Auvergne-Rhône-Alpes.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">

          <div className="category-filters">
            <Link
              to="/artisans"
              className={`btn ${
                !category && !query
                  ? "btn-primary"
                  : "btn-outline-primary"
              }`}
            >
              Tous
            </Link>

            {Object.entries(categories).map(([slug, name]) => (
              <Link
                key={slug}
                to={`/categorie/${slug}`}
                className={`btn ${
                  category === slug
                    ? "btn-primary"
                    : "btn-outline-primary"
                }`}
              >
                {name}
              </Link>
            ))}
          </div>

          <p className="results-count" role="status">
            {artisans.length} artisan
            {artisans.length !== 1 ? "s" : ""} trouvé
            {artisans.length !== 1 ? "s" : ""}
          </p>

          {artisans.length > 0 ? (
            <div className="row g-4">
              {artisans.map((artisan) => (
                <div
                  className="col-12 col-md-6 col-lg-4"
                  key={artisan.id}
                >
                  <ArtisanCard artisan={artisan} />
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <i
                className="bi bi-search"
                aria-hidden="true"
              ></i>

              <h2>Aucun artisan trouvé</h2>

              <p>
                Essayez une autre recherche par nom,
                métier ou ville.
              </p>

              <Link
                to="/artisans"
                className="btn btn-primary"
              >
                Voir tous les artisans
              </Link>
            </div>
          )}

        </div>
      </section>

    </main>
  );
}

export default Artisans;