// All profile content lives here. Edit text freely; no HTML changes needed.
// EN = Indian-market style (detailed, achievement and skills driven, career snapshot).
// NL / FR = EU style (concise, Europass-like headings, neutral tone, no personal-data extras).

const person = {
  name: "Nagaraju Muddana",
  email: "rajumuddana@gmail.com",
  linkedin: "https://www.linkedin.com/in/nagaraju-muddana-227035126/",
  blog: "http://javapostoffice.blogspot.com",
  portfolio: "https://rajumuddana.github.io",
  location: "Hyderabad, India"
};

const skillGroups = {
  aem: ["AEM Sites", "MSM", "Workflows", "Sling", "JCR", "CAC", "Dispatcher", "Content Fragments", "OSGi Services", "Editable Templates", "Asset Management"],
  java: ["Java 11", "Servlets", "OOP", "Exception Handling", "Multithreading", "Spring Boot"],
  web: ["HTML5", "CSS3", "JavaScript", "GraphQL", "JSON"],
  tools: ["Git", "Jenkins", "Jira", "Log4j", "Radar", "Maven", "IntelliJ", "Eclipse", "Docker"],
  methods: ["Agile", "Scrum", "CI/CD", "Code Reviews"],
  apigw: ["Centrasite, webmethods"],
  observability: ["Dynatrace, Kibana"]
};

const profiles = {
  // ---------------------------------------------------------------- English (India)
  en: {
    htmlLang: "en-IN",
    pageTitle: "Nagaraju Muddana | AEM & Java Consultant",
    hero: {
      hello: "Hello, I'm",
      title: "Adobe Experience Manager 6.5 (AEM) | Java/JEE Developer",
      lead: "12+ years of IT experience, including 9+ years of hands-on AEM expertise, delivering scalable CMS solutions for global clients in e-commerce, hospitality, retail and technology."
    },
    euHighlight: { title: "EU client experience", text: "Since Oct 2023 I have worked directly on AEM platforms for Colruyt Group (Belgium): CGA, an e-learning platform for Belgium and France, and RPCG, a retail B2B ordering platform." },
    euBadge: "EU client",
    cta: { work: "View experience", contact: "Contact me" },
    nav: { summary: "Profile", skills: "Skills", experience: "Experience", accelerators: "Innovations", achievements: "Achievements", contact: "Contact" },
    stats: [
      { value: "12+", label: "Years total IT experience" },
      { value: "9+", label: "Years in AEM" },
      { value: "6", label: "Projects delivered" },
      { value: "3+", label: "Years with EU client (Colruyt Group, Belgium)" }
    ],
    summary: {
      heading: "Profile Summary",
      points: [
        "Experienced AEM professional with 9+ years of hands-on expertise and 12+ years of overall IT experience, including Java/JEE and Agile delivery.",
        "Adept at designing and implementing scalable CMS solutions for global clients across e-commerce, hospitality and technology domains.",
        "Skilled in AEM Sites, MSM, Workflows, Sling Models, Dispatcher and RESTful integrations.",
        "Proven leadership in mentoring teams, resolving complex production issues and enhancing platform capabilities."
      ]
    },
    skills: {
      heading: "Technical Skills",
      labels: { aem: "AEM 6.5", java: "Java / JEE", web: "Web", tools: "Tools & DevOps", methods: "Methodologies", apigw: "APIGW & Governance", observability: "Observability" }
    },
    experience: {
      heading: "Professional Experience",
      rolesLabel: "Roles & Responsibilities",
      jobs: [
        {
          eu: true, company: "Colruyt Group India", role: "Software Consultant", period: "Oct 2023 – Present",
          projects: [
            { name: "CGA: E-learning Platform for Belgium/France", points: [
              "Individual contributor on an AEM-based platform enabling course bookings for individuals and groups.",
              "Translate business requirements into technical solutions, ensuring end-to-end delivery."
            ]},
            { name: "RPCG: Retail / B2B", points: [
              "Individual contributor on an AEM-based platform enabling B2B ordering and purchasing of products for individuals and groups."
            ]}
          ]
        },
        {
          company: "Deloitte", role: "Senior Consultant", period: "Sep 2016 – Oct 2023",
          projects: [
            { name: "MDS: Global Hospitality Brand (2022–2023)", points: [
              "Led a 4-member team to develop AEM solutions for hotel and food bookings across 20+ regions.",
              "Acted as offshore SPOC; resolved production issues and mentored junior developers."
            ]},
            { name: "Amzn-Biz: Top E-commerce Client (2019–2022)", points: [
              "Customised AEM's OOTB Notification Inbox, reducing content authoring time by 30%.",
              "Ensured code quality and security compliance, achieving 100% clean build reports."
            ]},
            { name: "Freestyle CMS: Beverage Company (2016–2019)", points: [
              "Developed AEM services for dispenser machines deployed in 10+ countries.",
              "Automated content updates via Fiddle scripts and managed CI/CD pipelines."
            ]}
          ]
        },
        {
          company: "Infosys", role: "Developer", period: "Dec 2014 – Sep 2016",
          projects: [
            { name: "Bonsai: Tech Giant's Support Portal", points: [
              "Built AEM components for Apple product support pages, improving user self-service."
            ]}
          ]
        }
      ]
    },
    accelerators: {
      heading: "Accelerators & Innovations",
      points: [
        "Developed a custom link-checker accelerator at Deloitte that flagged and listed 404 errors on pages.",
        "Enabled both batch and individual link-update flows for content authors."
      ]
    },
    achievements: {
      heading: "Key Achievements",
      items: [
        { label: "Scalability", text: "Supported 1K+ beverage dispensers globally (Freestyle CMS)." },
        { label: "Innovation", text: "Enhanced AEM notifications for Amzn-Biz, improving client workflows." },
        { label: "Leadership", text: "Mentored 4+ junior developers at Deloitte." }
      ]
    },
    contact: { heading: "Contact", location: "Location", email: "Email", portfolio: "Portfolio", linkedin: "LinkedIn", blog: "Blog" },
    footer: "All rights reserved."
  },

  // ---------------------------------------------------------------- Nederlands (EU)
  nl: {
    htmlLang: "nl-BE",
    pageTitle: "Nagaraju Muddana | AEM- en Java-consultant",
    hero: {
      hello: "Hallo, ik ben",
      title: "Adobe Experience Manager 6.5 (AEM) | Java/JEE-ontwikkelaar",
      lead: "Ruim 12 jaar ervaring in IT, waarvan meer dan 9 jaar in AEM. Schaalbare CMS-oplossingen voor internationale klanten in e-commerce, horeca, retail en technologie."
    },
    euHighlight: { title: "Ervaring bij Europese klanten", text: "Sinds oktober 2023 werk ik aan AEM-platformen voor Colruyt Group (België): CGA, een e-learningplatform voor België en Frankrijk, en RPCG, een B2B-bestelplatform voor retail." },
    euBadge: "EU-klant",
    cta: { work: "Werkervaring", contact: "Contact" },
    nav: { summary: "Profiel", skills: "Vaardigheden", experience: "Werkervaring", accelerators: "Innovaties", achievements: "Realisaties", contact: "Contact" },
    stats: [{ value: "12+", label: "Totaal aantal jaren IT-ervaring" },
      { value: "9+", label: "Jaren bij AEM" },
      { value: "6", label: "Voltooide projecten" },
      { value: "3+", label: "Aantal jaren als klant van de EU (Colruyt Group, België)" }],
    summary: {
      heading: "Profiel",
      points: [
        "AEM-ontwikkelaar met meer dan 9 jaar ervaring en ruim 12 jaar in IT, met Java/JEE en Agile-werkwijzen.",
        "Ontwerpt en implementeert schaalbare CMS-oplossingen voor internationale klanten in e-commerce, horeca en technologie.",
        "Sterk in AEM Sites, MSM, workflows, Sling Models, Dispatcher en REST-integraties.",
        "Begeleidt teams, lost complexe productieproblemen op en verbetert platformfunctionaliteit."
      ]
    },
    skills: {
      heading: "Vaardigheden",
      labels: { aem: "AEM 6.5", java: "Java / JEE", web: "Web", tools: "Tools & DevOps", methods: "Werkmethodes", apigw: "APIGW & Governance", observability: "Observability" }
    },
    experience: {
      heading: "Werkervaring",
      rolesLabel: "Taken",
      jobs: [
        {
          eu: true, company: "Colruyt Group India", role: "Software Consultant", period: "okt. 2023 – heden",
          projects: [
            { name: "CGA: e-learningplatform voor België/Frankrijk", points: [
              "Ontwikkelaar op een AEM-platform waarop particulieren en groepen cursussen boeken.",
              "Vertaalt zakelijke vereisten naar technische oplossingen, van analyse tot oplevering."
            ]},
            { name: "RPCG: retail / B2B", points: [
              "Ontwikkelaar op een AEM-platform voor B2B-bestellingen van producten door particulieren en groepen."
            ]}
          ]
        },
        {
          company: "Deloitte", role: "Senior Consultant", period: "sept. 2016 – okt. 2023",
          projects: [
            { name: "MDS: internationaal hotelmerk (2022–2023)", points: [
              "Leidde een team van 4 ontwikkelaars voor AEM-oplossingen voor hotel- en maaltijdreserveringen in meer dan 20 regio's.",
              "Offshore aanspreekpunt (SPOC); loste productieproblemen op en coachte junior ontwikkelaars."
            ]},
            { name: "Amzn-Biz: grote e-commerceklant (2019–2022)", points: [
              "Paste de standaard AEM Notification Inbox aan, waardoor de tijd voor contentbeheer met 30% daalde.",
              "Bewaakte codekwaliteit en beveiliging, met 100% foutloze buildrapporten."
            ]},
            { name: "Freestyle CMS: drankenfabrikant (2016–2019)", points: [
              "Ontwikkelde AEM-services voor dispensers in meer dan 10 landen.",
              "Automatiseerde contentupdates met Fiddle-scripts en beheerde CI/CD-pipelines."
            ]}
          ]
        },
        {
          company: "Infosys", role: "Ontwikkelaar", period: "dec. 2014 – sept. 2016",
          projects: [
            { name: "Bonsai: supportportaal van een techreus", points: [
              "Bouwde AEM-componenten voor supportpagina's van Apple-producten, met meer zelfbediening voor gebruikers."
            ]}
          ]
        }
      ]
    },
    accelerators: {
      heading: "Innovaties",
      points: [
        "Ontwikkelde bij Deloitte een eigen linkchecker die 404-fouten op pagina's opspoort en weergeeft.",
        "Contentbeheerders kunnen links in bulk of afzonderlijk bijwerken."
      ]
    },
    achievements: {
      heading: "Realisaties",
      items: [
        { label: "Schaalbaarheid", text: "Ondersteuning van meer dan 1.000 dispensers wereldwijd (Freestyle CMS)." },
        { label: "Innovatie", text: "AEM-notificaties voor Amzn-Biz verbeterd, met efficiëntere werkprocessen." },
        { label: "Coaching", text: "Meer dan 4 junior ontwikkelaars begeleid bij Deloitte." }
      ]
    },
    contact: { heading: "Contact", location: "Locatie", email: "E-mail", portfolio: "Portfolio", linkedin: "LinkedIn", blog: "Blog" },
    footer: "Alle rechten voorbehouden."
  },

  // ---------------------------------------------------------------- Français (EU)
  fr: {
    htmlLang: "fr-BE",
    pageTitle: "Nagaraju Muddana | Consultant AEM et Java",
    hero: {
      hello: "Bonjour, je suis",
      title: "Adobe Experience Manager 6.5 (AEM) | Développeur Java/JEE",
      lead: "Plus de 12 ans d'expérience en informatique, dont plus de 9 ans sur AEM. Solutions CMS évolutives pour des clients internationaux du e-commerce, de l'hôtellerie, du retail et de la technologie."
    },
    euHighlight: { title: "Expérience auprès de clients européens", text: "Depuis octobre 2023, je travaille sur des plateformes AEM pour Colruyt Group (Belgique) : CGA, une plateforme d'e-learning pour la Belgique et la France, et RPCG, une plateforme de commande B2B pour le retail." },
    euBadge: "Client UE",
    cta: { work: "Expérience", contact: "Contact" },
    nav: { summary: "Profil", skills: "Compétences", experience: "Expérience", accelerators: "Innovations", achievements: "Réalisations", contact: "Contact" },
    stats: [{ value: "12+", label: "Nombre total d'années d'expérience en informatique" },
      { value: "9+", label: "Années passées chez AEM" },
      { value: "6", label: "Projets achevés" },
      { value: "3+", label: "Années de collaboration avec un client de l'UE (Colruyt Group, Belgique)" }],
    summary: {
      heading: "Profil",
      points: [
        "Développeur AEM avec plus de 9 ans d'expérience et plus de 12 ans en informatique, avec Java/JEE et méthodes Agile.",
        "Conçoit et met en œuvre des solutions CMS évolutives pour des clients internationaux du e-commerce, de l'hôtellerie et de la technologie.",
        "Maîtrise d'AEM Sites, MSM, workflows, Sling Models, Dispatcher et intégrations REST.",
        "Encadre des équipes, résout des incidents de production complexes et améliore les fonctionnalités des plateformes."
      ]
    },
    skills: {
      heading: "Compétences",
      labels: { aem: "AEM 6.5", java: "Java / JEE", web: "Web", tools: "Outils & DevOps", methods: "Méthodologies", apigw: "APIGW & Governance", observability: "Observability" }
    },
    experience: {
      heading: "Expérience professionnelle",
      rolesLabel: "Missions",
      jobs: [
        {
          eu: true, company: "Colruyt Group India", role: "Software Consultant", period: "oct. 2023 – ce jour",
          projects: [
            { name: "CGA : plateforme d'e-learning pour la Belgique/France", points: [
              "Développeur sur une plateforme AEM permettant à des particuliers et à des groupes de réserver des formations.",
              "Traduit les besoins métier en solutions techniques, de l'analyse à la livraison."
            ]},
            { name: "RPCG : retail / B2B", points: [
              "Développeur sur une plateforme AEM pour la commande de produits en B2B par des particuliers et des groupes."
            ]}
          ]
        },
        {
          company: "Deloitte", role: "Senior Consultant", period: "sept. 2016 – oct. 2023",
          projects: [
            { name: "MDS : enseigne hôtelière internationale (2022–2023)", points: [
              "A dirigé une équipe de 4 développeurs pour des solutions AEM de réservation d'hôtels et de repas dans plus de 20 régions.",
              "Point de contact offshore (SPOC) ; a résolu des incidents de production et accompagné des développeurs juniors."
            ]},
            { name: "Amzn-Biz : grand client e-commerce (2019–2022)", points: [
              "A personnalisé la Notification Inbox native d'AEM, réduisant de 30 % le temps de gestion des contenus.",
              "A veillé à la qualité du code et à la sécurité, avec 100 % de rapports de build sans anomalie."
            ]},
            { name: "Freestyle CMS : fabricant de boissons (2016–2019)", points: [
              "A développé des services AEM pour des distributeurs de boissons déployés dans plus de 10 pays.",
              "A automatisé les mises à jour de contenu via des scripts Fiddle et géré les pipelines CI/CD."
            ]}
          ]
        },
        {
          company: "Infosys", role: "Développeur", period: "déc. 2014 – sept. 2016",
          projects: [
            { name: "Bonsai : portail de support d'un géant de la tech", points: [
              "A conçu des composants AEM pour les pages de support des produits Apple, favorisant l'autonomie des utilisateurs."
            ]}
          ]
        }
      ]
    },
    accelerators: {
      heading: "Innovations",
      points: [
        "A développé chez Deloitte un vérificateur de liens qui détecte et liste les erreurs 404 sur les pages.",
        "Les éditeurs de contenu peuvent mettre à jour les liens en lot ou individuellement."
      ]
    },
    achievements: {
      heading: "Réalisations",
      items: [
        { label: "Évolutivité", text: "Prise en charge de plus de 1 000 distributeurs dans le monde (Freestyle CMS)." },
        { label: "Innovation", text: "Notifications AEM améliorées pour Amzn-Biz, avec des processus de travail plus efficaces." },
        { label: "Encadrement", text: "Plus de 4 développeurs juniors accompagnés chez Deloitte." }
      ]
    },
    contact: { heading: "Contact", location: "Localisation", email: "E-mail", portfolio: "Portfolio", linkedin: "LinkedIn", blog: "Blog" },
    footer: "Tous droits réservés."
  }
};
