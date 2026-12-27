import { createFileRoute, Link } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { z } from "zod";

import { AuthModal } from "../components/auth-modal";
import type { AuthMode } from "../lib/auth-validation";

const MEDIA_ROOT = "https://servat-gta-vi-launcher-v2.xshe.workers.dev/media";
const LOGO_URL = `${MEDIA_ROOT}/gta-vi-logo.png`;

export const Route = createFileRoute("/")({
  validateSearch: z.object({ login: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "ISHOWCAT LAUNCHER 2.0" },
      {
        name: "description",
        content: "ISHOWCAT LAUNCHER 2.0 : lance, règle et joue en un clic.",
      },
      { property: "og:title", content: "ISHOWCAT LAUNCHER 2.0" },
      {
        property: "og:description",
        content: "Lance le jeu en un clic, ajuste tes graphismes et retrouve tes sauvegardes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const navItems = [
  { id: "accueil", label: "Accueil" },
  { id: "fonctions", label: "Fonctionnalités" },
  { id: "cloud", label: "Sauvegardes" },
  { id: "apercu", label: "Aperçu" },
  { id: "telecharger", label: "Télécharger" },
  { id: "faq", label: "FAQ" },
];

const marqueeItems = [
  "Sauvegardes en ligne",
  "DLSS · FSR · XeSS",
  "Génération d’images",
  "Composants SHA-256",
  "Console en direct",
  "Mods en un clic",
  "Assistant de configuration",
  "Profil Series S / X",
];

const faqItems = [
  {
    question: "Est-ce que le compte est gratuit ?",
    answer:
      "Oui. Un pseudo et un mot de passe suffisent, aucune adresse e-mail n’est demandée.",
  },
  {
    question: "Mes sauvegardes partent toutes seules ?",
    answer:
      "Oui, dès que tu es connecté dans le launcher : à la fin de chaque partie, au lancement et toutes les 5 minutes si quelque chose a changé. Tu peux couper l’envoi automatique dans ton compte.",
  },
  {
    question: "Comment récupérer ma partie sur un autre PC ?",
    answer:
      "Installe le launcher, connecte-toi : il te propose ta dernière sauvegarde. Tu peux aussi choisir une sauvegarde précise dans l’onglet Compte.",
  },
  {
    question: "Le launcher télécharge-t-il le jeu ?",
    answer:
      "Non. Tu fournis les fichiers du jeu ; le launcher les lit pour les vérifier mais ne les télécharge ni ne les modifie.",
  },
  {
    question: "Mon mot de passe est-il en sécurité ?",
    answer:
      "Il n’est jamais stocké en clair : le serveur garde seulement une empreinte salée (scrypt). Tu peux voir et fermer tes connexions depuis la page Compte.",
  },
  {
    question: "Je peux jouer sans compte ?",
    answer:
      "Oui, avec « Continuer sans compte » sur l’écran de connexion du launcher. Tes parties restent alors seulement sur ton PC.",
  },
];

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 4.5v15l12-7.5z" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5z" />
      <path d="M12 15v-5m0 0-2.5 2.5M12 10l2.5 2.5" />
    </svg>
  );
}

function SlidersIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
      <circle cx="16" cy="6" r="2" />
      <circle cx="10" cy="12" r="2" />
      <circle cx="18" cy="18" r="2" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </svg>
  );
}

function CubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.8 20.5 7.5v9L12 21.2 3.5 16.5v-9z" />
      <path d="M3.8 7.6 12 12l8.2-4.4M12 12v9" />
    </svg>
  );
}

function TerminalIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 9 3 3-3 3M13 15h4" />
    </svg>
  );
}

const features: Array<{ title: string; text: string; icon: ReactNode; hot?: boolean }> = [
  {
    title: "Jouer en un clic",
    text: "Le gros bouton Jouer lance tout. Le launcher se réduit pendant la partie et revient après.",
    icon: <PlayIcon />,
  },
  {
    title: "Sauvegardes en ligne",
    text: "Tes parties, réglages et progression partent sur ton compte à chaque fin de partie. Automatiquement.",
    icon: <CloudIcon />,
    hot: true,
  },
  {
    title: "Réglages rapides",
    text: "Profil console, résolution, DLSS, FSR, XeSS et génération d’images, directement depuis l’accueil.",
    icon: <SlidersIcon />,
  },
  {
    title: "Vérification du PC",
    text: "Processeur, carte graphique, pilote, écran, disque : l’assistant analyse tout à la connexion.",
    icon: <ShieldIcon />,
  },
  {
    title: "Composants vérifiés",
    text: "Chaque fichier nécessaire est contrôlé par empreinte SHA-256 avant d’être utilisé.",
    icon: <CubeIcon />,
  },
  {
    title: "Console en direct",
    text: "Suis le démarrage, les shaders et les FPS en temps réel, avec filtres et copie en un clic.",
    icon: <TerminalIcon />,
  },
];

function Brand() {
  return (
    <a className="brand" href="#accueil" aria-label="ISHOWCAT LAUNCHER, accueil">
      <img src={LOGO_URL} alt="" width="38" height="29" />
      <span className="brand-title">
        ISHOWCAT <i>LAUNCHER</i>
      </span>
      <span className="pill">2.0</span>
    </a>
  );
}

function CountUp({ value, bytes = false }: { value: number; bytes?: boolean }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setCurrent(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 1400);
      setCurrent(value * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [value]);

  return (
    <strong>
      {bytes
        ? `${current.toFixed(1).replace(".", ",")} Mo`
        : Math.round(current).toLocaleString("fr-FR")}
    </strong>
  );
}

function CloudDemo() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let interval: number | undefined;
    let restart: number | undefined;
    let value = 0;

    const stop = () => {
      if (interval !== undefined) window.clearInterval(interval);
      if (restart !== undefined) window.clearTimeout(restart);
      interval = undefined;
      restart = undefined;
    };

    const start = () => {
      stop();
      value = 0;
      setPercent(0);
      setDone(false);
      interval = window.setInterval(() => {
        value = Math.min(100, value + 5);
        setPercent(value);
        if (value >= 100) {
          if (interval !== undefined) window.clearInterval(interval);
          setDone(true);
          restart = window.setTimeout(start, 4200);
        }
      }, 120);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) start();
        else stop();
      },
      { threshold: 0.3 },
    );
    observer.observe(host);
    return () => {
      stop();
      observer.disconnect();
    };
  }, []);

  return (
    <div className="cloud-demo" ref={hostRef} aria-hidden="true">
      <div className="cloud-card">
        <div className="cloud-head">
          <span className="cloud-ic">
            <CloudIcon />
          </span>
          <div>
            <strong>Fin de partie</strong>
            <small className={done ? "done" : ""}>
              {done ? "Partie sauvegardée sur ton compte" : "Envoi sur ton compte…"}
            </small>
          </div>
          <span className="cloud-pct">{Math.round(percent)} %</span>
        </div>
        <div className="cloud-bar">
          <i style={{ width: `${percent}%` }} />
        </div>
        <ul className="cloud-list">
          <li className={`cloud-new ${done ? "show" : ""}`}>
            <span className="dot ok" />
            <b>Fin de partie · aujourd’hui</b>
            <em>392 Ko</em>
          </li>
          <li>
            <span className="dot" />
            <b>Auto · hier, 22:41</b>
            <em>390 Ko</em>
          </li>
          <li>
            <span className="dot pin" />
            <b>Avant la mission finale</b>
            <em>388 Ko</em>
          </li>
        </ul>
      </div>
      <div className="cloud-orbit">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function Index() {
  const search = Route.useSearch();
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    document.body.className = "page-home";
    return () => {
      document.body.className = "";
    };
  }, []);

  useEffect(() => {
    if (search.login === "1") {
      setAuthMode("login");
      setAuthOpen(true);
    }
  }, [search.login]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setShowTop(window.scrollY > window.innerHeight * 0.8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    video.muted = !soundOn;
    if (soundOn) {
      video.volume = 0.6;
      void video.play().catch(() => {});
    }
  }, [soundOn]);

  function openAuth(mode: AuthMode) {
    setAuthMode(mode);
    setAuthOpen(true);
  }

  function handleSpotlight(event: ReactPointerEvent<HTMLElement>) {
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    element.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
    element.style.setProperty("--my", `${event.clientY - bounds.top}px`);
  }

  function handleTilt(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    element.style.setProperty("--ry", `${x * 8}deg`);
    element.style.setProperty("--rx", `${-y * 8}deg`);
  }

  function resetTilt(event: ReactPointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  }

  return (
    <div className="page-home">
      <div className="aurora" aria-hidden="true" />

      <header className={`nav ${scrolled ? "scrolled" : ""}`} id="nav">
        <Brand />
        <nav className="nav-links" aria-label="Sections">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "active" : ""}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          className="menu-toggle"
          id="menu-toggle"
          type="button"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
        <div className="nav-account" id="nav-account">
          <button type="button" className="btn ghost" onClick={() => openAuth("login")}>
            Connexion
          </button>
          <button type="button" className="btn primary sm" onClick={() => openAuth("register")}>
            Créer un compte
          </button>
        </div>
      </header>
      <nav className="mobile-nav" id="mobile-nav" aria-label="Navigation mobile" hidden={!mobileOpen}>
        {navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`} onClick={() => setMobileOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>

      <div
        className="scroll-progress"
        id="scroll-progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
      />

      <main>
        <section className="hero" id="accueil">
          <figure className="hero-film card-glass">
            <video
              className="hero-video"
              id="hero-video"
              ref={heroVideoRef}
              src={`${MEDIA_ROOT}/servat-video-1.mp4`}
              muted
              autoPlay
              loop
              playsInline
              preload="metadata"
            />
            <figcaption>Aperçu en vidéo</figcaption>
            <button
              type="button"
              className="sound-btn"
              id="hero-sound"
              aria-label={soundOn ? "Couper le son" : "Activer le son"}
              title={soundOn ? "Couper le son" : "Activer le son"}
              onClick={() => setSoundOn((value) => !value)}
            >
              {soundOn ? (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
                  <path d="m16 9 6 6M22 9l-6 6" />
                </svg>
              )}
            </button>
          </figure>
          <div className="hero-glow" id="hero-glow" aria-hidden="true" />
          <div className="hero-content card-glass panel-card">
            <div className="panel-head">
              <h1>ISHOWCAT Launcher 2.0</h1>
            </div>
            <p className="lead reveal visible">
              Lance le jeu en un clic, ajuste tes graphismes et retrouve tes sauvegardes depuis ton compte.
            </p>
            <div className="hero-actions reveal visible">
              <a className="btn primary lg" href="#telecharger">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3v12m0 0 5-5m-5 5-5-5M4 19h16" />
                </svg>
                Télécharger le launcher
              </a>
              <button type="button" className="btn glass lg" onClick={() => openAuth("register")}>
                Créer un compte
              </button>
            </div>
            <ul className="hero-stats reveal visible">
              <li>
                <CountUp value={72} />
                <span>joueurs inscrits</span>
              </li>
              <li>
                <CountUp value={223} />
                <span>sauvegardes en ligne</span>
              </li>
              <li>
                <CountUp value={182.1} bytes />
                <span>de parties protégées</span>
              </li>
              <li>
                <strong>1 clic</strong>
                <span>pour jouer</span>
              </li>
            </ul>
            <div className="hero-platform">
              <span>Windows 10 / 11</span> <b id="hero-online">3 joueurs en ligne</b>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span key={`${item}-${index}`}>
                {item}
                {index < marqueeItems.length * 2 - 1 ? <i /> : null}
              </span>
            ))}
          </div>
        </div>

        <section className="section" id="fonctions">
          <div className="section-head reveal">
            <span className="eyebrow">Fonctionnalités</span>
            <h2>Tout ce qu’il faut, rien de trop</h2>
            <p>Un launcher pensé pour aller vite : moins de réglages compliqués, plus de temps en jeu.</p>
          </div>
          <div className="features">
            {features.map((feature) => (
              <article
                className={`feature spot reveal ${feature.hot ? "feature-hot" : ""}`}
                key={feature.title}
                onPointerMove={handleSpotlight}
              >
                {feature.hot ? <span className="feature-badge">Nouveau</span> : null}
                <span className="feature-ic">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="etapes">
          <div className="section-head center reveal">
            <span className="eyebrow">Comment ça marche</span>
            <h2>De zéro à en jeu en 3 étapes</h2>
          </div>
          <ol className="how">
            <li className="how-step reveal">
              <span className="how-num">1</span>
              <h3>Crée ton compte</h3>
              <p>Un pseudo, un mot de passe. Ton compte sert sur le site et dans le launcher.</p>
              <button type="button" className="btn sm" onClick={() => openAuth("register")}>
                Créer mon compte
              </button>
            </li>
            <li className="how-step reveal">
              <span className="how-num">2</span>
              <h3>Installe le launcher</h3>
              <p>Télécharge, connecte-toi : l’assistant analyse ton PC et trouve le jeu.</p>
              <a className="btn sm" href="#telecharger">
                Télécharger
              </a>
            </li>
            <li className="how-step reveal">
              <span className="how-num">3</span>
              <h3>Joue, c’est sauvegardé</h3>
              <p>Clique sur Jouer. À la fin de la partie, tout part sur ton compte tout seul.</p>
              <a className="btn sm" href="#cloud">
                Voir comment
              </a>
            </li>
          </ol>
        </section>

        <section className="section" id="cloud">
          <div className="cloud reveal">
            <div className="cloud-copy">
              <span className="eyebrow">Sauvegardes en ligne</span>
              <h2>Ta progression ne se perd plus jamais</h2>
              <p>
                Le launcher envoie tes parties sur ton compte ISHOWCAT à chaque fin de partie, au lancement et
                toutes les 5 minutes s’il y a du nouveau. Réinstalle Windows, change de PC : connecte-toi et
                récupère tout.
              </p>
              <ul className="checks">
                <li>Parties, réglages du jeu et progression</li>
                <li>Rien n’est renvoyé si rien n’a changé</li>
                <li>Restauration en un clic, avec copie de secours</li>
                <li>Gère, renomme et épingle tes sauvegardes sur le site</li>
              </ul>
              <Link className="btn primary" to="/compte" hash="sauvegardes">
                Mes sauvegardes
              </Link>
            </div>
            <CloudDemo />
          </div>
        </section>

        <section className="section" id="apercu">
          <div className="preview card-glass reveal">
            <div
              className="preview-media tilt"
              onPointerMove={handleTilt}
              onPointerLeave={resetTilt}
            >
              <div className="window-bar">
                <span />
                <span />
                <span />
                <b>GTA VI LAUNCHER · ISHOWCAT 2.0</b>
              </div>
              <video
                src={`${MEDIA_ROOT}/servat-video-2.mp4`}
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
              />
              <div className="window-play">
                <span>▶ Jouer</span>
                <em>Prêt à jouer</em>
              </div>
            </div>
            <div className="preview-copy">
              <span className="eyebrow">Aperçu</span>
              <h2>Une interface qui donne envie de lancer</h2>
              <p>
                Bannière vidéo animée, cartes d’infos en verre, barre latérale lumineuse : le launcher 2.0
                reprend le style nuit violette de Vice City.
              </p>
              <ul className="checks">
                <li>Vidéos en boucle avec réglage du son</li>
                <li>Écran de connexion plein écran et assistant de configuration</li>
                <li>GPU, jeu, composants et profil visibles d’un coup d’œil</li>
                <li>Animations fluides, en pause pendant que tu joues</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="telecharger">
          <div className="download reveal">
            <div className="download-copy">
              <span className="eyebrow">Télécharger</span>
              <h2>Installe ISHOWCAT LAUNCHER 2.0</h2>
              <p id="download-text">Crée ton compte joueur gratuit pour télécharger le launcher.</p>
              <ul className="req">
                <li>
                  <span>Système</span>Windows 10 / 11 64 bits
                </li>
                <li>
                  <span>Carte graphique</span>Direct3D 12, NVIDIA RTX conseillée
                </li>
                <li>
                  <span>Processeur</span>x86-64 avec AVX2
                </li>
                <li>
                  <span>Mémoire</span>16 Go conseillés
                </li>
              </ul>
            </div>
            <div
              className="download-card tilt"
              onPointerMove={handleTilt}
              onPointerLeave={resetTilt}
            >
              <img src={LOGO_URL} alt="" width="90" height="68" />
              <strong>ISHOWCAT LAUNCHER 2.0</strong>
              <span className="download-meta" id="download-meta">
                Windows · 64 bits · 33.0 Mo
              </span>
              <button
                type="button"
                className="btn primary lg wide"
                id="download-btn"
                onClick={() => openAuth("login")}
              >
                Se connecter pour télécharger
              </button>
              <span className="download-note" id="download-note" />
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="section-head center reveal">
            <span className="eyebrow">Questions</span>
            <h2>Les questions qu’on nous pose</h2>
          </div>
          <div className="faq reveal">
            {faqItems.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section" id="go">
          <div className="cta card-glass reveal">
            <img src={LOGO_URL} alt="" width="72" height="55" />
            <div className="cta-copy">
              <h2>
                Télécharge <span className="grad">ISHOWCAT 2.0</span>
              </h2>
              <p>Connecte-toi pour télécharger le launcher et retrouver tes sauvegardes.</p>
            </div>
            <div className="hero-actions">
              <a className="btn primary" href="#telecharger">
                Télécharger
              </a>
              <button type="button" className="btn" onClick={() => openAuth("register")}>
                Créer un compte
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <Brand />
          <p className="muted">Lance, règle et joue. Tes parties restent sur ton compte.</p>
        </div>
        <nav className="footer-links" aria-label="Liens">
          <div>
            <b>Launcher</b>
            <a href="#fonctions">Fonctionnalités</a>
            <a href="#cloud">Sauvegardes</a>
            <a href="#telecharger">Télécharger</a>
          </div>
          <div>
            <b>Compte</b>
            <Link to="/compte">Paramètres</Link>
            <Link to="/compte" hash="sauvegardes">
              Mes sauvegardes
            </Link>
            <a href="#faq">Questions</a>
          </div>
        </nav>
        <div className="footer-bottom">
          <span>© ISHOWCAT LAUNCHER 2.0</span>
          <span className="muted">Projet de fan, non affilié à Rockstar Games ni à Take-Two Interactive.</span>
        </div>
      </footer>

      <button
        type="button"
        className={`to-top ${showTop ? "show" : ""}`}
        id="to-top"
        aria-label="Revenir en haut"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5m0 0-6 6m6-6 6 6" />
        </svg>
      </button>

      <AuthModal
        open={authOpen}
        mode={authMode}
        onModeChange={setAuthMode}
        onClose={() => setAuthOpen(false)}
      />
      <div className="toast" id="toast" role="status" aria-live="polite" />
    </div>
  );
}
