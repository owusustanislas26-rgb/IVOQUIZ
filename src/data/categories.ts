export const quizCategories = [
  { id: "culture-generale", name: "Culture générale", icon: "🌍", description: "Connaissances essentielles sur le monde." },
  { id: "culture-ivoirienne", name: "Culture ivoirienne", icon: "🇨🇮", description: "Traditions, coutumes et patrimoine ivoiriens." },
  { id: "nouchi", name: "Nouchi et expressions ivoiriennes", icon: "🗣️", description: "Expressions populaires, usages et langage du quotidien." },
  { id: "langues", name: "Langues ivoiriennes et africaines", icon: "💬", description: "Mots, sens et expressions des langues africaines." },
  { id: "histoire-ci", name: "Histoire de la Côte d'Ivoire", icon: "🏛️", description: "Repères et grandes périodes de l'histoire nationale." },
  { id: "histoire-afrique", name: "Histoire de l'Afrique", icon: "🌍", description: "Civilisations, royaumes et événements africains." },
  { id: "geographie", name: "Géographie", icon: "🗺️", description: "Pays, territoires, reliefs et milieux naturels." },
  { id: "football", name: "Football", icon: "⚽", description: "Clubs, compétitions, joueurs et règles." },
  { id: "sports", name: "Autres sports", icon: "🏅", description: "Disciplines sportives et grands événements." },
  { id: "musique-afrique", name: "Musique ivoirienne et africaine", icon: "🎶", description: "Artistes, rythmes et histoire musicale africaine." },
  { id: "musique-monde", name: "Musique internationale", icon: "🎧", description: "Genres, artistes et culture musicale mondiale." },
  { id: "cinema", name: "Cinéma et divertissement", icon: "🎬", description: "Films, séries, médias et spectacles." },
  { id: "gastronomie", name: "Gastronomie ivoirienne et africaine", icon: "🍲", description: "Plats, ingrédients et traditions culinaires." },
  { id: "education", name: "Éducation scolaire", icon: "🎓", description: "Connaissances scolaires et savoirs fondamentaux." },
  { id: "mathematiques", name: "Mathématiques", icon: "➗", description: "Calcul, algèbre, géométrie et raisonnement." },
  { id: "physique-chimie", name: "Sciences physiques et chimiques", icon: "🧪", description: "Matière, énergie, réactions et phénomènes." },
  { id: "svt", name: "Biologie et SVT", icon: "🧬", description: "Corps humain, vivant et environnement." },
  { id: "informatique", name: "Informatique et technologies", icon: "💻", description: "Numérique, programmation et innovations." },
  { id: "cybersecurite", name: "Cybersécurité", icon: "🔐", description: "Protection des systèmes et sécurité numérique." },
  { id: "ia", name: "Intelligence artificielle", icon: "🤖", description: "IA, usages, concepts et évolutions." },
  { id: "francais", name: "Français et littérature", icon: "📚", description: "Langue, grammaire, œuvres et auteurs." },
  { id: "economie", name: "Économie et entrepreneuriat", icon: "📈", description: "Économie, gestion et création d'activité." },
  { id: "actualites", name: "Actualités et monde", icon: "📰", description: "Institutions et grands enjeux contemporains." },
  { id: "logique", name: "Logique et raisonnement", icon: "🧩", description: "Énigmes, suites et résolution de problèmes." },
  { id: "inventions", name: "Inventions et découvertes scientifiques", icon: "💡", description: "Découvertes, inventeurs et progrès scientifiques." }
] as const;

export const quizLevels = [
  { name: "Débutant", detail: "Découvrir les notions essentielles", number: 1 },
  { name: "Facile", detail: "Consolider les premières connaissances", number: 2 },
  { name: "Intermédiaire", detail: "Relier les notions et les appliquer", number: 3 },
  { name: "Confirmé", detail: "Approfondir et analyser", number: 4 },
  { name: "Avancé", detail: "Résoudre des questions plus exigeantes", number: 5 },
  { name: "Expert", detail: "Maîtriser les notions complexes", number: 6 },
  { name: "Légende", detail: "Relever le défi ultime", number: 7 }
] as const;
