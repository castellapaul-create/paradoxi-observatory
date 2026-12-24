import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

import { useReveal } from "@/hooks/use-reveal";
import logoWhite from "@/assets/site/logo-white.png";
import heroProfil from "@/assets/site/hero-profil.jpg";
import imgOrigami from "@/assets/site/origami.jpg";
import imgGyroscope from "@/assets/site/gyroscope.jpg";
import imgPlanete from "@/assets/site/planete.jpg";
import imgFrequences from "@/assets/site/frequences.jpg";
import imgAnneaux from "@/assets/site/anneaux.jpg";
import imgAtlas from "@/assets/site/atlas.jpg";
import imgProfilOmbre from "@/assets/site/profil-ombre.jpg";
import imgFente from "@/assets/site/fente.jpg";
import imgEclipse from "@/assets/site/eclipse.jpg";
import imgCouronne from "@/assets/site/couronne.jpg";
import imgConstruction from "@/assets/site/logo-construction.jpg";
import portraitPaul from "@/assets/site/portrait-paul.jpg";
import carnet001 from "@/assets/site/carnet-001.jpg";
import carnet002 from "@/assets/site/carnet-002.jpg";
import carnet003 from "@/assets/site/carnet-003.jpg";
import carnet004 from "@/assets/site/carnet-004.jpg";
import carnet005 from "@/assets/site/carnet-005.jpg";
import carnet006 from "@/assets/site/carnet-006.jpg";
import frq001 from "@/assets/site/frq-001.webp";

const LINKEDIN = "https://www.linkedin.com/in/paul-c-977b70153/";
const INSTAGRAM = "https://www.instagram.com/paradoxi.observatory/";
const TELEGRAM = "https://t.me/paradoxiobservatory";

const PUBLICATIONS = [
  {
    num: "01",
    img: imgOrigami,
    alt: "Avion en papier en points lumineux",
    title: "Prises de position",
    text: "Chaque entrée est partagée au moment où elle est prise, avec son stop et son objectif. Pas après coup, pas seulement quand elle gagne.",
  },
  {
    num: "02",
    img: imgGyroscope,
    alt: "Gyroscope ancien en points lumineux",
    title: "Recaps codés",
    text: "Chaque trade clôturé reçoit un code et un résultat en % du compte. Les gains comme les sorties à zéro, dans le même format.",
  },
  {
    num: "03",
    img: imgPlanete,
    alt: "Planète en croissant entourée d'un anneau",
    title: "Carnets de l'Observatoire",
    text: "Une série numérotée sur ce qui ne se voit pas sur un graphique : l'attente, le risque, la précision, la décision.",
  },
  {
    num: "04",
    img: imgFrequences,
    alt: "Onde sonore en points lumineux",
    title: "Frequences",
    text: "Une série audio, à ma voix, sur ce qui se joue avant le clic : la peur, l'envie, le besoin de reprendre la main. Diffusée sur LinkedIn.",
  },
];

const PRINCIPES = [
  { title: "Risque fixe", text: "1 % du compte par trade. Jamais plus, quelle que soit la conviction." },
  { title: "Le plan avant l'entrée", text: "Stop et objectif sont posés avant d'entrer. Le trade se juge sur le respect du plan, pas sur son résultat." },
  { title: "Transparence totale", text: "Les pertes sont publiées comme les gains. Un résultat sans ses pertes ne dit rien." },
  { title: "Peu de trades, tous choisis", text: "Une semaine sans entrée n'est pas une semaine perdue. Rester à l'écart, c'est déjà prendre position." },
];

const CARNETS = [
  { img: carnet001, label: "001 · L'OBSERVATION", alt: "Carnet 001, mains réglant une lunette ancienne" },
  { img: carnet002, label: "002 · LE JOURNAL", alt: "Carnet 002, main écrivant dans un carnet en cuir" },
  { img: carnet003, label: "003 · LA PATIENCE", alt: "Carnet 003, main tenant un sablier ancien" },
  { img: carnet004, label: "004 · LE RISQUE", alt: "Carnet 004, mains posant un poids sur une balance" },
  { img: carnet005, label: "005 · LA PRÉCISION", alt: "Carnet 005, mains d'horloger sur un mouvement de montre" },
  { img: carnet006, label: "006 · LA CARTE", alt: "Carnet 006, carte céleste et boussole" },
];

// FREQUENCIES : une jacket par épisode, ajoutée chaque mercredi
const FREQUENCES = [
  { img: frq001, viewer: "/frequencies/001/viewer.html", link: "https://www.linkedin.com/feed/update/urn:li:activity:7541481408972607488/", code: "PO_FRQ-001", title: "L'illusion de la maîtrise", date: "23.12.2026", duree: "2 MIN 59", desc: "Après une perte, pourquoi vouloir reprendre position tout de suite ? Dans cette première transmission, je parle du besoin de reprendre le contrôle.", alt: "Jacket de la transmission FREQUENCIES 001, sachet argenté gravé du symbole PARADOXI" },
];

const FAQ = [
  { q: "Qu'est-ce que PARADOXI Observatory ?", a: "Un observatoire indépendant où un trader Forex en swing publie ses positions, ses résultats et ses réflexions, en toute transparence." },
  { q: "Pourquoi les inscriptions sont-elles fermées ?", a: "L'Observatoire ne propose pas d'accès payant pour le moment. Les prochaines ouvertures seront annoncées sur LinkedIn." },
  { q: "La stratégie est-elle partagée ?", a: "Non. Les positions et les résultats sont publics, la méthode reste privée." },
  { q: "Où suivre les publications ?", a: "Sur LinkedIn pour les positions et les recaps, sur le canal Telegram The Paradoxi pour suivre les trades au fil de l'eau, et sur Instagram pour les Carnets de l'Observatoire." },
  { q: "Est-ce un conseil en investissement ?", a: "Non. Tout le contenu est éducatif et informatif. Le trading comporte un risque élevé de perte en capital." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PARADOXI Observatory — La structure d'abord" },
      {
        name: "description",
        content:
          "Un observatoire indépendant de swing trading sur le Forex. Chaque position est documentée en public, avec un risque fixe et des résultats publiés en %, pertes comprises.",
      },
      { property: "og:title", content: "PARADOXI Observatory — La structure d'abord" },
      {
        property: "og:description",
        content: "Swing trading sur le Forex, documenté en public. Risque fixe, résultats en %, pertes comprises.",
      },
      { property: "og:type", content: "website" },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      },
    ],
    links: [
      { rel: "canonical", href: "https://www.paradoxi-observatory.com/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Saira:wght@400;500&display=swap",
      },
    ],
  }),
  component: Index,
});

function useParadoxiMotion() {
  useEffect(() => {
    const w = window as Window & {
      ParadoxiMotion?: () => void | (() => void);
    };
    let dispose: void | (() => void);
    const init = () => {
      dispose = w.ParadoxiMotion?.();
    };
    const s = document.createElement("script");
    if (w.ParadoxiMotion) init();
    else {
      s.src = "/paradoxi-motion.js";
      s.setAttribute("data-manual", "");
      s.onload = init;
      document.head.appendChild(s);
    }
    return () => {
      s.onload = null;
      s.remove();
      if (typeof dispose === "function") dispose();
    };
  }, []);
}

function Index() {
  useReveal();
  useParadoxiMotion();
  return (
    <div className="pdo">
      <PdoStyles />
      <Nav />
      <Hero />
      <Marquee />
      <Publications />
      <Band img={imgAnneaux} label="CARNET 001 · L'OBSERVATION" quote="Rester à l'écart, c'est déjà prendre position." />
      <Principes />
      <Carnets />
      <Frequences />
      <Rejoindre />
      <Band img={imgAtlas} label="PRINCIPE · TRANSPARENCE" quote="Un résultat sans ses pertes ne dit rien." />
      <Fondateur />
      <Faq />
      <FinalCta />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#top" aria-label="PARADOXI Observatory, accueil">
          <img className="logo" src={logoWhite} alt="PARADOXI Observatory" />
        </a>
        <nav className="nav-links" aria-label="Navigation principale">
          <a href="#observatoire">L'Observatoire</a>
          <a href="#publications">Publications</a>
          <a href="#carnets">Carnets</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="nav-actions">
          <span className="pill-closed">Inscriptions fermées</span>
          <a className="btn-light" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Suivre sur LinkedIn ↗︎</a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero grid-bg">
      <img className="hero-img" src={heroProfil} alt="" aria-hidden="true" />
      <div className="wrap hero-copy">
        <span className="badge in">PARADOXI Observatory</span>
        <h1 className="in d1">La structure d'abord.</h1>
        <p className="lede in d2">
          Un observatoire indépendant de swing trading sur le Forex. Chaque position est documentée en public, avec un risque fixe par trade et des résultats publiés en %, pertes comprises.
        </p>
        <div className="actions in d3">
          <a className="btn-light lg" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Suivre les publications ↗︎</a>
          <a className="btn-ghost lg" href="#publications">Ce que l'Observatoire publie</a>
        </div>
        <span className="meta in d4">Inscriptions fermées · Swing · Structure · Discipline</span>
      </div>
      <div className="wrap">
        <div className="board in d5">
          <div className="board-card">
            <span className="k">Dernier recap</span>
            <span className="code">PO_SW-01 · GBPCAD</span>
            <span className="big">+2,73 %</span>
            <span className="muted">Long · tenu 29 h · 1 % risqué</span>
          </div>
          <div className="board-card">
            <span className="k">Positions publiées · décembre</span>
            <div className="row"><span>GBPCAD</span><span>+2,73 %</span></div>
            <div className="row"><span>EURCHF</span><span className="muted">−0,06 %</span></div>
            <div className="row"><span>CADJPY</span><span className="faint">ouverte</span></div>
            <div className="row"><span>AUDNZD</span><span className="faint">ouverte</span></div>
          </div>
          <div className="board-card photo">
            <img src={carnet001} alt="Carnet de l'Observatoire 001, mains réglant une lunette ancienne" />
            <span className="code over">CARNET 001 · L'OBSERVATION</span>
          </div>
          <div className="board-card">
            <span className="k">Cadre</span>
            <div className="row"><span className="muted">Risque par trade</span><span>1 %</span></div>
            <div className="row"><span className="muted">Résultats</span><span>en %</span></div>
            <div className="row"><span className="muted">Pertes</span><span>publiées</span></div>
            <div className="row"><span className="muted">Signaux à copier</span><span>aucun</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <section className="marquee">
      <div className="marquee-row">
        <span>Prises de position en direct</span>
        <span>Recaps codés</span>
        <span>Résultats en %</span>
        <span>Pertes publiées</span>
        <span>Carnets de l'Observatoire</span>
        <span>Risque fixe</span>
      </div>
    </section>
  );
}

function Publications() {
  return (
    <section id="publications" className="section">
      <div className="wrap stack-48">
        <div className="head">
          <span className="eyebrow reveal">Ce que l'Observatoire publie</span>
          <h2 className="reveal">Tout est publié. Rien n'est à copier.</h2>
          <p className="body reveal">Les positions, les résultats et les réflexions sont partagés en public. La méthode, elle, reste privée.</p>
        </div>
        <div className="cards">
          {PUBLICATIONS.map((p) => (
            <article key={p.num} className="card reveal">
              <img className="card-img" src={p.img} alt={p.alt} loading="lazy" />
              <span className="code">{p.num}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Band({ img, label, quote }: { img: string; label: string; quote: string }) {
  return (
    <section className="band">
      <img className="band-img" src={img} alt="" aria-hidden="true" loading="lazy" />
      <div className="wrap band-copy">
        <span className="code reveal">{label}</span>
        <p className="band-quote reveal">{quote}</p>
      </div>
    </section>
  );
}

function Principes() {
  return (
    <section id="observatoire" className="section">
      <div className="wrap split">
        <div className="head">
          <span className="eyebrow reveal">Les principes</span>
          <h2 className="reveal">Un cadre, pas une opinion.</h2>
          <p className="body reveal">L'Observatoire ne vend ni signaux ni promesses. Il montre ce que donne un process tenu dans la durée, semaine après semaine.</p>
        </div>
        <div className="list">
          {PRINCIPES.map((p) => (
            <div key={p.title} className="list-item focus">
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Carnets() {
  return (
    <section id="carnets" className="section bordered">
      <div className="wrap stack-40">
        <div className="head-row">
          <div className="head">
            <span className="eyebrow reveal">Carnets de l'Observatoire</span>
            <h2 className="reveal">Ce que le graphique ne montre pas.</h2>
          </div>
          <a className="btn-ghost" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Voir sur Instagram ↗︎</a>
        </div>
        <div className="carnets">
          {CARNETS.map((c) => (
            <figure key={c.label} className="reveal">
              <img src={c.img} alt={c.alt} loading="lazy" />
              <figcaption className="code">{c.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Frequences() {
  const [latest, ...past] = FREQUENCES;
  return (
    <section id="frequences" className="section bordered" data-num={latest.code.slice(-3)} data-title={latest.title} data-desc={latest.desc} data-link={latest.link ?? LINKEDIN}>
      <div className="wrap stack-40">
        <div className="head-row">
          <div className="head">
            <span className="eyebrow reveal">Frequences</span>
            <h2 className="reveal">Ce qui se joue avant le clic.</h2>
            <p className="body reveal">Une transmission audio par semaine, à ma voix. Nouvel épisode chaque mercredi sur LinkedIn.</p>
          </div>
        </div>
        <div className="frq-feature reveal">
          {latest.viewer ? (
            <figure className="frq-stage frq-3d">
              <iframe
                src={latest.viewer}
                loading="lazy"
                title={`Pochette 3D de FREQUENCIES ${latest.code.slice(-3)}, ${latest.title}`}
              />
            </figure>
          ) : (
          <figure className="frq-stage">
              <div className="frq-float">
                <div className="frq-turn" style={{ ["--jk" as string]: `url(${latest.img})` }}>
                  <img className="frq-face frq-front" src={latest.img} alt={latest.alt} />
                  <span className="frq-sheen" aria-hidden="true" />
                  <img className="frq-face frq-back" src={latest.img} alt="" aria-hidden="true" />
                </div>
                <span className="frq-rim" aria-hidden="true" />
              </div>
              <span className="frq-floor" aria-hidden="true" />
            </figure>
          )}
          <div className="frq-info">
            <span className="code">Dernière transmission</span>
            <h3>{latest.title}</h3>
            <span className="code">{latest.code} · {latest.duree} · {latest.date}</span>
            <a className="btn-ghost" href={latest.link ?? LINKEDIN} target="_blank" rel="noopener noreferrer">Écouter sur LinkedIn ↗︎</a>
          </div>
        </div>
        {past.length > 0 && (
          <div className="carnets jackets">
            {past.map((f) => (
              <figure key={f.code} className="reveal">
                <img src={f.img} alt={f.alt} loading="lazy" />
                <figcaption className="code">{f.code} · {f.title}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Rejoindre() {
  return (
    <section id="rejoindre" className="rejoindre bordered">
      <img className="rejoindre-img" src={imgProfilOmbre} alt="" aria-hidden="true" loading="lazy" />
      <div className="wrap rejoindre-copy">
        <span className="caps reveal">POURQUOI REJOINDRE L'OBSERVATOIRE</span>
        <h2 className="xl reveal">Conçu pour ceux qui observent.</h2>
        <p className="body lg reveal">
          Un cadre de risque clair, des positions documentées et un historique public, gains et pertes compris. Chaque publication montre ce qui a été fait, et ce qu'il reste à travailler.
        </p>
        <div className="actions center reveal">
          <a className="btn-light lg" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Rejoindre l'Observatoire ↗︎</a>
          <a className="btn-dark lg" href="#publications">Voir les publications</a>
        </div>
      </div>
    </section>
  );
}

function Fondateur() {
  return (
    <section className="section bordered fondateur">
      <img className="fondateur-bg" src={imgFente} alt="" aria-hidden="true" loading="lazy" />
      <div className="wrap split center-items">
        <div className="portrait">
          <img src={portraitPaul} alt="Portrait de Paul Castella, fondateur de PARADOXI Observatory" loading="lazy" />
        </div>
        <div className="head">
          <span className="eyebrow reveal">Le fondateur</span>
          <h2 className="reveal">Paul Castella</h2>
          <p className="body reveal">Trader Forex en swing et coach swing chez Breakout Trading Academy. PARADOXI Observatory est l'endroit où il rend son trading public, trade après trade.</p>
          <p className="body reveal">Pas de signaux, pas de raccourci. Juste un process, appliqué et documenté.</p>
          <div className="actions">
            <a className="btn-ghost" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn ↗︎</a>
            <a className="btn-ghost" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram ↗︎</a>
            <a className="btn-ghost" href={TELEGRAM} target="_blank" rel="noopener noreferrer">Telegram ↗︎</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="section bordered">
      <div className="wrap split">
        <div className="head">
          <span className="eyebrow reveal">FAQ</span>
          <h2 className="reveal">Questions fréquentes</h2>
          <img className="faq-img" src={imgEclipse} alt="Éclipse en points lumineux" loading="lazy" />
        </div>
        <div className="list">
          {FAQ.map((f, i) => (
            <details key={f.q} className="faq-item" open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="final bordered">
      <img className="final-img" src={imgCouronne} alt="" aria-hidden="true" loading="lazy" />
      <div className="wrap final-copy">
        <h2 className="reveal">Inscriptions fermées.</h2>
        <p className="body reveal">Les prochaines ouvertures seront annoncées sur LinkedIn. En attendant, chaque position est publiée sur LinkedIn et sur le canal Telegram.</p>
        <div className="actions center reveal">
          <a className="btn-light lg" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Suivre sur LinkedIn ↗︎</a>
          <a className="btn-ghost lg" href={TELEGRAM} target="_blank" rel="noopener noreferrer">Canal Telegram ↗︎</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <img className="footer-art" src={imgConstruction} alt="" aria-hidden="true" />
      <div className="wrap footer-inner">
        <div className="footer-cols">
          <div className="footer-brand">
            <img className="logo" src={logoWhite} alt="PARADOXI Observatory" />
            <span className="muted">La structure d'abord.</span>
            <span className="rule" />
            <div className="socials">
              <a href={LINKEDIN} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>
              </a>
              <a href={INSTAGRAM} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5v.01" /></svg>
              </a>
              <a href={TELEGRAM} aria-label="Telegram" target="_blank" rel="noopener noreferrer">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21 4 3 11l6 2.5M21 4l-3 16-9-6.5M21 4 9 13.5V19l3-3.5" /></svg>
              </a>
            </div>
          </div>
          <nav aria-label="L'Observatoire" className="footer-col">
            <span className="footer-title">L'Observatoire</span>
            <a href="#publications">Publications</a>
            <a href="#observatoire">Principes</a>
            <a href="#carnets">Carnets</a>
            <a href="#faq">FAQ</a>
          </nav>
          <nav aria-label="PARADOXI" className="footer-col">
            <span className="footer-title">PARADOXI</span>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={TELEGRAM} target="_blank" rel="noopener noreferrer">Telegram</a>
            <a href="/mentions-legales">Mentions légales</a>
            <a href="/confidentialite">Confidentialité</a>
          </nav>
          <div className="footer-cta">
            <span className="footer-claim">Observer avant d'agir.</span>
            <p className="muted">Les inscriptions sont fermées. Les prochaines ouvertures seront annoncées sur LinkedIn.</p>
            <a className="btn-light" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Suivre sur LinkedIn ↗︎</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Contenu éducatif et informatif uniquement. PARADOXI Observatory ne constitue en aucun cas un conseil en investissement. Le trading comporte un risque élevé de perte en capital.</p>
          <span>© {new Date().getFullYear()} PARADOXI Observatory</span>
        </div>
      </div>
    </footer>
  );
}

function PdoStyles() {
  return (
    <style>{`
.pdo{ --bg:#0a0a0a; --card:#0e0e0e; --card2:#121212; --text:#f5f5f5; --muted:#a3a3a3; --faint:#8a8a8a; --line:rgba(255,255,255,.08);
  background:var(--bg); color:var(--text); font-family:"Inter Tight", Inter, ui-sans-serif, system-ui, sans-serif; -webkit-font-smoothing:antialiased; overflow-x:hidden; }
.pdo *{ box-sizing:border-box; }
.pdo img{ max-width:100%; display:block; }
.pdo a{ color:inherit; text-decoration:none; }
.pdo h1,.pdo h2,.pdo h3,.pdo p{ margin:0; }
.pdo .wrap{ max-width:1200px; margin:0 auto; padding:0 24px; position:relative; }
.pdo .code{ font-family:Saira, sans-serif; font-size:13px; letter-spacing:.24em; color:var(--faint); }
.pdo .muted{ color:var(--muted); } .pdo .faint{ color:var(--faint); }
.pdo .grid-bg{ background-image:linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px); background-size:56px 56px; }
.pdo.px-on .hero-img{ mix-blend-mode:screen; }
.pdo .px-pause,.pdo .px-hold{ display:none !important; }
.pdo{ font-variant-emoji:text; }
@media (min-width:1441px){
.pdo.pdo.px-on .px-portal h2,.pdo.pdo.px-on .section h2,.pdo.pdo.px-on .band-quote,.pdo.pdo.px-on .xl{ font-size:66px; }
.pdo.pdo.px-on :is(.px-story,.px-space) :is(.xl,h2,.band-quote){ font-size:min(72px,8.75svh); }
.pdo.pdo.px-on .hero h1{ font-size:80px; }
}
body{ background:#000; }
.pdo.pdo{ --frame:clamp(8px,1.1vw,16px); margin:var(--frame) auto; width:calc(100% - 2 * var(--frame)); max-width:1320px; border:1px solid rgba(255,255,255,.09); border-radius:clamp(14px,1.6vw,26px); overflow:clip; min-height:calc(100vh - 2 * var(--frame)); box-shadow:0 0 0 1px rgba(0,0,0,.6), 0 30px 80px rgba(0,0,0,.6); }
.pdo .bordered{ border-top:1px solid rgba(255,255,255,.06); }

.pdo .btn-light{ display:inline-flex; align-items:center; background:#ededed; color:#111; font-size:14px; font-weight:500; border-radius:10px; padding:10px 16px; box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 0 0 1px rgba(255,255,255,.3),0 6px 18px rgba(0,0,0,.5); transition:transform .15s ease, background .15s ease; }
.pdo .btn-light:hover{ background:#fff; transform:translateY(-1px); }
.pdo .btn-ghost{ display:inline-flex; align-items:center; font-size:14px; color:#e5e5e5; border:1px solid rgba(255,255,255,.14); border-radius:12px; padding:11px 18px; transition:border-color .15s ease; }
.pdo .btn-ghost:hover{ border-color:rgba(255,255,255,.35); }
.pdo .btn-dark{ display:inline-flex; align-items:center; background:#1c1c1c; color:#f5f5f5; font-weight:500; border-radius:12px; border:1px solid rgba(255,255,255,.14); }
.pdo .lg{ font-size:16px; padding:14px 24px; border-radius:12px; }
.pdo .actions{ display:flex; flex-wrap:wrap; align-items:center; gap:12px; }
.pdo .actions.center{ justify-content:center; }

.pdo .nav{ position:sticky; top:0; z-index:40; background:rgba(10,10,10,.85); backdrop-filter:blur(10px); border-bottom:1px solid rgba(255,255,255,.06); }
.pdo .nav-inner{ max-width:1200px; margin:0 auto; padding:16px 24px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:16px; }
.pdo .logo{ height:36px; width:auto; }
.pdo .nav-links{ display:flex; flex-wrap:wrap; gap:28px; font-size:14px; color:var(--muted); }
.pdo .nav-links a:hover{ color:var(--text); }
.pdo .nav-actions{ display:flex; align-items:center; gap:10px; }
.pdo .pill-closed{ font-size:13px; color:var(--muted); border:1px solid rgba(255,255,255,.14); border-radius:10px; padding:10px 14px; }
@media (max-width:760px){ .pdo .nav-links,.pdo .pill-closed{ display:none; } }

.pdo .hero{ position:relative; overflow:hidden; padding:120px 0 72px; }
.pdo .hero-img{ position:absolute; top:0; right:0; width:min(1500px,115%); height:760px; object-fit:cover; object-position:right center; mix-blend-mode:lighten; pointer-events:none; }
@media (max-width:760px){ .pdo .hero{ padding-top:72px; } .pdo .hero-img{ width:100%; height:560px; opacity:.28; object-position:72% center; } .pdo .board{ margin-top:64px; } .pdo .rejoindre-img{ opacity:.35; } .pdo .band-img,.pdo .final-img,.pdo .fondateur-bg{ opacity:.4; } }
.pdo .hero-copy{ display:flex; flex-direction:column; align-items:flex-start; gap:22px; }
.pdo .badge{ font-size:13px; border:1px solid rgba(255,255,255,.16); background:#0f0f0f; border-radius:999px; padding:6px 14px; color:#e5e5e5; }
.pdo h1{ font-size:clamp(40px,6vw,72px); line-height:1.04; font-weight:600; letter-spacing:-.03em; }
.pdo .lede{ max-width:520px; font-size:18px; line-height:1.55; color:var(--muted); }
.pdo .meta{ font-size:13px; color:var(--faint); }
.pdo .board{ margin-top:120px; border:1px solid var(--line); border-radius:20px; background:var(--card); padding:20px; display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:14px; }
.pdo .board-card{ border:1px solid rgba(255,255,255,.07); border-radius:14px; background:var(--card2); padding:18px; display:flex; flex-direction:column; gap:10px; font-size:14px; }
.pdo .board-card .k{ font-size:12px; color:var(--faint); letter-spacing:.04em; }
.pdo .board-card .big{ font-size:40px; font-weight:600; letter-spacing:-.02em; }
.pdo .board-card .row{ display:flex; justify-content:space-between; }
.pdo .board-card.photo{ position:relative; overflow:hidden; padding:0; min-height:190px; }
.pdo .board-card.photo img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; opacity:.85; }
.pdo .code.over{ position:absolute; left:16px; bottom:14px; font-size:12px; color:var(--text); }

.pdo .marquee{ border-top:1px solid rgba(255,255,255,.06); border-bottom:1px solid rgba(255,255,255,.06); padding:22px 0; overflow:hidden; }
.pdo .marquee-row{ display:flex; justify-content:center; flex-wrap:wrap; gap:36px; font-size:14px; color:var(--faint); padding:0 24px; }

.pdo .section{ position:relative; overflow:hidden; padding:112px 0; }
.pdo .stack-48{ display:flex; flex-direction:column; gap:48px; } .pdo .stack-40{ display:flex; flex-direction:column; gap:40px; }
.pdo .head{ display:flex; flex-direction:column; gap:14px; max-width:640px; }
.pdo .head-row{ display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:20px; }
.pdo .eyebrow{ font-size:13px; color:var(--faint); }
.pdo h2{ font-size:clamp(30px,4vw,44px); line-height:1.1; font-weight:600; letter-spacing:-.02em; }
.pdo .body{ font-size:17px; line-height:1.6; color:var(--muted); }
.pdo .cards{ display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:16px; }
.pdo .card{ border:1px solid var(--line); border-radius:18px; background:var(--card); padding:28px; display:flex; flex-direction:column; gap:14px; }
.pdo .card-img{ width:100%; aspect-ratio:4/3; object-fit:cover; border-radius:12px; mix-blend-mode:lighten; }
.pdo .card h3{ font-size:22px; font-weight:600; }
.pdo .card p{ font-size:15px; line-height:1.6; color:var(--muted); }

.pdo .band{ position:relative; overflow:hidden; min-height:520px; display:flex; align-items:center; padding:80px 0; border-top:1px solid rgba(255,255,255,.06); }
.pdo .band-img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:right center; mix-blend-mode:lighten; pointer-events:none; }
.pdo .band-copy{ width:100%; display:flex; flex-direction:column; gap:16px; }
.pdo .band-quote{ max-width:620px; font-size:clamp(30px,4vw,48px); line-height:1.12; font-weight:600; letter-spacing:-.02em; }

.pdo .split{ display:grid; grid-template-columns:repeat(auto-fit,minmax(320px,1fr)); gap:56px; align-items:start; }
.pdo .split.center-items{ align-items:center; }
.pdo .list{ display:flex; flex-direction:column; }
.pdo .list-item{ border-top:1px solid var(--line); padding:22px 0; display:flex; flex-direction:column; gap:6px; }
.pdo .list-item:last-child{ border-bottom:1px solid var(--line); }
.pdo .list-item h3{ font-size:18px; font-weight:600; }
.pdo .list-item p{ font-size:15px; line-height:1.6; color:var(--muted); }

.pdo .carnets{ display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:14px; }
.pdo .carnets figure{ margin:0; display:flex; flex-direction:column; gap:10px; }
.pdo .carnets img{ width:100%; aspect-ratio:4/5; object-fit:cover; border-radius:14px; }
.pdo .carnets figcaption{ font-size:12px; color:var(--muted); }
.pdo .jackets{ grid-template-columns:repeat(auto-fill,minmax(220px,1fr)); }
.pdo .jackets img{ aspect-ratio:1/1; object-fit:contain; padding:12%; background:#000; border:1px solid var(--line); }
.pdo .frq-feature{ display:grid; grid-template-columns:minmax(0,1.2fr) minmax(0,1fr); gap:56px; align-items:center; border:1px solid var(--line); border-radius:20px; background:#000; padding:clamp(20px,4vw,56px); overflow:hidden; }
.pdo .frq-stage{ position:relative; margin:0; aspect-ratio:1/1; display:grid; place-items:center; perspective:1100px; }
.pdo .frq-float{ position:relative; width:74%; perspective:1100px; animation:frqFloat 7s ease-in-out infinite; will-change:transform; }
.pdo .frq-turn{ position:relative; aspect-ratio:770/730; transform-style:preserve-3d; animation:frqSpin 16s linear infinite; will-change:transform; }
.pdo .frq-face{ position:absolute; inset:0; width:100%; height:100%; display:block; backface-visibility:hidden; -webkit-backface-visibility:hidden; }
.pdo .frq-front{ transform:translateZ(7px); animation:frqLitFront 16s linear infinite; }
.pdo .frq-back{ transform:rotateY(180deg) translateZ(7px); animation:frqLitBack 16s linear infinite; }
.pdo .frq-rim{ position:absolute; left:50%; top:9%; height:82%; width:7px; margin-left:-3.5px; border-radius:4px; background:linear-gradient(90deg,#2a2a2a,#c8c8c8 50%,#2a2a2a); opacity:0; pointer-events:none; animation:frqRim 16s linear infinite; }
.pdo .frq-sheen{ position:absolute; inset:0; pointer-events:none; transform:translateZ(7.5px); backface-visibility:hidden; -webkit-backface-visibility:hidden; -webkit-mask:var(--jk) center/100% 100% no-repeat; mask:var(--jk) center/100% 100% no-repeat; background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.3) 50%,transparent 60%); background-size:300% 100%; mix-blend-mode:screen; animation:frqSheen 16s linear infinite; }
.pdo .frq-floor{ position:absolute; left:50%; bottom:5%; width:54%; height:8%; transform:translateX(-50%); border-radius:50%; background:radial-gradient(closest-side,rgba(255,255,255,.13),transparent); filter:blur(8px); animation:frqFloor 7s ease-in-out infinite; }
.pdo .frq-3d iframe{ display:block; width:100%; height:100%; border:0; background:#000; -webkit-mask:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(0deg,transparent,#000 8%,#000 92%,transparent); -webkit-mask-composite:source-in; mask:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(0deg,transparent,#000 8%,#000 92%,transparent); mask-composite:intersect; }
.pdo .frq-info{ display:flex; flex-direction:column; align-items:flex-start; gap:16px; }
.pdo .frq-info h3{ font-size:clamp(28px,3.2vw,44px); line-height:1.05; letter-spacing:-.02em; font-weight:500; margin:0; }
.pdo .frq-info .code{ color:var(--muted); }
.pdo .frq-info .btn-ghost{ margin-top:10px; }
@keyframes frqFloat{ 0%,100%{ transform:translateY(8px); } 50%{ transform:translateY(-18px); } }
@keyframes frqSpin{ from{ transform:rotateX(6deg) rotateY(0deg); } to{ transform:rotateX(6deg) rotateY(360deg); } }
@keyframes frqLitFront{ 0%,100%{ filter:brightness(1.06); } 12%{ filter:brightness(.9); } 25%{ filter:brightness(.5); } 75%{ filter:brightness(.5); } 88%{ filter:brightness(.9); } }
@keyframes frqLitBack{ 0%,100%{ filter:brightness(.5); } 25%{ filter:brightness(.5); } 38%{ filter:brightness(.9); } 50%{ filter:brightness(1.06); } 62%{ filter:brightness(.9); } 75%{ filter:brightness(.5); } }
@keyframes frqSheen{ 0%{ background-position:30% 0; } 12%{ background-position:0% 0; } 88%{ background-position:100% 0; } 100%{ background-position:70% 0; } }
@keyframes frqRim{ 0%,22.5%,27.5%,72.5%,77.5%,100%{ opacity:0; } 25%,75%{ opacity:1; } }
@keyframes frqFloor{ 0%,100%{ transform:translateX(-50%) scale(1); opacity:.95; } 50%{ transform:translateX(-50%) scale(.8); opacity:.5; } }
@media (max-width:820px){ .pdo .frq-feature{ grid-template-columns:1fr; gap:24px; } .pdo .frq-float{ width:80%; } }
@media (prefers-reduced-motion:reduce){ .pdo :is(.frq-float,.frq-turn,.frq-sheen,.frq-floor,.frq-front,.frq-back,.frq-rim){ animation:none; } }

.pdo .rejoindre{ position:relative; overflow:hidden; padding:120px 0 0; min-height:980px; }
.pdo .rejoindre-img{ position:absolute; left:50%; top:300px; transform:translateX(-50%); width:min(760px,100%); height:auto; opacity:.55; mix-blend-mode:lighten; pointer-events:none; }
.pdo .rejoindre-copy{ max-width:880px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:22px; }
.pdo .caps{ font-size:14px; letter-spacing:.04em; color:#e5e5e5; }
.pdo h2.xl{ font-size:clamp(36px,5vw,60px); line-height:1.05; letter-spacing:-.03em; }
.pdo .body.lg{ max-width:720px; font-size:19px; line-height:1.55; }

.pdo .fondateur-bg{ position:absolute; top:0; right:0; width:70%; height:100%; object-fit:cover; object-position:right top; opacity:.6; mix-blend-mode:lighten; pointer-events:none; }
.pdo .portrait{ border-radius:18px; overflow:hidden; aspect-ratio:4/5; max-width:460px; width:100%; border:1px solid var(--line); background:#000; }
.pdo .portrait img{ width:100%; height:100%; object-fit:cover; }

.pdo .faq-img{ width:100%; max-width:380px; aspect-ratio:4/5; object-fit:cover; border-radius:16px; margin-top:16px; mix-blend-mode:lighten; }
.pdo .faq-item{ border-top:1px solid var(--line); padding:20px 0; }
.pdo .faq-item:last-child{ border-bottom:1px solid var(--line); }
.pdo .faq-item summary{ cursor:pointer; font-size:17px; font-weight:500; }
.pdo .faq-item p{ margin-top:12px; font-size:15px; line-height:1.6; color:var(--muted); }

.pdo .final{ position:relative; overflow:hidden; padding:160px 0; }
.pdo .final-img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:right center; mix-blend-mode:lighten; pointer-events:none; }
.pdo .final-copy{ max-width:720px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:18px; }

.pdo .footer{ position:relative; overflow:hidden; border-top:1px solid rgba(255,255,255,.06); padding:88px 0 40px; }
.pdo .footer-art{ position:absolute; right:-40px; bottom:-40px; height:520px; width:auto; opacity:.7; mix-blend-mode:lighten; pointer-events:none; }
.pdo .footer-inner{ display:flex; flex-direction:column; gap:72px; }
.pdo .footer-cols{ display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:40px; }
.pdo .footer-brand{ display:flex; flex-direction:column; gap:18px; font-size:15px; }
.pdo .footer-brand .logo{ height:34px; align-self:flex-start; }
.pdo .rule{ height:1px; width:140px; background:rgba(255,255,255,.1); }
.pdo .socials{ display:flex; gap:14px; color:var(--muted); }
.pdo .socials a:hover{ color:var(--text); }
.pdo .footer-col{ display:flex; flex-direction:column; gap:14px; font-size:15px; color:var(--muted); }
.pdo .footer-col a:hover{ color:var(--text); }
.pdo .footer-title{ font-size:16px; font-weight:500; color:var(--text); margin-bottom:6px; }
.pdo .footer-cta{ display:flex; flex-direction:column; align-items:flex-start; gap:16px; font-size:15px; line-height:1.6; }
.pdo .footer-claim{ font-size:18px; font-weight:500; }
.pdo .footer-bottom{ display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px; border-top:1px solid rgba(255,255,255,.06); padding-top:24px; font-size:12px; line-height:1.6; color:var(--faint); }
.pdo .footer-bottom p{ max-width:760px; }

.pdo .in{ animation:pdo-up .9s cubic-bezier(.22,1,.36,1) both; }
.pdo .d1{ animation-delay:.12s } .pdo .d2{ animation-delay:.26s } .pdo .d3{ animation-delay:.4s } .pdo .d4{ animation-delay:.52s } .pdo .d5{ animation-delay:.68s }
@keyframes pdo-up{ from{ opacity:0; transform:translateY(64px) } to{ opacity:1; transform:none } }
.pdo .reveal{ opacity:0; transform:translateY(64px); transition:opacity .9s cubic-bezier(.22,1,.36,1), transform .9s cubic-bezier(.22,1,.36,1); }
.pdo .reveal.is-visible{ opacity:1; transform:none; }
@keyframes pdo-dim{ from{ opacity:.3 } to{ opacity:1 } }
@supports (animation-timeline: view()){ .pdo .focus{ animation:pdo-dim linear both; animation-timeline:view(); animation-range:entry 60% cover 45%; } }
@media (prefers-reduced-motion: reduce){ .pdo .in,.pdo .focus{ animation:none } .pdo .reveal{ opacity:1; transform:none; transition:none } }
`}</style>
  );
}
