import { useState } from "react";
import { mainNavigation } from "./data/navigation";
import { quizCategories, quizLevels } from "./data/categories";
import type { MainSection } from "./types";

const descriptions: Record<MainSection, string> = {
  Accueil: "Découvre les défis du jour et reprends ta progression.",
  Jouer: "Choisis une catégorie, puis un niveau pour commencer ton parcours.",
  Classements: "Retrouve les meilleurs joueurs et suis ta progression.",
  Communauté: "Échange, révise et relève des défis avec les autres joueurs.",
  "Nova IA": "Un assistant intelligent pour apprendre et progresser.",
  "Mon profil": "Retrouve tes statistiques, tes récompenses et tes paramètres."
};

export default function App() {
  const [active, setActive] = useState<MainSection>("Accueil");
  const [selectedCategory, setSelectedCategory] = useState<(typeof quizCategories)[number] | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<(typeof quizLevels)[number] | null>(null);

  const openSection = (section: MainSection) => {
    setActive(section);
    setSelectedCategory(null);
    setSelectedLevel(null);
  };

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="./" onClick={(event) => { event.preventDefault(); openSection("Accueil"); }}>
        <img className="brand-logo" src="./ivoquiz-logo.svg" alt="Logo IVOQUIZ" />
        <span>IVOQUIZ</span>
      </a>
      <span className="tagline">Le savoir devient un jeu.</span>
      <button className="profile" aria-label="Profil" onClick={() => openSection("Mon profil")}>👤</button>
    </header>
    <div className="layout">
      <aside className="sidebar">
        <p className="eyebrow">MENU PRINCIPAL</p>
        {mainNavigation.map(item => <button key={item} className={active===item?"nav active":"nav"} onClick={()=>openSection(item)}>{item}</button>)}
        <p className="sidebar-note">La connaissance nous rassemble.</p>
      </aside>
      <main className="content">
        {active === "Accueil" && <>
          <section className="hero">
            <div><p className="eyebrow">BIENVENUE SUR IVOQUIZ</p>
              <h1>Apprends. Joue. Progresse.</h1>
              <p>La plateforme ivoirienne qui transforme la connaissance en aventure.</p>
              <button className="primary" onClick={()=>openSection("Jouer")}>Découvrir les quiz →</button>
            </div><div className="trophy" aria-hidden="true">🏆</div>
          </section>
          <section className="section-head"><div><p className="eyebrow">TON ESPACE</p><h2>Accueil</h2><p>{descriptions.Accueil}</p></div><span className="version">VERSION 0.2 · CATÉGORIES EN PLACE</span></section>
          <section className="cards">
            <article><span>🎯</span><h3>Défis progressifs</h3><p>25 catégories et sept niveaux de difficulté à explorer.</p></article>
            <article><span>🧠</span><h3>Nova IA</h3><p>Un accompagnement pédagogique intelligent.</p></article>
            <article><span>🏅</span><h3>Progression</h3><p>Des objectifs pour mesurer tes apprentissages.</p></article>
          </section>
        </>}

        {active === "Jouer" && <>
          <section className="section-head play-heading">
            <div><p className="eyebrow">ESPACE DE JEU</p><h1>Choisis ton défi</h1><p>{descriptions.Jouer}</p></div>
            <span className="category-count">25 catégories · 7 niveaux</span>
          </section>
          {selectedCategory === null ? <>
            <div className="notice"><strong>Une seule aventure, plusieurs cultures.</strong><span>Les expressions et situations en Nouchi seront intégrées dans toutes les catégories et à chaque niveau.</span></div>
            <section className="category-grid">
              {quizCategories.map(category => <button className="category-card" key={category.id} onClick={() => { setSelectedCategory(category); setSelectedLevel(null); }}>
                <span className="category-icon">{category.icon}</span><span className="category-name">{category.name}</span><span className="category-description">{category.description}</span><span className="card-arrow">Voir les niveaux →</span>
              </button>)}
            </section>
          </> : <>
            <button className="back-button" onClick={() => { setSelectedCategory(null); setSelectedLevel(null); }}>← Toutes les catégories</button>
            <section className="chosen-category"><span>{selectedCategory.icon}</span><div><p className="eyebrow">CATÉGORIE SÉLECTIONNÉE</p><h2>{selectedCategory.name}</h2><p>{selectedCategory.description}</p></div></section>
            <h2 className="subheading">Sélectionne ton niveau</h2>
            <section className="level-grid">
              {quizLevels.map(level => <button key={level.number} className={selectedLevel?.number===level.number?"level-card selected":"level-card"} onClick={() => setSelectedLevel(level)}>
                <span className="level-number">{level.number}</span><span className="level-name">{level.name}</span><span className="level-detail">{level.detail}</span><span className="card-arrow">Choisir →</span>
              </button>)}
            </section>
            {selectedLevel && <div className="coming-soon"><strong>{selectedCategory.name} · Niveau {selectedLevel.number} : {selectedLevel.name}</strong><p>Ce parcours est sélectionné. Les séries de questions et leurs corrections détaillées seront ajoutées avant l'ouverture des parties.</p><span>Contenu pédagogique en préparation</span></div>}
          </>}
        </>}

        {active !== "Accueil" && active !== "Jouer" && <>
          <section className="section-head"><div><p className="eyebrow">TON ESPACE</p><h1>{active}</h1><p>{descriptions[active]}</p></div></section>
          <div className="coming-soon"><strong>{active} arrive progressivement.</strong><p>Cette rubrique sera activée au fur et à mesure de la construction d'IVOQUIZ.</p><span>Fonctionnalité en préparation</span></div>
        </>}
        <footer>IVOQUIZ © 2026 · Le savoir ivoirien, l'ambition africaine, le jeu universel.</footer>
      </main>
    </div>
  </div>;
}
