import { useEffect } from "react";
import { useHashRoute } from "./hooks/useHashRoute.js";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import Breadcrumb from "./components/Breadcrumb.jsx";
import BackToTop from "./components/BackToTop.jsx";
import HomePage from "./pages/HomePage.jsx";
import ForgePage from "./pages/ForgePage.jsx";
import WarbandsPage from "./pages/WarbandsPage.jsx";
import GuildesPage from "./pages/GuildesPage.jsx";
import PeuplesPage from "./pages/PeuplesPage.jsx";
import ProfessionsPage from "./pages/ProfessionsPage.jsx";
import GlossairePage from "./pages/GlossairePage.jsx";
import QuizPage from "./pages/QuizPage.jsx";
import ComparateurPage from "./pages/ComparateurPage.jsx";
import RosterPage from "./pages/RosterPage.jsx";
import TimelinePage from "./pages/TimelinePage.jsx";
import RegionsPage from "./pages/RegionsPage.jsx";
import DragonsPage from "./pages/DragonsPage.jsx";
import PantheonPage from "./pages/PantheonPage.jsx";
import CoffrePage from "./pages/CoffrePage.jsx";

const PAGES = {
  forge: ForgePage,
  warbands: WarbandsPage,
  guildes: GuildesPage,
  peuples: PeuplesPage,
  professions: ProfessionsPage,
  glossaire: GlossairePage,
  quiz: QuizPage,
  comparateur: ComparateurPage,
  roster: RosterPage,
  timeline: TimelinePage,
  regions: RegionsPage,
  dragons: DragonsPage,
  pantheon: PantheonPage,
  coffre: CoffrePage,
};

export default function App() {
  const [route, navigate] = useHashRoute();
  const isHome = route === "accueil";
  const Page = PAGES[route] || ForgePage;

  // Remonter en haut à chaque changement de page
  useEffect(() => { window.scrollTo(0, 0); }, [route]);

  return (
    <div className="app">
      <SiteHeader route={route} navigate={navigate} />

      {isHome ? (
        <HomePage navigate={navigate} />
      ) : (
        <main className="shell page">
          <Breadcrumb route={route} navigate={navigate} />
          <Page />
        </main>
      )}

      <SiteFooter navigate={navigate} />
      <BackToTop />
    </div>
  );
}
