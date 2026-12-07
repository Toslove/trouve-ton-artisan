import { Link } from "react-router-dom";
import ArtisanCard from "../components/ArtisanCard.jsx";
import { getTopArtisans } from "../services/artisanService.js";

const steps = [
  {
    number: 1,
    icon: "bi-grid",
    text: "Choisir la catégorie d'artisanat dans le menu."
  },
  {
    number: 2,
    icon: "bi-person-check",
    text: "Choisir un artisan."
  },
  {
    number: 3,
    icon: "bi-envelope",
    text: "Le contacter via le formulaire de contact."
  },
  {
    number: 4,
    icon: "bi-clock",
    text: "Une réponse sera apportée sous 48h."
  }
];

function Home() {
  const topArtisans = getTopArtisans();

  return (
    <main>
      <section className="home-hero">
        <div className="container text-center">
          <span className="hero-label">
            Auvergne-Rhône-Alpes
          </span>

          <h1>Trouve ton artisan</h1>

          <p>
            Découvrez les artisans de votre région
            et trouvez le professionnel adapté à vos besoins.
          </p>

          <Link to="/artisans" className="btn btn-primary">
            Découvrir les artisans
            {" "}
            <i
              className="bi bi-arrow-right"
              aria-hidden="true"
            ></i>
          </Link>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <h2 className="section-title">
            Comment trouver mon artisan ?
          </h2>

          <div className="row g-4">
            {steps.map((step) => (
              <div
                className="col-12 col-sm-6 col-lg-3"
                key={step.number}
              >
                <div className="step-card h-100">
                  <span className="step-number">
                    {step.number}
                  </span>

                  <i
                    className={`bi ${step.icon} step-icon`}
                    aria-hidden="true"
                  ></i>

                  <p>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-light-blue">
        <div className="container">
          <h2 className="section-title">
            Les trois artisans du mois
          </h2>

          <div className="row g-4">
            {topArtisans.map((artisan) => (
              <div
                className="col-12 col-md-6 col-lg-4"
                key={artisan.id}
              >
                <ArtisanCard artisan={artisan} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;