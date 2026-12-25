/* ==========================================================================
   DATA.JS — SOURCE UNIQUE DE VÉRITÉ DU PORTFOLIO
   --------------------------------------------------------------------------
   Rôle : ce fichier contient TOUTES les données affichées sur le site.
   → Pour modifier le contenu (projet, certificat, compétence, contact…),
     vous n'avez QUE ce fichier à éditer, puis vous rechargez la page.

   Provenance des données :
   • Identité, contact, profil, compétences, outils, atouts, langues, centres
     d'intérêt, projets GitHub, formation et liens : extraits intégralement du
     fichier « CV_Kevin_ANATO.docx » fourni par Kévin ANATO.
   • Certificats : AUCUN certificat n'était présent dans le CV. Les 4 fiches
     de la section « certificates » sont de VRAIS certificats HackerRank, ajoutés
     depuis leurs liens de vérification officiels (obtenus en 2026).
     Le mécanisme « isExample: true » reste disponible pour signaler un éventuel
     exemple de démonstration (mode d'emploi détaillé dans README.md).
   ========================================================================== */

const PORTFOLIO_DATA = {
  /* ========================================================================
     1. MÉTADONNÉES DU SITE (onglet du navigateur + référencement)
     ======================================================================== */
  meta: {
    title: "Kévin ANATO — Développeur Backend",
    description:
      "Portfolio de Kévin ANATO, développeur backend : Python (Django), PHP (Laravel), SQL, projets GitHub et recherche de stage.",
    version: "v1",
  },

  /* ========================================================================
     2. IDENTITÉ (nom, titre, statut)
     ======================================================================== */
  identity: {
    fullName: "ANATO KÉVIN C. M.",   // orthographe exacte du CV
    displayName: "Kévin ANATO",      // nom utilisé dans la navbar et les textes
    firstName: "Kévin",              // ligne 1 du grand titre d'accueil
    lastName: "ANATO",               // ligne 2 du grand titre d'accueil
    initials: "KA",
    role: "Développeur Backend",
    location: "Cotonou, Bénin",
    status: {
      label: "Disponible pour un stage",
      detail: "Stage ou première expérience au sein d'une équipe technique",
    },
  },

  /* ========================================================================
     3. COORDONNÉES (reprises telles quelles depuis le CV)
     ======================================================================== */
  contact: {
    email: "anatokevin001@gmail.com",
    phoneDisplay: "+229 01 91 80 12 10",
    phoneHref: "tel:+2290191801210",
    location: "Cotonou, Bénin",
    github: {
      label: "GitHub",
      handle: "@Kevin-RNS",
      display: "github.com/Kevin-RNS",
      url: "https://github.com/Kevin-RNS",
    },
    linkedin: {
      label: "LinkedIn",
      display: "linkedin.com/in/kévin-c-m-anato",
      url: "https://www.linkedin.com/in/k%C3%A9vin-c-m-anato-582238457",
    },
  },

  /* ========================================================================
     4. NAVIGATION
     • id   : doit correspondre à l'id d'une <section> de index.html
     • label: texte affiché dans la barre de navigation
     Pour ajouter une entrée, dupliquez un objet et créez la section associée.
     ======================================================================== */
  navigation: [
    { id: "accueil", label: "Accueil" },
    { id: "a-propos", label: "À propos" },
    { id: "competences", label: "Compétences" },
    { id: "projets", label: "Projets" },
    { id: "certificats", label: "Certificats" },
    { id: "formation", label: "Formation" },
    { id: "contact", label: "Contact" },
  ],

  /* ========================================================================
     5. TEXTES D'INTERFACE (boutons, messages, libellés génériques)
     ======================================================================== */
  ui: {
    skipToContent: "Aller au contenu principal",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    viewProjects: "Voir mes projets",
    contactMe: "Me contacter",
    viewRepo: "Voir le dépôt GitHub",
    verifyCertificate: "Vérifier le certificat",
    exampleFlag: "Exemple",
    verifyExampleAria: "Vérifier le certificat (exemple) — HackerRank",
    copyEmail: "Copier l'email",
    copiedEmail: "Email copié !",
    copyError: "Copie impossible — sélectionnez l'adresse manuellement.",
    toastEmailCopied: "Adresse email copiée dans le presse-papiers.",
    projectsShownSingular: "projet affiché",
    projectsShownPlural: "projets affichés",
    noCertificate: "Aucun certificat publié pour le moment.",
    footerRights: "Tous droits réservés.",
    backToTop: "Retour en haut",
  },

  /* ========================================================================
     6. HERO (SECTION ACCUEIL)
     ======================================================================== */
  hero: {
    statusLabel: "Disponible pour un stage",
    eyebrow: "Portfolio · Cotonou, Bénin",
    role: "Développeur Backend",
    lead:
      "Des fondations solides, un code qui tient. Étudiant en informatique à ESGIS Bénin, " +
      "je développe des applications web avec Python (Django), PHP (Laravel) et SQL — " +
      "et je recherche un stage ou une première expérience au sein d'une équipe technique.",
  },

  /* ========================================================================
     7. À PROPOS
     ======================================================================== */
  about: {
    label: "PROFIL",
    index: "01",
    title: "Un profil <span class=\"accent\">curieux</span>, tourné vers le back-end.",
    intro:
      "Étudiant en informatique à ESGIS Bénin, passionné par le développement et le travail en équipe.",
    profileTitle: "Profil",
    // Texte du CV, repris mot pour mot.
    profile:
      "Étudiant en informatique à ESGIS Bénin, passionné par le développement. " +
      "Je programme en Python (Django) et en PHP (Laravel) et je gère mes bases de données " +
      "avec SQL (phpMyAdmin, SQLite). Curieux, je m'intéresse aussi à la création de jeux " +
      "avec Godot Engine. Mes projets sont publiés sur GitHub et je recherche un stage ou " +
      "une première expérience au sein d'une équipe technique.",
    profileChips: ["ESGIS Bénin", "Cotonou, Bénin", "Recherche de stage"],
    softSkillsTitle: "Atouts",
    softSkills: [
      "Curiosité & autodidacte",
      "Esprit d'équipe",
      "Résolution de problèmes",
      "Rigueur & organisation",
    ],
    languagesTitle: "Langues",
    // Aucun niveau n'est indiqué dans le CV : on n'en invente pas.
    languages: [{ name: "Français" }, { name: "Fon" }],
    interestsTitle: "Centres d'intérêt",
    interests: ["Technologie", "Jeux vidéo", "Lecture", "Sport"],
    panelFile: "~/profil/kevin.txt",
    panelTag: "PROFIL.TXT",
  },

  /* ========================================================================
     8. COMPÉTENCES & OUTILS
     ------------------------------------------------------------------------
     • core       : les 4 compétences mises en avant dans le CV
     • categories : les compétences et outils classés par usage
       { name: "Compétence", note: "Contexte court" }
     ======================================================================== */
  skills: {
    label: "COMPÉTENCES",
    index: "02",
    title: "Une stack <span class=\"accent\">orientée back-end</span>.",
    intro:
      "Langages, bases de données et outils extraits du CV, regroupés par usage pour y voir plus clair.",
    coreTitle: "Stack clée — CV",
    coreHint: "Les compétences techniques principales",
    core: [
      { name: "Python / Django" },
      { name: "PHP / Laravel" },
      { name: "SQL" },
      { name: "Git & GitHub" },
    ],
    categories: [
      {
        id: "backend",
        index: "01",
        title: "Langages & Frameworks Backend",
        description:
          "Développement d'applications web, d'API et de logique métier.",
        items: [
          { name: "Python", note: "Langage" },
          { name: "Django", note: "Framework web Python" },
          { name: "PHP", note: "Langage" },
          { name: "Laravel", note: "Framework web PHP" },
        ],
      },
      {
        id: "databases",
        index: "02",
        title: "Bases de données",
        description:
          "Modélisation, requêtes et administration de bases relationnelles.",
        items: [
          { name: "SQL", note: "Requêtes & modélisation" },
          { name: "MySQL", note: "Base relationnelle · projet GDec" },
          { name: "SQLite", note: "Base de données légère" },
          { name: "phpMyAdmin", note: "Administration MySQL" },
        ],
      },
      {
        id: "tools",
        index: "03",
        title: "Outils & DevOps",
        description:
          "Versionnage, édition de code et test d'API au quotidien.",
        items: [
          { name: "Git", note: "Gestion de versions" },
          { name: "GitHub", note: "Dépôts & collaboration" },
          { name: "VS Code", note: "Éditeur de code" },
          { name: "Yaak", note: "Test d'API" },
        ],
      },
      {
        id: "other",
        index: "04",
        title: "Autres technologies & Bureautique",
        description:
          "Création de jeux, analyse de données et outils bureautiques.",
        items: [
          { name: "Godot Engine", note: "Création de jeux" },
          { name: "GDScript", note: "Script Godot" },
          { name: "pandas", note: "Analyse de données · SahelSound" },
          { name: "Word", note: "Bureautique" },
          { name: "Excel", note: "Bureautique" },
          { name: "PowerPoint", note: "Bureautique" },
        ],
      },
    ],
  },

  /* ========================================================================
     9. PROJETS GITHUB
     ------------------------------------------------------------------------
     Chaque projet contient :
     • id, number, title, subtitle, badge (étiquette facultative en haut de carte)
     • purpose     : le « But » du CV
     • teamNote    : optionnel (contexte d'équipe)
     • pointsTitle : titre de la liste des points clés
     • highlights  : liste des réalisations extraites du CV
     • stack       : technologies affichées en tags
     • categories  : ids utilisés par les filtres (voir projectFilters)
     • repo        : { label: texte affiché, url: lien GitHub exact }
     ======================================================================== */
  projectsSection: {
    label: "PROJETS GITHUB",
    index: "03",
    title: "Des projets, <span class=\"accent\">du concret</span>.",
    intro:
      "Cinq dépôts publiés sur GitHub : gestion, API, données, jeu et calculatrice mobile. Chaque carte mène directement au code.",
  },

  // Filtres affichés au-dessus des projets. Pour ajouter un filtre, créez un id
  // ici puis ajoutez ce même id dans le tableau « categories » des projets concernés.
  projectFilters: [
    { id: "all", label: "Tous" },
    { id: "python", label: "Python" },
    { id: "php", label: "PHP / Laravel" },
    { id: "godot", label: "Godot" },
  ],

  projects: [
    {
      id: "techstock",
      number: "01",
      title: "TechStock",
      subtitle: "Gestion de parc informatique",
      purpose:
        "Suivre le matériel informatique d'un établissement : équipements, salles, catégories et interventions de maintenance.",
      pointsTitle: "Points clés",
      highlights: [
        "Tableau de bord, recherche, filtres et pagination",
        "Validation des formulaires",
      ],
      stack: ["PHP", "Laravel"],
      categories: ["php"],
      repo: {
        label: "github.com/Kevin-RNS/gestion-parl_infor",
        url: "https://github.com/Kevin-RNS/gestion-parl_infor",
      },
    },
    {
      id: "gdec",
      number: "02",
      title: "GDec",
      subtitle: "Demandes de location et décoration",
      badge: "Équipe de 4",
      purpose:
        "Permettre à des clients de commander du matériel de location et des prestations de décoration pour leurs événements, et à l'administrateur de traiter les demandes.",
      teamNote:
        "Projet d'équipe de quatre : API REST Laravel et interface.",
      pointsTitle: "Ma participation (back-end)",
      highlights: [
        "Base MySQL et catalogue",
        "PDF récapitulatif",
        "Email de confirmation automatique",
        "Tests",
        "Gestion des statuts des demandes",
      ],
      stack: ["Laravel", "MySQL"],
      categories: ["php"],
      repo: {
        label: "github.com/sira71234/GDec",
        url: "https://github.com/sira71234/GDec",
      },
    },
    {
      id: "sahelsound",
      number: "03",
      title: "SahelSound Records",
      subtitle: "Catalogue musical",
      badge: "Console Python · pandas",
      purpose:
        "Gérer le catalogue d'un label de musique africaine avec une application console, à la place d'un tableur.",
      pointsTitle: "Points clés",
      highlights: [
        "Ajout d'artistes et d'albums, recherche",
        "Sauvegarde automatique en JSON",
        "Statistiques avec pandas : top 5 et streams par genre",
        "Export d'un rapport CSV",
      ],
      stack: ["Python", "pandas"],
      categories: ["python"],
      repo: {
        label: "github.com/Kevin-RNS/gestion_catalogue",
        url: "https://github.com/Kevin-RNS/gestion_catalogue",
      },
    },
    {
      id: "gt-kalcul",
      number: "04",
      title: "GT Kalcul",
      subtitle: "Calculatrice mobile",
      badge: "Android + Linux",
      purpose:
        "Proposer une calculatrice simple et lisible, pensée pour un écran de téléphone en mode portrait.",
      pointsTitle: "Points clés",
      highlights: [
        "Quatre opérations, nombres décimaux",
        "Changement de signe",
        "Gestion de la division par zéro",
        "Exports Android (APK) et Linux",
      ],
      stack: ["Godot", "GDScript"],
      categories: ["godot"],
      repo: {
        label: "github.com/Kevin-RNS/calculatrice_simple",
        url: "https://github.com/Kevin-RNS/calculatrice_simple",
      },
    },
    {
      id: "awale",
      number: "05",
      title: "Awalé",
      subtitle: "Jeu de plateau",
      badge: "2 joueurs ou IA",
      purpose:
        "Reproduire en console le jeu de plateau traditionnel, à deux joueurs ou contre l'ordinateur.",
      pointsTitle: "Points clés",
      highlights: [
        "Code organisé en modules : plateau, actions, affichage",
        "Partie à deux joueurs ou contre l'ordinateur",
        "L'ordinateur simule chaque coup et choisit celui qui capture le plus de graines",
      ],
      stack: ["Python"],
      categories: ["python"],
      repo: {
        label: "github.com/Kevin-RNS/awal-",
        url: "https://github.com/Kevin-RNS/awal-",
      },
    },
  ],

  projectsMore: {
    label: "Code public",
    text: "Retrouvez tous mes dépôts, mises à jour et expérimentations sur GitHub.",
    ctaLabel: "Explorer GitHub",
    url: "https://github.com/Kevin-RNS",
  },

  /* ========================================================================
     10. CERTIFICATS
     ------------------------------------------------------------------------
     Les 4 certificats ci-dessous sont RÉELS : ils ont été obtenus en
     2026 et sont vérifiables sur les pages officielles HackerRank.
     Chaque verifyUrl pointe vers la page du certificat ; credentialId
     correspond à l'identifiant présent dans cette URL.

     AJOUTER / MODIFIER UN CERTIFICAT :
     1. Dupliquez un objet et donnez-lui un id technique unique (minuscules,
        chiffres et tirets).
     2. Renseignez title, issuer, date, credentialId, skills et verifyUrl avec
        des valeurs vérifiables (le lien officiel de l'organisme).
     3. Pour un vrai certificat, ne mettez pas isExample (ou laissez-le à false).
     4. Pour un exemple de démonstration, ajoutez isExample: true : la carte
        affiche alors le badge « Exemple » et le bandeau exampleNotice s'affiche
        automatiquement au-dessus de la grille.
     5. Pour supprimer une carte, retirez l'objet ; pour tout vider, laissez [].
     ======================================================================== */
  certificatesSection: {
    label: "CERTIFICATS",
    index: "04",
    title: "Des compétences <span class=\"accent\">vérifiables</span>.",
    intro:
      "Quatre certifications HackerRank obtenues en 2026 : Python (Basic), SQL (Basic), SQL (Intermediate) et SQL (Advanced).",
    // Utilisé uniquement si au moins une carte est marquée « isExample: true ».
    exampleNotice:
      "Un ou plusieurs certificats affichés sont des exemples de démonstration et ne constituent pas de vrais certificats.",
  },

  certificates: [
    /* ----------------------------------------------------------------------
       HACKERRANK — PYTHON (BASIC)
       Vérifié en 2026 : https://www.hackerrank.com/certificates/1743932fbcf4
       ---------------------------------------------------------------------- */
    {
      id: "hackerrank-python-basic",
      title: "Python (Basic)",
      issuer: "HackerRank",
      date: "2026",
      credentialId: "1743932fbcf4",
      skills: ["Python", "Types & opérateurs", "Collections", "Objets & classes"],
      verifyUrl: "https://www.hackerrank.com/certificates/1743932fbcf4",
    },
    /* ----------------------------------------------------------------------
       HACKERRANK — SQL (BASIC)
       Vérifié en 2026 : https://www.hackerrank.com/certificates/9bb48aa2421e
       ---------------------------------------------------------------------- */
    {
      id: "hackerrank-sql-basic",
      title: "SQL (Basic)",
      issuer: "HackerRank",
      date: "2026",
      credentialId: "9bb48aa2421e",
      skills: ["SQL", "Requêtes simples", "Relations", "Agrégats"],
      verifyUrl: "https://www.hackerrank.com/certificates/9bb48aa2421e",
    },
    /* ----------------------------------------------------------------------
       HACKERRANK — SQL (INTERMEDIATE)
       Vérifié en 2026 : https://www.hackerrank.com/certificates/c575a2ba89a9
       ---------------------------------------------------------------------- */
    {
      id: "hackerrank-sql-intermediate",
      title: "SQL (Intermediate)",
      issuer: "HackerRank",
      date: "2026",
      credentialId: "c575a2ba89a9",
      skills: ["SQL", "Jointures complexes", "Unions", "Sous-requêtes"],
      verifyUrl: "https://www.hackerrank.com/certificates/c575a2ba89a9",
    },
    /* ----------------------------------------------------------------------
       HACKERRANK — SQL (ADVANCED)
       Vérifié en 2026 : https://www.hackerrank.com/certificates/ddfdf1605d7e
       ---------------------------------------------------------------------- */
    {
      id: "hackerrank-sql-advanced",
      title: "SQL (Advanced)",
      issuer: "HackerRank",
      date: "2026",
      credentialId: "ddfdf1605d7e",
      skills: ["SQL", "Optimisation", "Modélisation", "Indexation", "Fonctions de fenêtrage"],
      verifyUrl: "https://www.hackerrank.com/certificates/ddfdf1605d7e",
    },
  ],

  /* ========================================================================
     11. FORMATION
     ======================================================================== */
  educationSection: {
    label: "FORMATION",
    index: "05",
    title: "Les bases <span class=\"accent\">académiques</span>.",
    intro:
      "Un parcours en informatique à ESGIS Bénin, complété par un baccalauréat scientifique.",
  },

  education: [
    {
      id: "licence",
      period: "2024 – 2026",
      degree: "Licence en Informatique (L1 – L2)",
      school: "ESGIS Bénin",
      location: "Cotonou",
      tag: "FORMATION 01",
    },
    {
      id: "bac",
      period: "2024",
      degree: "Baccalauréat Série D",
      school: "Complexe Scolaire Abbé Florent Nascimento",
      location: "", // le CV ne précise pas de ville pour le baccalauréat
      tag: "FORMATION 02",
    },
  ],

  /* ========================================================================
     12. CONTACT
     ======================================================================== */
  contactSection: {
    label: "CONTACT",
    index: "06",
    title: "Une opportunité de stage ? <span class=\"accent\">Écrivez-moi.</span>",
    intro:
      "Je recherche un stage ou une première expérience au sein d'une équipe technique. " +
      "Échangeons sur vos besoins, vos projets ou une opportunité à pourvoir.",
    availability: "Disponible pour un stage ou une première expérience",
    panelFile: "~/contact/canal.txt",
    panelTag: "DIRECT",
    emailLabel: "Email",
    phoneLabel: "Téléphone",
    locationLabel: "Localisation",
    writeEmail: "Écrire un email",
    socialsTitle: "Réseaux",
  },

  /* ========================================================================
     13. PIED DE PAGE
     ======================================================================== */
  footer: {
    role: "Développeur Backend · Cotonou, Bénin",
    backToTop: "Retour en haut",
    rights: "Tous droits réservés.",
  },
};

/* On expose les données globalement pour que render.js et interactions.js
   puissent les lire, sans système de modules ni serveur particulier. */
window.PORTFOLIO_DATA = PORTFOLIO_DATA;
