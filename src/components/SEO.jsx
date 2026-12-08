import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getArtisanById } from "../services/artisanService.js";

function SEO() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const siteName = "Trouve ton artisan";

    let title = `${siteName} | Auvergne-Rhône-Alpes`;

    let description =
      "Trouvez et contactez les artisans de la région Auvergne-Rhône-Alpes selon leur métier, leur catégorie et leur localisation.";

    const categories = {
      batiment: "Bâtiment",
      services: "Services",
      fabrication: "Fabrication",
      alimentation: "Alimentation",
    };

    const legalPages = {
      "/mentions-legales": "Mentions légales",
      "/donnees-personnelles": "Données personnelles",
      "/accessibilite": "Accessibilité",
      "/cookies": "Cookies",
    };

    if (pathname === "/artisans") {
      const query = new URLSearchParams(search)
        .get("recherche");

      title = query
        ? `Résultats de recherche | ${siteName}`
        : `Tous les artisans | ${siteName}`;

      description =
        "Découvrez les artisans de la région Auvergne-Rhône-Alpes et trouvez un professionnel adapté à vos besoins.";

    } else if (pathname.startsWith("/categorie/")) {
      const slug = pathname.split("/")[2];
      const category = categories[slug];

      if (category) {
        title = `${category} | ${siteName}`;

        description =
          `Découvrez les artisans de la catégorie ${category} en Auvergne-Rhône-Alpes.`;
      } else {
        title = `Page introuvable | ${siteName}`;
        description = "La page demandée est introuvable.";
      }

    } else if (pathname.startsWith("/artisan/")) {
      const id = pathname.split("/")[2];
      const artisan = getArtisanById(id);

      if (artisan) {
        title =
          `${artisan.name} - ${artisan.specialty} à ${artisan.location} | ${siteName}`;

        description =
          `Découvrez et contactez ${artisan.name}, ${artisan.specialty} à ${artisan.location}.`;
      } else {
        title = `Artisan introuvable | ${siteName}`;
        description = "Cet artisan est introuvable.";
      }

    } else if (legalPages[pathname]) {
      title = `${legalPages[pathname]} | ${siteName}`;
      description =
        `Consultez la page ${legalPages[pathname]} du site ${siteName}.`;

    } else if (pathname !== "/") {
      title = `Page introuvable | ${siteName}`;
      description = "La page demandée est introuvable.";
    }

    document.title = title;

    const metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    if (metaDescription) {
      metaDescription.setAttribute("content", description);
    }
  }, [pathname, search]);

  return null;
}

export default SEO;