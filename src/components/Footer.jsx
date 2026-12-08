import { Link } from "react-router-dom";

const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4">

          <div className="col-12 col-md-4">
            <Link to="/" className="footer-brand">
              <i className="bi bi-tools" aria-hidden="true"></i>
              {" "}Trouve ton artisan
            </Link>

            <p className="mt-3">
              Retrouvez les artisans et les savoir-faire
              de la région Auvergne-Rhône-Alpes.
            </p>
          </div>

          <div className="col-12 col-md-4">
            <h2 className="footer-title">Informations légales</h2>

            <ul className="list-unstyled footer-links">
              <li>
                <Link to="/mentions-legales">
                  Mentions légales
                </Link>
              </li>

              <li>
                <Link to="/donnees-personnelles">
                  Données personnelles
                </Link>
              </li>

              <li>
                <Link to="/accessibilite">
                  Accessibilité
                </Link>
              </li>

              <li>
                <Link to="/cookies">
                  Cookies
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-12 col-md-4">
            <h2 className="footer-title">Contact</h2>

            <address>
              Région Auvergne-Rhône-Alpes
              <br />
              101 cours Charlemagne
              <br />
              CS 20033
              <br />
              69269 LYON CEDEX 02
              <br />
              France
            </address>

            <a href="tel:+33426734000">
              <i className="bi bi-telephone" aria-hidden="true"></i>
              {" "}+33 (0)4 26 73 40 00
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p className="mb-0">
            © {currentYear} Trouve ton artisan
            — Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;