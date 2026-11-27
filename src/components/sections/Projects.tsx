import React, { useState } from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { projects } from '../../data/projects';
import { profile } from '../../data/profile';
import { Project, ProjectCategory } from '../../types';
import { Localized } from '../../i18n/types';
import { getAssetUrl } from '../../utils/paths';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../common/SectionHeading';
import { ProjectsIntro } from './ProjectsIntro';
import { ProjectCard } from './ProjectCard';
import { Lightbox } from '../common/Lightbox';

const matchesCategory = (category: ProjectCategory | Localized<string>, filterKey: string): boolean => {
  if (filterKey === 'all') return true;
  const str = typeof category === 'string' ? category : `${category.fr} ${category.en}`;
  if (filterKey === 'Mobile') return str.includes('Mobile');
  if (filterKey === 'Web') return str.includes('Web');
  if (filterKey === 'Desktop') return str.includes('Desktop');
  if (filterKey === 'Data & BI') return str.includes('Data & BI') || str.includes('BI');
  return false;
};

export const Projects: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedProjectForLightbox, setSelectedProjectForLightbox] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredProjects = projects.filter(p => matchesCategory(p.category, activeFilter));

  const filterOptions = [
    { id: 'all', label: { fr: 'Tous', en: 'All' } },
    { id: 'Mobile', label: { fr: 'Mobile', en: 'Mobile' } },
    { id: 'Web', label: { fr: 'Web', en: 'Web' } },
    { id: 'Desktop', label: { fr: 'Desktop', en: 'Desktop' } },
    { id: 'Data & BI', label: { fr: 'Data & BI', en: 'Data & BI' } },
  ];

  return (
    <section id="projets" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        emoji="🚀"
        title={t.projects.sectionTitle}
        subtitle={t.projects.sectionSubtitle}
      />

      {/* Bandeau d'introduction de la section Projets avec Avatar 3D */}
      <ProjectsIntro />

      {/* Filtres de catégorie bilingues avec compteur dynamique */}
      <div
        role="group"
        aria-label={t.projects.filterGroupAria}
        className="flex flex-wrap items-center gap-2 mb-8 pb-1"
      >
        {filterOptions.map(item => {
          const count = projects.filter(p => matchesCategory(p.category, item.id)).length;
          const isActive = activeFilter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveFilter(item.id)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 ${
                isActive
                  ? 'bg-denim-500 text-white shadow-sm ring-2 ring-denim-500/20'
                  : 'bg-surface-light dark:bg-surface-dark text-content-secLight dark:text-content-secDark border border-line-light dark:border-line-dark hover:border-denim-400 hover:text-denim-600 dark:hover:text-denim-300 hover:bg-surface-softLight dark:hover:bg-surface-softDark'
              }`}
            >
              <span>{item.label[lang]}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-surface-softLight dark:bg-surface-softDark text-content-secLight dark:text-content-secDark'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grille responsive des projets (3 colonnes desktop, 2 tablette, 1 mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch transition-opacity duration-300">
        {filteredProjects.map(project => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpenLightbox={p => setSelectedProjectForLightbox(p)}
          />
        ))}
      </div>

      {/* Bouton vers tous les dépôts GitHub */}
      <div className="mt-14 flex justify-center">
        <a
          href={profile.socials.repositories}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-line-light dark:border-line-dark bg-surface-light dark:bg-surface-dark text-content-mainLight dark:text-content-mainDark hover:bg-surface-softLight dark:hover:bg-surface-softDark hover:border-denim-400 font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95 shadow-soft"
        >
          <Github className="w-5 h-5 text-denim-600 dark:text-denim-400" />
          <span>{t.projects.viewAllGithub}</span>
          <ExternalLink className="w-4 h-4 text-content-secLight dark:text-content-secDark" />
        </a>
      </div>

      {/* Lightbox pour la capture agrandie */}
      {selectedProjectForLightbox && (
        <Lightbox
          isOpen={true}
          onClose={() => setSelectedProjectForLightbox(null)}
          imageSrc={getAssetUrl(selectedProjectForLightbox.image)}
          imageAlt={t.projects.zoomAria.replace('{title}', selectedProjectForLightbox.title)}
          title={selectedProjectForLightbox.title}
          githubUrl={selectedProjectForLightbox.links[0]?.url || selectedProjectForLightbox.githubUrl || ''}
        />
      )}
    </section>
  );
};
