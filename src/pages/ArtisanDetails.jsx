import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import StarRating from "../components/StarRating.jsx";
import { getArtisanById } from "../services/artisanService.js";
import NotFound from "./NotFound.jsx";

function ArtisanDetails() {
  const { id } = useParams();
  const artisan = getArtisanById(id);

  const [form, setForm] = useState({
    name: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          artisanId: id,
          ...form
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setStatus({
        type: "success",
        message: data.message
      });

      setForm({
        name: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      setStatus({
        type: "danger",
        message: error.message || "Une erreur est survenue."
      });
    } finally {
      setSending(false);
    }
  }

  if (!artisan) {
    return <NotFound />;
  }

  return (
    <main className="artisan-details">

      <section className="page-banner">
        <div className="container">

          <nav aria-label="Fil d'Ariane">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Accueil</Link>
              </li>

              <li className="breadcrumb-item">
                <Link to="/artisans">Artisans</Link>
              </li>

              <li
                className="breadcrumb-item active"
                aria-current="page"
              >
                {artisan.name}
              </li>
            </ol>
          </nav>

          <h1>{artisan.name}</h1>

          <StarRating rating={artisan.note} />

          <p className="mt-3 fw-bold">
            {artisan.specialty}
          </p>

          <p>
            <i
              className="bi bi-geo-alt"
              aria-hidden="true"
            ></i>
            {" "}{artisan.location}
          </p>

        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row g-5">

            <div className="col-12 col-lg-5">
              <div className="artisan-information">

                <h2>À propos</h2>

                <p>{artisan.about}</p>

                <p>
                  <strong>Catégorie :</strong>
                  {" "}{artisan.category}
                </p>

                {artisan.website &&
                  /^https?:\/\//i.test(artisan.website) && (
                  <a
                    href={artisan.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-primary"
                  >
                    Visiter le site web
                    {" "}
                    <i
                      className="bi bi-box-arrow-up-right"
                      aria-hidden="true"
                    ></i>
                  </a>
                )}

              </div>
            </div>

            <div className="col-12 col-lg-7">
              <div className="contact-panel">

                <h2>Contacter cet artisan</h2>

                <p>
                  Remplissez le formulaire pour adresser
                  votre demande à cet artisan.
                </p>

                <p className="small">
                  Tous les champs sont obligatoires.
                </p>

                <form onSubmit={handleSubmit}>

                  <div className="mb-3">
                    <label
                      htmlFor="contact-name"
                      className="form-label"
                    >
                      Nom
                    </label>

                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className="form-control"
                      value={form.name}
                      onChange={handleChange}
                      autoComplete="name"
                      maxLength={100}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label
                      htmlFor="contact-subject"
                      className="form-label"
                    >
                      Objet
                    </label>

                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      className="form-control"
                      value={form.subject}
                      onChange={handleChange}
                      maxLength={150}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="contact-message"
                      className="form-label"
                    >
                      Message
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      className="form-control"
                      rows={6}
                      value={form.message}
                      onChange={handleChange}
                      maxLength={2000}
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={sending}
                  >
                    <i
                      className="bi bi-send"
                      aria-hidden="true"
                    ></i>

                    {" "}
                    {sending
                      ? "Envoi en cours..."
                      : "Envoyer le message"}
                  </button>

                  {status && (
                    <div
                      className={`alert alert-${status.type} mt-3`}
                      role="alert"
                    >
                      {status.message}
                    </div>
                  )}

                </form>

              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

export default ArtisanDetails;