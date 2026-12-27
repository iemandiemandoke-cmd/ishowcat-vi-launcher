import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";

const LOGO_URL = "https://servat-gta-vi-launcher-v2.xshe.workers.dev/media/gta-vi-logo.png";

export const Route = createFileRoute("/compte")({
  head: () => ({
    meta: [
      { title: "Paramètres du compte · ISHOWCAT LAUNCHER 2.0" },
      {
        name: "description",
        content: "Retrouve tes paramètres et tes sauvegardes ISHOWCAT LAUNCHER.",
      },
      { property: "og:title", content: "Paramètres du compte · ISHOWCAT LAUNCHER 2.0" },
      {
        property: "og:description",
        content: "Tes sauvegardes de jeu et tes réglages sont rangés dans ton compte.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AccountPage,
});

function AccountPage() {
  useEffect(() => {
    document.body.className = "page-account";
    return () => {
      document.body.className = "";
    };
  }, []);

  return (
    <div className="page-account">
      <div className="aurora" aria-hidden="true" />
      <header className="nav scrolled" id="nav">
        <Link className="brand" to="/" aria-label="ISHOWCAT LAUNCHER, accueil">
          <img src={LOGO_URL} alt="" width="38" height="29" />
          <span className="brand-title">
            ISHOWCAT <i>LAUNCHER</i>
          </span>
          <span className="pill">2.0</span>
        </Link>
        <nav className="nav-links" aria-label="Sections">
          <Link to="/">Accueil</Link>
          <Link to="/" hash="telecharger">
            Télécharger
          </Link>
          <Link to="/compte" className="active">
            Paramètres
          </Link>
        </nav>
        <div className="nav-account" />
      </header>

      <main className="settings-page">
        <section className="settings-locked card-glass" id="locked">
          <img src={LOGO_URL} alt="" width="72" height="55" />
          <h1>Connecte-toi pour voir tes paramètres</h1>
          <p>Tes sauvegardes de jeu et tes réglages sont rangés dans ton compte.</p>
          <Link className="btn primary lg" to="/" search={{ login: "1" }}>
            Se connecter
          </Link>
          <p className="demo-note">Démo : les comptes ne sont pas encore connectés.</p>
        </section>
      </main>
    </div>
  );
}
