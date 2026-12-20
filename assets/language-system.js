// Système de traduction multilingue pour le portfolio
class LanguageSystem {
    constructor() {
        this.currentLanguage = 'fr';
        this.translations = {
            fr: {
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
                'about-cv': "CV",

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
                'about-cv': "View my résumé",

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
            },
            de: {
                'credits': 'Quellen und Lizenzen',
                'eco-title': "Technisches Ökosystem und Entwicklungsumgebung",
                'eco-sub': "Meine Werkzeuge und Arbeitsweise",
                'eco-0': "N-Zik-Ökosystem",
                'eco-0-0': "Das Smartphone verbindet die Mediathek mit dem Player und verwaltet die Warteschlange.",
                'eco-0-1': "Die Begleit-App verbindet sich im lokalen Netzwerk mit dem Smartphone, um unter Windows oder Linux auf die Mediathek zuzugreifen.",
                'eco-0-2': "Separate Komponenten synchronisieren Texte und zeichnen Audioeffekte.",
                'eco-1': "Entwicklungsumgebung",
                'eco-1-0': "Ich entwickle Android-Oberflächen in Kotlin mit Jetpack Compose.",
                'eco-1-1': "Ich gruppiere Änderungen nach Funktion, um die Prüfung zu erleichtern.",
                'eco-1-2': "Ich entwerfe Ansichten und prüfe die Navigation.",
                'eco-2': "Infrastruktur und Bereitstellung",
                'eco-2-0': "Für einen Freund habe ich Nextcloud und Jellyfin unter Windows mit Docker Desktop eingerichtet.",
                'eco-2-1': "Ich habe Nginx Proxy Manager so konfiguriert, dass Anfragen an den passenden Dienst weitergeleitet werden.",
                'eco-3': "Meine Arbeitsweise",
                'eco-3-0': "Ich nutze gemeinsame Coderegeln und zerlege Funktionen mit der BMAD-Methode in überprüfbare Aufgaben.",
                'eco-ai-title': "KI-gestützte Entwicklung",
                'eco-3-1': "Assistenten helfen mir beim Refactoring. Ich prüfe die Änderungen und teste betroffene Funktionen.",
                'eco-nav': "Ökosystem",
                'credit-0': "Schriften",
                'credit-1': "Symbole",
                'credit-2': "Galerien",
                'credit-3': "Navigation und Grafiken",
                'licenses-link': "Lizenzen auf GitHub ansehen",
                'explore': "Profil",
                'areas': "Angebot",
                'theme': "Design wechseln",
                'language': "Sprache wechseln",
                'close': "Schließen",
                'prev': "Zurück",
                'next': "Weiter",
                'area-0-0': "Softwareentwicklung",
                'area-0-1': "Anwendungen · Architektur · Funktionen",
                'area-0-2': "Ich entwickle Desktopsoftware für Windows und Linux, ergänze Funktionen und pflege bestehenden Code.",
                'area-0-3': "Bei INA Schaeffler entwickelte ich eine C#- und SQL-Anwendung zur Rückverfolgung von Härteprüfungen.",
                'area-1-0': "Webentwicklung",
                'area-1-1': "Websites · Anwendungen · Datenbanken",
                'area-1-2': "Ich entwickle Websites und Webanwendungen von der Oberfläche bis zur Datenbank.",
                'area-1-3': "OmniMusique verbindet Kurse, Blog und Shop. Rollen regeln die Verwaltung der Inhalte.",
                'area-2-0': "Mobile Apps",
                'area-2-1': "Android · Kotlin · Jetpack Compose",
                'area-2-2': "Ich entwickle und pflege native Android-Apps.",
                'area-2-3': "Bei N-Zik arbeite ich an Audiowiedergabe, Navigation und Medienintegration.",
                'area-3-0': "Oberflächengestaltung",
                'area-3-1': "Oberflächen · Prototypen · Nutzererlebnis",
                'area-3-2': "Ich erstelle Entwürfe und Prototypen in Figma, um Abläufe vor der Umsetzung zu testen.",
                'area-3-3': "Bei einem Musikplayer achte ich auf die Anordnung der Steuerung und den Zugang zur Warteschlange.",
                'practice-0': "Android und Mobilgeräte",
                'practice-0-detail': "<dl><dt>Entwicklung</dt><dd>Kotlin, Jetpack Compose, Android Studio</dd><dt>Audiowiedergabe</dt><dd>Media3 (ExoPlayer), MediaCodec, FFmpeg</dd><dt>Daten</dt><dd>Protocol Buffers (Protobuf)</dd><dt>Projekt</dt><dd>N-Zik · Android-Musikplayer</dd></dl>",
                'practice-1': "Web und Frontend",
                'practice-1-detail': "<dl><dt>Oberflächen</dt><dd>HTML5, CSS3, JavaScript</dd><dt>Dynamische Websites</dt><dd>PHP, Twig, WordPress</dd></dl>",
                'practice-2': "Backend und Desktopsoftware",
                'practice-2-detail': "<dl><dt>Desktopanwendungen</dt><dd>Windows, Linux · C# / .NET, Python</dd><dt>Webdienste</dt><dd>PHP, JavaScript</dd></dl>",
                'practice-3': "In Ausbildung",
                'practice-3-detail': "<dl><dt>Backend</dt><dd>Symfony</dd><dt>Gestaltung</dt><dd>Tailwind CSS</dd></dl>",
                'practice-4': "Datenbanken",
                'practice-4-detail': "<dl><dt>Relationale Datenbanken</dt><dd>MySQL, Microsoft SQL Server</dd><dt>Praxis</dt><dd>Datenmodellierung und SQL-Abfragen</dd></dl>",
                'practice-5': "Entwicklungswerkzeuge",
                'practice-5-detail': "<dl><dt>Code und Versionierung</dt><dd>Visual Studio Code, Android Studio, Git, GitHub</dd><dt>Design</dt><dd>Figma</dd><dt>Weitere Werkzeuge</dt><dd>VirtualBox, Microsoft Office</dd></dl>",
                'practice-6': "Infrastruktur und Systeme",
                'practice-6-detail': "<dl><dt>Systeme</dt><dd>Debian, CachyOS, Windows</dd><dt>Container</dt><dd>Docker, Docker Desktop, Dockge, CasaOS</dd><dt>Netzwerk und Monitoring</dt><dd>Nginx Proxy Manager, WireGuard (WG-Easy), AdGuard Home, Uptime Kuma</dd><dt>Selbst gehostete Dienste</dt><dd>Jellyfin, Nextcloud AIO</dd></dl>",
                'practice-7': "Künstliche Intelligenz in der Entwicklung",
                'practice-7-detail': "<dl><dt>Planung von N-Zik</dt><dd>Mit BMAD teile ich Funktionen in Aufgaben auf.</dd><dt>Projektregeln</dt><dd>Ich dokumentiere die Projektregeln in AGENTS.md.</dd><dt>Programmierassistenten</dt><dd>OpenCode, Codex, Claude Code, Antigravity</dd></dl>",
                'practice-8': "Entwicklungsmethoden",
                'practice-8-detail': "<dl><dt>Architektur</dt><dd>Objektorientierte Programmierung und modularer Code</dd><dt>Codequalität</dt><dd>Tests, Debugging, Refactoring und Optimierung</dd><dt>Zusammenarbeit</dt><dd>Git, open source</dd></dl>",
                'practice-9': "Sprachen",
                'practice-9-detail': "<dl><dt>Französisch</dt><dd>Fließend</dd><dt>Englisch</dt><dd>B2</dd></dl>",
                'mobility': 'Führerschein B · Eigenes Auto',
                'project-code': "Quellcode",
                'demo': "Demo",
                'project-nzik-desc': "Hauptentwickler und Maintainer dieses Open-Source-Players für YouTube Music. Audiowiedergabe und Oberfläche mit Kotlin und Jetpack Compose.",
                // Navigation
                'nav-home': 'Startseite',
                'nav-about': 'Über mich',
                'nav-skills': 'Fähigkeiten',
                'nav-education': 'Ausbildung',
                'nav-experience': 'Erfahrung',
                'nav-certifications': 'Zertifizierungen',
                'nav-projects': 'Projekte',
                'nav-contact': "Kontakt",

                // Accueil
                'home-title': "Hallo, ich bin",
                'home-subtitle': "Softwareentwickler<br>Web · Android · Windows · Linux",
                'home-description': "Ich studiere im dritten Jahr in Haguenau und entwickle Web-, Mobil- und Desktopanwendungen. Ich suche ein Praktikum in der Softwareentwicklung.",
                'home-contact-btn': 'Kontakt',
                'home-projects-btn': 'Meine Projekte',
                'home-scroll': "Nach unten scrollen",

                // Alts
                'alt-logo': 'Logo',
                'alt-matrix-rain': 'Matrix-Code-Regen',

                // À propos
                'about-title': 'Über mich',
                'about-subtitle': 'Meine Einführung',
                'about-description': "Ich entwickle Web- und Android-Apps sowie Desktopsoftware für Windows und Linux. Als Hauptentwickler und Maintainer von N-Zik arbeite ich an der Audiowiedergabe und der Oberfläche. Ich bin auch für ein duales Studium oder eine Stelle offen.",
                'about-cv': "Lebenslauf ansehen",

                // Réalisations
                'realisations-title': 'Was ich erstellen kann',
                'realisations-subtitle': "Meine Arbeitsbereiche",

                // Compétences
                'skills-title': 'Meine Fähigkeiten',
                'skills-subtitle': "Technologien, Werkzeuge und Praxisbereiche",

                // Formations
                'education-title': 'Ausbildung',
                'placement': "Praktikum",
                'level-two': "2. Jahr",
                'level-three': "3. Jahr",
                'degree-bac': "Berufsabitur",
                'degree-bts': "Technischer Hochschulabschluss",
                'degree-but': "Bachelorabschluss",
                'option-network': "Option C · Rechnernetze und Kommunikationssysteme",
                'option-software': "Option B · Softwarelösungen und Geschäftsanwendungen",
                'year-two-detail': "Nach meinem technischen Abschluss bin ich ins zweite Bachelorjahr eingestiegen. Im Frühjahr 2026 absolvierte ich ein Praktikum bei Game Asset Factory.",
                'track': "Webentwicklung und interaktive Systeme",
                'formation-year-two': "Multimedia und Internet",
                'education-subtitle': "Von digitalen Systemen zur Webentwicklung",
                'formation-but-title': "Multimedia und Internet",
                'formation-but-location': "Technisches Hochschulinstitut Haguenau",
                'formation-bts-title': "Informatikdienstleistungen",
                'formation-bts-location': 'Berufsgymnasium René-Cassin<Br>Straßburg',
                'formation-bac-title': "Digitale Systeme",
                'formation-bac-location': 'Philippe-Charles Goulden Gymnasium<Br>Bischwiller',
                'education-but-desc': "Ich studiere im dritten Bachelorjahr und suche ein Praktikum in der Softwareentwicklung.",
                'education-bts-desc': "Ich lernte, Anwendungen zu entwickeln, Datenbanken zu verwalten und Software zu warten.",
                'education-bac-desc': "Einrichtung von Arbeitsplätzen, Netzwerken und Fehlerbehebung.",
                'education-bac-mention': 'Sehr gut',

                // Expériences
                'experience-title': 'Berufserfahrung',
                'experience-subtitle': 'Meine Praktika in der Softwareentwicklung und IT',
                'exp-gaf2026-title': "Webentwicklung und 3D",
                'exp-gaf2026-stage': "Praktikum im zweiten Studienjahr für Multimedia und Internet",
                'exp-gaf2026-location': 'Game Asset Factory',
                'exp-gaf2026-desc-1': "<strong>3D-Produktion & UE5:</strong> Erstellung eines postapokalyptischen städtischen Umgebungspakets (fab.com). Modellierung (Blender), PBR-Texturierung (Substance Painter), Montage und Blueprint (Unreal Engine 5).",
                'exp-gaf2026-desc-2': "<strong>Webentwicklung:</strong> Aktualisierung der Portfolio-Website des Unternehmens: SEO-Korrektur, Sitemap, dynamisches Routing, stilisiertes Dropdown-Menü und rechtliche Hinweise.",
                'exp-gaf2026-desc-3': "<strong>IT-Wartung:</strong> Installation, Wartung und Fehlerbehebung des Nextcloud-Synchronisationsservers.",
                'exp-gaf-title': "Webentwicklung",
                'exp-gaf-stage': "Praktikum in der Anwendungsentwicklung im zweiten Jahr",
                'exp-gaf-location': 'Game Asset Factory · Dauendorf',
                'exp-ina1-title': "Anwendung zur Produktionsüberwachung",
                'exp-ina1-stage': "Praktikum in der Anwendungsentwicklung im ersten Jahr",
                'exp-ina1-location': 'INA Schaeffler · Haguenau',
                'exp-oci-title': "IT-Technik",
                'exp-oci-stage': "Berufspraktikum im Bereich digitale Systeme",
                'exp-oci-location': 'Groupe OCI · Mundolsheim',
                'exp-ina2-title': "IT-Technik",
                'exp-ina2-stage': "Berufspraktikum im Bereich digitale Systeme",
                'exp-ina2-location': 'INA Schaeffler · Haguenau',
                'exp-allo-title': "IT-Technik",
                'exp-allo-stage': "Berufspraktikum im Bereich digitale Systeme",
                'exp-allo-location': 'Allo Informatique',
                'exp-siemens-title': "IT-Support und C++",
                'exp-siemens-stage': "Berufspraktikum im Bereich digitale Systeme",
                'exp-siemens-location': 'Siemens · Haguenau',
                'experience-1-desc': 'Implementierung von Fernsteuerungslösungen, sicherem Cloud-Speicher, Datensicherheit und Modernisierung der Unternehmenswebsite.',
                'experience-2-desc': 'Entwicklung einer C#-Anwendung zur Hinzufügung der Rückverfolgbarkeit der Härteprüfung von Kammeröfen zur Überwachung der Wärmebehandlung.',
                'experience-3-desc': "Einrichtung und Reparatur von Rechnern und individuelle Windows-Installationen.",
                'experience-4-desc': 'Fehlerbehebung, Installation und Arbeitsplatzvorbereitung für das Unternehmen.',
                'experience-5-desc': 'Fehlerbehebung, Installation und Arbeitsplatzvorbereitung für das Unternehmen.',
                'experience-6-desc': 'Fehlerbehebung, Installation, Vorbereitung und C++-Programmierung.',

                // Certifications
                'certifications-title': 'Zertifizierungen',
                'certifications-subtitle': 'Digitale Kompetenzen, Cybersicherheit und Erste Hilfe',
                'cert-view': "Zertifikat ansehen",
                'cert-pix-title': "Pix · Digitale Kompetenzen",
                'cert-cisco-title': "Cisco Networking Academy · Cybersecurity Essentials",
                'cert-anssi-title': "SecNumacadémie · Digitale Sicherheit",
                'cert-psc1-title': "Erste Hilfe und Zivilschutz · Stufe 1",
                'cert-location-rene-cassin': "Lycée René-Cassin · Strasbourg",
                'cert-location-soufflenheim': "Collège Albert Camus · Soufflenheim",
                'cert-obtained': "Abgeschlossen am",
                'cert-obtained-in': "Ausbildungsjahr",

                // Projets
                'projects-title': 'Projekte',
                'origin-work': "Praktika",
                'origin-school': "Studienprojekte",
                'origin-person': "Eigene Projekte",
                'origin-org': "N-Zik",
                'discord-project': "Ich habe einen Discord-Bot in Python für Moderation, Erinnerungen und Musikwiedergabe in Sprachkanälen entwickelt.",
                'live-site': "Website",
                'project-purpose-4': "Website zum Tag der offenen Tür",
                'project-purpose-3': "Website einer Bäckerei",
                'project-purpose-2': "Eine C#-Konsolenanwendung zum Zusammenstellen von Menüs, Berechnen von Rechnungen und Anwenden von Treuerabatten.",
                'project-purpose-1': "Fischauktion",
                'project-purpose-0': "Verwaltung und Verkauf von Gebrauchtwagen",
                'projects-subtitle': "N-Zik, Bibliotheken und Werkzeuge",
                'context-person': "Eigene Apps, Werkzeuge und Beiträge zu anderen Projekten",
                'context-school': "Einzel- und Gruppenarbeiten aus dem Studium",
                'context-work': "Aufgaben aus meinen Betriebspraktika",
                'context-group': "Projekte mit N-Zik und anderen Teams",
                'origin-group': "Teamprojekte",
                'project-gaf-period': "Ich gestaltete die Website während meines Praktikums im Januar und Februar 2025 neu.",
                'project-nzik-title': "N-Zik",
                'project-workspace-title': "N-Zik Workspace",
                'project-workspace-desc': "Ich bündele Werkzeuge und Anleitungen für die verschiedenen N-Zik-Anwendungen.",
                'project-sae-title': "OmniMusique",
                'project-sae-desc': "OmniMusique bietet Kurse, Noten und gebrauchte Instrumente. Berechtigungen regeln die Bearbeitung der Inhalte.",
                'project-slither-title': "Slither Arena",
                'project-slither-desc': "Ein Schlangenspiel im Browser mit Kollisionserkennung und computergesteuerten Gegnern in JavaScript.",
                'project-gaf-title': "Game Asset Factory",
                'project-criee-title': "La Criée",
                'project-celeste-title': "Crédit Céleste",
                'project-resto-title': "Restaurantverwaltung",
                'project-boulangerie-title': "Le Fournil Alsacien",
                'project-jpo-title': "Tag der offenen Tür",

                // Contact
                'contact-title': "Kontakt",
                'contact-subtitle': 'Sie bieten ein Praktikum, ein duales Studium oder eine Stelle an?',
                'copy': "Adresse kopieren",
                'copied': "Adresse kopiert",
                'contact-note': "Ich suche ein Praktikum in der Softwareentwicklung. Erzählen Sie mir gerne etwas über Ihr Team, die Aufgaben und den geplanten Zeitraum.",
                'contact-location-value': 'Elsass, Frankreich',
                'contact-firstname': 'Vorname',
                'contact-lastname': 'Nachname',
                'contact-subject': 'Betreff',
                'contact-message': 'Nachricht',
                'contact-send': "E-Mail-Programm öffnen",

                // Footer
                'footer-secret': 'GEHEIM'
            },
            es: {
                'credits': 'Créditos y licencias',
                'eco-title': "Ecosistema técnico y entorno de desarrollo",
                'eco-sub': "Mis herramientas y mi forma de trabajar",
                'eco-0': "Ecosistema N-Zik",
                'eco-0-0': "El teléfono conecta la biblioteca con el reproductor y gestiona la cola.",
                'eco-0-1': "La aplicación se conecta al teléfono por la red local para acceder a la biblioteca desde Windows o Linux.",
                'eco-0-2': "Componentes independientes sincronizan las letras y dibujan los efectos de audio.",
                'eco-1': "Entorno de desarrollo",
                'eco-1-0': "Desarrollo interfaces Android en Kotlin con Jetpack Compose.",
                'eco-1-1': "Agrupo los cambios por función para facilitar la revisión del código.",
                'eco-1-2': "Creo prototipos de pantallas y reviso los flujos de navegación.",
                'eco-2': "Infraestructura y despliegue",
                'eco-2-0': "Instalé y configuré Nextcloud y Jellyfin para un amigo en Windows con Docker Desktop.",
                'eco-2-1': "Configuré Nginx Proxy Manager para dirigir las solicitudes al servicio correspondiente.",
                'eco-3': "Cómo desarrollo software",
                'eco-3-0': "Comparto reglas de código y uso el método BMAD para dividir las funciones en tareas verificables.",
                'eco-ai-title': "Desarrollo asistido por inteligencia artificial",
                'eco-3-1': "Los asistentes me ayudan a reorganizar el código. Reviso los cambios y pruebo las funciones afectadas.",
                'eco-nav': "Ecosistema",
                'credit-0': "Fuentes",
                'credit-1': "Iconos",
                'credit-2': "Galerías",
                'credit-3': "Navegación e imágenes",
                'licenses-link': "Ver licencias en GitHub",
                'explore': "Perfil",
                'areas': "Servicios",
                'theme': "Cambiar tema",
                'language': "Cambiar idioma",
                'close': "Cerrar",
                'prev': "Anterior",
                'next': "Siguiente",
                'area-0-0': "Desarrollo de software",
                'area-0-1': "Aplicaciones · Arquitectura · Funciones",
                'area-0-2': "Desarrollo software de escritorio para Windows y Linux, añado funciones y mantengo el código.",
                'area-0-3': "En INA Schaeffler desarrollé una aplicación en C# y SQL para registrar los controles de dureza.",
                'area-1-0': "Desarrollo web",
                'area-1-1': "Sitios web · Aplicaciones · Bases de datos",
                'area-1-2': "Creo sitios y aplicaciones web desde la interfaz hasta la base de datos.",
                'area-1-3': "OmniMusique reúne cursos, un blog y una tienda. Los roles controlan la gestión de contenidos.",
                'area-2-0': "Aplicaciones móviles",
                'area-2-1': "Android · Kotlin · Jetpack Compose",
                'area-2-2': "Desarrollo y mantengo aplicaciones nativas para Android.",
                'area-2-3': "En N-Zik trabajo en la reproducción de audio, la navegación y la integración multimedia.",
                'area-3-0': "Diseño de interfaces",
                'area-3-1': "Interfaces · Prototipos · Experiencia de usuario",
                'area-3-2': "Preparo diseños y prototipos en Figma para probar los flujos antes de implementar las pantallas.",
                'area-3-3': "En un reproductor musical, estudio la ubicación de los controles y el acceso a la cola.",
                'practice-0': "Android y móvil",
                'practice-0-detail': "<dl><dt>Desarrollo</dt><dd>Kotlin, Jetpack Compose, Android Studio</dd><dt>Reproducción de audio</dt><dd>Media3 (ExoPlayer), MediaCodec, FFmpeg</dd><dt>Datos</dt><dd>Protocol Buffers (Protobuf)</dd><dt>Proyecto</dt><dd>N-Zik · Reproductor para Android</dd></dl>",
                'practice-1': "Web y front-end",
                'practice-1-detail': "<dl><dt>Interfaces</dt><dd>HTML5, CSS3, JavaScript</dd><dt>Sitios dinámicos</dt><dd>PHP, Twig, WordPress</dd></dl>",
                'practice-2': "Back-end y escritorio",
                'practice-2-detail': "<dl><dt>Aplicaciones de escritorio</dt><dd>Windows, Linux · C# / .NET, Python</dd><dt>Servicios web</dt><dd>PHP, JavaScript</dd></dl>",
                'practice-3': "En formación",
                'practice-3-detail': "<dl><dt>Servidor</dt><dd>Symfony</dd><dt>Estilos</dt><dd>Tailwind CSS</dd></dl>",
                'practice-4': "Bases de datos",
                'practice-4-detail': "<dl><dt>Bases relacionales</dt><dd>MySQL, Microsoft SQL Server</dd><dt>Práctica</dt><dd>Modelado y consultas SQL</dd></dl>",
                'practice-5': "Herramientas de desarrollo",
                'practice-5-detail': "<dl><dt>Código y versiones</dt><dd>Visual Studio Code, Android Studio, Git, GitHub</dd><dt>Diseño</dt><dd>Figma</dd><dt>Otras herramientas</dt><dd>VirtualBox, Microsoft Office</dd></dl>",
                'practice-6': "Infraestructura y sistemas",
                'practice-6-detail': "<dl><dt>Sistemas</dt><dd>Debian, CachyOS, Windows</dd><dt>Contenedores</dt><dd>Docker, Docker Desktop, Dockge, CasaOS</dd><dt>Redes y supervisión</dt><dd>Nginx Proxy Manager, WireGuard (WG-Easy), AdGuard Home, Uptime Kuma</dd><dt>Servicios autoalojados</dt><dd>Jellyfin, Nextcloud AIO</dd></dl>",
                'practice-7': "Inteligencia artificial y desarrollo",
                'practice-7-detail': "<dl><dt>Planificación de N-Zik</dt><dd>Divido las funciones en tareas con BMAD.</dd><dt>Reglas del proyecto</dt><dd>Documento las reglas en AGENTS.md.</dd><dt>Asistentes de programación</dt><dd>OpenCode, Codex, Claude Code, Antigravity</dd></dl>",
                'practice-8': "Métodos de desarrollo",
                'practice-8-detail': "<dl><dt>Arquitectura</dt><dd>Programación orientada a objetos y código modular</dd><dt>Calidad del código</dt><dd>Pruebas, depuración, refactorización y optimización</dd><dt>Colaboración</dt><dd>Git, open source</dd></dl>",
                'practice-9': "Idiomas",
                'practice-9-detail': "<dl><dt>Francés</dt><dd>Fluido</dd><dt>Inglés</dt><dd>B2</dd></dl>",
                'mobility': 'Permiso B · Vehículo propio',
                'project-code': "Código fuente",
                'demo': "Demo",
                'project-nzik-desc': "Desarrollador principal y responsable del mantenimiento de este reproductor Android de código abierto para YouTube Music. Audio e interfaz con Kotlin y Jetpack Compose.",
                // Navigation
                'nav-home': 'Inicio',
                'nav-about': 'Acerca de',
                'nav-skills': 'Habilidades',
                'nav-education': 'Educación',
                'nav-experience': 'Experiencia',
                'nav-certifications': 'Certificaciones',
                'nav-projects': 'Proyectos',
                'nav-contact': "Contacto",

                // Accueil
                'home-title': "Hola, soy",
                'home-subtitle': "Desarrollador de software<br>Web · Android · Windows · Linux",
                'home-description': "Estudio el tercer año en Haguenau. Desarrollo aplicaciones web, móviles y de escritorio y busco prácticas en desarrollo de software.",
                'home-contact-btn': 'Contáctame',
                'home-projects-btn': 'Mis Proyectos',
                'home-scroll': "Desplázate hacia abajo",

                // Alts
                'alt-logo': 'Logo',
                'alt-matrix-rain': 'Lluvia de código Matrix',

                // À propos
                'about-title': 'Acerca de',
                'about-subtitle': 'Mi introducción',
                'about-description': "Desarrollo aplicaciones web y Android y software de escritorio para Windows y Linux. Como desarrollador principal y responsable del mantenimiento de N-Zik, trabajo en el audio y la interfaz. También estoy abierto a la formación dual o a un empleo.",
                'about-cv': "Ver mi currículum",

                // Réalisations
                'realisations-title': 'Lo que puedo crear',
                'realisations-subtitle': "Mis áreas de trabajo",

                // Compétences
                'skills-title': 'Mis Habilidades',
                'skills-subtitle': "Tecnologías, herramientas y ámbitos de práctica",

                // Formations
                'education-title': 'Educación',
                'placement': "Prácticas",
                'level-two': "2.º año",
                'level-three': "3.er año",
                'degree-bac': "Bachillerato profesional",
                'degree-bts': "Título de técnico superior",
                'degree-but': "Grado universitario",
                'option-network': "Opción C · Redes informáticas y sistemas de comunicación",
                'option-software': "Opción B · Soluciones de software y aplicaciones empresariales",
                'year-two-detail': "Accedí al segundo año del grado tras mi formación técnica. Hice prácticas en Game Asset Factory en primavera de 2026.",
                'track': "Desarrollo web y sistemas interactivos",
                'formation-year-two': "Multimedia e Internet",
                'education-subtitle': "De los sistemas digitales al desarrollo web",
                'formation-but-title': "Multimedia e Internet",
                'formation-but-location': "Instituto Universitario de Tecnología de Haguenau",
                'formation-bts-title': "Servicios informáticos",
                'formation-bts-location': 'Liceo Profesional René-Cassin<Br>Estrasburgo',
                'formation-bac-title': "Sistemas digitales",
                'formation-bac-location': 'Liceo Philippe-Charles Goulden<Br>Bischwiller',
                'education-but-desc': "Estoy en el tercer año del grado y busco prácticas en desarrollo de software.",
                'education-bts-desc': "Aprendí a desarrollar aplicaciones, gestionar bases de datos y mantener programas.",
                'education-bac-desc': "Instalación de equipos, configuración de redes y soporte técnico.",
                'education-bac-mention': 'Muy buena mención',

                // Expériences
                'experience-title': 'Experiencia Profesional',
                'experience-subtitle': 'Mis prácticas en desarrollo e informática',
                'exp-gaf2026-title': "Desarrollo web y 3D",
                'exp-gaf2026-stage': "Prácticas de segundo año de multimedia e internet",
                'exp-gaf2026-location': 'Game Asset Factory',
                'exp-gaf2026-desc-1': "<strong>Producción 3D y UE5:</strong> Creación de un paquete de entorno urbano postapocalíptico (fab.com). Modelado (Blender), Texturizado PBR (Substance Painter), ensamblaje y Blueprint (Unreal Engine 5).",
                'exp-gaf2026-desc-2': "<strong>Desarrollo Web:</strong> Actualización del sitio web del portafolio de la empresa: corrección SEO, mapa del sitio, enrutamiento dinámico, menú desplegable estilizado y avisos legales.",
                'exp-gaf2026-desc-3': "<strong>Mantenimiento TI:</strong> Instalación, mantenimiento y resolución de problemas del servidor de sincronización Nextcloud.",
                'exp-gaf-title': "Desarrollo web",
                'exp-gaf-stage': "Prácticas de segundo año de desarrollo de aplicaciones",
                'exp-gaf-location': 'Game Asset Factory · Dauendorf',
                'exp-ina1-title': "Aplicación de seguimiento industrial",
                'exp-ina1-stage': "Prácticas de primer año de desarrollo de aplicaciones",
                'exp-ina1-location': 'INA Schaeffler · Haguenau',
                'exp-oci-title': "Técnico informático",
                'exp-oci-stage': "Prácticas de sistemas digitales",
                'exp-oci-location': 'Groupe OCI · Mundolsheim',
                'exp-ina2-title': "Técnico informático",
                'exp-ina2-stage': "Prácticas de sistemas digitales",
                'exp-ina2-location': 'INA Schaeffler · Haguenau',
                'exp-allo-title': "Técnico informático",
                'exp-allo-stage': "Prácticas de sistemas digitales",
                'exp-allo-location': 'Allo Informatique',
                'exp-siemens-title': "Soporte técnico y C++",
                'exp-siemens-stage': "Prácticas de sistemas digitales",
                'exp-siemens-location': 'Siemens · Haguenau',
                'experience-1-desc': 'Implementación de soluciones de control remoto, almacenamiento seguro en la nube, seguridad de datos y modernización del sitio web de la empresa.',
                'experience-2-desc': 'Desarrollo de una aplicación en C# para agregar trazabilidad del control de dureza de los hornos de cámara a la supervisión del tratamiento térmico.',
                'experience-3-desc': "Preparación y reparación de equipos e instalaciones personalizadas de Windows.",
                'experience-4-desc': 'Resolución de problemas, instalación y preparación de estaciones de trabajo para la empresa.',
                'experience-5-desc': 'Resolución de problemas, instalación y preparación de estaciones de trabajo para la empresa.',
                'experience-6-desc': 'Resolución de problemas, instalación, preparación y programación en C++.',

                // Certifications
                'certifications-title': 'Certificaciones',
                'certifications-subtitle': 'Competencias digitales, ciberseguridad y primeros auxilios',
                'cert-view': "Ver certificado",
                'cert-pix-title': "Pix · Competencias digitales",
                'cert-cisco-title': "Cisco Networking Academy · Cybersecurity Essentials",
                'cert-anssi-title': "SecNumacadémie · Seguridad digital",
                'cert-psc1-title': "Prevención y primeros auxilios · Nivel 1",
                'cert-location-rene-cassin': "Lycée René-Cassin · Strasbourg",
                'cert-location-soufflenheim': "Collège Albert Camus · Soufflenheim",
                'cert-obtained': "Fecha de obtención",
                'cert-obtained-in': "Año de formación",

                // Proyectos
                'projects-title': 'Proyectos',
                'origin-work': "Prácticas",
                'origin-school': "Académicos",
                'origin-person': "Personales",
                'origin-org': "N-Zik",
                'discord-project': "Desarrollé un bot de Discord en Python para moderar conversaciones, gestionar recordatorios y reproducir música en canales de voz.",
                'live-site': "Sitio web",
                'project-purpose-4': "Sitio web de las jornadas de puertas abiertas",
                'project-purpose-3': "Sitio web de una panadería",
                'project-purpose-2': "Aplicación de consola en C# para crear menús, calcular la cuenta y aplicar descuentos de fidelidad.",
                'project-purpose-1': "Subasta de pescado",
                'project-purpose-0': "Gestión y venta de vehículos de ocasión",
                'projects-subtitle': "El reproductor N-Zik, sus bibliotecas y herramientas",
                'context-person': "Mis aplicaciones, herramientas y contribuciones a otros proyectos",
                'context-school': "Trabajos académicos individuales y en grupo",
                'context-work': "Trabajos realizados durante mis prácticas en empresas",
                'context-group': "Proyectos con N-Zik y otros equipos",
                'origin-group': "En equipo",
                'project-gaf-period': "Rediseñé la web durante mis prácticas de enero y febrero de 2025.",
                'project-nzik-title': "N-Zik",
                'project-workspace-title': "N-Zik Workspace",
                'project-workspace-desc': "Reúno las herramientas e instrucciones para trabajar en las aplicaciones de N-Zik.",
                'project-sae-title': "OmniMusique",
                'project-sae-desc': "OmniMusique reúne cursos, partituras y una tienda de instrumentos usados. Los permisos controlan la edición de contenidos.",
                'project-slither-title': "Slither Arena",
                'project-slither-desc': "Juego de serpiente con detección de colisiones y rivales controlados por ordenador en JavaScript.",
                'project-gaf-title': "Game Asset Factory",
                'project-criee-title': "La Criée",
                'project-celeste-title': "Crédit Céleste",
                'project-resto-title': "Gestión de restaurante",
                'project-boulangerie-title': "Le Fournil Alsacien",
                'project-jpo-title': "Jornada de puertas abiertas",

                // Contact
                'contact-title': "Contacto",
                'contact-subtitle': '¿Ofreces prácticas, formación dual o empleo?',
                'copy': "Copiar dirección",
                'copied': "Dirección copiada",
                'contact-note': "Busco prácticas en desarrollo de software. Cuéntame un poco sobre tu equipo, las tareas y las fechas previstas.",
                'contact-location-value': 'Alsacia, Francia',
                'contact-firstname': 'Nombre',
                'contact-lastname': 'Apellido',
                'contact-subject': 'Asunto',
                'contact-message': 'Mensaje',
                'contact-send': "Abrir mi correo",

                // Footer
                'footer-secret': 'SECRETO'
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
    if (savedLanguage && window.languageSystem.translations[savedLanguage]) {
        window.languageSystem.changeLanguage(savedLanguage);
    }
});
