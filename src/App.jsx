import { Routes, Route } from "react-router-dom";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import SEO from "./components/SEO.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

import Home from "./pages/Home.jsx";
import Artisans from "./pages/Artisans.jsx";
import ArtisanDetails from "./pages/ArtisanDetails.jsx";
import LegalPage from "./pages/LegalPage.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  return (
    <>
      <SEO />
<ScrollToTop />
<Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/artisans"
          element={<Artisans />}
        />

        <Route
          path="/categorie/:category"
          element={<Artisans />}
        />

        <Route
          path="/artisan/:id"
          element={<ArtisanDetails />}
        />

        <Route
          path="/mentions-legales"
          element={<LegalPage title="Mentions légales" />}
        />

        <Route
          path="/donnees-personnelles"
          element={<LegalPage title="Données personnelles" />}
        />

        <Route
          path="/accessibilite"
          element={<LegalPage title="Accessibilité" />}
        />

        <Route
          path="/cookies"
          element={<LegalPage title="Cookies" />}
        />

        <Route path="*" element={<NotFound />} />

      </Routes>

      <Footer />
    </>
  );
}

export default App;