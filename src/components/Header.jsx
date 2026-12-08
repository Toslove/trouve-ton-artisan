import logo from "../assets/images/logo.png";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

function Header() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function handleSearch(event) {
    event.preventDefault();

    if (search.trim()) {
      navigate(`/artisans?recherche=${encodeURIComponent(search.trim())}`);
      setSearch("");
    }
  }

  return (
    <header className="site-header">
      <nav
        className="navbar navbar-expand-lg"
        aria-label="Navigation principale"
      >
        <div className="container">
        <Link className="navbar-brand" to="/">
         <img
             src={logo}
            alt="Trouve ton artisan - Accueil"
            className="site-logo"
            width="220"
             height="48"
         />
        </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavigation"
            aria-controls="mainNavigation"
            aria-expanded="false"
            aria-label="Ouvrir ou fermer le menu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse"
            id="mainNavigation"
          >
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <NavLink className="nav-link" to="/categorie/batiment">
                  Bâtiment
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/categorie/services">
                  Services
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/categorie/fabrication">
                  Fabrication
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/categorie/alimentation">
                  Alimentation
                </NavLink>
              </li>
            </ul>

            <form
              className="search-form d-flex"
              role="search"
              onSubmit={handleSearch}
            >
              <input
                className="form-control"
                type="search"
                placeholder="Rechercher un artisan"
                aria-label="Rechercher par nom, métier ou ville"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                required
              />

              <button
                className="btn btn-primary"
                type="submit"
                aria-label="Lancer la recherche"
              >
                <i className="bi bi-search" aria-hidden="true"></i>
              </button>
            </form>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;