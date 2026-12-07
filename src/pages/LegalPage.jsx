import { Link } from "react-router-dom";

function LegalPage({ title }) {
  return (
    <main className="legal-page">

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
                {title}
              </li>
            </ol>
          </nav>

          <h1>{title}</h1>

        </div>
      </section>

      <section className="section-padding">
        <div className="container">
        </div>
      </section>

    </main>
  );
}

export default LegalPage;