import { ProfileData } from '../types';
import { projects } from './projects';

export const profile: ProfileData = {
  name: 'Ikram Raboudi',
  role: {
    fr: 'Développeuse Web & Mobile',
    en: 'Web & Mobile Developer',
  },
  subRole: 'Flutter · Symfony · Go',
  tagline: {
    fr: "Étudiante en 3e année de Licence DSI à l'ISET Kélibia, je conçois des applications web et mobiles complètes, de l'interface à l'API.",
    en: 'Third-year student in Information Systems Development at ISET Kélibia, I build complete web and mobile applications, from interface to API.',
  },
  bio: {
    fr: "Étudiante en 3e année de Licence en Technologies de l'Informatique (Développement des Systèmes d'Information) à l'ISET Kélibia, animée par un vif intérêt pour les nouvelles technologies et le développement logiciel. Je maîtrise Flutter, Symfony, PHP, Java et Python, et j'ai conçu des applications web et mobiles complètes. Je recherche un stage PFE de février à mai 2027 pour contribuer à des projets innovants au sein d'une équipe agile.",
    en: "Third-year student in a Bachelor's degree in Information Technology (Information Systems Development) at ISET Kélibia, driven by a strong interest in new technologies and software development. I work with Flutter, Symfony, PHP, Java and Python, and I have built complete web and mobile applications. I am looking for a PFE (final-year project) internship from February to May 2027 to contribute to innovative projects within an agile team.",
  },
  bioParagraph1: {
    fr: "Étudiante en 3e année de Licence en Technologies de l'Informatique (Développement des Systèmes d'Information) à l'ISET Kélibia, animée par un vif intérêt pour les nouvelles technologies et le développement logiciel. Je maîtrise Flutter, Symfony, PHP, Java et Python, et j'ai conçu des applications web et mobiles complètes. Je recherche un stage PFE de février à mai 2027 pour contribuer à des projets innovants au sein d'une équipe agile.",
    en: "Third-year student in a Bachelor's degree in Information Technology (Information Systems Development) at ISET Kélibia, driven by a strong interest in new technologies and software development. I work with Flutter, Symfony, PHP, Java and Python, and I have built complete web and mobile applications. I am looking for a PFE (final-year project) internship from February to May 2027 to contribute to innovative projects within an agile team.",
  },
  bioParagraph2: {
    fr: "Curieuse et proactive, j'accorde une importance majeure à la qualité du code, à la fluidité des interfaces utilisateur et à la robustesse des architectures backend (REST, WebSockets, bases relationnelles et NoSQL).",
    en: 'Curious and proactive, I place great importance on code quality, smooth user interfaces and robust backend architectures (REST, WebSockets, relational and NoSQL databases).',
  },
  email: 'ikramraboudi8@gmail.com',
  phone: '+21655872196',
  displayPhone: '+216 55 872 196',
  location: {
    fr: 'Nabeul, Tunisie',
    en: 'Nabeul, Tunisia',
  },
  availability: {
    status: {
      fr: 'Disponible pour un stage PFE',
      en: 'Available for a PFE internship',
    },
    period: {
      fr: 'Février → Mai 2027',
      en: 'February → May 2027',
    },
    target: {
      fr: 'Développement Web & Mobile (Flutter, Symfony, Go) · Tunisie (ouvert aux opportunités)',
      en: 'Web & Mobile Development (Flutter, Symfony, Go) · Tunisia (open to opportunities)',
    },
    replyTime: {
      fr: 'Je réponds sous 24 h',
      en: 'Guaranteed reply within 24h',
    },
  },
  socials: {
    github: 'https://github.com/ikramraboudi',
    repositories: 'https://github.com/ikramraboudi?tab=repositories',
    linkedin: 'https://www.linkedin.com/in/ikram-raboudi-796803332/',
    email: 'https://mail.google.com/mail/?view=cm&fs=1&to=ikramraboudi8@gmail.com',
  },
  cvPath: {
    fr: 'assets/docs/CV_Ikram_Raboudi_PFE.pdf',
    en: 'assets/docs/CV_Ikram_Raboudi_PFE_EN.pdf',
  },
  hasEnglishCV: true,
  photoPath: 'assets/ikram.png',
  avatarPath: 'assets/avatar.jpg',
  quickFacts: {
    location: {
      fr: 'Nabeul, Tunisie',
      en: 'Nabeul, Tunisia',
    },
    education: {
      fr: 'ISET Kélibia — Licence DSI (2024 – présent)',
      en: 'ISET Kélibia — Bachelor in DSI (2024 – present)',
    },
    languages: {
      fr: 'Arabe (langue maternelle), Français, Anglais',
      en: 'Arabic (native), French, English',
    },
    search: {
      fr: 'Stage PFE (fév. → mai 2027)',
      en: 'PFE internship (Feb. → May 2027)',
    },
  },
  values: [
    {
      title: {
        fr: "Travail d'équipe",
        en: 'Teamwork',
      },
      description: {
        fr: "Collaboration active, partage de connaissances et esprit d'entraide.",
        en: 'Active collaboration, knowledge sharing and mutual support.',
      },
      icon: 'Users',
    },
    {
      title: {
        fr: 'Communication',
        en: 'Communication',
      },
      description: {
        fr: 'Écoute attentive, clarté dans les échanges et restitution synthétique.',
        en: 'Active listening, clear communication and concise synthesis.',
      },
      icon: 'MessageSquare',
    },
    {
      title: {
        fr: 'Gestion de projet',
        en: 'Project Management',
      },
      description: {
        fr: 'Méthodologie Agile/Scrum, respect des délais et rigueur opérationnelle.',
        en: 'Agile/Scrum methodology, deadline compliance and operational rigor.',
      },
      icon: 'CheckSquare',
    },
    {
      title: {
        fr: 'Créativité & Rigueur',
        en: 'Creativity & Rigor',
      },
      description: {
        fr: 'Sens du détail UI/UX, sens esthétique et gestion optimisée des priorités.',
        en: 'Attention to UI/UX details, aesthetic sense and optimized priority management.',
      },
      icon: 'Sparkles',
    },
  ],
  stats: {
    projectsCount: projects.length,
    mobileAppsCount: 5,
    technologiesCount: '25+',
    internshipsCount: 2,
  },
};
