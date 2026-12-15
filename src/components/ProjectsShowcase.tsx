import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { LocaleDictionary } from '../data/translations';
import type { ProjectCategory, ProjectItem } from '../types';
import { EyebrowTag, FloorStrataBar } from './AvelonPrimitives';
import { ProjectModal } from './ProjectModal';

interface ProjectsShowcaseProps {
  t: LocaleDictionary;
  onRequestProjectContract: (project: ProjectItem) => void;
}

export function ProjectsShowcase({
  t,
  onRequestProjectContract,
}: ProjectsShowcaseProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filterButtons: { key: ProjectCategory; label: string }[] = [
    { key: 'all', label: t.projects.filters.all },
    { key: 'residential', label: t.projects.filters.residential },
    { key: 'commercial', label: t.projects.filters.commercial },
    { key: 'industrial', label: t.projects.filters.industrial },
  ];

  const items =
    filter === 'all'
      ? t.projects.items
      : t.projects.items.filter((item) => item.category === filter);

  const statusBadgeClass = (tone: ProjectItem['statusTone']) => {
    switch (tone) {
      case 'orange':
        return 'bg-[#FF550D] text-white';
      case 'emerald':
        return 'bg-[#0D9488] text-white';
      case 'navy':
        return 'bg-[#081826] text-white';
      default:
        return 'bg-[#334155] text-white';
    }
  };

  return (
    <section id="projects" className="bg-[#F4F5F6] py-16 sm:py-24 border-b border-[#E4E7EB]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Header + Sharp Filter Tabs */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <EyebrowTag text={t.projects.eyebrow} />
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl lg:text-[44px] leading-[1.02] tracking-[-0.02em] text-[#0A0D12] mb-3">
              {t.projects.headline}
            </h2>
            <p className="text-sm sm:text-base text-[#5A626B] leading-relaxed">
              {t.projects.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap xl:flex-nowrap gap-2 shrink-0" role="tablist" aria-label="Project categories">
            {filterButtons.map((btn) => {
              const active = filter === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setFilter(btn.key)}
                  className={`px-3.5 py-2.5 text-[11px] font-display font-bold uppercase tracking-[0.08em] whitespace-nowrap border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#081826] border-[#081826] text-white'
                      : 'bg-white border-[#D1D5DB] text-[#0A0D12] hover:border-[#FF550D] hover:text-[#FF550D]'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Architectural Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelected(project)}
              className="group bg-white border border-[#E4E7EB] border-b-2 border-b-[#FF550D] flex flex-col justify-between cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                {/* Image Header */}
                <div className="relative h-60 overflow-hidden bg-[#081826]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081826]/70 via-transparent to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 text-[10px] font-mono-tech font-semibold uppercase tracking-wider ${statusBadgeClass(
                        project.statusTone
                      )}`}
                    >
                      {project.status}
                    </span>
                    <span className="bg-[#081826]/85 backdrop-blur-sm text-white px-2.5 py-1 text-[10px] font-mono-tech">
                      {project.code}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/90">
                      <MapPin className="w-3.5 h-3.5 text-[#FF550D]" />
                      {project.location}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-5">
                  <div>
                    <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#FF550D] mb-1">
                      {project.contractType}
                    </div>
                    <h3 className="font-display font-extrabold uppercase text-2xl tracking-[-0.015em] text-[#0A0D12] group-hover:text-[#FF550D] transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  {/* Architectural Floor Strata Progress Bar (inspired by PDF + Swiss design) */}
                  <FloorStrataBar
                    built={project.floorsBuilt}
                    total={project.floorsTotal}
                    label={t.projects.floorsLabel}
                  />

                  <p className="text-xs sm:text-sm text-[#5A626B] leading-relaxed line-clamp-2">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Card Specs Footer */}
              <div className="px-6 py-4 bg-[#F4F5F6]/70 border-t border-[#E4E7EB] flex items-center justify-between gap-4">
                <div className="flex items-center gap-5 text-xs">
                  <div>
                    <span className="block text-[10px] font-mono-tech uppercase text-[#5A626B]">
                      {t.projects.areaLabel}
                    </span>
                    <span className="font-display font-bold text-[#0A0D12]">{project.area}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono-tech uppercase text-[#5A626B]">
                      {t.projects.handoverLabel}
                    </span>
                    <span className="font-display font-bold text-[#0A0D12]">{project.year}</span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-[11px] font-display font-bold uppercase tracking-wider text-[#0A0D12] group-hover:text-[#FF550D]">
                  <span>{t.projects.inspectBtn}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FF550D]" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <ProjectModal
          project={selected}
          t={t}
          onClose={() => setSelected(null)}
          onRequest={(proj) => {
            setSelected(null);
            onRequestProjectContract(proj);
          }}
        />
      )}
    </section>
  );
}
