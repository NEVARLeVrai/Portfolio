// Système de traduction multilingue pour le portfolio
class LanguageSystem {
    constructor() {
        this.currentLanguage = 'fr';
        this.translations = {
            fr: {
                'page-title': "Daniels Soares · Développeur logiciel",
                'credits': 'Crédits et licences',
                'eco-title': "Écosystème technique et environnement de développement",
                'eco-sub': "Mes outils et ma façon de travailler",
                'eco-0': "Écosystème N-Zik",
                'eco-0-0': "Le téléphone relie la bibliothèque musicale au lecteur et gère la file d’attente.",
                'eco-0-1': "Le compagnon se connecte au téléphone sur le réseau local pour accéder à la bibliothèque depuis Windows ou Linux.",
                'eco-0-2': "Des composants distincts synchronisent les paroles et dessinent les effets audio.",
                'eco-1': "Environnement de développement",
                'eco-1-0': "Je développe les interfaces Android en Kotlin avec Jetpack Compose.",
                'eco-1-1': "Je sépare les modifications par fonctionnalité pour faciliter la relecture du code.",
                'eco-1-2': "Je prépare les maquettes des écrans et vérifie les parcours de navigation.",
                'eco-2': "Infrastructure et déploiement",
                'eco-2-0': "Pour un ami, j’ai installé et configuré Nextcloud et Jellyfin sous Windows avec Docker Desktop.",
                'eco-2-1': "J’ai configuré Nginx Proxy Manager pour acheminer les requêtes vers le bon service.",
                'eco-3': "Ma méthode de développement",
                'eco-3-0': "Je partage les conventions de code entre les dépôts. Avec la méthode BMAD, je découpe chaque fonctionnalité en tâches vérifiables.",
                'eco-ai-title': "Développement assisté par intelligence artificielle",
                'eco-3-1': "Les assistants m’aident à restructurer le code. Je relis les modifications et teste les fonctionnalités concernées.",
                'eco-nav': "Écosystème",
                'credit-0': "Polices",
                'credit-1': "Icônes",
                'credit-2': "Carrousels",
                'credit-3': "Navigation et visuels",
                'licenses-link': "Consulter les licences sur GitHub",
                'explore': "Parcours",
                'areas': "Réalisations",
                'theme': "Changer de thème",
                'language': "Changer de langue",
                'close': "Fermer",
                'prev': "Précédent",
                'next': "Suivant",
                'area-0-0': "Développement logiciel",
                'area-0-1': "Applications · Architecture · Fonctionnalités",
                'area-0-2': "Je développe et maintiens des logiciels pour Windows et Linux.",
                'area-0-3': "Chez Schaeffler, j’ai créé une application qui permet de retrouver les résultats des contrôles de dureté des pièces.",
                'area-1-0': "Développement web",
                'area-1-1': "Sites · Applications · Bases de données",
                'area-1-2': "Je crée des sites web, de l’interface à la base de données.",
                'area-1-3': "Sur OmniMusique, j’ai configuré les droits d’accès aux cours, au blog et à la boutique.",
                'area-2-0': "Applications mobiles",
                'area-2-1': "Android · Kotlin · Jetpack Compose",
                'area-2-2': "Je développe des applications Android natives.",
                'area-2-3': "Sur N-Zik, je travaille sur la lecture audio et la navigation entre les écrans.",
                'area-3-0': "Conception d’interfaces",
                'area-3-1': "Interfaces · Prototypage · Expérience utilisateur",
                'area-3-2': "Je teste les parcours utilisateurs avec des prototypes Figma.",
                'area-3-3': "Pour un lecteur de musique, je cherche où placer les commandes et comment accéder à la file d’attente.",
                'practice-0': "Android et mobile",
                'practice-0-detail': "<dl><dt>Développement</dt><dd>Kotlin, Jetpack Compose, Android Studio</dd><dt>Lecture audio</dt><dd>Media3 (ExoPlayer), MediaCodec, FFmpeg</dd><dt>Données</dt><dd>Protocol Buffers (Protobuf)</dd><dt>Projet</dt><dd>N-Zik · Lecteur audio Android</dd></dl>",
                'practice-1': "Sites et interfaces web",
                'practice-1-detail': "<dl><dt>Interfaces</dt><dd>HTML5, CSS3, JavaScript</dd><dt>Sites dynamiques</dt><dd>PHP, Twig, WordPress</dd></dl>",
                'practice-2': "Services web et logiciels de bureau",
                'practice-2-detail': "<dl><dt>Applications de bureau</dt><dd>Windows, Linux · C# / .NET, Python</dd><dt>Services web</dt><dd>PHP, JavaScript</dd></dl>",
                'practice-3': "En cours de formation",
                'practice-3-detail': "<dl><dt>Back-end</dt><dd>Symfony</dd><dt>Styles</dt><dd>Tailwind CSS</dd></dl>",
                'practice-4': "Bases de données",
                'practice-4-detail': "<dl><dt>Bases relationnelles</dt><dd>MySQL, Microsoft SQL Server</dd><dt>Pratique</dt><dd>Modélisation et requêtes SQL</dd></dl>",
                'practice-5': "Outils de développement",
                'practice-5-detail': "<dl><dt>Code et versions</dt><dd>Visual Studio Code, Android Studio, Git, GitHub</dd><dt>Conception</dt><dd>Figma</dd><dt>Autres outils</dt><dd>VirtualBox, Microsoft Office</dd></dl>",
                'practice-6': "Infrastructure et systèmes",
                'practice-6-detail': "<dl><dt>Systèmes</dt><dd>Debian, CachyOS, Windows</dd><dt>Conteneurs</dt><dd>Docker, Docker Desktop, Dockge, CasaOS</dd><dt>Réseau et supervision</dt><dd>Nginx Proxy Manager, WireGuard (WG-Easy), AdGuard Home, Uptime Kuma</dd><dt>Services auto-hébergés</dt><dd>Jellyfin, Nextcloud AIO</dd></dl>",
                'practice-7': "Intelligence artificielle et développement",
                'practice-7-detail': "<dl><dt>Planification de N-Zik</dt><dd>Je décompose chaque fonctionnalité en étapes de développement.</dd><dt>Consignes du projet</dt><dd>Je documente les règles que les assistants doivent suivre pour modifier le code.</dd><dt>Assistants de programmation</dt><dd>OpenCode, Codex, Claude Code, Antigravity</dd></dl>",
                'practice-8': "Méthodes de développement",
                'practice-8-detail': "<dl><dt>Architecture</dt><dd>Programmation orientée objet et code modulaire</dd><dt>Qualité du code</dt><dd>Tests, débogage, refactorisation et optimisation</dd><dt>Collaboration</dt><dd>Git, open source</dd></dl>",
                'practice-9': "Langues",
                'practice-9-detail': "<dl><dt>Français</dt><dd>Courant</dd><dt>Anglais</dt><dd>B2</dd></dl>",
                'mobility': 'Permis B · Véhicule personnel',
                'project-code': "Code source",
                'demo': "Démo",
                'project-nzik-desc': "Développeur principal et mainteneur de ce lecteur Android open source pour YouTube Music. Je travaille sur la lecture audio et l’interface en Kotlin et Jetpack Compose.",
                // Navigation
                'nav-home': 'Accueil',
                'nav-about': 'À propos',
                'nav-skills': 'Compétences',
                'nav-education': 'Formations',
                'nav-experience': 'Expériences',
                'nav-certifications': 'Certifications',
                'nav-projects': 'Projets',
                'nav-contact': "Contact",

                // Accueil
                'home-title': "Bonjour, je suis",
                'home-subtitle': "Développeur logiciel<br>Web · Android · Windows · Linux",
                'home-description': "Étudiant en troisième année à Haguenau, je développe des applications pour le web, les téléphones et les ordinateurs. Je recherche un stage en développement logiciel.",
                'home-contact-btn': 'Me Contacter',
                'home-projects-btn': 'Mes Projets',
                'home-scroll': "Faire défiler",

                // Alts
                'alt-logo': 'Logo',
                'alt-matrix-rain': 'Pluie de code Matrix',

                // À propos
                'about-title': 'À propos',
                'about-subtitle': "Présentation",
                'about-description': "Je conçois des applications web et Android ainsi que des logiciels de bureau pour Windows et Linux. Développeur principal et mainteneur de N-Zik, je travaille sur la lecture audio et l’interface du lecteur. Je suis aussi ouvert à une alternance ou à un emploi.",
                'draft-note': "Ce formulaire ouvre un brouillon dans votre messagerie. Vous pouvez aussi copier une de mes adresses.",
                'about-cv': "Demander mon CV",

                // Réalisations
                'realisations-title': 'Ce que je peux réaliser',
                'realisations-subtitle': "Mes domaines de développement",

                // Compétences
                'skills-title': "Compétences techniques et méthodes",
                'skills-subtitle': "Ouvrez une rubrique pour découvrir mes outils et mes pratiques.",

                // Formations
                'education-title': 'Formations',
                'placement': "Stage",
                'level-two': "2e année",
                'level-three': "3e année",
                'degree-bac': "Baccalauréat professionnel",
                'degree-bts': "Brevet de technicien supérieur",
                'degree-but': "Bachelor universitaire de technologie",
                'option-network': "Option C · Réseaux informatiques et systèmes communicants",
                'option-software': "Option B · Solutions logicielles et applications métiers",
                'year-two-detail': "J’ai intégré directement la deuxième année du bachelor universitaire de technologie après mon brevet de technicien supérieur. J’ai effectué mon stage chez Game Asset Factory au printemps 2026.",
                'track': "Développement web et dispositifs interactifs",
                'formation-year-two': "Métiers du multimédia et de l’internet",
                'education-subtitle': "Des systèmes numériques au développement web",
                'formation-but-title': "Métiers du multimédia et de l’internet",
                'formation-but-location': "Institut universitaire de technologie de Haguenau",
                'formation-bts-title': "Services informatiques aux organisations",
                'formation-bts-location': 'Lycée René-Cassin · Strasbourg',
                'formation-bac-title': "Systèmes numériques",
                'formation-bac-location': 'Lycée Philippe-Charles Goulden · Bischwiller',
                'education-but-desc': "Je prépare le bachelor universitaire de technologie. Je recherche un stage en développement logiciel pour ma troisième année.",
                'education-bts-desc': "J’ai appris à concevoir des applications, à gérer des bases de données et à maintenir des logiciels.",
                'education-bac-desc': "Installation de postes de travail, configuration de réseaux et dépannage informatique.",
                'education-bac-mention': "Mention très bien",

                // Expériences
                'experience-title': 'Expériences professionnelles',
                'experience-subtitle': 'Mes stages en développement et en informatique',
                'exp-gaf2026-title': "Développement web et modélisation 3D",
                'exp-gaf2026-stage': "Stage de deuxième année en métiers du multimédia et de l’internet",
                'exp-gaf2026-location': 'Game Asset Factory',
                'exp-gaf2026-desc-1': "<strong>Création de décors</strong>J’ai modélisé un environnement urbain avec Blender, créé les textures avec Substance Painter et assemblé la scène dans Unreal Engine 5.",
                'exp-gaf2026-desc-2': "<strong>Portfolio de l’entreprise</strong>J’ai revu le référencement, le plan du site et le routage dynamique. J’ai aussi intégré un menu déroulant et les mentions légales.",
                'exp-gaf2026-desc-3': "<strong>Serveur Nextcloud</strong>J’ai installé, entretenu et dépanné le serveur de synchronisation.",
                'exp-gaf-title': "Développeur web",
                'exp-gaf-stage': "Stage de deuxième année en développement d’applications",
                'exp-gaf-location': 'Game Asset Factory · Dauendorf',
                'exp-ina1-title': "Développement d’un outil de traçabilité",
                'exp-ina1-stage': "Stage de première année en développement d’applications",
                'exp-ina1-location': 'INA Schaeffler · Haguenau',
                'exp-oci-title': "Technicien informatique",
                'exp-oci-stage': "Stage en baccalauréat professionnel, filière systèmes numériques",
                'exp-oci-location': 'Groupe OCI · Mundolsheim',
                'exp-ina2-title': "Technicien informatique",
                'exp-ina2-stage': "Stage en baccalauréat professionnel, filière systèmes numériques",
                'exp-ina2-location': 'INA Schaeffler · Haguenau',
                'exp-allo-title': "Technicien informatique",
                'exp-allo-stage': "Stage en baccalauréat professionnel, filière systèmes numériques",
                'exp-allo-location': 'Allo informatique',
                'exp-siemens-title': "Support informatique et C++",
                'exp-siemens-stage': "Stage en baccalauréat professionnel, filière systèmes numériques",
                'exp-siemens-location': 'Siemens · Haguenau',
                'experience-1-desc': "J’ai modernisé le site de l’entreprise et mis en place un accès à distance et un espace de stockage sécurisé.",
                'experience-2-desc': "J’ai créé une application pour retrouver les résultats des contrôles de dureté réalisés après le traitement thermique des pièces.",
                'experience-3-desc': "Préparation et dépannage de postes de travail, réparation d’ordinateurs et installation personnalisée de Windows.",
                'experience-4-desc': "J’ai préparé, installé et dépanné les postes de travail des salariés.",
                'experience-5-desc': "J’ai installé Windows, configuré des ordinateurs et aidé les clients à résoudre leurs problèmes informatiques.",
                'experience-6-desc': "J’ai préparé et dépanné des postes de travail et participé à des travaux de programmation en C++.",

                // Certifications
                'certifications-title': 'Certifications',
                'certifications-subtitle': 'Compétences numériques, cybersécurité et premiers secours',
                'cert-view': "Voir le certificat",
                'cert-pix-title': "Pix · Compétences numériques",
                'cert-cisco-title': "Cisco Networking Academy · Cybersecurity Essentials",
                'cert-anssi-title': "SecNumacadémie · Sécurité numérique",
                'cert-psc1-title': "Prévention et secours civiques de niveau 1",
                'cert-location-rene-cassin': "Lycée René-Cassin · Strasbourg",
                'cert-location-soufflenheim': "Collège Albert Camus · Soufflenheim",
                'cert-obtained': "Date de validation",
                'cert-obtained-in': "Année de formation",

                // Projets
                'projects-title': 'Projets',
                'origin-work': "Stages",
                'origin-school': "Projets d’études",
                'origin-person': "Projets perso",
                'origin-org': "N-Zik",
                'discord-project': "J’ai développé un bot Discord en Python pour modérer les échanges, gérer des rappels et écouter de la musique dans les salons vocaux.",
                'live-site': "Site officiel",
                'project-purpose-4': "Site des journées portes ouvertes",
                'project-purpose-3': "Site de boulangerie",
                'project-purpose-2': "Application console en C# pour composer des menus, calculer une addition et appliquer une remise fidélité.",
                'project-purpose-1': "Vente de poissons aux enchères",
                'project-purpose-0': "Gestion et vente de véhicules d’occasion",
                'projects-subtitle': "Le lecteur N-Zik, ses bibliothèques et ses outils",
                'context-person': "Mes applications, outils et contributions à d’autres projets",
                'context-school': "Travaux réalisés en cours, seul ou en groupe",
                'context-work': "Missions réalisées en entreprise pendant mes stages",
                'context-group': "Projets menés avec N-Zik et d’autres équipes",
                'origin-group': "En équipe",
                'project-gaf-period': "J’ai refait le site de Game Asset Factory pendant mon stage de janvier à février 2025.",
                'project-nzik-title': "N-Zik",
                'project-workspace-title': "N-Zik Workspace",
                'project-workspace-desc': "Je regroupe les outils et les consignes de N-Zik au même endroit pour faciliter le travail sur les différentes applications.",
                'project-sae-title': "OmniMusique",
                'project-sae-desc': "OmniMusique réunit des cours, des partitions et une boutique d’instruments d’occasion. Les droits d’accès déterminent qui peut gérer les contenus.",
                'project-slither-title': "Slither Arena",
                'project-slither-desc': "Un jeu de serpent dans le navigateur. JavaScript gère les collisions et les déplacements des adversaires contrôlés par l’ordinateur.",
                'project-gaf-title': "Game Asset Factory",
                'project-criee-title': "La Criée",
                'project-celeste-title': "Crédit Céleste",
                'project-resto-title': "Gestion de restaurant",
                'project-boulangerie-title': "Le Fournil Alsacien",
                'project-jpo-title': "Journée portes ouvertes",

                // Contact
                'contact-title': "Me contacter",
                'contact-subtitle': 'Une proposition de stage, d’alternance ou d’emploi ?',
                'copy': "Copier l’adresse",
                'copied': "Adresse copiée",
                'contact-note': "Je recherche un stage en développement logiciel. Vous pouvez me présenter votre équipe, les missions proposées et la période envisagée.",
                'contact-location-value': 'Alsace, France',
                'contact-firstname': 'Prénom',
                'contact-lastname': 'Nom',
                'contact-subject': 'Sujet',
                'contact-message': 'Message',
                'contact-send': "Ouvrir ma messagerie",

                // Footer
                'footer-secret': 'SECRET'
            },
            en: {
                'page-title': "Daniels Soares · Software developer",
                'credits': 'Credits and licenses',
                'eco-title': "Technical ecosystem and development environment",
                'eco-sub': "My tools and how I work",
                'eco-0': "N-Zik ecosystem",
                'eco-0-0': "The phone connects the music library to the player and manages the queue.",
                'eco-0-1': "The companion connects to the phone over the local network to access the library on Windows or Linux.",
                'eco-0-2': "Separate components synchronise lyrics and draw audio effects.",
                'eco-1': "Development environment",
                'eco-1-0': "I build Android interfaces in Kotlin with Jetpack Compose.",
                'eco-1-1': "I group changes by feature to make code reviews easier.",
                'eco-1-2': "I prototype screens and check navigation flows.",
                'eco-2': "Infrastructure and deployment",
                'eco-2-0': "I set up Nextcloud and Jellyfin for a friend on Windows using Docker Desktop.",
                'eco-2-1': "I configured Nginx Proxy Manager to route requests to the right service.",
                'eco-3': "How I develop software",
                'eco-3-0': "I share coding conventions across repositories and use the BMAD method to break features into testable tasks.",
                'eco-ai-title': "AI-assisted development",
                'eco-3-1': "Coding assistants help me refactor code. I review changes and test the affected features.",
                'eco-nav': "Ecosystem",
                'credit-0': "Fonts",
                'credit-1': "Icons",
                'credit-2': "Galleries",
                'credit-3': "Navigation and artwork",
                'licenses-link': "View licenses on GitHub",
                'explore': "Background",
                'areas': "What I build",
                'theme': "Switch theme",
                'language': "Change language",
                'close': "Close",
                'prev': "Previous",
                'next': "Next",
                'area-0-0': "Software development",
                'area-0-1': "Applications · Architecture · Features",
                'area-0-2': "I build desktop software for Windows and Linux, add features and maintain existing code.",
                'area-0-3': "At INA Schaeffler I built a C# and SQL application to track hardness testing.",
                'area-1-0': "Web development",
                'area-1-1': "Websites · Applications · Databases",
                'area-1-2': "I build websites and web apps from the interface to the database.",
                'area-1-3': "OmniMusique combines lessons, a blog and a shop. Roles control who can manage content.",
                'area-2-0': "Mobile apps",
                'area-2-1': "Android · Kotlin · Jetpack Compose",
                'area-2-2': "I build and maintain native Android apps.",
                'area-2-3': "On N-Zik I work on audio playback, navigation and media integration.",
                'area-3-0': "Interface design",
                'area-3-1': "Interfaces · Prototypes · User experience",
                'area-3-2': "I design mockups and prototypes in Figma to test flows before building screens.",
                'area-3-3': "For a music player, I consider control placement and access to the queue.",
                'practice-0': "Android and mobile",
                'practice-0-detail': "<dl><dt>Development</dt><dd>Kotlin, Jetpack Compose, Android Studio</dd><dt>Audio playback</dt><dd>Media3 (ExoPlayer), MediaCodec, FFmpeg</dd><dt>Data</dt><dd>Protocol Buffers (Protobuf)</dd><dt>Project</dt><dd>N-Zik · Android music player</dd></dl>",
                'practice-1': "Web and front end",
                'practice-1-detail': "<dl><dt>Interfaces</dt><dd>HTML5, CSS3, JavaScript</dd><dt>Dynamic sites</dt><dd>PHP, Twig, WordPress</dd></dl>",
                'practice-2': "Back end and desktop software",
                'practice-2-detail': "<dl><dt>Desktop applications</dt><dd>Windows, Linux · C# / .NET, Python</dd><dt>Web services</dt><dd>PHP, JavaScript</dd></dl>",
                'practice-3': "Currently learning",
                'practice-3-detail': "<dl><dt>Back end</dt><dd>Symfony</dd><dt>Styling</dt><dd>Tailwind CSS</dd></dl>",
                'practice-4': "Databases",
                'practice-4-detail': "<dl><dt>Relational databases</dt><dd>MySQL, Microsoft SQL Server</dd><dt>Skills</dt><dd>Data modelling and SQL queries</dd></dl>",
                'practice-5': "Development tools",
                'practice-5-detail': "<dl><dt>Code and version control</dt><dd>Visual Studio Code, Android Studio, Git, GitHub</dd><dt>Design</dt><dd>Figma</dd><dt>Other tools</dt><dd>VirtualBox, Microsoft Office</dd></dl>",
                'practice-6': "Infrastructure and systems",
                'practice-6-detail': "<dl><dt>Systems</dt><dd>Debian, CachyOS, Windows</dd><dt>Containers</dt><dd>Docker, Docker Desktop, Dockge, CasaOS</dd><dt>Networking and monitoring</dt><dd>Nginx Proxy Manager, WireGuard (WG-Easy), AdGuard Home, Uptime Kuma</dd><dt>Self-hosted services</dt><dd>Jellyfin, Nextcloud AIO</dd></dl>",
                'practice-7': "Artificial intelligence in development",
                'practice-7-detail': "<dl><dt>N-Zik planning</dt><dd>I break features into tasks with BMAD.</dd><dt>Project guidelines</dt><dd>I document repository conventions in AGENTS.md.</dd><dt>Coding assistants</dt><dd>OpenCode, Codex, Claude Code, Antigravity</dd></dl>",
                'practice-8': "Development practices",
                'practice-8-detail': "<dl><dt>Architecture</dt><dd>Object-oriented programming and modular code</dd><dt>Code quality</dt><dd>Testing, debugging, refactoring and optimisation</dd><dt>Collaboration</dt><dd>Git, open source</dd></dl>",
                'practice-9': "Languages",
                'practice-9-detail': "<dl><dt>French</dt><dd>Fluent</dd><dt>English</dt><dd>B2</dd></dl>",
                'mobility': 'Driving licence B · Own car',
                'project-code': "Source code",
                'demo': "Demo",
                'project-nzik-desc': "Lead developer and maintainer of this open-source Android player for YouTube Music. I work on playback and UI with Kotlin and Jetpack Compose.",
                // Navigation
                'nav-home': 'Home',
                'nav-about': 'About',
                'nav-skills': 'Skills',
                'nav-education': 'Education',
                'nav-experience': 'Experience',
                'nav-certifications': 'Certifications',
                'nav-projects': 'Projects',
                'nav-contact': "Contact",

                // Accueil
                'home-title': "Hi, I’m",
                'home-subtitle': "Software developer<br>Web · Android · Windows · Linux",
                'home-description': "I’m a third-year student in Haguenau. I build web, mobile and desktop applications and am looking for a software development internship.",
                'home-contact-btn': 'Contact Me',
                'home-projects-btn': 'My Projects',
                'home-scroll': "Scroll down",

                // Alts
                'alt-logo': 'Logo',
                'alt-matrix-rain': 'Matrix code rain',

                // À propos
                'about-title': 'About',
                'about-subtitle': 'My introduction',
                'about-description': "I build web and Android apps and desktop software for Windows and Linux. As lead developer and maintainer of N-Zik, I work on audio playback and the player interface. I’m also open to work-study and employment opportunities.",
                'draft-note': "This form opens a draft in your email app. You can also copy either email address.",
                'about-cv': "Request my résumé",

                // Réalisations
                'realisations-title': 'What I can create',
                'realisations-subtitle': "What I work on",

                // Compétences
                'skills-title': 'My Skills',
                'skills-subtitle': "Technologies, tools and areas of practice",

                // Formations
                'education-title': 'Education',
                'placement': "Internship",
                'level-two': "Year 2",
                'level-three': "Year 3",
                'degree-bac': "Vocational baccalaureate",
                'degree-bts': "Higher technical diploma",
                'degree-but': "University bachelor’s degree",
                'option-network': "Option C · Computer networks and communication systems",
                'option-software': "Option B · Software solutions and business applications",
                'year-two-detail': "I entered the second year of the bachelor’s degree after a two-year technical diploma. I interned at Game Asset Factory in spring 2026.",
                'track': "Web development and interactive systems",
                'formation-year-two': "Multimedia and Internet Studies",
                'education-subtitle': "From digital systems to web development",
                'formation-but-title': "Multimedia and Internet Studies",
                'formation-but-location': "Haguenau University Institute of Technology",
                'formation-bts-title': "Information technology services",
                'formation-bts-location': 'René-Cassin Vocational High School<Br>Strasbourg',
                'formation-bac-title': "Digital systems",
                'formation-bac-location': 'Philippe-Charles Goulden High School<Br>Bischwiller',
                'education-but-desc': "I’m completing my university bachelor’s degree in technology and looking for a software development internship.",
                'education-bts-desc': "I learned to build applications, manage databases and maintain software.",
                'education-bac-desc': "Workstation setup, network configuration and troubleshooting.",
                'education-bac-mention': 'Very Good Mention',

                // Expériences
                'experience-title': 'Professional Experience',
                'experience-subtitle': 'My software development and IT internships',
                'exp-gaf2026-title': "Web development and 3D",
                'exp-gaf2026-stage': "Second-year multimedia and internet internship",
                'exp-gaf2026-location': 'Game Asset Factory',
                'exp-gaf2026-desc-1': "<strong>3D Production & UE5:</strong> Creation of a post-apocalyptic urban environment pack (fab.com). Modeling (Blender), PBR Texturing (Substance Painter), assembly and Blueprint (Unreal Engine 5).",
                'exp-gaf2026-desc-2': "<strong>Web Development:</strong> Update of the company's portfolio website: SEO correction, sitemap, dynamic routing, stylized dropdown menu and legal notices.",
                'exp-gaf2026-desc-3': "<strong>IT Maintenance:</strong> Installation, maintenance and troubleshooting of the Nextcloud synchronization server.",
                'exp-gaf-title': "Web developer",
                'exp-gaf-stage': "Second-year application development internship",
                'exp-gaf-location': 'Game Asset Factory · Dauendorf',
                'exp-ina1-title': "Industrial tracking application",
                'exp-ina1-stage': "First-year application development internship",
                'exp-ina1-location': 'INA Schaeffler · Haguenau',
                'exp-oci-title': "IT technician",
                'exp-oci-stage': "Vocational internship in digital systems",
                'exp-oci-location': 'Groupe OCI · Mundolsheim',
                'exp-ina2-title': "IT technician",
                'exp-ina2-stage': "Vocational internship in digital systems",
                'exp-ina2-location': 'INA Schaeffler · Haguenau',
                'exp-allo-title': "IT technician",
                'exp-allo-stage': "Vocational internship in digital systems",
                'exp-allo-location': 'Allo Informatique',
                'exp-siemens-title': "IT support and C++",
                'exp-siemens-stage': "Vocational internship in digital systems",
                'exp-siemens-location': 'Siemens · Haguenau',
                'experience-1-desc': "Implementation of remote control solutions, secure cloud storage, data security and modernization of the company's website.",
                'experience-2-desc': 'Development of a C# application for adding traceability of hardness control of chamber furnaces to the heat treatment supervision.',
                'experience-3-desc': "Workstation setup, computer repairs and custom Windows installations.",
                'experience-4-desc': 'Troubleshooting, installation and workstation preparation for the company.',
                'experience-5-desc': 'Troubleshooting, installation and workstation preparation for the company.',
                'experience-6-desc': 'Troubleshooting, installation, preparation and C++ programming.',

                // Certifications
                'certifications-title': 'Certifications',
                'certifications-subtitle': 'Digital skills, cybersecurity and first aid',
                'cert-view': "View certificate",
                'cert-pix-title': "Pix · Digital skills",
                'cert-cisco-title': "Cisco Networking Academy · Cybersecurity Essentials",
                'cert-anssi-title': "SecNumacadémie · Digital security",
                'cert-psc1-title': "First aid and emergency response · Level 1",
                'cert-location-rene-cassin': "Lycée René-Cassin · Strasbourg",
                'cert-location-soufflenheim': "Collège Albert Camus · Soufflenheim",
                'cert-obtained': "Completed on",
                'cert-obtained-in': "Training year",

                // Projets
                'projects-title': 'Projects',
                'origin-work': "Internships",
                'origin-school': "Coursework",
                'origin-person': "Personal projects",
                'origin-org': "N-Zik",
                'discord-project': "I built a Discord bot in Python for moderation, reminders and music playback in voice channels.",
                'live-site': "Website",
                'project-purpose-4': "Open day website",
                'project-purpose-3': "Bakery website",
                'project-purpose-2': "A C# console application for creating set menus, calculating bills and applying loyalty discounts.",
                'project-purpose-1': "Fish auction",
                'project-purpose-0': "Used vehicle inventory and sales",
                'projects-subtitle': "The N-Zik player, libraries and tools",
                'context-person': "My apps, tools and contributions to other projects",
                'context-school': "Individual and group assignments from my studies",
                'context-work': "Work completed during my internships",
                'context-group': "Projects with N-Zik and other teams",
                'origin-group': "Team projects",
                'project-gaf-period': "I redesigned the company website during my internship in January and February 2025.",
                'project-nzik-title': "N-Zik",
                'project-workspace-title': "N-Zik Workspace",
                'project-workspace-desc': "I keep tools and guidelines together for everyone working on the N-Zik apps.",
                'project-sae-title': "OmniMusique",
                'project-sae-desc': "OmniMusique brings lessons, sheet music and a second-hand instrument shop together. Permissions control who can edit content.",
                'project-slither-title': "Slither Arena",
                'project-slither-desc': "A browser snake game with collision detection and computer-controlled opponents in JavaScript.",
                'project-gaf-title': "Game Asset Factory",
                'project-criee-title': "La Criée",
                'project-celeste-title': "Crédit Céleste",
                'project-resto-title': "Restaurant management",
                'project-boulangerie-title': "Le Fournil Alsacien",
                'project-jpo-title': "Open day",

                // Contact
                'contact-title': "Get in touch",
                'contact-subtitle': 'Have an internship, work-study position or job in mind?',
                'copy': "Copy email address",
                'copied': "Email copied",
                'contact-note': "I’m looking for a software development internship. Tell me about your team, the work involved and the dates you have in mind.",
                'contact-location-value': 'Alsace, France',
                'contact-firstname': 'First Name',
                'contact-lastname': 'Last Name',
                'contact-subject': 'Subject',
                'contact-message': 'Message',
                'contact-send': "Open my email app",

                // Footer
                'footer-secret': 'SECRET'
            }
        };

        this.init();
    }

    init() {
        this.detectLanguage();
        this.setupEventListeners();
        this.translatePage();
    }

    detectLanguage() {
        // Détection automatique basée sur la langue du navigateur
        const browserLang = navigator.language || navigator.userLanguage;
        const langCode = browserLang.split('-')[0];

        // Vérifier si la langue détectée est supportée
        if (this.translations[langCode]) {
            this.currentLanguage = langCode;
        } else {
            // Fallback sur français
            this.currentLanguage = 'fr';
        }

    }

    setupEventListeners() {
        document.querySelectorAll('.section-dropdown [data-lang]').forEach(button => {
            button.addEventListener('click', () => this.changeLanguage(button.dataset.lang));
        });
    }

    changeLanguage(langCode) {
        if (this.translations[langCode]) {
            this.currentLanguage = langCode;
            this.translatePage();

            // Sauvegarder la préférence
            localStorage.setItem('preferred-language', langCode);

            // Animation de transition
            this.addTransitionEffect();
        }
    }

    translatePage() {
        const elements = document.querySelectorAll('[data-translate]');

        elements.forEach(element => {
            const key = element.getAttribute('data-translate');
            const translation = this.translations[this.currentLanguage][key];

            if (translation) {
                if (element.tagName === 'IMG') {
                    element.alt = translation;
                } else if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else {
                    element.innerHTML = translation;
                }
            }
        });

        // Mettre à jour les attributs spécifiques
        this.updateSpecificElements();
    }

    updateSpecificElements() {
        document.documentElement.lang = this.currentLanguage;
        const lang = document.querySelector('#languages [data-lang="' + this.currentLanguage + '"]');
        document.getElementById('current-lang').textContent = lang.textContent;
        document.getElementById('footer-language').textContent = lang.textContent;
        document.querySelectorAll('[data-label]').forEach(el => {
            el.setAttribute('aria-label', this.translateText(el.dataset.label));
        });
        document.dispatchEvent(new Event('portfolio:language'));
    }

    addTransitionEffect() {
        // Ajouter une classe pour l'animation de transition
        document.body.classList.add('language-transition');

        setTimeout(() => {
            document.body.classList.remove('language-transition');
        }, 300);
    }

    // Méthode pour traduire du texte dynamiquement
    translateText(key) {
        return this.translations[this.currentLanguage][key] || key;
    }
}

// Initialisation du système de langue
document.addEventListener('DOMContentLoaded', () => {
    window.languageSystem = new LanguageSystem();

    // Restaurer la langue préférée si elle existe
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage && Object.hasOwn(window.languageSystem.translations, savedLanguage)) {
        window.languageSystem.changeLanguage(savedLanguage);
    } else if (savedLanguage) {
        localStorage.removeItem('preferred-language');
    }
});
