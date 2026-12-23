import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'klitchi',
    title: 'Klitchi',
    subtitle: {
      fr: 'Plateforme de livraison de repas',
      en: 'Food delivery platform',
    },
    category: 'Mobile',
    contextTag: {
      fr: 'Stage After Code · Janvier 2026',
      en: 'After Code Internship · January 2026',
    },
    image: 'assets/projects/klitchi.png',
    description: {
      fr: 'Plateforme de livraison de repas composée de 3 applications mobiles Flutter interconnectées (client, livreur, restaurant) et d’une API REST haute performance. Suivi en temps réel via WebSockets, authentification sécurisée JWT et notifications push Firebase.',
      en: 'Food delivery platform featuring 3 interconnected Flutter mobile apps (customer, courier, restaurant) and a high-performance REST API. Real-time order tracking via WebSockets, JWT authentication and Firebase push notifications.',
    },
    technologies: [
      { name: 'Flutter', logoSlug: 'flutter' },
      { name: 'Dart', logoSlug: 'dart' },
      { name: 'Go', logoSlug: 'go' },
      { name: 'PostgreSQL', logoSlug: 'postgresql' },
      { name: 'WebSockets', logoSlug: 'websocket' },
      { name: 'JWT', logoSlug: 'jwt' },
      { name: 'Firebase', logoSlug: 'firebase' },
    ],
    githubUrl: 'https://github.com/ikramraboudi/klitchi_api',
    links: [
      {
        label: { fr: 'API (Go)', en: 'API (Go)' },
        url: 'https://github.com/ikramraboudi/klitchi_api',
        kind: 'github',
        role: {
          fr: 'Backend REST & WebSockets',
          en: 'REST Backend & WebSockets',
        },
      },
      {
        label: { fr: 'Client', en: 'Client' },
        url: 'https://github.com/ikramraboudi/klitchi_client',
        kind: 'github',
        role: {
          fr: 'Application mobile client',
          en: 'Customer mobile app',
        },
      },
      {
        label: { fr: 'Livreur', en: 'Courier' },
        url: 'https://github.com/ikramraboudi/klitchi_delivery',
        kind: 'github',
        role: {
          fr: 'Application mobile coursier',
          en: 'Courier mobile app',
        },
      },
      {
        label: { fr: 'Restaurant', en: 'Restaurant' },
        url: 'https://github.com/ikramraboudi/klitchi_restaurant',
        kind: 'github',
        role: {
          fr: 'Application restaurateur',
          en: 'Restaurant manager app',
        },
      },
    ],
  },
  {
    id: 'nutriscan',
    title: 'NutriScan',
    subtitle: {
      fr: 'Nutrition intelligente & Offline-First',
      en: 'Smart Nutrition & Offline-First',
    },
    category: 'Mobile',
    contextTag: {
      fr: 'Application Android Native · 2026',
      en: 'Native Android Application · 2026',
    },
    image: 'assets/projects/nutriscan.png',
    description: {
      fr: 'Application Android intelligente pour scanner les codes-barres, analyser les plats par IA, suivre les repas et consulter les valeurs nutritionnelles, en mode offline-first.',
      en: 'Smart Android app to scan barcodes, analyze meals with AI, track daily meals and view nutritional values, with an offline-first approach.',
    },
    technologies: [
      { name: 'Kotlin', logoSlug: 'kotlin' },
      { name: 'Jetpack Compose', logoSlug: 'jetpackcompose' },
      { name: 'Clean Architecture', logoSlug: 'cleanarchitecture' },
      { name: 'MVVM', logoSlug: 'mvvm' },
      { name: 'Hilt', logoSlug: 'hilt' },
      { name: 'Room', logoSlug: 'room' },
      { name: 'Retrofit', logoSlug: 'retrofit' },
      { name: 'CameraX', logoSlug: 'camerax' },
      { name: 'ML Kit', logoSlug: 'mlkit' },
    ],
    githubUrl: 'https://github.com/ikramraboudi/NutriScan',
    links: [
      {
        label: { fr: 'GitHub', en: 'GitHub' },
        url: 'https://github.com/ikramraboudi/NutriScan',
        kind: 'github',
      },
    ],
  },
  {
    id: 'dokan',
    title: 'Dokan',
    subtitle: {
      fr: 'Plateforme mobile e-commerce & livraison',
      en: 'E-commerce & delivery mobile platform',
    },
    category: 'Mobile',
    contextTag: {
      fr: 'Projet Mobile Collaboratif · 3 Apps',
      en: 'Collaborative Mobile Project · 3 Apps',
    },
    image: 'assets/projects/Dokan.png',
    description: {
      fr: 'Écosystème mobile e-commerce composé de 3 applications interconnectées (Client, Admin et Livreur) synchronisées via Firebase. J’ai développé la partie Client en Flutter (Riverpod, GoRouter) : catalogue, panier, commande à la livraison et suivi GPS du livreur.',
      en: 'Mobile e-commerce ecosystem built around 3 interconnected apps (Client, Admin and Delivery) synchronized via Firebase. I developed the Client app in Flutter (Riverpod, GoRouter): product catalog, cart, cash-on-delivery checkout and live GPS courier tracking.',
    },
    technologies: [
      { name: 'Flutter', logoSlug: 'flutter' },
      { name: 'Dart', logoSlug: 'dart' },
      { name: 'Firebase', logoSlug: 'firebase' },
      { name: 'Riverpod', logoSlug: 'riverpod' },
      { name: 'GoRouter', logoSlug: 'gorouter' },
      { name: 'OpenStreetMap', logoSlug: 'openstreetmap' },
    ],
    githubUrl: 'https://github.com/ikramraboudi/Dokan_client',
    links: [
      {
        label: { fr: 'Client', en: 'Client' },
        url: 'https://github.com/ikramraboudi/Dokan_client',
        kind: 'github',
        role: {
          fr: 'Application mobile client (ma contribution)',
          en: 'Customer mobile app (my contribution)',
        },
      },
      {
        label: { fr: 'Admin', en: 'Admin' },
        url: 'https://github.com/Obaydz/Doken_Admin',
        kind: 'github',
        role: {
          fr: 'Application d’administration',
          en: 'Admin application',
        },
      },
      {
        label: { fr: 'Livreur', en: 'Delivery' },
        url: 'https://github.com/elabenkhedher/Dokan_Delivery',
        kind: 'github',
        role: {
          fr: 'Application mobile livreur',
          en: 'Delivery courier mobile app',
        },
      },
    ],
  },
  {
    id: 'smartcity-insight-ai',
    title: 'SmartCity Insight AI',
    subtitle: {
      fr: 'Centre de commandement & Urgences routières',
      en: 'Command Center & Traffic Emergencies',
    },
    category: {
      fr: 'Web · IA',
      en: 'Web · AI',
    },
    contextTag: {
      fr: 'Plateforme Urbaine & IA · Cap Bon',
      en: 'Urban Platform & AI · Cap Bon',
    },
    image: 'assets/projects/smartcity_insight_ai.png',
    description: {
      fr: 'Plateforme Smart City unifiée pour le Nord-Est tunisien (Cap Bon) : signalements citoyens anonymisés (conformité INPDP), détection d\'anomalies par IA (Isolation Forest), prédiction des zones à risque et coordination en temps réel de la Protection Civile. Accompagnée d\'un simulateur de trafic urbain temps réel (FastAPI / Uvicorn) qui génère les flux routiers, les vitesses et les niveaux de congestion consommés par la plateforme.',
      en: 'Unified Smart City platform for northeastern Tunisia (Cap Bon): anonymized citizen reports (INPDP-compliant), AI anomaly detection (Isolation Forest), risk-zone prediction and real-time coordination for Civil Protection. Includes a real-time urban traffic simulator (FastAPI / Uvicorn) that generates the traffic flows, speeds and congestion levels consumed by the platform.',
    },
    technologies: [
      { name: 'Django', logoSlug: 'django' },
      { name: 'PostGIS', logoSlug: 'postgis' },
      { name: 'Redis', logoSlug: 'redis' },
      { name: 'React', logoSlug: 'react' },
      { name: 'Leaflet', logoSlug: 'leaflet' },
      { name: 'Isolation Forest', logoSlug: 'isolationforest' },
      { name: 'WebSockets', logoSlug: 'websocket' },
      { name: 'FastAPI', logoSlug: 'fastapi' },
    ],
    githubUrl: 'https://github.com/ikramraboudi/smartcity-insight-ai',
    links: [
      {
        label: { fr: 'Plateforme', en: 'Platform' },
        url: 'https://github.com/ikramraboudi/smartcity-insight-ai',
        kind: 'github',
      },
      {
        label: { fr: 'Simulateur de trafic', en: 'Traffic simulator' },
        url: 'https://github.com/Obaydz/SmartcityInsightAI-Simulator',
        kind: 'github',
      },
    ],
  },
  {
    id: 'sangurgence',
    title: 'SangUrgence',
    subtitle: {
      fr: 'Stocks de sang & Alertes d’urgence temps réel',
      en: 'Blood Stocks & Real-Time Emergency Alerts',
    },
    category: {
      fr: 'Web · IA',
      en: 'Web · AI',
    },
    contextTag: {
      fr: 'Plateforme GraphQL & Temps réel · Santé',
      en: 'Real-Time GraphQL Platform · Healthcare',
    },
    image: 'assets/projects/SangUrgence.png',
    description: {
      fr: 'Application web temps réel dédiée à la gestion des réserves sanguines et aux alertes d’urgence dans les 24 gouvernorats tunisiens via une API GraphQL unifiée. Elle relie hôpitaux (seuils critiques, transferts Haversine, assistant IA RAG) et donneurs (alertes WebSocket et suivi des 56 jours).',
      en: 'Real-time web platform coordinating hospital blood reserves and emergency alerts across Tunisia’s 24 governorates through a unified GraphQL API. It connects hospitals (critical thresholds, Haversine transfers, RAG AI assistant) with donors (WebSocket alerts and 56-day eligibility tracking).',
    },
    technologies: [
      { name: 'GraphQL', logoSlug: 'graphql' },
      { name: 'Apollo GraphQL', logoSlug: 'apollographql' },
      { name: 'Node.js', logoSlug: 'nodejs' },
      { name: 'Express', logoSlug: 'express' },
      { name: 'React', logoSlug: 'react' },
      { name: 'WebSockets', logoSlug: 'websocket' },
      { name: 'SQLite', logoSlug: 'sqlite' },
      { name: 'Tailwind CSS', logoSlug: 'tailwindcss' },
      { name: 'Vite', logoSlug: 'vite' },
    ],
    githubUrl: 'https://github.com/ikramraboudi/SangUrgence',
    links: [
      {
        label: { fr: 'GitHub', en: 'GitHub' },
        url: 'https://github.com/ikramraboudi/SangUrgence',
        kind: 'github',
      },
    ],
  },
  {
    id: 'covo',
    title: 'Covo (CovoISET)',
    subtitle: {
      fr: 'Covoiturage étudiant universitaire',
      en: 'University student carpooling',
    },
    category: 'Web',
    contextTag: {
      fr: 'Projet d’Application Web · 2026',
      en: 'Web Application Project · 2026',
    },
    image: 'assets/projects/covo.png',
    description: {
      fr: 'Plateforme web de covoiturage pensée pour les étudiants (ex. Tunis ↔ Kélibia). Publication de trajets, réservation de places, carte interactive, gestion des rôles (conducteur, passager, admin), tableau de bord conducteur et notifications en temps réel.',
      en: 'Student carpooling web platform designed for daily university commutes (e.g. Tunis ↔ Kélibia). Ride publishing, seat booking, interactive map, role-based access (driver, passenger, admin), driver dashboard and real-time alerts.',
    },
    technologies: [
      { name: 'Symfony', logoSlug: 'symfony' },
      { name: 'PHP', logoSlug: 'php' },
      { name: 'MongoDB', logoSlug: 'mongodb' },
      { name: 'Python', logoSlug: 'python' },
    ],
    githubUrl: 'https://github.com/ikramraboudi/covo',
    links: [
      {
        label: { fr: 'GitHub', en: 'GitHub' },
        url: 'https://github.com/ikramraboudi/covo',
        kind: 'github',
      },
    ],
  },
  {
    id: 'stagelink',
    title: 'StageLink',
    subtitle: {
      fr: 'Plateforme de gestion de stages',
      en: 'Internship management platform',
    },
    category: 'Web',
    contextTag: {
      fr: 'Projet Web Académique',
      en: 'Academic Web Project',
    },
    image: 'assets/projects/stagelink.png',
    description: {
      fr: 'Plateforme web complète avec authentification multi-rôles (administrateur, étudiant, entreprise), gestion des conventions, upload sécurisé de fichiers, validation des comptes, évaluations, rapports statistiques et réinitialisation de mot de passe par email.',
      en: 'Complete web platform featuring multi-role authentication (admin, student, enterprise), internship agreement management, secure file uploads, account validation, evaluations, statistical reports and email password resets.',
    },
    technologies: [
      { name: 'Symfony', logoSlug: 'symfony' },
      { name: 'PHP', logoSlug: 'php' },
      { name: 'SQLite', logoSlug: 'sqlite' },
      { name: 'CSS3', logoSlug: 'css3' },
      { name: 'HTML5', logoSlug: 'html5' },
    ],
    githubUrl: 'https://github.com/ikramraboudi/stagelink',
    links: [
      {
        label: { fr: 'GitHub', en: 'GitHub' },
        url: 'https://github.com/ikramraboudi/stagelink',
        kind: 'github',
      },
    ],
  },
  {
    id: 'association-coranique',
    title: 'Plateforme Pédagogique Coranique',
    subtitle: {
      fr: 'Gestion multi-centres & suivi des séances',
      en: 'Multi-center management & session tracking',
    },
    category: 'Web & Mobile',
    contextTag: {
      fr: 'Projet Associatif Web & Mobile',
      en: 'Web & Mobile Non-Profit Project',
    },
    image: 'assets/projects/association_coranique.png',
    description: {
      fr: 'Solution web et mobile multi-centres pour une association : suivi des lectures et de la progression, planification d’agenda, gestion des présences et des séances, statistiques d’assiduité et messagerie intégrée.',
      en: 'Multi-center web and mobile solution for an educational association: reading and progression tracking, calendar scheduling, attendance management, engagement statistics and integrated messaging.',
    },
    technologies: [
      { name: 'Django REST', logoSlug: 'django' },
      { name: 'Python', logoSlug: 'python' },
      { name: 'Next.js', logoSlug: 'nextjs' },
      { name: 'Flutter', logoSlug: 'flutter' },
    ],
    githubUrl: 'https://github.com/ikramraboudi/associationcoranique',
    links: [
      {
        label: { fr: 'GitHub', en: 'GitHub' },
        url: 'https://github.com/ikramraboudi/associationcoranique',
        kind: 'github',
      },
    ],
  },
  {
    id: 'hotelinsight-bi',
    title: 'HotelInsight Tunisie BI',
    subtitle: {
      fr: 'Tableau de bord exécutif & Décisionnel hôtelier',
      en: 'Executive Dashboard & Hotel Decision-Support',
    },
    category: 'Data & BI',
    contextTag: {
      fr: 'Business Intelligence & Décisionnel',
      en: 'Business Intelligence & Analytics',
    },
    image: 'assets/projects/hotel_bi.png',
    description: {
      fr: 'Solution décisionnelle Power BI (schéma en constellation, DAX) analysant la performance hôtelière, les canaux de distribution et l\'expérience client de 13 hôtels en Tunisie : ADR, RevPAR, taux d\'occupation, taux d\'annulation et note moyenne.',
      en: 'Power BI decision-support solution (constellation schema, DAX) analyzing hotel performance, distribution channels and guest experience across 13 hotels in Tunisia: ADR, RevPAR, occupancy rate, cancellation rate and average rating.',
    },
    technologies: [
      { name: 'Power BI', logoSlug: 'powerbi' },
      { name: 'DAX', logoSlug: 'dax' },
      { name: 'Business Intelligence', logoSlug: 'bi' },
      { name: 'Clean Architecture', logoSlug: 'cleanarchitecture' },
    ],
    githubUrl: 'https://github.com/ikramraboudi/HotelInsight-Tunisie-BI',
    links: [
      {
        label: { fr: 'GitHub', en: 'GitHub' },
        url: 'https://github.com/ikramraboudi/HotelInsight-Tunisie-BI',
        kind: 'github',
      },
      {
        label: { fr: 'Présentation (PDF)', en: 'Presentation (PDF)' },
        url: 'assets/docs/Presentation_HotelInsight_Tunisie_BI.pdf',
        kind: 'pdf',
      },
    ],
  },
  {
    id: 'systeme-rh',
    title: 'Système RH Intelligent',
    subtitle: {
      fr: 'Analyse automatique de CV & gestion recrutement',
      en: 'Automated CV analysis & recruitment management',
    },
    category: 'Desktop',
    contextTag: {
      fr: 'Application Desktop JavaFX',
      en: 'JavaFX Desktop Application',
    },
    image: 'assets/projects/systeme_rh.png',
    description: {
      fr: 'Application de bureau avec algorithme de scoring et d’analyse automatique de CV, détection des compétences clés, recommandation de profils, gestion complète des collaborateurs et tableau de bord décisionnel.',
      en: 'Desktop application featuring CV parsing and scoring algorithms, key skill detection, profile recommendations, comprehensive employee management and decision-support dashboards.',
    },
    technologies: [
      { name: 'Java', logoSlug: 'java' },
      { name: 'JavaFX', logoSlug: 'javafx' },
    ],
    githubUrl: 'https://github.com/ikramraboudi/systeme-rh-javafx',
    links: [
      {
        label: { fr: 'GitHub', en: 'GitHub' },
        url: 'https://github.com/ikramraboudi/systeme-rh-javafx',
        kind: 'github',
      },
    ],
  },
  {
    id: 'quizmaster',
    title: 'QuizMaster',
    subtitle: {
      fr: 'Plateforme interactive d’évaluation',
      en: 'Interactive assessment platform',
    },
    category: 'Web',
    contextTag: {
      fr: 'Projet Web Dynamique',
      en: 'Dynamic Web Project',
    },
    image: 'assets/projects/quiz_master.png',
    description: {
      fr: 'Plateforme de quiz interactifs avec gestion des utilisateurs, éditeur de questionnaires, calcul automatique des scores, suivi des performances individuelles, déblocage de badges thématiques et génération de certificats.',
      en: 'Interactive quiz platform featuring user management, custom questionnaire builder, automatic score calculation, individual progress tracking, thematic badge unlocks and certificate generation.',
    },
    technologies: [
      { name: 'PHP', logoSlug: 'php' },
      { name: 'CSS3', logoSlug: 'css3' },
      { name: 'HTML5', logoSlug: 'html5' },
    ],
    githubUrl: 'https://github.com/ikramraboudi/Quiz_master',
    links: [
      {
        label: { fr: 'GitHub', en: 'GitHub' },
        url: 'https://github.com/ikramraboudi/Quiz_master',
        kind: 'github',
      },
    ],
  },
];
