import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="not-found-page">
      <div className="container text-center">

        <div className="error-illustration" aria-hidden="true">
          <i className="bi bi-signpost-split"></i>
        </div>

        <h1>404</h1>

        <h2>Page introuvable</h2>

        <p>
          La page que vous recherchez n'existe pas
          ou n'est plus disponible.
        </p>

        <Link to="/" className="btn btn-primary">
          <i
            className="bi bi-house"
            aria-hidden="true"
          ></i>
          {" "}Retour à l'accueil
        </Link>

      </div>
    </main>
  );
}

export default NotFound;