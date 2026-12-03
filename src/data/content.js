export const companyInfo = {
  name: "GLOBAL Softworks INNOVATION",
  shortName: "GSI",
  slogan: "Innover • Développer • Sécuriser • Ensemble",
  tagline: "Des solutions numériques sur mesure pour un avenir plus connecté",
  description:
    "Global Softworks Innovation est une équipe de passionnés en technologie, spécialisée dans le développement logiciel, les réseaux, la cybersécurité et le déploiement d'applications. Nous aidons les entreprises et les organisations à innover, se protéger et performer dans le digital.",
  phone: "+237 691 862 447 / +237 670 092 318",
  whatsapp: "237691862447",
  email: "globalsoftworksinnovation@gmail.com",
  displayEmail: "globalsoftworksinnovation@gmail.com",
  address: "Yaoundé, Cameroun",
  hours: "Lun - Ven : 8h - 18h",
  stats: [
    { value: "7+",    label: "Années d'expérience",     icon: "Award" },
    { value: "50+",   label: "Projets réalisés",         icon: "CheckCircle" },
    { value: "100%",  label: "Satisfaction client",      icon: "Smile" },
    { value: "30+",   label: "Partenaires & Clients",    icon: "Users" },
  ],
};

/* ─── HERO PILLARS ─────────────────────────────────────────────────── */
export const heroPillars = [
  { title: "Innovation continue",       desc: "Veille technologique permanente" },
  { title: "Experts qualifiés",         desc: "Ingénieurs certifiés & séniors"  },
  { title: "Solutions sur mesure",      desc: "Conçues pour vos contraintes"    },
  { title: "Accompagnement 24/7",       desc: "Support & suivi réactif"         },
];

/* ─── SERVICES ─────────────────────────────────────────────────────── */
export const servicesData = [
  {
    id: "dev-logiciel",
    icon: "Code2",
    title: "Développement Logiciel",
    shortDesc: "Applications web, mobiles, desktop et solutions sur mesure adaptées à vos objectifs métier.",
    fullDesc: "Nous concevons des logiciels robustes, évolutifs et sécurisés. Du MVP agile au système d'entreprise complexe, nous maîtrisons l'ensemble de la chaîne de développement avec les technologies les plus modernes.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
    features: [
      "Applications Web modernes (React, Next.js, Node.js) — ex : CHRACERH Portal, Global Softworks Platform",
      "Applications Mobiles cross-platform (React Native, Flutter) — ex : AgroLiv, FoodRush",
      "Logiciels de gestion & desktop sur mesure",
      "Conception d'APIs REST & GraphQL",
      "Architecture microservices & scalabilité",
    ],
    badge: "Populaire",
  },
  {
    id: "reseaux",
    icon: "Network",
    title: "Infrastructure & Réseaux",
    shortDesc: "Câblage informatique structuré, configuration de routeurs MikroTik (équilibrage de charge Multi-WAN) et équipements réseaux.",
    fullDesc: "Une infrastructure réseau performante et sécurisée est la colonne vertébrale de votre productivité. Nous sommes spécialisés dans l'installation complète de réseaux, la configuration avancée de routeurs MikroTik pour l'équilibrage de charge (Load Balancing & Failover Multi-WAN), l'administration serveur et cloud, ainsi que la sécurisation de vos liaisons.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    features: [
      "Configuration routeurs MikroTik (équilibrage de charge Multi-WAN, Failover & QoS)",
      "Réseaux locaux (LAN/WAN), VLAN & Hotspot d'entreprise",
      "Administration système (Linux/Windows) & sécurité réseau",
      "Câblage cat 6/6A/7 & baies de brassage",
      "Interconnexion VPN & Cloud sécurisé",
    ],
    badge: "Indispensable",
  },
  {
    id: "videosurveillance",
    icon: "Camera",
    title: "Installation Caméras & Vidéosurveillance",
    shortDesc: "Pose de caméras IP/HD, enregistreurs NVR/DVR, vision nocturne et visionnage à distance sur smartphone.",
    fullDesc: "Protégez vos locaux professionnels, commerces et domiciles avec des solutions de vidéosurveillance haute performance.",
    image: "/projects/cctv/camera-hikvision.jpg",
    features: [
      "Caméras HD & IP",
      "Contrôle à distance",
      "Installation professionnelle",
      "Détection de mouvements & vision nocturne",
      "Centrale NVR & enregistrement 24/7",
    ],
    badge: "Sécurité & Protection",
  },
  {
    id: "cybersecurite",
    icon: "ShieldCheck",
    title: "Cybersécurité",
    shortDesc: "Protection des données, audit de vulnérabilités, pare-feu nouvelle génération.",
    fullDesc: "Protégez votre patrimoine informatique contre les ransomwares, intrusions et autres menaces. Nos solutions de cybersécurité garantissent la sécurité et la confidentialité de vos données.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    features: [
      "Audit & conseil",
      "Protection avancée",
      "Surveillance continue",
      "Tests d'intrusion (Pentesting)",
      "Pare-feu nouvelle génération (NGFW)",
    ],
    badge: "Sécurité Maximale",
  },
  {
    id: "cloud",
    icon: "Cloud",
    title: "Cloud & Hébergement",
    shortDesc: "Migration cloud, serveurs dédiés et gestion haute disponibilité de vos applications.",
    fullDesc: "Accélérez votre transition vers le cloud pour bénéficier d'agilité totale et de coûts maîtrisés. Nous déployons et gérons vos environnements conteneurisés avec Docker et Kubernetes.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
    features: [
      "Migration vers AWS, Azure et GCP",
      "Conteneurisation Docker & orchestration Kubernetes",
      "Serveurs dédiés et VPS infogérés",
      "Sauvegardes automatiques redondantes & SLA 99.9%",
      "Configuration CDN mondial & monitoring applicatif",
    ],
    badge: "Haute Dispo",
  },
  {
    id: "devops",
    icon: "Rocket",
    title: "Déploiement d'Applications",
    shortDesc: "Mise en production sécurisée, pipelines CI/CD et supervision proactive continue.",
    fullDesc: "Réduisez vos temps de mise sur le marché grâce à des pipelines de déploiement automatisés.",
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80",
    features: [
      "Pipelines CI/CD (GitHub Actions, GitLab CI)",
      "Conteneurisation Docker & orchestration Kubernetes",
      "Déploiements sans interruption (Blue-Green)",
      "Monitoring d'erreurs en temps réel",
      "Maintenance corrective & préventive",
    ],
    badge: "DevOps",
  },
  {
    id: "ia-agents",
    icon: "Cpu",
    title: "IA & Agents Autonomes",
    shortDesc: "Chatbots sur mesure, agents intelligents et automatisation avancée des processus.",
    fullDesc: "Mettez la puissance des modèles IA de dernière génération au service de votre activité. De la génération de leads à l'automatisation des processus métier, nos agents travaillent 24/7 pour vous.",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    features: [
      "Agents IA autonomes de prospection & qualification de leads — ex : Hermès Agent (+250% leads qualifiés)",
      "Automatisation des flux de travail (RPA) & traitement de documents (OCR)",
      "Intégration d'API LLM (OpenAI, Gemini, Anthropic)",
      "Assistants conversationnels personnalisés & support client 24/7",
      "Analyse prédictive, aide à la décision & reporting intelligent",
    ],
    badge: "Innovation Phare",
  },
  {
    id: "solutions-business",
    icon: "BarChart3",
    title: "Solutions Business",
    shortDesc: "ERP, CRM, gestion commerciale et outils d'optimisation de la productivité.",
    fullDesc: "Centralisez vos opérations commerciales, stocks, facturation et relations clients dans une plateforme unifiée. Nous intégrons des ERP reconnus ou développons des solutions sectorielles sur mesure.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    features: [
      "Intégration ERP (Odoo, Dolibarr) & CRM sur mesure pour le suivi commercial",
      "Portails métier sectoriels — ex : santé, agriculture (AgroLiv), restauration (FoodRush)",
      "Gestion des stocks, facturation & reporting en temps réel",
      "Tableaux de bord analytiques & aide à la décision",
      "Passerelles de paiement (Mobile Money, Orange Money, Carte bancaire)",
    ],
    badge: "Productivité",
  },
  {
    id: "design",
    icon: "Palette",
    title: "Design Graphique & UI/UX",
    shortDesc: "Identité visuelle, logos, supports publicitaires et maquettes d'interfaces web & mobile sur mesure.",
    fullDesc: "Donnez une identité forte et professionnelle à votre entreprise. Nous concevons vos logos, chartes graphiques, supports de communication imprimés ou digitaux et maquettes d'applications modernes centrées sur l'utilisateur.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    features: [
      "Création de logos, chartes graphiques & identité visuelle",
      "Maquettes UI/UX d'applications web et mobiles (Figma)",
      "Affiches publicitaires, flyers, cartes de visite & brochures",
      "Visuels professionnels pour réseaux sociaux & présentations",
      "Retouche photo & habillage graphique sur mesure",
    ],
    badge: "Créativité",
  },
  {
    id: "maintenance-it",
    icon: "Wrench",
    title: "Maintenance & Support IT",
    shortDesc: "Dépannage, maintenance préventive et support technique pour vos parcs informatiques.",
    fullDesc: "Depuis 2020, nos techniciens assurent la disponibilité et la performance de vos équipements informatiques. Intervention rapide, maintenance préventive et curative, installation et durcissement des systèmes d'exploitation.",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80",
    features: [
      "Maintenance préventive & curative des postes de travail (Windows & Linux)",
      "Installation & durcissement des systèmes d'exploitation",
      "Déploiement de logiciels métier & antivirus d'entreprise",
      "Support utilisateur & assistance à distance",
      "Gestion de parc informatique (inventaire, mises à jour, licences)",
    ],
    badge: "Support Actif",
  },
  {
    id: "bureautique",
    icon: "Printer",
    title: "Bureautique, Saisie & Impression",
    shortDesc: "Saisie de documents, mise en forme professionnelle, impression couleur/N&B, photocopie et numérisation.",
    fullDesc: "Un accompagnement bureautique rapide, propre et fiable au quotidien pour les entreprises, étudiants et particuliers : saisie de textes, mise en page de rapports et mémoires, impressions haute qualité, photocopies et numérisation de documents.",
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=800&q=80",
    features: [
      "Saisie rapide et mise en forme de documents (Word, Excel, PowerPoint)",
      "Impression haute qualité (noir & blanc et couleur), photocopie & scan",
      "Mise en page de rapports, mémoires, CV et dossiers administratifs",
      "Traitement de tableaux de données & facturation bureautique",
      "Numérisation, conversion PDF & archivage documentaire",
    ],
    badge: "Service Direct",
  },
  {
    id: "formation",
    icon: "GraduationCap",
    title: "Formation & Conseil",
    shortDesc: "Accompagnement stratégique, audit de vos systèmes et transfert de compétences.",
    fullDesc: "Montez en compétences et faites les bons choix technologiques grâce à nos consultants.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
    features: [
      "Formations pratiques (Dev, DevOps, Réseau, Sécurité)",
      "Audit stratégique du système d'information",
      "Schéma directeur informatique",
      "Coaching technique des équipes",
      "Assistance à maîtrise d'ouvrage (AMOA)",
    ],
    badge: "Expertise",
  },
];

/* ─── PROCESS STEPS ────────────────────────────────────────────────── */
export const processSteps = [
  {
    number: "01",
    icon: "Lightbulb",
    title: "Écoute & Analyse",
    description: "Nous échangeons pour comprendre vos besoins, objectifs commerciaux et contraintes techniques.",
  },
  {
    number: "02",
    icon: "FileCheck",
    title: "Proposition sur mesure",
    description: "Cahier des charges précis, architecture technique claire et devis transparent sans surprise.",
  },
  {
    number: "03",
    icon: "Code2",
    title: "Développement & Tests",
    description: "Nos équipes codent votre solution avec démonstrations régulières et tests d'assurance qualité.",
  },
  {
    number: "04",
    icon: "Rocket",
    title: "Livraison & Support",
    description: "Mise en production sereine, formation de vos équipes et accompagnement continu.",
  },
];

/* ─── PORTFOLIO ────────────────────────────────────────────────────── */
export const portfolioProjects = [
  {
    id: 1,
    title: "Data Lineage — Afriland First Bank",
    category: "Web",
    tags: ["Data Lineage", "Banque & Finance", "Big Data", "Sécurité Bancaire", "Gouvernance des Données"],
    description: "Conception et mise en place d'une application permettant de gérer et de suivre un grand volume de données au sein d'Afriland First Bank. Traçabilité de bout en bout des flux financiers, cartographie du cycle de vie des données et conformité bancaire stricte.",
    impact: "Traçabilité & gouvernance critique pour Afriland First Bank",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80",
    status: "En production",
    client: "Afriland First Bank",
    year: "2024",
    role: "Architecture logicielle, Pipeline de données & Sécurité",
    challenge: "Traitement et audit de volumes massifs d'opérations bancaires hétérogènes nécessitant une conformité réglementaire absolue et un temps de traçabilité quasi instantané.",
    solution: "Mise en place d'une cartographie dynamique des flux de données avec métadonnées enrichies, tableaux de bord de lignage et contrôles automatisés de l'intégrité.",
    results: [
      "Visibilité totale sur le cycle de vie de chaque transaction",
      "Auditabilité bancaire immédiate conforme aux normes",
      "Réduction majeure du temps de diagnostic des anomalies financières"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&q=80",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1000&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&q=80"
    ]
  },
  {
    id: 2,
    title: "TurnerMarket",
    category: "Mobile",
    tags: ["React Native", "Google Play Store", "Marketplace", "E-learning", "E-books", "Boutiques Virtuelles", "Mobile Money"],
    description: "Application mobile tout-en-un de marketplace et d'apprentissage permettant aux créateurs et formateurs de publier et vendre leurs formations vidéo, e-books et produits via des boutiques virtuelles intégrées. Interface fluide avec assistant IA intégré (TM IA), lecture multimédia optimisée et paiements Mobile Money sécurisés. Disponible sur Google Play Store.",
    impact: "Disponible sur Google Play Store & monétisation active",
    image: "/projects/turnermarket/turnermarket-banner.jpg",
    status: "Sur Play Store",
    client: "Turner EdTech",
    year: "2023 - 2024",
    role: "Développement Mobile Fullstack & Intégration Paiements",
    challenge: "Offrir une expérience d'apprentissage fluide et multi-formats (formations vidéo, e-books, boutiques virtuelles) sur mobile sous faible bande passante tout en garantissant des transactions Mobile Money rapides et sécurisées.",
    solution: "Architecture React Native optimisée avec catalogue structuré par créateurs, mise en cache des vidéos/ressources, boutiques virtuelles, assistant TM IA et passerelle de paiement Mobile Money résiliente.",
    results: [
      "Publication officielle sur le Google Play Store",
      "Catalogue complet : formations vidéo, e-books et boutiques virtuelles",
      "Paiements instantanés par Mobile Money & cartes bancaires"
    ],
    proofId: "ref-4",
    gallery: [
      "/projects/turnermarket/turnermarket-banner.jpg",
      "/projects/turnermarket/turnermarket-app-showcase.jpg"
    ]
  },
  {
    id: 3,
    title: "Installation & Câblage Vidéosurveillance HD / IP",
    category: "Réseau & Infra",
    tags: ["Vidéosurveillance", "Caméras IP & Dômes", "CCTV & NVR", "Câblage Structuré", "Monitoring 24/7"],
    description: "Déploiement complet de systèmes de vidéosurveillance haute définition pour tous types de locaux : bâtiments professionnels, sièges d'entreprises, résidences privées, commerces et entrepôts. Étude personnalisée d'angles de vue, fixation soignée de caméras au plafond, raccordement structuré sur centrale DVR/NVR, monitoring multi-écrans et accès direct sécurisé sur smartphone pour la surveillance en temps réel.",
    impact: "Surveillance multi-écrans 24/7 & zéro angle mort",
    image: "/projects/cctv/camera-monitoring.jpg",
    status: "Déployé en production",
    client: "Bâtiments, Entreprises, Résidences & Commerces",
    year: "2024",
    role: "Étude d'angles, Pose caméras, Câblage enregistreur NVR, Paramétrage réseau & supervision",
    challenge: "Sécuriser efficacement l'ensemble des accès et zones sensibles (bâtiments, bureaux d'entreprise, maisons d'habitation ou espaces commerciaux) avec un câblage propre et invisible, une couverture visuelle totale sans angle mort et un contrôle direct sur smartphone.",
    solution: "Étude sur mesure de l'architecture du site, intégration de caméras dômes orientables discrètes, passages de câbles soignés jusqu'à la centrale de monitoring, et configuration de la visualisation fluide en direct avec alertes de sécurité.",
    results: [
      "Couverture visuelle intégrale des accès, extérieurs et zones intérieures stratégiques",
      "Centrale de monitoring multi-écrans professionnelle et enregistrement continu 24/7",
      "Visionnage et alertes en direct sur smartphone (iOS & Android) pour un contrôle total à distance"
    ],
    gallery: [
      "/projects/cctv/camera-monitoring.jpg",
      "/projects/cctv/camera-mount.jpg",
      "/projects/cctv/camera-cabling.jpg",
      "/projects/cctv/camera-overview.jpg"
    ],
    proofId: "ref-3"
  },
  {
    id: 4,
    title: "Gescam - Gestion Universitaire",
    category: "Web",
    tags: ["React", "Node.js / PHP", "ERP Éducation", "Gestion Académique", "Bases de Données"],
    description: "Application web de gestion universitaire complète destinée à faciliter le pilotage d'une université : inscriptions administratives, scolarité, gestion des cursus et emplois du temps, relevés de notes et portail sécurisé pour étudiants et enseignants.",
    impact: "Digitalisation intégrale des processus académiques",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    status: "Déployé",
    client: "Établissements d'Enseignement Supérieur",
    year: "2023",
    role: "Conception logicielle, Développement Web & Base de Données",
    challenge: "Remplacer des processus papiers dispersés par une plateforme centralisée accessible par des milliers d'étudiants simultanément lors des examens et rentrées.",
    solution: "Déploiement d'une application web modulaire avec portails dédiés (Administration, Enseignants, Étudiants), génération automatisée des bulletins et suivi des frais.",
    results: [
      "Zéro perte de données scolaires et temps d'inscription divisé par 4",
      "Consultation instantanée des notes et emplois du temps en ligne",
      "Automatisation des attestations et relevés académiques"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1000&q=80",
      "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=1000&q=80",
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1000&q=80"
    ]
  },
  {
    id: 5,
    title: "Gestion des Emprunts & Assistante IA",
    category: "Web",
    tags: ["Gestion Financière", "Assistante IA", "Chatbot / NLP", "Automatisation", "React"],
    description: "Application web de gestion et suivi des emprunts intégrant une assistante conversationnelle automatisée pour guider les utilisateurs, calculer les échéances en temps réel, notifier les remboursements et automatiser le support 24/7.",
    impact: "Suivi automatisé & assistance conversationnelle 24/7",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&q=80",
    status: "En production",
    client: "Organisme de Crédit / Microfinance",
    year: "2024",
    role: "Développement Frontend, Intégration LLM & Moteur de Calcul",
    challenge: "Réduire les retards d'échéances et le temps passé par les gestionnaires de crédit à répondre aux interrogations récurrentes des emprunteurs.",
    solution: "Plateforme web combinant un tableau d'amortissement interactif et un agent conversationnel entraîné sur les conditions contractuelles pour des réponses instantanées.",
    results: [
      "Support emprunteur disponible 24h/24 sans délai d'attente",
      "Alertes automatiques avant échéances réduisant significativement les impayés",
      "Calculatrice d'emprunt et simulation de remboursement en temps réel"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=1000&q=80",
      "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1000&q=80",
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1000&q=80"
    ]
  },
  {
    id: 6,
    title: "Hermès Agent - IA Autonome de Leads",
    category: "IA & Agents",
    tags: ["Hermès Agent", "Agent IA Autonome", "Génération de Leads", "Automatisation", "LLM"],
    description: "Configuration & déploiement d'un agent IA autonome (Hermès Agent) dédié à la prospection ciblée, la qualification automatique et l'optimisation continue de la génération de leads B2B.",
    impact: "+250% d'opportunités qualifiées générées",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    status: "En production",
    client: "Global Softworks & Entreprises Partenaires",
    year: "2024",
    role: "Conception de l'agent IA, Intégration API LLM & Scraping éthique",
    challenge: "Automatiser la prospection commerciale fastidieuse tout en maintenant une ultra-personnalisation dans les messages de prise de contact.",
    solution: "Déploiement d'Hermès Agent avec moteur d'analyse des besoins prospects, qualification selon matrice BANT et intégration directe dans le CRM.",
    results: [
      "Hausse de 250% des leads qualifiés générés par mois",
      "Zéro intervention humaine requise sur la phase d'accroche initiale",
      "Taux de réponse commerciale multiplié par 3"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1000&q=80",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80"
    ]
  },
  {
    id: 7,
    title: "VulnRange-AD — Cyber Range & Kill Chain",
    category: "Cybersécurité",
    tags: ["VulnRange-AD", "MITRE ATT&CK v14", "Active Directory", "Red Team / Blue Team", "C2 & Sentinel IDS", "Pentesting"],
    description: "Conception et déploiement complet de VulnRange-AD, un environnement Cyber Range réaliste modélisant une entreprise multi-segments (DMZ Ubuntu + Active Directory Windows Server 2022 + pfSense). Le lab orchestre une Kill Chain automatisée en 8 phases jusqu'au contrôle du domaine (Domain Admin), couplée à un serveur C2 temps réel et un système de détection défensif (Sentinel IDS) cartographié sur MITRE ATT&CK v14.",
    impact: "Kill Chain complète en 8 phases jusqu'au Domain Admin & Sentinel IDS",
    image: "/projects/vulnrange/c2-domain-admin.jpg",
    status: "Réalisé",
    client: "Lab PFE Cybersécurité — Environnement simulé Decatechs",
    year: "2025 - 2026",
    role: "Architecture Cyber Range, Scénario Red Team (C2 & Exploits) & Blue Team (Sentinel IDS)",
    challenge: "Reproduire fidèlement une chaîne d'intrusion réaliste de bout en bout (d'une faille applicative web jusqu'à la compromission totale d'un Active Directory) tout en mesurant instantanément la couverture de détection côté défense.",
    solution: "Développement de la plateforme cible Decatechs Digital Operations (WAN/DMZ 192.168.10.0/24 et LAN AD 192.168.20.0/24), d'un serveur C2 Python pilotant les 8 phases offensives et d'un tableau Sentinel IDS corrélant chaque alerte aux techniques MITRE ATT&CK v14.",
    results: [
      "Simulation bout-en-bout sur 8 phases : SQLi, Hashcat, SSH/Privesc, Implant C++, Chisel, Kerberoasting, DCSync et Domain Admin",
      "Cartographie temps réel de 14+ techniques MITRE ATT&CK v14 entre le C2 Dashboard et Sentinel IDS",
      "Identification et démonstration concrète des failles critiques (SQLi UNION, hachage MD5 hérité, sudo NOPASSWD)"
    ],
    gallery: [
      "/projects/vulnrange/c2-domain-admin.jpg",
      "/projects/vulnrange/infra-decatechs.png",
      "/projects/vulnrange/phase1-sqli-secrets.png",
      "/projects/vulnrange/sentinel-ids.png"
    ],
    phases: [
      {
        id: "phase-0",
        number: "00",
        badge: "Architecture & C2",
        roleType: "infra",
        title: "Infrastructure cible & Poste de Commandement (C2)",
        mitre: ["DMZ 192.168.10.0/24", "LAN AD 192.168.20.0/24", "pfSense 2.7"],
        objective: "Mettre en place une infrastructure d'entreprise réaliste segmentée (serveur web exposé en DMZ, contrôleur de domaine Active Directory en LAN) et initialiser le serveur C2 central.",
        analysis: "Le portail cible « Decatechs Digital Operations » inventorie les machines du lab (DECATECHS-WEB01 sous Ubuntu 22.04, DECATECHS-DC01 sous Windows Server 2022, pare-feu pfSense) et révèle une dette de sécurité critique : 4 comptes clients hérités utilisent encore l'algorithme obsolète MD5. En parallèle, l'attaquant démarre `c2_server.py` (port 9999) pour orchestrer et tracer la Kill Chain.",
        takeaway: "Une segmentation réseau stricte et l'inventaire des algorithmes de hachage obsolètes sont indispensables avant toute exposition applicative.",
        images: [
          {
            src: "/projects/vulnrange/infra-decatechs.png",
            title: "Topologie & Inventaire de l'infrastructure cible",
            caption: "Vue des 4 équipements surveillés : Ubuntu Server (192.168.10.20), Windows Server DC01 (192.168.20.100), pare-feu pfSense (192.168.10.1) et routeur WAN."
          },
          {
            src: "/projects/vulnrange/admin-md5-risk.png",
            title: "Surface d'attaque : comptes Admin & alerte MD5",
            caption: "Console d'administration exposant 22 utilisateurs dont des comptes privilégiés (jkano, mfobass, deca-devops) et 4 comptes hérités vulnérables en MD5."
          },
          {
            src: "/projects/vulnrange/c2-server-init.png",
            title: "Lancement du Serveur C2 VulnRange-AD",
            caption: "Démarrage de `c2_server.py` sur Kali Linux exposant le dashboard temps réel (localhost:9999) et la séquence des scripts offensifs."
          }
        ]
      },
      {
        id: "phase-1",
        number: "01",
        badge: "Red Team • Initial Access",
        roleType: "red",
        title: "Phase 1 — Injection SQL (UNION / Blind) & Exfiltration",
        mitre: ["T1190 • Exploit Public-Facing", "T1552 • Unsecured Credentials"],
        objective: "Exploiter une faille d'injection SQL dans le module de recherche des clients pour énumérer la base de données et extraire les secrets d'infrastructure.",
        analysis: "À partir d'un simple compte client créé via `/register`, le champ de recherche accepte une requête `x' UNION SELECT ... FROM secrets-- -`. L'attaque est ensuite automatisée via `phase1_blind_sqli.py`, énumérant les tables (`users`, `clients`, `secrets`, `infrastructure`, `events`) et exfiltrant 11 secrets critiques dont `AD_ADMIN`, `API_STRIPE`, `AWS_KEY`, `DB_PASSWORD` et les accès SSH (`deca-devops`).",
        takeaway: "L'absence de requêtes préparées (paramétrées) sur un champ de recherche authentifié suffit à exposer l'ensemble des secrets système et les 22 empreintes utilisateurs.",
        images: [
          {
            src: "/projects/vulnrange/phase1-sqli-secrets.png",
            title: "Exfiltration directe de la table `secrets` via SQLi UNION",
            caption: "Injection SQL dans la barre de recherche affichant en clair AD_ADMIN, API_STRIPE, AWS_KEY et DB_PASSWORD dans le tableau des clients."
          },
          {
            src: "/projects/vulnrange/phase1-sqli-script.png",
            title: "Automatisation Python (`phase1_blind_sqli.py`)",
            caption: "Script d'exploitation connectant le C2, découvrant les 5 tables SQLite et extrayant l'hôte, le port et les identifiants SSH de `deca-devops`."
          }
        ]
      },
      {
        id: "phase-2",
        number: "02",
        badge: "Red Team • Credential Access",
        roleType: "red",
        title: "Phase 2 — Cryptanalyse des Empreintes avec Hashcat",
        mitre: ["T1110.002 • Password Cracking"],
        objective: "Casser les empreintes MD5 et SHA-256 exfiltrées lors de la Phase 1 afin de récupérer les mots de passe en clair des comptes techniques et administrateurs.",
        analysis: "Le script `phase2_hashcat.sh` exécute une attaque par dictionnaire avec Hashcat en Mode 0 (MD5) puis Mode 1400 (SHA-256 sans sel ni étirement PBKDF2/Argon2). Résultat : 4/4 comptes MD5 cassés et 18/18 comptes SHA-256 compromis, révélant notamment les mots de passe de `deca-devops`, `jkano` et `mfobass`.",
        takeaway: "Le simple usage de SHA-256 brut (sans sel aléatoire ni fonction lente type Argon2id/bcrypt) reste vulnérable aux attaques rapides par dictionnaire.",
        images: [
          {
            src: "/projects/vulnrange/phase2-hashcat.jpg",
            title: "Cassage complet des 22 empreintes (MD5 & SHA-256)",
            caption: "Exécution de `phase2_hashcat.sh` : compromission de 100 % des hashs extraits (4/4 MD5 et 18/18 SHA-256) via attaque par dictionnaire."
          }
        ]
      },
      {
        id: "phase-3",
        number: "03",
        badge: "Red Team • Privilege Escalation",
        roleType: "red",
        title: "Phase 3 — Accès SSH, Élévation Root & Pivot Réseau",
        mitre: ["T1078 • Valid Accounts", "T1068 • Privilege Escalation"],
        objective: "Prendre pied sur le serveur web Ubuntu en DMZ grâce aux identifiants compromis et élever ses privilèges jusqu'au compte `root` pour préparer le pivot interne.",
        analysis: "La connexion SSH sur `deca-devops@192.168.10.20` aboutit immédiatement. L'audit local des permissions révèle une règle dangereuse : `sudo (ALL) NOPASSWD: /usr/bin/python3`. En détournant l'interpréteur Python avec `sudo`, l'attaquant obtient un shell `uid=0(root)` et active le pivot réseau entre la DMZ et le LAN Active Directory.",
        takeaway: "Ne jamais autoriser `NOPASSWD` sur des binaires capables d'exécuter des commandes arbitraires (Python, bash, vim) — principe du moindre privilège.",
        images: [
          {
            src: "/projects/vulnrange/phase3-ssh-privesc.jpg",
            title: "Connexion SSH & Escalade Root via `sudo python3`",
            caption: "Exécution de `phase3_ssh_privesc.sh` : accès SSH validé, détection de `(ALL) NOPASSWD: /usr/bin/python3`, obtention de `uid=0(root)` et activation du pivot."
          }
        ]
      },
      {
        id: "phase-4",
        number: "04",
        badge: "Red Team • Persistence & C2",
        roleType: "red",
        title: "Phase 4 — Implant C++ Chiffré (AES-256) & Persistance",
        mitre: ["T1055 • Process Injection", "T1059 • Command & Scripting"],
        objective: "Maintenir un accès durable et chiffré sur le serveur Ubuntu compromis via un implant binaire natif compilé en C++.",
        analysis: "Un binaire ELF 64-bit est compilé localement puis déployé sur le serveur pivot Ubuntu avec un mécanisme de persistance via `crontab`. L'implant établit une session chiffrée (AES-256) vers le listener C2 sur le port 4444, portant l'avancement du dashboard VulnRange-AD à 50 % de couverture MITRE ATT&CK.",
        takeaway: "La surveillance de l'intégrité des fichiers (FIM), l'audit des tâches `cron` et l'analyse des connexions sortantes non autorisées permettent de détecter l'implantation.",
        images: [
          {
            src: "/projects/vulnrange/phase4-implant-c2.jpg",
            title: "Compilation ELF 64-bit, Listener C2 & Persistance Crontab",
            caption: "Déploiement de l'implant C++ sur la cible Ubuntu, écoute C2 active sur le port 4444 et mise à jour en direct du tracker Kill Chain (4/8 phases, 50 %)."
          }
        ]
      },
      {
        id: "phase-5-8",
        number: "05–08",
        badge: "AD Takeover & Blue Team",
        roleType: "blue",
        title: "Phases 5 à 8 — Pivot AD (Chisel, Kerberoasting, DCSync) & Sentinel IDS",
        mitre: ["T1572 • Tunnel Chisel", "T1558.003 • Kerberoasting", "T1003.006 • DCSync"],
        objective: "Traverser la segmentation réseau vers le contrôleur de domaine, compromettre le domaine Active Directory (`Domain Admin`) et observer la détection temps réel côté Blue Team.",
        analysis: "Grâce au tunnel SOCKS5 Chisel (`T1572`), l'attaque atteint le contrôleur `192.168.20.100`, enchaîne avec du Kerberoasting (`T1558.003`) puis une attaque DCSync (`T1003.006`) aboutissant au statut **Domain Admin OBTENU** sur le C2 Dashboard. En parallèle, **Decatechs Sentinel IDS** et le **Journal de Sécurité** démontrent la détection en temps réel des anomalies (alerte `HIGH T1190 SQLi Blind Time-Based`, traçabilité des inscriptions et événements critiques).",
        takeaway: "Le couplage Red Team / Blue Team dans VulnRange-AD permet de valider concrètement les règles de détection IDS/SIEM face aux techniques Active Directory avancées.",
        images: [
          {
            src: "/projects/vulnrange/c2-domain-admin.jpg",
            title: "C2 Dashboard Final — Objectif Domain Admin OBTENU",
            caption: "Validation des 8 phases de la Kill Chain (jusqu'à Kerberoasting, DCSync et Domain Admin), 11 secrets exfiltrés et matrice MITRE ATT&CK v14 complétée."
          },
          {
            src: "/projects/vulnrange/sentinel-ids.png",
            title: "Decatechs Sentinel IDS — Détection MITRE ATT&CK en direct",
            caption: "Interface Blue Team affichant le suivi de couverture MITRE ATT&CK (14 techniques surveillées) et l'alerte temps réel `HIGH T1190 SQLi Blind Time-Based`."
          },
          {
            src: "/projects/vulnrange/security-audit-log.png",
            title: "Journalisation & Audit des événements de sécurité",
            caption: "Tableau de sécurité applicatif corrélant connexions réussies, alertes et événements critiques avec horodatage et adresse IP source."
          }
        ]
      }
    ]
  },
  {
    id: 8,
    title: "Détection d'Intrusion (IDS Suricata)",
    category: "Cybersécurité",
    tags: ["Suricata", "IDS / IPS", "Analyse Réseau", "Détection Menaces", "SIEM"],
    description: "Déploiement d'un système de détection d'intrusion (IDS) avec Suricata. Analyse temps réel des flux réseau, surveillance des paquets suspects et génération d'alertes défensives automatiques.",
    impact: "Surveillance proactive & alertes temps réel",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
    status: "Opérationnel",
    client: "Infrastructures d'Entreprise Protégées",
    year: "2023 - 2024",
    role: "Ingénierie Sécurité Réseau & Configuration SIEM",
    challenge: "Détecter les anomalies et tentatives d'intrusion périmétrique sans ralentir les débits réseaux des utilisateurs en interne.",
    solution: "Installation et réglage fin du moteur Suricata en écoute passive avec règles personnalisées et centralisation des alertes de sécurité.",
    results: [
      "Surveillance continue 24/7 de l'intégralité du trafic réseau entrant/sortant",
      "Alertes instantanées en cas de signature suspecte ou de scan de ports",
      "Visibilité totale sur les flux suspects et blocage proactif"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1000&q=80",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1000&q=80",
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1000&q=80"
    ]
  },
  {
    id: 9,
    title: "Câblage Structuré & Réseau d'Entreprise",
    category: "Réseau & Infra",
    tags: ["Câblage Structuré", "Équipements Actifs", "Windows Server", "Active Directory", "DNS / DHCP"],
    description: "Déploiement complet d'une infrastructure réseau d'entreprise sur site : câblage structuré soigné, passage de câbles, raccordement et paramétrage des équipements actifs (switchs, routeurs) et administration centralisée sous Windows Server.",
    impact: "Câblage certifié, haute disponibilité & gestion centralisée",
    image: "/projects/network/thumb-video1.jpg",
    status: "Réalisé sur site",
    client: "Espaces Commerciaux & PME",
    year: "2024",
    role: "Câblage réseau structuré, pose équipements actifs, administration systèmes",
    challenge: "Réaliser un câblage propre et discret dans les cloisons, raccorder et paramétrer les équipements réseau actifs et assurer une administration sécurisée du réseau.",
    solution: "Tirage de câbles soigné, raccordements RJ45 testés, mise en service des switchs/routeurs et configuration du contrôleur de domaine.",
    results: [
      "Passage de câbles invisible et connexions RJ45 testées sur site",
      "Équipements actifs opérationnels et interconnectés",
      "Administration centralisée des accès et continuité de service"
    ],
    proofId: "ref-2",
    gallery: [
      "/projects/network/thumb-video1.jpg",
      "/projects/network/thumb-video2.jpg"
    ]
  },
  {
    id: 10,
    title: "Maintenance & Dépannage IT (Freelance)",
    category: "Réseau & Infra",
    tags: ["Maintenance IT", "Dépannage", "Windows & Linux", "Support Utilisateur", "Systèmes"],
    description: "Services de technicien informatique indépendant (depuis 2020) : maintenance préventive et curative des postes de travail, installation et durcissement des systèmes d'exploitation Windows et Linux, déploiement de logiciels métier.",
    impact: "+99% de disponibilité des parcs informatiques",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80",
    status: "Actif (2020 - Présent)",
    client: "Parcs informatiques d'entreprises & Professionnels",
    year: "2020 - Présent",
    role: "Support Technique, Maintenance Préventive & Curative",
    challenge: "Minimiser au maximum les temps d'arrêt des postes et pannes matérielles/logicielles qui impactent l'activité quotidienne des employés.",
    solution: "Plan de maintenance périodique, durcissement antivirus, nettoyage système, dépannage express sur site et téléassistance à distance.",
    results: [
      "Taux de disponibilité des postes maintenus supérieur à 99%",
      "Intervention rapide sur incidents bloquants en moins de 2 heures",
      "Sécurisation des sauvegardes et renouvellement maîtrisé du matériel"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1000&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&q=80",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1000&q=80"
    ]
  },
  {
    id: 11,
    title: "AgroLiv",
    category: "Mobile",
    tags: ["React Native", "Node.js", "MongoDB"],
    description: "Plateforme mobile de mise en relation directe entre producteurs locaux et acheteurs agricoles.",
    impact: "+40% de revenus directs pour les coopératives",
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=700&q=80",
    status: "En production",
    client: "Coopératives Agricoles & Distributeurs",
    year: "2023 - 2024",
    role: "Conception UI/UX, Développement Mobile React Native & Backend API",
    challenge: "Supprimer les intermédiaires abusifs dans la chaîne de distribution agricole et permettre aux producteurs ruraux de vendre directement à juste prix.",
    solution: "Application mobile intuitive intégrant le référencement des récoltes en temps réel, la commande directe et la gestion logistique des livraisons.",
    results: [
      "Augmentation constatée de +40% des revenus directs des coopératives",
      "Interface simple utilisable même sur smartphones d'entrée de gamme",
      "Suivi des commandes en direct et paiement sécurisé"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1000&q=80",
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1000&q=80",
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1000&q=80"
    ]
  },
  {
    id: 12,
    title: "Équilibrage de Charge Multi-WAN — MikroTik",
    category: "Réseau & Infra",
    tags: ["MikroTik", "Load Balancing", "Multi-WAN / PCC", "Failover", "QoS & Hotspot"],
    description: "Configuration avancée de routeurs MikroTik (RouterOS) pour l'agrégation et l'équilibrage de charge (Load Balancing PCC) sur plusieurs liaisons Internet (Fibre optique, Starlink, 4G). Basculement automatique sans coupure (Failover), priorisation des flux critiques (QoS) et portail captif sécurisé.",
    impact: "Continuité Internet 99.9% & bande passante optimisée",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    status: "Déployé en production",
    client: "Entreprises, Hôtels & Espaces Coworking",
    year: "2024 - 2025",
    role: "Ingénierie Réseau MikroTik, Load Balancing & Sécurité Périmétrique",
    challenge: "Éviter les coupures d'activité liées aux instabilités d'un seul fournisseur d'accès Internet tout en exploitant simultanément la bande passante de plusieurs liens FAI.",
    solution: "Mise en place de règles Mangle & PCC (Per Connection Classifier) sous MikroTik RouterOS avec détection Netwatch, bascule Failover instantanée, QoS par service et VPN chiffré.",
    results: [
      "Répartition intelligente du trafic sur 2 à 4 liaisons FAI simultanées",
      "Basculement automatique (Failover) en moins de 3 secondes en cas de panne d'un lien",
      "Gestion fine des débits (Queues/QoS) pour VoIP, visioconférence et applications métier"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1000&q=80",
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1000&q=80",
      "/projects/network/thumb-video2.jpg"
    ]
  },
  {
    id: 13,
    title: "Identité Visuelle, Supports Print & UI/UX Design",
    category: "Design",
    tags: ["Design Graphique", "UI/UX Figma", "Logo & Charte", "Affiches & Flyers", "Branding"],
    description: "Conception d'identités visuelles complètes et de systèmes de design pour entreprises et startups : création de logos, chartes graphiques, supports publicitaires (affiches, flyers, brochures, cartes de visite) ainsi que maquettes interactives UI/UX pour applications web et mobiles.",
    impact: "Image de marque professionnelle & interfaces ergonomiques",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
    status: "Réalisations actives",
    client: "Startups, PME & Marques Commerciales",
    year: "2023 - 2026",
    role: "Direction Artistique, Design Graphique & Prototypage UI/UX",
    challenge: "Fournir aux entreprises locales et internationales des visuels percutants et des interfaces digitales modernes, cohérentes et prêtes pour le développement ou l'impression.",
    solution: "Processus créatif complet sous Figma, Adobe Illustrator et Photoshop : ateliers de positionnement, déclinaisons logo/couleurs, supports print haute définition et design systems interactifs.",
    results: [
      "Chartes graphiques complètes et logos vectoriels prêts pour tout support",
      "Maquettes UI/UX interactives accélérant le développement web et mobile",
      "Campagnes visuelles print & réseaux sociaux augmentant la visibilité client"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1000&q=80",
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1000&q=80"
    ]
  },
];

/* ─── TEAM ─────────────────────────────────────────────────────────── */
export const teamMembers = [
  {
    id: "dr-stone",
    name: "NDZANA ADJI SVENILYSTONE ASHTON THOMAS",
    alias: "DR_STONE",
    role: "Développeur Fullstack Web & Mobile",
    subtitle: "Frontend • Backend • Web • Mobile • UI/UX",
    category: "Fullstack Lead",
    specialties: [
      "Frontend Web Moderne", 
      "Backend & APIs (Node.js, PHP/Symfony)", 
      "Applications Mobiles", 
      "Design UI/UX & Ergonomie",
      "Architecture Logicielle"
    ],
    skills: [
      "React.js / Next.js",
      "React Native",
      "PHP / Symfony",
      "Node.js / Express",
      "Design UI/UX (Figma, Prototypage)",
      "Tailwind CSS",
      "PostgreSQL/ MySQL / MongoDB",
      "API REST & Webhooks",
      "Architecture MVC & Microservices",
      "Git & Déploiement CI/CD"
    ],
    experience: "Ingénierie Fullstack",
    projectsCount: "15+ Réalisations",
    desc: "Ingénieur en travaux informatique option Génie Logiciel. Développeur Fullstack polyvalent maîtrisant l'intégralité du cycle de vie des applications : interfaces web ergonomiques, architectures backend scalables et applications mobiles iOS / Android.",
    fullBio: "Connu sous le pseudonyme DR_STONE, Ndzana Adji Svenilystone Ashton Thomas est un développeur fullstack passionné et rigoureux. Il conçoit des solutions logicielles complètes et modernes en alliant design d'expérience utilisateur (UI/UX soigné), développement robuste (React, Node.js, PHP/Symfony) et portabilité mobile.",
    image: "/team/dr_stone.png",
    linkedin: "https://github.com/stone-dev802",
    github: "https://github.com/stone-dev802",
    email: "globalsoftworksinnovation@gmail.com", 
    badge: "Softworks Engineer and Core Developer",
  },
  {
    id: "kelvyn-telecom",
    name: "DIFFO NGASSOP KEVIN DIBRIL",
    alias: "Kelvyn_Telecom",
    role: "Ingénieur Réseaux, Systèmes & Cybersécurité",
    subtitle: "Admin Réseaux • Cybersécurité • Ethical Hacking • SOC Analyst • UI/UX",
    category: "Réseaux & Cybersécurité",
    specialties: [
      "Administration Réseaux & Systèmes",
      "Cybersécurité & Défense Périmétrique",
      "Ethical Hacking & Tests d'Intrusion",
      "Analyse SOC & Réponse aux Incidents",
      "Design UI/UX & Expérience Utilisateur"
    ],
    skills: [
      "Architecture Réseau (Cisco, Mikrotik)",
      "Ethical Hacking & Pentesting",
      "SOC & Monitoring Sécurité (SIEM)",
      "Design UI/UX (Ergonomie & Maquettage)",
      "Pare-feu NGFW & Protocoles VPN",
      "Sécurisation Systèmes Linux & Windows",
      "Analyse de Vulnérabilités Réseau",
      "Routage & Commutation Avancée",
      "Politiques de Sauvegarde & PRA"
    ],
    experience: "Ingénierie Réseaux & Sécurité",
    projectsCount: "Infrastructures Protégées",
    desc: "Ingénieur en travaux informatique spécialisé en réseaux, systèmes et cybersécurité. Expert en administration d'infrastructures, ethical hacking et analyse SOC.",
    fullBio: "Connu sous le pseudonyme Kelvyn_Telecom, Diffo Ngassop Kevin Dibril est un ingénieur en travaux informatiques option Réseau, Système et Cybersécurité. Polyvalent entre la posture offensive (Ethical Hacking, pentesting) et défensive (SOC Analyst, administration sécurisée), il déploie des architectures réseau haute disponibilité et protège les systèmes contre les intrusions critiques.",
    image: "/team/kelvyn_telecom.png",
    linkedin: "https://www.linkedin.com/in/kelvyndiffo",
    github: "https://github.com/kelvyndiffo8-design",
    email: "kelvyndiffo8@gmail.com",
    badge: "Security Lead",
  },
  {
    id: "terminator",
    name: "KOH DJOUFO VALENTIN",
    alias: "Terminator",
    role: "Ingénieur Génie Logiciel & Fullstack",
    subtitle: "Génie Logiciel • Fullstack Web & Mobile • UI/UX Design",
    category: "Génie Logiciel & Fullstack",
    specialties: [
      "Conception & Génie Logiciel",
      "Frontend Web Moderne & Mobile",
      "Backend & APIs (PHP/Symfony, Node.js)",
      "Design UI/UX & Prototypage",
      "Architecture Logicielle & Bases de données"
    ],
    skills: [
      "PHP / Symfony",
      "React.js / Next.js",
      "React Native",
      "Node.js / Express",
      "Design UI/UX",
      "Tailwind CSS",
      "PostgreSQL / MySQL",
      "Architecture Logicielle & Design Patterns",
      "API REST & GraphQL",
      "Git & Déploiement CI/CD"
    ],
    experience: "Ingénierie Génie Logiciel",
    projectsCount: "Solutions Sur Mesure",
    desc: "Ingénieur en travaux informatique option Génie Logiciel. Développeur fullstack polyvalent spécialisé dans la conception de plateformes web, applications mobiles et architectures PHP/Symfony & Node.js.",
    fullBio: "Connu sous le pseudonyme Terminator, Koh Djoufo Valentin est un ingénieur en travaux informatiques option Génie Logiciel. Développeur fullstack accompli partageant une expertise pointue de bout en bout, il conçoit des architectures logicielles complètes, scalables et intuitives : du prototypage UI/UX soigné jusqu'au développement robuste avec PHP/Symfony, React, React Native et Node.js.",
    image: "/team/terminator_1.png",
    linkedin: "https://www.linkedin.com/in/valentindjoufo",
    github: "https://github.com/valentindjoufo",
    email: "valentindjoufo@gmail.com",
    badge: "Softworks Engineer",
  },
  {
    id: "paola",
    name: "BASSEK BRENDA PAOLA",
    alias: "Paola",
    role: "Ingénieure en Réseaux, Systèmes & Sécurité Informatique",
    subtitle: "Administration Réseaux • Sécurité IT • Vidéosurveillance & CCTV",
    category: "Réseaux & Systèmes",
    specialties: [
      "Administration Réseaux & Systèmes",
      "Sécurité Informatique & Défense en Profondeur",
      "Mise en Place d'Infrastructures Réseaux",
      "Installation de Systèmes de Vidéosurveillance (CCTV & IP)",
      "Installation & Maintenance des Systèmes Informatiques",
    ],
    skills: [
      "Câblage & Architecture Réseau",
      "Administration Systèmes (Windows & Linux)",
      "Sécurité des Réseaux & Systèmes",
      "Installation Caméras IP & CCTV",
      "Vidéosurveillance & Contrôle d'Accès",
      "Configuration Équipements Réseau (Cisco, Mikrotik)",
      "VPN & Sécurisation des Accès Distants",
      "Maintenance Préventive & Curative",
    ],
    experience: "Ingénierie Réseaux & Sécurité",
    projectsCount: "Infrastructures Déployées",
    desc: "Ingénieure en travaux informatiques spécialisée en réseaux, systèmes et sécurité. Experte en administration d'infrastructures, sécurisation des environnements et déploiement de systèmes de vidéosurveillance professionnels.",
    fullBio: "Connue sous le prénom Paola, Bassek Brenda Paola est ingénieure en travaux informatiques option Réseau, Système & Sécurité. Rigoureuse et polyvalente, elle assure l'administration et la sécurisation d'infrastructures réseau complexes, la mise en place d'équipements actifs et passifs (switches, routeurs, firewalls), ainsi que l'installation complète de systèmes de vidéosurveillance IP et CCTV pour les entreprises et organisations. Ses compétences s'étendent de la configuration d'équipements Cisco et Mikrotik à la mise en œuvre de solutions VPN et de contrôle d'accès, en passant par la maintenance préventive et curative des parcs informatiques.",
    image: "/team/paola.png",
    linkedin: "#",
    github: "#",
    email: "contact@globalsoftworks-innovation.com",
    badge: "Network Engineer",
  },
  
  {
    id: "alexias",
    name: "OMBALA FERNANDE ALEXIAS",
    alias: "Alexias",
    role: "Ingénieure en Réseaux Informatiques & Télécommunications",
    subtitle: "Infrastructures Réseaux • Télécoms & VDI • Vidéoprotection IP",
    category: "Réseaux & Systèmes",
    specialties: [
      "Architecture & Câblage Réseaux d'Entreprise (VDI)",
      "Déploiement d'Équipements Actifs (Cisco, MikroTik)",
      "Systèmes de Vidéoprotection IP & Contrôle d'Accès",
      "Sécurisation des Liaisons Réseau & Interconnexion de Sites",
      "Supervision & Maintenance Opérationnelle des Systèmes",
    ],
    skills: [
      "Ingénierie Réseau & Câblage Structuré (Baies & Brassage)",
      "Configuration Réseau Avancée (VLAN, Routage, NAT)",
      "Installation & Paramétrage Caméras IP & NVR/DVR",
      "Administration Systèmes Windows Server & Linux",
      "Protection Périmétrique & Filtrage Pare-feu",
      "Déploiement Wi-Fi Haute Densité & Hotspots",
      "Diagnostic, Dépannage & Haute Disponibilité",
      "Maintenance Préventive & Support Utilisateurs",
    ],
    experience: "Ingénierie Réseaux & Télécoms",
    projectsCount: "Infrastructures Déployées",
    desc: "Ingénieure en travaux informatiques spécialisée en réseaux et systèmes. Experte dans le dimensionnement, le câblage d'infrastructures d'entreprise et l'intégration de solutions modernes de vidéosurveillance connectée.",
    fullBio: "Connue sous le prénom Alexias, Ombala Fernande Alexias est ingénieure en travaux informatiques option Réseau, Système & Télécommunications. Spécialiste de terrain et de la mise en œuvre pratique, elle conçoit et maintient des architectures réseaux fiables, performantes et sécurisées adaptées aux contraintes des entreprises. De l'audit d'infrastructures au câblage structuré en baie de brassage, en passant par le paramétrage de routeurs/switchs managés et l'installation complète de parcs de vidéosurveillance IP avec monitoring en temps réel, elle assure une connectivité continue et un environnement informatique rigoureusement protégé.",
    image: "/team/alexias.jpg",
    linkedin: "#",
    github: "#",
    email: "contact@globalsoftworks-innovation.com",
    badge: "Network & Infra Engineer",
  },
];

/* ─── BLOG ARTICLES ────────────────────────────────────────────────── */
export const blogPosts = [
  {
    id: 1,
    title: "Comment l'IA transforme le service client en Afrique",
    excerpt: "Les agents IA autonomes permettent désormais aux PME africaines d'offrir un support 24/7 sans coût prohibitif.",
    category: "IA & Innovation",
    date: "10 Octobre 2026",
    author: "Sophie Awono",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=700&q=80",
    content: [
      {
        heading: "Un nouveau standard pour la relation client",
        paragraphs: [
          "Pendant longtemps, offrir une assistance client disponible 24h/24 et 7j/7 était réservé aux grandes multinationales disposant de centres d'appels dédiés. Aujourd'hui, l'intelligence artificielle générative et les agents autonomes changent radicalement la donne pour les PME camerounaises et africaines.",
          "Couplés à des canaux déjà adoptés par le grand public — comme WhatsApp Business ou le chat web — ces assistants répondent instantanément aux questions fréquentes, orientent les prospects et qualifient les demandes de devis même en dehors des heures de bureau.",
        ],
      },
      {
        heading: "Des cas d'usage concrets et rentables",
        paragraphs: [
          "Dans le e-commerce, la santé ou les services IT, un agent IA bien configuré permet de suivre une commande, prendre un rendez-vous ou fournir une estimation tarifaire en quelques secondes. Les équipes humaines ne sont sollicitées que pour les cas complexes à forte valeur ajoutée.",
          "Résultat : le temps de réponse moyen passe de plusieurs heures à moins de 10 secondes, tout en réduisant la charge opérationnelle de 40 à 60 %.",
        ],
      },
      {
        heading: "Comment démarrer sans tout bouleverser",
        paragraphs: [
          "L'erreur classique est de vouloir tout automatiser d'un coup. Chez Global Softworks Innovation, nous recommandons une approche progressive : identifier les 15 questions les plus fréquentes de vos clients, connecter un assistant fiable sur votre site et votre WhatsApp, puis mesurer les conversions dès le premier mois.",
        ],
      },
    ],
    keyTakeaways: [
      "Disponibilité immédiate 24/7 sur Web et WhatsApp",
      "Qualification automatique des prospects avant transfert humain",
      "Déploiement rapide et adapté aux réalités des PME locales",
    ],
  },
  {
    id: 2,
    title: "Cybersécurité 2026 : Les 5 menaces critiques à surveiller",
    excerpt: "Ransomwares évolués, deepfakes professionnels, attaques sur la supply chain... ce que votre DSI doit savoir.",
    category: "Cybersécurité",
    date: "3 Octobre 2026",
    author: "Rodrigue Fotso",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=700&q=80",
    content: [
      {
        heading: "1. Les ransomwares ciblés et la double extorsion",
        paragraphs: [
          "Les cybercriminels ne se contentent plus de chiffrer vos fichiers : ils exfiltrent d'abord les données sensibles (contrats, comptabilité, dossiers clients) et menacent de les publier si la rançon n'est pas payée.",
        ],
      },
      {
        heading: "2. L'ingénierie sociale assistée par IA (Phishing & Deepfakes)",
        paragraphs: [
          "Les e-mails frauduleux sont désormais rédigés sans fautes et imitent parfaitement le style d'un dirigeant ou d'un fournisseur. Certains attaquants utilisent même le clonage vocal pour demander des virements urgents.",
        ],
      },
      {
        heading: "3. Les failles sur les accès distants et VPN mal configurés",
        paragraphs: [
          "Avec le travail hybride, un seul compte sans authentification multifacteur (MFA) ou un routeur non mis à jour suffit pour ouvrir l'ensemble du réseau interne de l'entreprise.",
        ],
      },
      {
        heading: "4. Les attaques sur les prestataires et la chaîne logicielle",
        paragraphs: [
          "Compromettre une petite entreprise partenaire ou une dépendance logicielle est devenu une porte d'entrée privilégiée pour atteindre des organisations plus importantes.",
        ],
      },
      {
        heading: "5. Les bonnes pratiques immédiates pour votre organisation",
        paragraphs: [
          "Activez le MFA partout, appliquez la règle de sauvegarde 3-2-1 (dont une copie hors ligne), segmentez votre réseau local (VLANs) et réalisez un audit de sécurité annuel accompagné d'une sensibilisation de vos équipes.",
        ],
      },
    ],
    keyTakeaways: [
      "Activer la double authentification (MFA) sur tous les comptes critiques",
      "Maintenir des sauvegardes isolées et testées régulièrement",
      "Auditer et segmenter l'infrastructure réseau et les accès Wi-Fi/VPN",
    ],
  },
  {
    id: 3,
    title: "React Native vs Flutter : Quel choix pour votre app mobile ?",
    excerpt: "Comparaison objective des deux frameworks leaders du développement mobile cross-platform en 2026.",
    category: "Développement",
    date: "25 Septembre 2026",
    author: "Fatime Bello",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=700&q=80",
    content: [
      {
        heading: "Pourquoi choisir le cross-platform en 2026 ?",
        paragraphs: [
          "Développer une application séparée pour Android (Kotlin) et iOS (Swift) double presque les coûts et les délais de maintenance. React Native et Flutter permettent de partager jusqu'à 90 % du code tout en offrant une expérience fluide sur les deux plateformes.",
        ],
      },
      {
        heading: "React Native : l'atout de l'écosystème JavaScript / TypeScript",
        paragraphs: [
          "Si votre équipe maîtrise déjà React sur le web, React Native est un choix naturel. Son architecture moderne (Fabric / New Architecture) offre d'excellentes performances natives et un partage de logique métier très efficace entre site web et application mobile.",
        ],
      },
      {
        heading: "Flutter : la maîtrise pixel-perfect et les animations fluides",
        paragraphs: [
          "Propulsé par Google avec le langage Dart, Flutter embarque son propre moteur de rendu. L'interface est strictement identique sur tous les smartphones Android et iOS, même les modèles d'entrée de gamme très répandus en Afrique.",
        ],
      },
      {
        heading: "Notre verdict chez Global Softworks Innovation",
        paragraphs: [
          "Nous utilisons les deux selon le besoin : React Native lorsque le projet est fortement lié à un écosystème web React/Node.js existant, et Flutter pour des applications grand public exigeant une identité visuelle très travaillée et une fluidité constante sur tout le parc Android.",
        ],
      },
    ],
    keyTakeaways: [
      "Une seule base de code pour iOS et Android = budget optimisé",
      "React Native excelle si vous avez déjà une stack React / TypeScript",
      "Flutter brille pour la cohérence visuelle et la fluidité sur Android",
    ],
  },
];

/* ─── AI BOT KNOWLEDGE BASE ────────────────────────────────────────── */
export const aiBotKnowledge = [
  {
    keywords: ["prix", "tarif", "coût", "combien", "budget"],
    response: "Nos tarifs dépendent de la complexité du projet. Pour une application web, comptez à partir de 500 000 FCFA. Pour un devis précis et gratuit, cliquez sur 'Demander un devis' en haut de la page !",
  },
  {
    keywords: ["devis", "estimation", "commencer", "contact"],
    response: "Pour un devis gratuit, cliquez sur le bouton jaune 'Demander un devis' en haut à droite, ou appelez-nous au +237 670 092 318 / +237 691 862 447. Réponse garantie sous 24h !",
  },
  {
    keywords: ["mobile", "application", "android", "ios"],
    response: "Oui ! Nous développons des applications mobiles React Native et Flutter pour Android et iOS, comme FoodRush et AgroLiv dans notre portfolio.",
  },
  {
    keywords: ["sécurité", "cybersécurité", "piratage", "audit", "protection"],
    response: "Notre pôle Cybersécurité réalise des tests d'intrusion, pare-feu nouvelle génération et protection anti-ransomware. Nos ingénieurs sont certifiés CISSP et CEH.",
  },
  {
    keywords: ["ia", "intelligence artificielle", "agent", "chatbot", "automatisation"],
    response: "Nous intégrons des agents IA autonomes connectés à vos données d'entreprise : support client, automatisation, génération de documents et analyse prédictive.",
  },
  {
    keywords: ["cameroun", "yaoundé", "afrique", "localisation"],
    response: "Nous sommes basés à Yaoundé, Cameroun, et accompagnons des clients partout en Afrique et à l'international grâce à nos méthodes de travail agiles.",
  },
  {
    keywords: ["délai", "durée", "combien de temps", "rapide"],
    response: "Un site vitrine : 1 à 2 semaines. Une application complète : 4 à 8 semaines. Un audit cybersécurité : 1 à 3 semaines selon le périmètre.",
  },
  {
    keywords: ["camera", "caméra", "vidéosurveillance", "videosurveillance", "cctv", "surveillance"],
    response: "Nous installons des systèmes complets de vidéosurveillance (caméras IP/HD, vision nocturne, enregistreurs NVR/DVR) avec visionnage en direct sur votre smartphone (iOS/Android) et contrôle d'accès sécurisé.",
  },
  {
    keywords: ["câblage", "cablage", "installation réseau", "installation reseau", "baie de brassage", "fibre", "wifi", "mikrotik", "équilibrage", "load balancing"],
    response: "Nous réalisons l'installation complète de votre réseau d'entreprise : câblage structuré cat 6/6A/7, baies de brassage, fibre optique, routeurs MikroTik avec équilibrage de charge Multi-WAN (Load Balancing & Failover), switchs Cisco, et Wi-Fi professionnel haute couverture.",
  },
  {
    keywords: ["design", "logo", "affiche", "flyer", "maquette", "ui", "ux", "graphique"],
    response: "Notre équipe assure également vos projets de design graphique et UI/UX : création de logos, chartes graphiques, flyers/affiches publicitaires et maquettes Figma web & mobile.",
  },
  {
    keywords: ["bureautique", "saisie", "impression", "imprimer", "photocopie", "scan", "cv"],
    response: "Nous proposons des services bureautiques rapides et soignés : saisie et mise en forme de documents (rapports, mémoires, CV), impression noir & blanc ou couleur, photocopie et numérisation.",
  },
];

/* ─── RÉFÉRENCES, PREUVES TERRAIN & DÉMOS EN ACTION ─────────────────── */
export const proofReferences = [
  {
    id: "ref-1",
    title: "Traçabilité & Cartographie Data Lineage",
    client: "Afriland First Bank",
    category: "Démo Logiciel",
    type: "video", // video or photo
    badge: "Production Bancaire",
    duration: "1:45",
    videoUrl: "", // L'utilisateur pourra renseigner le mp4 ou lien direct
    thumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&q=80",
    description: "Démonstration du flux de traçabilité des transactions et cartographie dynamique du cycle de vie des données bancaires en temps réel.",
    highlights: [
      "Traçabilité financière de bout en bout",
      "Tableau de bord de conformité réglementaire",
      "Sécurité des données de niveau bancaire"
    ],
    date: "2024",
    location: "Yaoundé, Cameroun"
  },
  {
    id: "ref-2",
    title: "Câblage Structuré & Déploiement Réseau sur Chantier",
    client: "Espaces Commerciaux & Entreprises",
    category: "Chantier Réseau",
    type: "video",
    badge: "Chantier Réseau Réel",
    duration: "0:43",
    videoUrl: "/projects/network/network-install-2.mp4",
    videoList: [
      {
        title: "Installation & Équipements Actifs",
        duration: "0:43",
        url: "/projects/network/network-install-2.mp4",
        thumbnail: "/projects/network/thumb-video2.jpg"
      },
      {
        title: "Câblage & Passages de Câbles",
        duration: "0:18",
        url: "/projects/network/network-install-1.mp4",
        thumbnail: "/projects/network/thumb-video1.jpg"
      }
    ],
    thumbnail: "/projects/network/thumb-video1.jpg",
    description: "Intervention complète de câblage structuré et mise en service réseau sur site : passage discret des câbles RJ45/coaxiaux dans les cloisons, raccordement propre, pose des équipements actifs et validation de connectivité.",
    highlights: [
      "Câblage RJ45 / coaxial propre et passages invisibles",
      "Pose & paramétrage des équipements actifs (switchs, routeurs)",
      "Tests de continuité, certification et validation sur site"
    ],
    gallery: [
      "/projects/network/thumb-video1.jpg",
      "/projects/network/thumb-video2.jpg"
    ],
    projectId: 9,
    date: "2024",
    location: "Yaoundé, Cameroun"
  },
  {
    id: "ref-3",
    title: "Pose de Caméras IP, Dômes & Centrale NVR Multi-Écrans",
    client: "Bâtiments, Entreprises, Résidences & Commerces",
    category: "Vidéosurveillance",
    type: "video",
    badge: "Surveillance Active 24/7",
    duration: "0:25",
    videoUrl: "/projects/cctv/camera-demo.mp4",
    thumbnail: "/projects/cctv/camera-monitoring.jpg",
    description: "Installation complète et clé en main de systèmes de vidéosurveillance haute définition pour tous types d'infrastructures : bâtiments administratifs, sièges d'entreprises, résidences privées, commerces et entrepôts. Pose discrète de caméras dômes et tubes au plafond, câblage structuré DVR/NVR, monitoring multi-écrans en direct et visionnage sécurisé à distance 24/7 sur smartphone.",
    highlights: [
      "Solutions adaptées aux bâtiments, entreprises, résidences privées & commerces",
      "Pose soignée de caméras HD/IP (vision nocturne & angles sans zone morte)",
      "Centrale NVR professionnelle, monitoring multi-écrans & visionnage direct sur smartphone"
    ],
    gallery: [
      "/projects/cctv/camera-monitoring.jpg",
      "/projects/cctv/camera-mount.jpg",
      "/projects/cctv/camera-cabling.jpg",
      "/projects/cctv/camera-overview.jpg"
    ],
    projectId: 3,
    date: "2024",
    location: "Yaoundé, Cameroun"
  },
  {
    id: "ref-4",
    title: "Démonstration Mobile TurnerMarket",
    client: "Turner EdTech (Google Play Store)",
    category: "Démo Logiciel",
    type: "video",
    badge: "Sur Play Store",
    duration: "0:40",
    videoUrl: "/projects/turnermarket/turnermarket-demo-1.mp4",
    videoList: [
      {
        title: "Démo Mobile TurnerMarket — 1",
        duration: "0:40",
        url: "/projects/turnermarket/turnermarket-demo-1.mp4",
        thumbnail: "/projects/turnermarket/turnermarket-banner.jpg"
      },
      {
        title: "Démo Mobile TurnerMarket — 2",
        duration: "1:09",
        url: "/projects/turnermarket/turnermarket-demo-2.mp4",
        thumbnail: "/projects/turnermarket/turnermarket-app-showcase.jpg"
      },
      {
        title: "Démo Mobile TurnerMarket — 3",
        duration: "1:59",
        url: "/projects/turnermarket/turnermarket-demo-3.mp4",
        thumbnail: "/projects/turnermarket/turnermarket-banner.jpg"
      }
    ],
    thumbnail: "/projects/turnermarket/turnermarket-banner.jpg",
    description: "Présentation réelle de l'application Android TurnerMarket : exploration du catalogue (formations vidéo, e-books, boutiques virtuelles), profils créateurs et paiement par Mobile Money.",
    highlights: [
      "Formations vidéo, e-books & boutiques virtuelles sur une seule app",
      "Expérience utilisateur fluide et paiement Mobile Money sécurisé",
      "Application publiée et disponible sur Google Play Store"
    ],
    gallery: [
      "/projects/turnermarket/turnermarket-banner.jpg",
      "/projects/turnermarket/turnermarket-app-showcase.jpg"
    ],
    projectId: 2,
    date: "2024",
    location: "Mobile Android"
  },
  {
    id: "ref-5",
    title: "Détection d'Attaque en Direct avec Suricata",
    client: "Laboratoire Cyber & Pôle Défense",
    category: "Cybersécurité",
    type: "video",
    badge: "Audit & SOC",
    duration: "3:00",
    videoUrl: "",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80",
    description: "Capture en temps réel de détection de scan de vulnérabilités et tentative d'injection SQL interceptée et bloquée automatiquement par les règles IDS.",
    highlights: [
      "Alertes d'intrusion générées en moins de 1 seconde",
      "Blocage automatique des adresses IP suspectes",
      "Tableau de bord SOC Kibana / Suricata"
    ],
    date: "2024",
    location: "Plateforme SOC"
  },
  {
    id: "ref-6",
    title: "Application AgroLiv sur le Terrain",
    client: "Coopératives Agricoles",
    category: "Démo Logiciel",
    type: "photo",
    badge: "Terrain Réel",
    thumbnail: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1200&q=80",
    description: "Utilisation par les producteurs ruraux de la plateforme mobile AgroLiv pour enregistrer et négocier leurs récoltes directement auprès des distributeurs.",
    highlights: [
      "Application robuste hors-connexion",
      "+40% d'augmentation des marges directes",
      "Suivi logistique et géolocalisation des livraisons"
    ],
    date: "2024",
    location: "Zone Ouest / Centre"
  }
];

export const clientLogos = [
  { name: "Afriland First Bank", role: "Banque & Finance" },
  { name: "Turner EdTech", role: "Formation en Ligne" },
  { name: "CHRACERH", role: "Santé Publique" },
  { name: "Gescam", role: "Enseignement Supérieur" },
  { name: "Coopératives AgroLiv", role: "Secteur Agricole" },
  { name: "PME & Industries", role: "Réseaux & Cybersécurité" }
];
