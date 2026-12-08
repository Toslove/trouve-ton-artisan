import { Link } from "react-router-dom";
import errorImage from "../assets/images/erreur-404.svg";

function NotFound() {
  return (
    <main className="not-found-page section-padding">
      <div className="container text-center">

        <img
          src={errorImage}
          alt=""
          className="error-illustration"
          width="640"
          height="320"
        />

        <h1 className="display-1 fw-bold">404</h1>

        <h2>Page introuvable</h2>

        <p className="mb-4">
          La page que vous recherchez n'existe pas
          ou n'est plus disponible.
        </p>

        <Link to="/" className="btn btn-primary">
          <i
            className="bi bi-house-door me-2"
            aria-hidden="true"
          ></i>
          Retour à l'accueil
        </Link>

      </div>
    </main>
  );
}

export default NotFound;