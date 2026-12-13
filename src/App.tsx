import { useState } from "react";
import { mainNavigation } from "./data/navigation";
import type { MainSection } from "./types";

const descriptions: Record<MainSection, string> = {
  Accueil: "Découvre les défis du jour et reprends ta progression.",
  Jouer: "Explore les catégories et les sept niveaux de difficulté.",
  Classements: "Retrouve les meilleurs joueurs et suis ta progression.",
  Communauté: "Échange, révise et relève des défis avec les autres joueurs.",
  "Nova IA": "Un assistant intelligent pour apprendre et progresser.",
  "Mon profil": "Retrouve tes statistiques, tes récompenses et tes paramètres."
};

export default function App() {
  const [active, setActive] = useState<MainSection>("Accueil");
  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="./"><img className="brand-logo" src="./ivoquiz-logo.svg" alt="Logo IVOQUIZ" /><span>IVOQUIZ</span></a>
      <span className="tagline">Le savoir devient un jeu.</span>
      <button className="profile" aria-label="Profil">👤</button>
    </header>
    <div className="layout">
      <aside className="sidebar">
        <p className="eyebrow">MENU PRINCIPAL</p>
        {mainNavigation.map(item => <button key={item} className={active===item?"nav active":"nav"} onClick={()=>setActive(item)}>{item}</button>)}
        <p className="sidebar-note">La connaissance nous rassemble.</p>
      </aside>
      <main className="content">
        <section className="hero">
          <div><p className="eyebrow">BIENVENUE SUR IVOQUIZ</p>
            <h1>Apprends. Joue. Progresse.</h1>
            <p>La plateforme ivoirienne qui transforme la connaissance en aventure.</p>
            <button className="primary" onClick={()=>setActive("Jouer")}>Découvrir les quiz →</button>
          </div><div className="trophy" aria-hidden="true">🏆</div>
        </section>
        <section className="section-head"><div><p className="eyebrow">TON ESPACE</p><h2>{active}</h2><p>{descriptions[active]}</p></div><span className="version">VERSION 0.1 · STRUCTURE INITIALE</span></section>
        <section className="cards">
          <article><span>🎯</span><h3>Défis progressifs</h3><p>Des quiz organisés par catégories et niveaux.</p></article>
          <article><span>🧠</span><h3>Nova IA</h3><p>Un accompagnement pédagogique intelligent.</p></article>
          <article><span>🏅</span><h3>Progression</h3><p>Des objectifs pour mesurer tes apprentissages.</p></article>
        </section>
        <footer>IVOQUIZ © 2026 · Le savoir ivoirien, l'ambition africaine, le jeu universel.</footer>
      </main>
    </div>
  </div>;
}