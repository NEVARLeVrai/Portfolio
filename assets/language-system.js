// Système de traduction multilingue pour le portfolio
class LanguageSystem {
    constructor() {
        this.currentLanguage = 'fr';
        this.translations = {
            fr: {
                'mobility': 'Permis B · Véhicule personnel',
                'ai-title': 'Développement assisté par IA',
                'ai-practice': 'BMAD · Règles de projet · Agents',
                'web-title': 'Web et back-end',
                'project-code': "Code source",
                'demo': "Démo",
                'project-nzik-desc': "Développeur principal et mainteneur de ce lecteur Android open source pour YouTube Music. Je travaille sur la lecture audio et l’interface en Kotlin et Jetpack Compose.",
                'learning': "En formation à l’IUT",
                // Navigation
                'nav-home': 'Accueil',
                'nav-about': 'À propos',
                'nav-skills': 'Compétences',
                'nav-education': 'Formations',
                'nav-experience': 'Expériences',
                'nav-certifications': 'Certifications',
                'nav-projects': 'Projets',
                'nav-contact': 'Me Contacter',
                
                // Accueil
                'home-title': 'Hey, Je suis',
                'home-name': 'Daniels Soares',
                'home-subtitle': 'Développeur logiciel<br>Web · Full-stack · Applications',
                'home-description': 'Étudiant en 3e année de BUT MMI, parcours Développement web et dispositifs interactifs à l’IUT de Haguenau. Je développe des solutions web, des applications et des projets logiciels, du back-end aux interfaces.',
                'home-contact-btn': 'Me Contacter',
                'home-projects-btn': 'Mes Projets',
                'home-scroll': 'Scrollez vers le bas',

                // Alts
                'alt-logo': 'Logo',
                'alt-matrix-rain': 'Pluie de code Matrix',
                'alt-about': 'À propos de moi',
                'alt-dev': 'Développement',
                'alt-design': 'Design',
                'alt-uiux': 'UX/UI',
                'alt-pix-cert': 'Certification PIX',
                'alt-cisco-cert': 'Certification Cisco',
                'alt-anssi-cert': 'Certification ANSSI',
                'alt-psc1-cert': 'Certification PSC1',
                'alt-nzik-project': 'Projet N-Zik',
                'alt-footer-profile': 'Photo de profil Daniels Soares',
                
                // À propos
                'about-title': 'À propos',
                'about-subtitle': 'Mon introduction',
                'about-description': "Je recherche un stage et reste ouvert à une alternance ou à un emploi. Développeur principal et mainteneur de N-Zik, je travaille sur la lecture audio, l’interface et l’architecture Android. J’aime aussi concevoir des services web et travailler sous Linux.",
                'about-projects': 'Projets',
                'about-experience': 'an<br/>d\'experience',
                'about-cv': 'CV',
                'modal-redirect': 'Vous serez redirigé',
                'gdrive-cv': 'Tout est stocké sur mon GDrive',
                'modal-view': 'Le visualiser',
                
                // Réalisations
                'realisations-title': 'Ce que je peux réaliser',
                'realisations-subtitle': 'Mes domaines de création',
                'dev-title': 'Développement<br>Digital',
                'dev-desc': 'Création de sites web, applications et modding de jeu vidéo',
                'design-title': 'Design<br>Créatif',
                'design-desc': 'Design graphique, affiches & visuels pour événements, branding / logo',
                'uiux-title': 'UX/UI Design',
                'uiux-desc': 'Conception d\'interfaces utilisateur intuitives, expérience utilisateur optimisée, prototypage et wireframing, design responsive et adaptatif',
                
                // Compétences
                'skills-title': 'Mes compétences',
                'skills-subtitle': "Technologies et domaines de pratique",
                'languages-title': 'Langues',
                'skill-french': 'Français',
                'skill-french-level': 'C2 (langue Maternelle)',
                'skill-english': 'Anglais',
                'skill-english-level': 'B2',
                'dev-languages-title': 'Langages et Développement',
                'skill-html-css': 'HTML / CSS',
                'skill-js': 'JavaScript',
                'skill-php-mysql': 'PHP / MySQL',
                'skill-csharp': 'C#',
                'skill-python': 'Python',
                'skill-vb-batch': 'VB / Batch',
                'skill-sql': 'SQL',
                'skill-kotlin': 'Kotlin / Jetpack Compose',
                'skill-cpp': 'Symfony',
                'skill-java': 'Tailwind CSS',
                'skill-level-advanced': 'Avancé',
                'skill-level-intermediate': 'Intermédiaire',
                'skill-level-basic': 'Pratiqué en formation',
                'tools-title': "Outils et infrastructure",
                'tool-adobe': 'Adobe Photoshop / Illustrator',
                'tool-canva-figma': 'Canva / Figma',
                'tool-wordpress': 'WordPress',
                'tool-vs': 'Visual Studio / VS Code',
                'tool-git': 'GitHub / Git',
                'tool-vm': 'VirtualBox / VM Ware',
                'tool-office': 'Suite Office / Google Workspace',
                'tool-game-engine': 'Unity / Unreal Engine',
                'tool-android-studio': 'Android Studio',
                'gdrive-skills': 'Le tableau des compétences est disponible sur mon GDrive',
                
                // Formations
                'education-title': 'Formations',
                'formation-but-title': "BUT MMI · 3e année",
                'formation-but-location': 'IUT de Haguenau',
                'formation-bts-title': 'BTS SIO · SLAM',
                'formation-bts-location': 'Lycée René-Cassin · Strasbourg',
                'formation-permis-title': 'Permis de conduire',
                'formation-bac-title': 'Bac pro Systèmes numériques',
                'formation-bac-location': 'Lycée Philippe-Charles Goulden · Bischwiller',
                'education-but': 'BUT MMI — 3e année, Développement web et dispositifs interactifs',
                'education-but-desc': 'Parcours Développement web et dispositifs interactifs',
                'education-bts': 'BTS SIO Option SLAM:',
                'education-bts-desc': 'Services informatiques aux organisations, option Solutions logicielles et applications métiers.',
                'education-permis': 'Permis de conduire :',
                'education-permis-desc': 'Obtention Permis de conduire B',
                'education-bac': 'Bac pro Systèmes numériques',
                'education-bac-desc': 'Systèmes numériques, option Réseaux informatiques et systèmes communicants.',
                'education-bac-mention': 'Mention Très bien',
                'modal-more': 'Voir plus',
                
                // Expériences
                'experience-title': 'Expériences professionnelles',
                'exp-gaf2026-title': "Développement web et 3D",
                'exp-gaf2026-stage': "Stage de 2e année de BUT MMI",
                'exp-gaf2026-location': 'Game Asset Factory',
                'exp-gaf2026-desc-1': "<strong>Production 3D & UE5 :</strong> Réalisation d'un pack d'environnement urbain post-apocalyptique (fab.com). Modélisation (Blender), Texturing PBR (Substance Painter), assemblage et Blueprint (Unreal Engine 5).",
                'exp-gaf2026-desc-2': "<strong>Développement Web :</strong> Mise à jour du site portfolio de l'entreprise : correction SEO, sitemap, routage dynamique, menu déroulant stylisé et mentions légales.",
                'exp-gaf2026-desc-3': "<strong>Maintenance IT :</strong> Installation, maintenance et dépannage du serveur de synchronisation Nextcloud.",
                'exp-gaf-title': "Développeur web",
                'exp-gaf-stage': "Stage de 2e année de BTS SIO SLAM",
                'exp-gaf-location': 'Game Asset Factory · Dauendorf',
                'exp-ina1-title': "Développeur C# et SQL",
                'exp-ina1-stage': "Stage de 1re année de BTS SIO SLAM",
                'exp-ina1-location': 'INA Schaeffler · Haguenau',
                'exp-oci-title': "Technicien informatique",
                'exp-oci-stage': "Stage bac pro SN",
                'exp-oci-location': 'Groupe OCI · Mundolsheim',
                'exp-ina2-title': "Technicien informatique",
                'exp-ina2-stage': "Stage bac pro SN",
                'exp-ina2-location': 'INA Schaeffler · Haguenau',
                'exp-allo-title': "Technicien informatique",
                'exp-allo-stage': "Stage bac pro SN",
                'exp-allo-location': 'Allo informatique',
                'exp-siemens-title': "Support informatique et C++",
                'exp-siemens-stage': "Stage bac pro SN",
                'exp-siemens-location': 'Siemens · Haguenau',
                'experience-details': 'Détails du stage :',
                'experience-1-desc': "Mise en place de solutions de contrôle à distance, stockage cloud sécurisé, sécurisation des données et modernisation du site web de l'entreprise.",
                'experience-2-desc': "Développement en C# d’une application de traçabilité des contrôles de dureté des fours à chambre.",
                'experience-3-desc': "Dépannage, installation, préparation de poste, réparation de PC Grant EST HP et mise en place d'installation Windows personnalisé.",
                'experience-4-desc': "Dépannage, installation et préparation de poste pour l'entreprise.",
                'experience-5-desc': "Dépannage, installation et préparation de poste pour l'entreprise.",
                'experience-6-desc': "Dépannage, installation et préparation et programmation C++.",
                
                // Certifications
                'certifications-title': 'Certifications',
                'certifications-subtitle': 'Mes Certifications',
                'cert-view': 'Voir la Certification',
                'cert-pix-title': 'Certification PIX',
                'cert-cisco-title': 'Cisco Netacad - Cybersecurity Essentials',
                'cert-anssi-title': 'Secnum Académie - ANSSI',
                'cert-psc1-title': 'PSC1',
                'cert-location-rene-cassin': 'Lycée des métiers René-Cassin Strasbourg',
                'cert-location-soufflenheim': 'Collège Albert Camus Soufflenheim',
                'cert-obtained': 'Obtenu le',
                'cert-obtained-in': 'Obtenu en',
                'cert-under-construction': 'En construction',
                
                // Projets
                'projects-title': 'Projets',
                'projects-subtitle': "Sélection de travaux personnels, universitaires et professionnels",
                'project-view': "Voir le projet",
                'project-personal': 'Projet Personnel',
                'project-school': 'Projet académique · BUT MMI',
                'project-stage': 'Projet de stage',
                'project-started': 'Commencé le',
                'project-finished': 'Finis le',
                'project-gaf-period': "Refonte du site pendant mon stage de BTS SIO SLAM, de janvier à février 2025.",
                'project-school-rene-cassin': 'Lycée des métiers René-Cassin Strasbourg',
                'project-nzik-title': "N-Zik",
                'project-workspace-title': "N-Zik Workspace",
                'project-workspace-desc': "Règles de projet, outils partagés et méthode BMAD pour assister le développement des dépôts N-Zik avec l’IA.",
                'project-sae-title': "OmniMusique",
                'project-sae-desc': "Cours de musique, partitions et instruments d’occasion. Gestion des rôles et administration avec PHP, Twig et MySQL.",
                'project-slither-title': "Slither Arena",
                'project-slither-desc': "Jeu de type Snake dans le navigateur. Gestion des collisions et des adversaires contrôlés par IA avec JavaScript et Canvas.",
                'project-gaf-title': "Game Asset Factory",
                'project-criee-title': "La Criée",
                'project-view-codeigniter': 'Voir la Version CodeIgniter318',
                'project-celeste-title': "Crédit Céleste",
                'project-view-tp': 'Voir le TP',
                'project-resto-title': "Gestion de restaurant",
                'project-view-tp-resto': 'Voir le TP Restaurant',
                'project-boulangerie-title': "Le Fournil Alsacien",
                'project-view-html': 'Voir la Version HTML/CSS/PHP',
                'project-jpo-title': "Journée portes ouvertes",
                
                // Contact
                'contact-title': 'Contactez-moi par email',
                'contact-subtitle': 'N\'hésitez pas à me contacter pour plus d\'informations par email',
                'contact-email': 'Email',
                'contact-location': 'Localisation',
                'contact-location-value': 'Alsace, France',
                'contact-firstname': 'Prénom',
                'contact-lastname': 'Nom',
                'contact-subject': 'Sujet',
                'contact-message': 'Message',
                'contact-send': 'Envoyer le mail',
                'contact-fill-all': 'Veuillez remplir tous les champs.',
                
                // Footer
                'footer-title': 'Daniels.exe',
                'footer-subtitle': "Développeur logiciel",
                'footer-home': 'Accueil',
                'footer-contact': 'Me Contacter',
                'footer-secret': 'SECRET'
            },
            en: {
                'mobility': 'Driving licence B · Own car',
                'ai-title': 'AI-assisted development',
                'ai-practice': 'BMAD · Project rules · Agents',
                'web-title': 'Web and back-end',
                'project-code': "Source code",
                'demo': "Demo",
                'project-nzik-desc': "Lead developer and maintainer of this open-source Android player for YouTube Music. I work on playback and UI with Kotlin and Jetpack Compose.",
                'learning': "IUT coursework",
                // Navigation
                'nav-home': 'Home',
                'nav-about': 'About',
                'nav-skills': 'Skills',
                'nav-education': 'Education',
                'nav-experience': 'Experience',
                'nav-certifications': 'Certifications',
                'nav-projects': 'Projects',
                'nav-contact': 'Contact Me',
                
                // Accueil
                'home-title': 'Hey, I\'m',
                'home-name': 'Daniels Soares',
                'home-subtitle': 'Software developer<br>Web · Full-stack · Applications',
                'home-description': 'Third-year BUT MMI student in Web Development and Interactive Digital Devices at IUT de Haguenau. I build web solutions, applications and software projects, from back-end systems to user interfaces.',
                'home-contact-btn': 'Contact Me',
                'home-projects-btn': 'My Projects',
                'home-scroll': 'Scroll down',

                // Alts
                'alt-logo': 'Logo',
                'alt-matrix-rain': 'Matrix code rain',
                'alt-about': 'About me',
                'alt-dev': 'Development',
                'alt-design': 'Design',
                'alt-uiux': 'UX/UI',
                'alt-pix-cert': 'PIX Certification',
                'alt-cisco-cert': 'Cisco Certification',
                'alt-anssi-cert': 'ANSSI Certification',
                'alt-psc1-cert': 'PSC1 Certification',
                'alt-nzik-project': 'N-Zik Project',
                'alt-footer-profile': 'Daniels Soares profile picture',
                
                // À propos
                'about-title': 'About',
                'about-subtitle': 'My introduction',
                'about-description': "I am looking for an internship and am open to work-study or employment. As lead developer and maintainer of N-Zik, I work on audio playback, UI and Android architecture. I also enjoy building web services and working with Linux.",
                'about-projects': 'Projects',
                'about-experience': 'year<br/>of experience',
                'about-cv': 'CV',
                'modal-redirect': 'You will be redirected',
                'gdrive-cv': 'Everything is stored on my GDrive',
                'modal-view': 'View it',
                
                // Réalisations
                'realisations-title': 'What I can create',
                'realisations-subtitle': 'My creation domains',
                'dev-title': 'Digital<br>Development',
                'dev-desc': 'Website creation, applications and video game modding',
                'design-title': 'Creative<br>Design',
                'design-desc': 'Graphic design, posters & visuals for events, branding / logo',
                'uiux-title': 'UX/UI Design',
                'uiux-desc': 'Intuitive user interface design, optimized user experience, prototyping and wireframing, responsive and adaptive design',
                
                // Compétences
                'skills-title': 'My Skills',
                'skills-subtitle': "Technologies and areas of practice",
                'languages-title': 'Languages',
                'skill-french': 'French',
                'skill-french-level': 'C2 (Native language)',
                'skill-english': 'English',
                'skill-english-level': 'B2',
                'dev-languages-title': 'Languages and Development',
                'skill-html-css': 'HTML / CSS',
                'skill-js': 'JavaScript',
                'skill-php-mysql': 'PHP / MySQL',
                'skill-csharp': 'C#',
                'skill-python': 'Python',
                'skill-vb-batch': 'VB / Batch',
                'skill-sql': 'SQL',
                'skill-kotlin': 'Kotlin / Jetpack Compose',
                'skill-cpp': 'Symfony',
                'skill-java': 'Tailwind CSS',
                'skill-level-advanced': 'Advanced',
                'skill-level-intermediate': 'Intermediate',
                'skill-level-basic': 'Used in coursework',
                'tools-title': "Tools and infrastructure",
                'tool-adobe': 'Adobe Photoshop / Illustrator',
                'tool-canva-figma': 'Canva / Figma',
                'tool-wordpress': 'WordPress',
                'tool-vs': 'Visual Studio / VS Code',
                'tool-git': 'GitHub / Git',
                'tool-vm': 'VirtualBox / VM Ware',
                'tool-office': 'Office Suite / Google Workspace',
                'tool-game-engine': 'Unity / Unreal Engine',
                'tool-android-studio': 'Android Studio',
                'gdrive-skills': 'The skills table is available on my GDrive',
                
                // Formations
                'education-title': 'Education',
                'formation-but-title': "BUT MMI · Year 3",
                'formation-but-location': 'IUT de Haguenau',
                'formation-bts-title': 'BTS SIO · SLAM',
                'formation-bts-location': 'René-Cassin Vocational High School<Br>Strasbourg',
                'formation-permis-title': 'Driving License',
                'formation-bac-title': 'Bac pro Systèmes numériques',
                'formation-bac-location': 'Philippe-Charles Goulden High School<Br>Bischwiller',
                'education-but': 'BUT MMI — 3rd year, Web Development and Interactive Digital Devices',
                'education-but-desc': 'Web Development and Interactive Digital Devices track',
                'education-bts': 'BTS SIO Option SLAM:',
                'education-bts-desc': 'BTS SIO IT Services for Organizations SLAM Option.',
                'education-permis': 'Driving License:',
                'education-permis-desc': 'Obtained Driving License B',
                'education-bac': 'Bac pro Systèmes numériques',
                'education-bac-desc': 'Digital system computer network, communicating systems',
                'education-bac-mention': 'Very Good Mention',
                'modal-more': 'See more',
                
                // Expériences
                'experience-title': 'Professional Experience',
                'exp-gaf2026-title': "Web development and 3D",
                'exp-gaf2026-stage': "Second-year BUT MMI internship",
                'exp-gaf2026-location': 'Game Asset Factory',
                'exp-gaf2026-desc-1': "<strong>3D Production & UE5:</strong> Creation of a post-apocalyptic urban environment pack (fab.com). Modeling (Blender), PBR Texturing (Substance Painter), assembly and Blueprint (Unreal Engine 5).",
                'exp-gaf2026-desc-2': "<strong>Web Development:</strong> Update of the company's portfolio website: SEO correction, sitemap, dynamic routing, stylized dropdown menu and legal notices.",
                'exp-gaf2026-desc-3': "<strong>IT Maintenance:</strong> Installation, maintenance and troubleshooting of the Nextcloud synchronization server.",
                'exp-gaf-title': "Web developer",
                'exp-gaf-stage': "BTS SIO SLAM year 2 internship",
                'exp-gaf-location': 'Game Asset Factory · Dauendorf',
                'exp-ina1-title': "C# and SQL developer",
                'exp-ina1-stage': "BTS year 1 internship",
                'exp-ina1-location': 'INA Schaeffler · Haguenau',
                'exp-oci-title': "IT technician",
                'exp-oci-stage': "Internship",
                'exp-oci-location': 'Groupe OCI · Mundolsheim',
                'exp-ina2-title': "IT technician",
                'exp-ina2-stage': "Internship",
                'exp-ina2-location': 'INA Schaeffler · Haguenau',
                'exp-allo-title': "IT technician",
                'exp-allo-stage': "Internship",
                'exp-allo-location': 'Allo Informatique',
                'exp-siemens-title': "IT support and C++",
                'exp-siemens-stage': "Internship",
                'exp-siemens-location': 'Siemens · Haguenau',
                'experience-details': 'Internship details:',
                'experience-1-desc': "Implementation of remote control solutions, secure cloud storage, data security and modernization of the company's website.",
                'experience-2-desc': 'Development of a C# application for adding traceability of hardness control of chamber furnaces to the heat treatment supervision.',
                'experience-3-desc': 'Troubleshooting, installation, workstation preparation, repair of Grant EST HP PCs and implementation of customized Windows installation.',
                'experience-4-desc': 'Troubleshooting, installation and workstation preparation for the company.',
                'experience-5-desc': 'Troubleshooting, installation and workstation preparation for the company.',
                'experience-6-desc': 'Troubleshooting, installation, preparation and C++ programming.',
                
                // Certifications
                'certifications-title': 'Certifications',
                'certifications-subtitle': 'My Certifications',
                'cert-view': 'View Certification',
                'cert-pix-title': 'PIX Certification',
                'cert-cisco-title': 'Cisco Netacad - Cybersecurity Essentials',
                'cert-anssi-title': 'Secnum Academy - ANSSI',
                'cert-psc1-title': 'PSC1',
                'cert-location-rene-cassin': 'René-Cassin Vocational High School Strasbourg',
                'cert-location-soufflenheim': 'Albert Camus College Soufflenheim',
                'cert-obtained': 'Obtained on',
                'cert-obtained-in': 'Obtained in',
                'cert-under-construction': 'Under Construction',
                
                // Projets
                'projects-title': 'Projects',
                'projects-subtitle': "Selected personal, academic and professional work",
                'project-view': "View project",
                'project-personal': 'Personal Project',
                'project-school': 'Academic project · BUT MMI',
                'project-stage': 'Internship Project',
                'project-started': 'Started on',
                'project-finished': 'Finished on',
                'project-gaf-period': "Website redesign during my BTS internship, January–February 2025.",
                'project-school-rene-cassin': 'René-Cassin Strasbourg Vocational High School',
                'project-nzik-title': "N-Zik",
                'project-workspace-title': "N-Zik Workspace",
                'project-workspace-desc': "Shared tools, project rules and the BMAD method for AI-assisted development across N-Zik repositories.",
                'project-sae-title': "OmniMusique",
                'project-sae-desc': "Music lessons, sheet music and used instruments. Roles and administration with PHP, Twig and MySQL.",
                'project-slither-title': "Slither Arena",
                'project-slither-desc': "Browser Snake game with collision detection and AI opponents using JavaScript and Canvas.",
                'project-gaf-title': "Game Asset Factory",
                'project-criee-title': "La Criée",
                'project-view-codeigniter': 'View CodeIgniter318 Version',
                'project-celeste-title': "Crédit Céleste",
                'project-view-tp': 'View Practical Work',
                'project-resto-title': "Restaurant management",
                'project-view-tp-resto': 'View Restaurant Practical Work',
                'project-boulangerie-title': "Le Fournil Alsacien",
                'project-view-html': 'View HTML/CSS/PHP Version',
                'project-jpo-title': "Open day",
                
                // Contact
                'contact-title': 'Contact me by email',
                'contact-subtitle': 'Don\'t hesitate to contact me for more information by email',
                'contact-email': 'Email',
                'contact-location': 'Location',
                'contact-location-value': 'Alsace, France',
                'contact-firstname': 'First Name',
                'contact-lastname': 'Last Name',
                'contact-subject': 'Subject',
                'contact-message': 'Message',
                'contact-send': 'Send email',
                'contact-fill-all': 'Please fill in all fields.',
                
                // Footer
                'footer-title': 'Daniels.exe',
                'footer-subtitle': "Software developer",
                'footer-home': 'Home',
                'footer-contact': 'Contact Me',
                'footer-secret': 'SECRET'
            },
            de: {
                'mobility': 'Führerschein B · Eigenes Auto',
                'ai-title': 'KI-gestützte Entwicklung',
                'ai-practice': 'BMAD · Projektregeln · Agenten',
                'web-title': 'Web und Backend',
                'project-code': "Quellcode",
                'demo': "Demo",
                'project-nzik-desc': "Hauptentwickler und Maintainer dieses Open-Source-Players für YouTube Music. Audiowiedergabe und Oberfläche mit Kotlin und Jetpack Compose.",
                'learning': "Im Studium",
                // Navigation
                'nav-home': 'Startseite',
                'nav-about': 'Über mich',
                'nav-skills': 'Fähigkeiten',
                'nav-education': 'Ausbildung',
                'nav-experience': 'Erfahrung',
                'nav-certifications': 'Zertifizierungen',
                'nav-projects': 'Projekte',
                'nav-contact': 'Kontakt',
                
                // Accueil
                'home-title': 'Hey, ich bin',
                'home-name': 'Daniels Soares',
                'home-subtitle': 'Softwareentwickler<br>Web · Full-Stack · Anwendungen',
                'home-description': 'Student im dritten Jahr des BUT MMI im Studiengang Webentwicklung und interaktive digitale Systeme am IUT Haguenau. Ich entwickle Weblösungen, Anwendungen und Softwareprojekte – vom Backend bis zur Benutzeroberfläche.',
                'home-contact-btn': 'Kontakt',
                'home-projects-btn': 'Meine Projekte',
                'home-scroll': 'Nach unten scrollen',

                // Alts
                'alt-logo': 'Logo',
                'alt-matrix-rain': 'Matrix-Code-Regen',
                'alt-about': 'Über mich',
                'alt-dev': 'Entwicklung',
                'alt-design': 'Design',
                'alt-uiux': 'UX/UI',
                'alt-pix-cert': 'PIX-Zertifizierung',
                'alt-cisco-cert': 'Cisco-Zertifizierung',
                'alt-anssi-cert': 'ANSSI-Zertifizierung',
                'alt-psc1-cert': 'PSC1-Zertifizierung',
                'alt-nzik-project': 'N-Zik-Projekt',
                'alt-footer-profile': 'Daniels Soares Profilbild',
                
                // À propos
                'about-title': 'Über mich',
                'about-subtitle': 'Meine Einführung',
                'about-description': "Ich suche ein Praktikum und bin auch für ein duales Studium oder eine Stelle offen. Als Hauptentwickler und Maintainer von N-Zik arbeite ich an Audiowiedergabe, Oberfläche und Android-Architektur. Auch Webdienste und Linux interessieren mich.",
                'about-projects': 'Projekte',
                'about-experience': 'Jahr<br/>Erfahrung',
                'about-cv': 'Lebenslauf',
                'modal-redirect': 'Sie werden weitergeleitet',
                'gdrive-cv': 'Alles ist auf meinem GDrive gespeichert',
                'modal-view': 'Anzeigen',
                
                // Réalisations
                'realisations-title': 'Was ich erstellen kann',
                'realisations-subtitle': 'Meine Erstellungsbereiche',
                'dev-title': 'Digitale<br>Entwicklung',
                'dev-desc': 'Website-Erstellung, Anwendungen und Videospiel-Modding',
                'design-title': 'Kreatives<br>Design',
                'design-desc': 'Grafikdesign, Poster & Visuals für Events, Branding / Logo',
                'uiux-title': 'UX/UI Design',
                'uiux-desc': 'Intuitive Benutzeroberfläche, optimierte Benutzererfahrung, Prototyping und Wireframing, responsives und adaptives Design',
                
                // Compétences
                'skills-title': 'Meine Fähigkeiten',
                'skills-subtitle': "Technologien und Praxisbereiche",
                'languages-title': 'Sprachen',
                'skill-french': 'Französisch',
                'skill-french-level': 'C2 (Muttersprache)',
                'skill-english': 'Englisch',
                'skill-english-level': 'B2',
                'dev-languages-title': 'Sprachen und Entwicklung',
                'skill-html-css': 'HTML / CSS',
                'skill-js': 'JavaScript',
                'skill-php-mysql': 'PHP / MySQL',
                'skill-csharp': 'C#',
                'skill-python': 'Python',
                'skill-vb-batch': 'VB / Batch',
                'skill-sql': 'SQL',
                'skill-kotlin': 'Kotlin / Jetpack Compose',
                'skill-cpp': 'Symfony',
                'skill-java': 'Tailwind CSS',
                'skill-level-advanced': 'Fortgeschritten',
                'skill-level-intermediate': 'Mittelstufe',
                'skill-level-basic': 'Im Studium eingesetzt',
                'tools-title': "Werkzeuge und Infrastruktur",
                'tool-adobe': 'Adobe Photoshop / Illustrator',
                'tool-canva-figma': 'Canva / Figma',
                'tool-wordpress': 'WordPress',
                'tool-vs': 'Visual Studio / VS Code',
                'tool-git': 'GitHub / Git',
                'tool-vm': 'VirtualBox / VM Ware',
                'tool-office': 'Office Suite / Google Workspace',
                'tool-game-engine': 'Unity / Unreal Engine',
                'tool-android-studio': 'Android Studio',
                'gdrive-skills': 'Die Fähigkeitstabelle ist auf meinem GDrive verfügbar',
                
                // Formations
                'education-title': 'Ausbildung',
                'formation-but-title': "BUT MMI · 3. Jahr",
                'formation-but-location': 'IUT de Haguenau',
                'formation-bts-title': 'BTS SIO · SLAM',
                'formation-bts-location': 'Berufsgymnasium René-Cassin<Br>Straßburg',
                'formation-permis-title': 'Führerschein',
                'formation-bac-title': 'Bac Pro SN Option C RISC',
                'formation-bac-location': 'Philippe-Charles Goulden Gymnasium<Br>Bischwiller',
                'education-but': 'BUT MMI — 3. Jahr, Webentwicklung und interaktive digitale Systeme',
                'education-but-desc': 'Schwerpunkt Webentwicklung und interaktive digitale Systeme',
                'education-bts': 'BTS SIO Option SLAM:',
                'education-bts-desc': 'BTS SIO IT-Dienstleistungen für Organisationen Option SLAM.',
                'education-permis': 'Führerschein:',
                'education-permis-desc': 'Führerschein B erworben',
                'education-bac': 'Bac Pro SN Option C RISC',
                'education-bac-desc': 'Digitales System Computernetzwerk, Kommunikationssysteme',
                'education-bac-mention': 'Sehr gut',
                'modal-more': 'Mehr sehen',
                
                // Expériences
                'experience-title': 'Berufserfahrung',
                'exp-gaf2026-title': "Webentwicklung und 3D",
                'exp-gaf2026-stage': "Praktikum im 2. Jahr des BUT MMI",
                'exp-gaf2026-location': 'Game Asset Factory',
                'exp-gaf2026-desc-1': "<strong>3D-Produktion & UE5:</strong> Erstellung eines postapokalyptischen städtischen Umgebungspakets (fab.com). Modellierung (Blender), PBR-Texturierung (Substance Painter), Montage und Blueprint (Unreal Engine 5).",
                'exp-gaf2026-desc-2': "<strong>Webentwicklung:</strong> Aktualisierung der Portfolio-Website des Unternehmens: SEO-Korrektur, Sitemap, dynamisches Routing, stilisiertes Dropdown-Menü und rechtliche Hinweise.",
                'exp-gaf2026-desc-3': "<strong>IT-Wartung:</strong> Installation, Wartung und Fehlerbehebung des Nextcloud-Synchronisationsservers.",
                'exp-gaf-title': "Webentwicklung",
                'exp-gaf-stage': "Praktikum BTS SIO SLAM, 2. Jahr",
                'exp-gaf-location': 'Game Asset Factory · Dauendorf',
                'exp-ina1-title': "C# und SQL",
                'exp-ina1-stage': "Praktikum im 1. BTS-Jahr",
                'exp-ina1-location': 'INA Schaeffler · Haguenau',
                'exp-oci-title': "IT-Technik",
                'exp-oci-stage': "Praktikum",
                'exp-oci-location': 'Groupe OCI · Mundolsheim',
                'exp-ina2-title': "IT-Technik",
                'exp-ina2-stage': "Praktikum",
                'exp-ina2-location': 'INA Schaeffler · Haguenau',
                'exp-allo-title': "IT-Technik",
                'exp-allo-stage': "Praktikum",
                'exp-allo-location': 'Allo Informatique',
                'exp-siemens-title': "IT-Support und C++",
                'exp-siemens-stage': "Praktikum",
                'exp-siemens-location': 'Siemens · Haguenau',
                'experience-details': 'Praktikumsdetails:',
                'experience-1-desc': 'Implementierung von Fernsteuerungslösungen, sicherem Cloud-Speicher, Datensicherheit und Modernisierung der Unternehmenswebsite.',
                'experience-2-desc': 'Entwicklung einer C#-Anwendung zur Hinzufügung der Rückverfolgbarkeit der Härteprüfung von Kammeröfen zur Überwachung der Wärmebehandlung.',
                'experience-3-desc': 'Fehlerbehebung, Installation, Arbeitsplatzvorbereitung, Reparatur von Grant EST HP PCs und Implementierung einer angepassten Windows-Installation.',
                'experience-4-desc': 'Fehlerbehebung, Installation und Arbeitsplatzvorbereitung für das Unternehmen.',
                'experience-5-desc': 'Fehlerbehebung, Installation und Arbeitsplatzvorbereitung für das Unternehmen.',
                'experience-6-desc': 'Fehlerbehebung, Installation, Vorbereitung und C++-Programmierung.',
                
                // Certifications
                'certifications-title': 'Zertifizierungen',
                'certifications-subtitle': 'Meine Zertifizierungen',
                'cert-view': 'Zertifizierung anzeigen',
                'cert-pix-title': 'PIX-Zertifizierung',
                'cert-cisco-title': 'Cisco Netacad - Cybersecurity Essentials',
                'cert-anssi-title': 'Secnum Académie - ANSSI',
                'cert-psc1-title': 'PSC1',
                'cert-location-rene-cassin': 'Berufsgymnasium René-Cassin Straßburg',
                'cert-location-soufflenheim': 'Albert Camus College Soufflenheim',
                'cert-obtained': 'Erhalten am',
                'cert-obtained-in': 'Erhalten im',
                'cert-under-construction': 'Im Aufbau',
                
                // Projets
                'projects-title': 'Projekte',
                'projects-subtitle': "Private, akademische und berufliche Projekte",
                'project-view': "Projekt ansehen",
                'project-personal': 'Persönliches Projekt',
                'project-school': 'Akademisches Projekt · BUT MMI',
                'project-stage': 'Praktikumsprojekt',
                'project-started': 'Begonnen am',
                'project-finished': 'Beendet am',
                'project-gaf-period': "Website-Überarbeitung im BTS-Praktikum, Januar–Februar 2025.",
                'project-school-rene-cassin': 'Berufsgymnasium René-Cassin Straßburg',
                'project-nzik-title': "N-Zik",
                'project-workspace-title': "N-Zik Workspace",
                'project-workspace-desc': "Gemeinsame Werkzeuge, Projektregeln und BMAD für KI-gestützte Entwicklung in den N-Zik-Repositories.",
                'project-sae-title': "OmniMusique",
                'project-sae-desc': "Musikkurse, Noten und gebrauchte Instrumente. Rollen und Verwaltung mit PHP, Twig und MySQL.",
                'project-slither-title': "Slither Arena",
                'project-slither-desc': "Snake im Browser mit Kollisionserkennung und KI-Gegnern in JavaScript und Canvas.",
                'project-gaf-title': "Game Asset Factory",
                'project-criee-title': "La Criée",
                'project-view-codeigniter': 'CodeIgniter318-Version anzeigen',
                'project-celeste-title': "Crédit Céleste",
                'project-view-tp': 'Praktische Arbeit anzeigen',
                'project-resto-title': "Restaurantverwaltung",
                'project-view-tp-resto': 'Restaurant Praktische Arbeit anzeigen',
                'project-boulangerie-title': "Le Fournil Alsacien",
                'project-view-html': 'HTML/CSS/PHP-Version anzeigen',
                'project-jpo-title': "Tag der offenen Tür",
                
                // Contact
                'contact-title': 'Kontaktieren Sie mich per E-Mail',
                'contact-subtitle': 'Zögern Sie nicht, mich für weitere Informationen per E-Mail zu kontaktieren',
                'contact-email': 'E-Mail',
                'contact-location': 'Standort',
                'contact-location-value': 'Elsass, Frankreich',
                'contact-firstname': 'Vorname',
                'contact-lastname': 'Nachname',
                'contact-subject': 'Betreff',
                'contact-message': 'Nachricht',
                'contact-send': 'E-Mail senden',
                'contact-fill-all': 'Bitte füllen Sie alle Felder aus.',
                
                // Footer
                'footer-title': 'Daniels.exe',
                'footer-subtitle': "Softwareentwickler",
                'footer-home': 'Startseite',
                'footer-contact': 'Kontakt',
                'footer-secret': 'GEHEIM'
            },
            es: {
                'mobility': 'Permiso B · Vehículo propio',
                'ai-title': 'Desarrollo asistido por IA',
                'ai-practice': 'BMAD · Reglas de proyecto · Agentes',
                'web-title': 'Web y back-end',
                'project-code': "Código fuente",
                'demo': "Demo",
                'project-nzik-desc': "Desarrollador principal y responsable del mantenimiento de este reproductor Android de código abierto para YouTube Music. Audio e interfaz con Kotlin y Jetpack Compose.",
                'learning': "En el IUT",
                // Navigation
                'nav-home': 'Inicio',
                'nav-about': 'Acerca de',
                'nav-skills': 'Habilidades',
                'nav-education': 'Educación',
                'nav-experience': 'Experiencia',
                'nav-certifications': 'Certificaciones',
                'nav-projects': 'Proyectos',
                'nav-contact': 'Contáctame',
                
                // Accueil
                'home-title': 'Hola, soy',
                'home-name': 'Daniels Soares',
                'home-subtitle': 'Desarrollador de software<br>Web · Full-stack · Aplicaciones',
                'home-description': 'Estudiante de tercer año del BUT MMI, especialidad en Desarrollo web y dispositivos digitales interactivos en el IUT de Haguenau. Desarrollo soluciones web, aplicaciones y proyectos de software, desde el back-end hasta las interfaces.',
                'home-contact-btn': 'Contáctame',
                'home-projects-btn': 'Mis Proyectos',
                'home-scroll': 'Desplázate hacia abajo',

                // Alts
                'alt-logo': 'Logo',
                'alt-matrix-rain': 'Lluvia de código Matrix',
                'alt-about': 'Sobre mí',
                'alt-dev': 'Desarrollo',
                'alt-design': 'Diseño',
                'alt-uiux': 'UX/UI',
                'alt-pix-cert': 'Certificación PIX',
                'alt-cisco-cert': 'Certificación Cisco',
                'alt-anssi-cert': 'Certificación ANSSI',
                'alt-psc1-cert': 'Certificación PSC1',
                'alt-nzik-project': 'Proyecto N-Zik',
                'alt-footer-profile': 'Foto de perfil de Daniels Soares',
                
                // À propos
                'about-title': 'Acerca de',
                'about-subtitle': 'Mi introducción',
                'about-description': "Busco prácticas y estoy abierto a la formación dual o a un empleo. Como desarrollador principal y responsable del mantenimiento de N-Zik, trabajo en la reproducción de audio, la interfaz y la arquitectura Android. También desarrollo servicios web y uso Linux.",
                'about-projects': 'Proyectos',
                'about-experience': 'año<br/>de experiencia',
                'about-cv': 'CV',
                'modal-redirect': 'Serás redirigido',
                'gdrive-cv': 'Todo está almacenado en mi GDrive',
                'modal-view': 'Verlo',
                
                // Réalisations
                'realisations-title': 'Lo que puedo crear',
                'realisations-subtitle': 'Mis dominios de creación',
                'dev-title': 'Desarrollo<br>Digital',
                'dev-desc': 'Creación de sitios web, aplicaciones y modding de videojuegos',
                'design-title': 'Diseño<br>Creativo',
                'design-desc': 'Diseño gráfico, carteles y visuales para eventos, branding / logo',
                'uiux-title': 'Diseño UX/UI',
                'uiux-desc': 'Diseño de interfaz de usuario intuitiva, experiencia de usuario optimizada, prototipado y wireframing, diseño responsivo y adaptativo',
                
                // Compétences
                'skills-title': 'Mis Habilidades',
                'skills-subtitle': "Tecnologías y ámbitos de práctica",
                'languages-title': 'Idiomas',
                'skill-french': 'Francés',
                'skill-french-level': 'C2 (Idioma nativo)',
                'skill-english': 'Inglés',
                'skill-english-level': 'B2',
                'dev-languages-title': 'Lenguajes y Desarrollo',
                'skill-html-css': 'HTML / CSS',
                'skill-js': 'JavaScript',
                'skill-php-mysql': 'PHP / MySQL',
                'skill-csharp': 'C#',
                'skill-python': 'Python',
                'skill-vb-batch': 'VB / Batch',
                'skill-sql': 'SQL',
                'skill-kotlin': 'Kotlin / Jetpack Compose',
                'skill-cpp': 'Symfony',
                'skill-java': 'Tailwind CSS',
                'skill-level-advanced': 'Avanzado',
                'skill-level-intermediate': 'Intermedio',
                'skill-level-basic': 'Utilizado en formación',
                'tools-title': "Herramientas e infraestructura",
                'tool-adobe': 'Adobe Photoshop / Illustrator',
                'tool-canva-figma': 'Canva / Figma',
                'tool-wordpress': 'WordPress',
                'tool-vs': 'Visual Studio / VS Code',
                'tool-git': 'GitHub / Git',
                'tool-vm': 'VirtualBox / VM Ware',
                'tool-office': 'Suite Office / Google Workspace',
                'tool-game-engine': 'Unity / Unreal Engine',
                'tool-android-studio': 'Android Studio',
                'gdrive-skills': 'La tabla de habilidades está disponible en mi GDrive',
                
                // Formations
                'education-title': 'Educación',
                'formation-but-title': "BUT MMI · 3.er año",
                'formation-but-location': 'IUT de Haguenau',
                'formation-bts-title': 'BTS SIO · SLAM',
                'formation-bts-location': 'Liceo Profesional René-Cassin<Br>Estrasburgo',
                'formation-permis-title': 'Licencia de conducir',
                'formation-bac-title': 'Bac Pro SN opción C RISC',
                'formation-bac-location': 'Liceo Philippe-Charles Goulden<Br>Bischwiller',
                'education-but': 'BUT MMI — 3.er año, Desarrollo web y dispositivos digitales interactivos',
                'education-but-desc': 'Especialidad en Desarrollo web y dispositivos digitales interactivos',
                'education-bts': 'BTS SIO Opción SLAM:',
                'education-bts-desc': 'BTS SIO Servicios de TI para Organizaciones Opción SLAM.',
                'education-permis': 'Licencia de conducir:',
                'education-permis-desc': 'Obtenida Licencia de conducir B',
                'education-bac': 'Bac Pro SN opción C RISC',
                'education-bac-desc': 'Sistema digital red informática, sistemas comunicantes',
                'education-bac-mention': 'Muy buena mención',
                'modal-more': 'Ver más',
                
                // Expériences
                'experience-title': 'Experiencia Profesional',
                'exp-gaf2026-title': "Desarrollo web y 3D",
                'exp-gaf2026-stage': "Prácticas de 2.º año de BUT MMI",
                'exp-gaf2026-location': 'Game Asset Factory',
                'exp-gaf2026-desc-1': "<strong>Producción 3D y UE5:</strong> Creación de un paquete de entorno urbano postapocalíptico (fab.com). Modelado (Blender), Texturizado PBR (Substance Painter), ensamblaje y Blueprint (Unreal Engine 5).",
                'exp-gaf2026-desc-2': "<strong>Desarrollo Web:</strong> Actualización del sitio web del portafolio de la empresa: corrección SEO, mapa del sitio, enrutamiento dinámico, menú desplegable estilizado y avisos legales.",
                'exp-gaf2026-desc-3': "<strong>Mantenimiento TI:</strong> Instalación, mantenimiento y resolución de problemas del servidor de sincronización Nextcloud.",
                'exp-gaf-title': "Desarrollo web",
                'exp-gaf-stage': "Prácticas de 2.º de BTS SIO SLAM",
                'exp-gaf-location': 'Game Asset Factory · Dauendorf',
                'exp-ina1-title': "C# y SQL",
                'exp-ina1-stage': "Prácticas de 1.º de BTS",
                'exp-ina1-location': 'INA Schaeffler · Haguenau',
                'exp-oci-title': "Técnico informático",
                'exp-oci-stage': "Prácticas",
                'exp-oci-location': 'Groupe OCI · Mundolsheim',
                'exp-ina2-title': "Técnico informático",
                'exp-ina2-stage': "Prácticas",
                'exp-ina2-location': 'INA Schaeffler · Haguenau',
                'exp-allo-title': "Técnico informático",
                'exp-allo-stage': "Prácticas",
                'exp-allo-location': 'Allo Informatique',
                'exp-siemens-title': "Soporte técnico y C++",
                'exp-siemens-stage': "Prácticas",
                'exp-siemens-location': 'Siemens · Haguenau',
                'experience-details': 'Detalles de la pasantía:',
                'experience-1-desc': 'Implementación de soluciones de control remoto, almacenamiento seguro en la nube, seguridad de datos y modernización del sitio web de la empresa.',
                'experience-2-desc': 'Desarrollo de una aplicación en C# para agregar trazabilidad del control de dureza de los hornos de cámara a la supervisión del tratamiento térmico.',
                'experience-3-desc': 'Resolución de problemas, instalación, preparación de estaciones de trabajo, reparación de PC Grant EST HP e implementación de instalación de Windows personalizada.',
                'experience-4-desc': 'Resolución de problemas, instalación y preparación de estaciones de trabajo para la empresa.',
                'experience-5-desc': 'Resolución de problemas, instalación y preparación de estaciones de trabajo para la empresa.',
                'experience-6-desc': 'Resolución de problemas, instalación, preparación y programación en C++.',
                
                // Certifications
                'certifications-title': 'Certificaciones',
                'certifications-subtitle': 'Mis Certificaciones',
                'cert-view': 'Ver Certificación',
                'cert-pix-title': 'Certificación PIX',
                'cert-cisco-title': 'Cisco Netacad - Cybersecurity Essentials',
                'cert-anssi-title': 'Academia Secnum - ANSSI',
                'cert-psc1-title': 'PSC1',
                'cert-location-rene-cassin': 'Liceo Profesional René-Cassin de Estrasburgo',
                'cert-location-soufflenheim': 'Colegio Albert Camus de Soufflenheim',
                'cert-obtained': 'Obtenido el',
                'cert-obtained-in': 'Obtenido en',
                'cert-under-construction': 'En construcción',
                
                // Proyectos
                'projects-title': 'Proyectos',
                'projects-subtitle': "Selección de proyectos personales, académicos y profesionales",
                'project-view': "Ver proyecto",
                'project-personal': 'Proyecto Personal',
                'project-school': 'Proyecto académico · BUT MMI',
                'project-stage': 'Proyecto de Pasantía',
                'project-started': 'Iniciado el',
                'project-finished': 'Terminado el',
                'project-gaf-period': "Rediseño web durante mis prácticas de BTS, enero–febrero de 2025.",
                'project-school-rene-cassin': 'Liceo Profesional René-Cassin de Estrasburgo',
                'project-nzik-title': "N-Zik",
                'project-workspace-title': "N-Zik Workspace",
                'project-workspace-desc': "Herramientas, reglas y método BMAD para el desarrollo asistido por IA en los repositorios de N-Zik.",
                'project-sae-title': "OmniMusique",
                'project-sae-desc': "Clases de música, partituras e instrumentos usados. Roles y administración con PHP, Twig y MySQL.",
                'project-slither-title': "Slither Arena",
                'project-slither-desc': "Juego de serpiente con detección de colisiones y rivales con IA en JavaScript y Canvas.",
                'project-gaf-title': "Game Asset Factory",
                'project-criee-title': "La Criée",
                'project-view-codeigniter': 'Ver la versión de CodeIgniter318',
                'project-celeste-title': "Crédit Céleste",
                'project-view-tp': 'Ver Trabajo Práctico',
                'project-resto-title': "Gestión de restaurante",
                'project-view-tp-resto': 'Ver Trabajo Práctico de Restaurante',
                'project-boulangerie-title': "Le Fournil Alsacien",
                'project-view-html': 'Ver Versión HTML/CSS/PHP',
                'project-jpo-title': "Jornada de puertas abiertas",
                
                // Contact
                'contact-title': 'Contáctame por email',
                'contact-subtitle': 'No dudes en contactarme para más información por email',
                'contact-email': 'Email',
                'contact-location': 'Ubicación',
                'contact-location-value': 'Alsacia, Francia',
                'contact-firstname': 'Nombre',
                'contact-lastname': 'Apellido',
                'contact-subject': 'Asunto',
                'contact-message': 'Mensaje',
                'contact-send': 'Enviar email',
                'contact-fill-all': 'Por favor completa todos los campos.',
                
                // Footer
                'footer-title': 'Daniels.exe',
                'footer-subtitle': "Desarrollador de software",
                'footer-home': 'Inicio',
                'footer-contact': 'Contáctame',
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
        
        // Mettre à jour le sélecteur
        const languageSelect = document.getElementById('language-select');
        if (languageSelect) {
            languageSelect.value = this.currentLanguage;
        }
    }
    
    setupEventListeners() {
        const languageButton = document.getElementById('language-button');
        const languageOptions = document.getElementById('language-options');

        if (languageButton && languageOptions) {
            languageButton.addEventListener('click', (event) => {
                event.stopPropagation();
                languageOptions.classList.toggle('show');
            });

            document.addEventListener('click', (event) => {
                if (!languageButton.contains(event.target) && !languageOptions.contains(event.target)) {
                    languageOptions.classList.remove('show');
                }
            });

            languageOptions.addEventListener('click', (event) => {
                if (event.target.classList.contains('language-option')) {
                    event.preventDefault();
                    const langCode = event.target.getAttribute('data-lang');
                    this.changeLanguage(langCode);
                    languageOptions.classList.remove('show');
                }
            });
        }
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
        // Mettre à jour les titres de sections
        const sectionTitles = document.querySelectorAll('.section__title');
        const sectionSubtitles = document.querySelectorAll('.section__subtitle');
        
        // Titres de sections
        if (sectionTitles[0]) sectionTitles[0].textContent = this.translations[this.currentLanguage]['about-title'];
        if (sectionTitles[1]) sectionTitles[1].textContent = this.translations[this.currentLanguage]['realisations-title'];
        if (sectionTitles[2]) sectionTitles[2].textContent = this.translations[this.currentLanguage]['skills-title'];
        if (sectionTitles[3]) sectionTitles[3].textContent = this.translations[this.currentLanguage]['education-title'];
        if (sectionTitles[4]) sectionTitles[4].textContent = this.translations[this.currentLanguage]['experience-title'];
        if (sectionTitles[5]) sectionTitles[5].textContent = this.translations[this.currentLanguage]['certifications-title'];
        if (sectionTitles[6]) sectionTitles[6].textContent = this.translations[this.currentLanguage]['projects-title'];
        if (sectionTitles[7]) sectionTitles[7].textContent = this.translations[this.currentLanguage]['contact-title'];
        
        // Sous-titres de sections
        if (sectionSubtitles[0]) sectionSubtitles[0].textContent = this.translations[this.currentLanguage]['about-subtitle'];
        if (sectionSubtitles[1]) sectionSubtitles[1].textContent = this.translations[this.currentLanguage]['realisations-subtitle'];
        if (sectionSubtitles[2]) sectionSubtitles[2].textContent = this.translations[this.currentLanguage]['skills-subtitle'];
        if (sectionSubtitles[3]) sectionSubtitles[3].textContent = this.translations[this.currentLanguage]['certifications-subtitle'];
        if (sectionSubtitles[4]) sectionSubtitles[4].textContent = this.translations[this.currentLanguage]['projects-subtitle'];
        if (sectionSubtitles[5]) sectionSubtitles[5].textContent = this.translations[this.currentLanguage]['contact-subtitle'];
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