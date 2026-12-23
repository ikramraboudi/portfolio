import { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    title: {
      fr: 'Langages de programmation',
      en: 'Programming Languages',
    },
    description: {
      fr: 'Langages compilés, interprétés et typés pour le web, le mobile et les systèmes.',
      en: 'Compiled, interpreted and strongly-typed languages for web, mobile and system engineering.',
    },
    skills: [
      { name: 'HTML5', slug: 'html5' },
      { name: 'CSS3', slug: 'css3' },
      { name: 'JavaScript', slug: 'javascript' },
      { name: 'TypeScript', slug: 'typescript' },
      { name: 'Python', slug: 'python' },
      { name: 'Java', slug: 'java' },
      { name: 'PHP', slug: 'php' },
      { name: 'C', slug: 'c' },
      { name: 'Kotlin', slug: 'kotlin' },
      { name: 'Go', slug: 'go' },
      { name: 'Dart', slug: 'dart' },
    ],
  },
  {
    title: {
      fr: 'Frameworks & Bibliothèques',
      en: 'Frameworks & Libraries',
    },
    description: {
      fr: 'Architectures modernes pour interfaces réactives, applications mobiles et API robustes.',
      en: 'Modern architectures for reactive user interfaces, mobile applications and resilient APIs.',
    },
    skills: [
      { name: 'Flutter', slug: 'flutter' },
      { name: 'Symfony', slug: 'symfony', invertDark: true },
      { name: 'Django REST', slug: 'django', invertDark: true },
      { name: 'React', slug: 'react' },
      { name: 'Next.js', slug: 'nextjs', invertDark: true },
      { name: 'Angular', slug: 'angular' },
      { name: 'Node.js', slug: 'nodejs' },
      { name: 'Express', slug: 'express', invertDark: true },
      { name: 'Apollo GraphQL', slug: 'apollographql', invertDark: true },
      { name: 'Tailwind CSS', slug: 'tailwindcss' },
      { name: 'JavaFX', slug: 'javafx' },
      { name: 'JEE', slug: 'jee' },
      { name: 'WordPress', slug: 'wordpress' },
      { name: 'FastAPI', slug: 'fastapi' },
      { name: 'Jetpack Compose', slug: 'jetpackcompose' },
      { name: 'Hilt', slug: 'hilt' },
      { name: 'Room', slug: 'room' },
      { name: 'Retrofit', slug: 'retrofit' },
      { name: 'CameraX', slug: 'camerax' },
      { name: 'ML Kit', slug: 'mlkit' },
      { name: 'Leaflet', slug: 'leaflet' },
      { name: 'Riverpod', slug: 'riverpod' },
      { name: 'GoRouter', slug: 'gorouter' },
      { name: 'OpenStreetMap', slug: 'openstreetmap' },
    ],
  },
  {
    title: {
      fr: 'Bases de données & Systèmes spatiaux',
      en: 'Databases & Spatial Systems',
    },
    description: {
      fr: 'Modélisation relationnelle, NoSQL, données spatiales et mise en cache haute performance.',
      en: 'Relational, NoSQL, spatial data modeling and high-performance caching.',
    },
    skills: [
      { name: 'PostgreSQL', slug: 'postgresql' },
      { name: 'PostGIS', slug: 'postgis' },
      { name: 'MySQL', slug: 'mysql' },
      { name: 'MongoDB', slug: 'mongodb' },
      { name: 'Oracle', slug: 'oracle' },
      { name: 'SQLite', slug: 'sqlite' },
      { name: 'Redis', slug: 'redis' },
    ],
  },
  {
    title: {
      fr: 'Data, BI & IA',
      en: 'Data, BI & AI',
    },
    description: {
      fr: 'Solutions décisionnelles, modélisation dimensionnelle et algorithmes d’intelligence artificielle.',
      en: 'Business intelligence solutions, dimensional modeling and artificial intelligence algorithms.',
    },
    skills: [
      { name: 'Power BI', slug: 'powerbi' },
      { name: 'DAX', slug: 'dax' },
      { name: 'Business Intelligence', slug: 'bi' },
      { name: 'Machine Learning (Isolation Forest)', slug: 'isolationforest' },
    ],
  },
  {
    title: {
      fr: 'Outils, Méthodologies & Architectures',
      en: 'Tools, Methodologies & Architectures',
    },
    description: {
      fr: 'Conteneurisation, protocoles modernes, architectures découplées et pratiques agiles.',
      en: 'Containerization, modern protocols, decoupled architectures and agile practices.',
    },
    skills: [
      { name: 'Git', slug: 'git' },
      { name: 'GitHub', slug: 'github', invertDark: true },
      { name: 'Vite', slug: 'vite' },
      { name: 'Firebase', slug: 'firebase' },
      { name: 'WebSockets', slug: 'websocket', invertDark: true },
      { name: 'JWT', slug: 'jwt' },
      { name: 'GraphQL', slug: 'graphql' },
      { name: 'Docker', slug: 'docker' },
      { name: 'Adobe Illustrator', slug: 'illustrator' },
      { name: 'Agile/Scrum', slug: 'scrum' },
      { name: 'Clean Architecture', slug: 'cleanarchitecture' },
      { name: 'MVVM', slug: 'mvvm' },
    ],
  },
  {
    title: {
      fr: 'Réseaux & Design UI/UX',
      en: 'Networking & UI/UX Design',
    },
    description: {
      fr: 'Infrastructures réseaux, routage et conception d’expériences centrées utilisateur.',
      en: 'Network infrastructures, routing protocols and human-centered design.',
    },
    skills: [
      { name: 'Cisco Networking', slug: 'cisco' },
      { name: 'UX/UI Design', slug: 'uxui' },
    ],
  },
];
