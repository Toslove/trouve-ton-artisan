import { Link } from "react-router-dom";
import StarRating from "./StarRating.jsx";

function ArtisanCard({ artisan }) {
  return (
    <article className="artisan-card card h-100">
      <Link
        to={`/artisan/${artisan.id}`}
        className="artisan-card-link"
      >
        <div className="card-body">
          <div className="artisan-icon">
            <i
              className="bi bi-person-workspace"
              aria-hidden="true"
            ></i>
          </div>

          <h3 className="artisan-name">
            {artisan.name}
          </h3>

          <StarRating rating={artisan.note} />

          <p className="artisan-specialty">
            {artisan.specialty}
          </p>

          <p className="artisan-location">
            <i
              className="bi bi-geo-alt"
              aria-hidden="true"
            ></i>
            {" "}{artisan.location}
          </p>

          <span className="artisan-card-action">
            Voir la fiche
            {" "}
            <i
              className="bi bi-arrow-right"
              aria-hidden="true"
            ></i>
          </span>
        </div>
      </Link>
    </article>
  );
}

export default ArtisanCard;