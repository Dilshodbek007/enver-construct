import { useEffect } from 'react';
import { MapPin, X } from 'lucide-react';
import type { LocaleDictionary } from '../data/translations';
import type { ProjectItem } from '../types';
import { FloorStrataBar, SplitButton } from './AvelonPrimitives';

interface ProjectModalProps {
  project: ProjectItem;
  t: LocaleDictionary;
  onClose: () => void;
  onRequest: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  t,
  onClose,
  onRequest,
}: ProjectModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#06121D]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="bg-white w-full max-w-4xl border border-[#081826] shadow-2xl overflow-auto max-h-[90svh] my-auto animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="bg-[#081826] text-white px-6 py-4 flex items-center justify-between gap-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="bg-[#FF550D] px-2.5 py-1 text-[10px] font-mono-tech font-bold uppercase tracking-wider">
              {t.projects.sample} · {project.code}
            </span>
            <span className="font-mono-tech text-xs text-white/75">
              {project.concreteSpec}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider text-white/80 hover:text-[#FF550D] cursor-pointer"
          >
            <span>{t.projects.modalClose}</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Image & Summary */}
          <div className="md:col-span-5 bg-[#081826] text-white flex flex-col justify-between">
            <div className="relative h-64 md:h-72">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081826] via-transparent to-transparent" />
            </div>

            <div className="p-6 space-y-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs text-white/75 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-[#FF550D]" />
                  <span>{project.location}</span>
                </div>
                <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl tracking-[-0.02em]">
                  {project.title}
                </h3>
              </div>

              <p className="text-sm text-white/78 leading-relaxed">{project.summary}</p>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10 text-xs">
                <div>
                  <span className="block font-mono-tech text-[10px] text-white/55 uppercase">
                    {t.projects.areaLabel}
                  </span>
                  <span className="font-display font-bold text-base">{project.area}</span>
                </div>
                <div>
                  <span className="block font-mono-tech text-[10px] text-white/55 uppercase">
                    {t.projects.handoverLabel}
                  </span>
                  <span className="font-display font-bold text-base text-[#FF550D]">
                    {project.year}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Engineering Specs & Stage Progress */}
          <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
            <FloorStrataBar
              built={project.floorsBuilt}
              total={project.floorsTotal}
              label={t.projects.floorsLabel}
            />

            <div>
              <h4 className="font-mono-tech text-[11px] uppercase tracking-widest text-[#FF550D] mb-3">
                {t.projects.modalStages}
              </h4>
              <div className="space-y-3">
                {project.stages.map((stage) => (
                  <div key={stage.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#0A0D12]">{stage.name}</span>
                      <span className="font-mono-tech font-semibold text-[#081826]">
                        {stage.pct}%
                      </span>
                    </div>
                    <div className="h-2 bg-[#E4E7EB] w-full">
                      <div
                        className="h-full bg-[#081826]"
                        style={{
                          width: `${stage.pct}%`,
                          backgroundColor: stage.pct === 100 ? '#0D9488' : '#FF550D',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono-tech text-[11px] uppercase tracking-widest text-[#FF550D] mb-3">
                {t.projects.modalSpecs}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="bg-[#F4F5F6] border border-[#E4E7EB] p-3"
                  >
                    <span className="block font-mono-tech text-[10px] uppercase text-[#5A626B] mb-1">
                      {spec.label}
                    </span>
                    <span className="text-xs font-semibold text-[#0A0D12] leading-snug block">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E7EB]">
              <SplitButton
                label={t.projects.modalCta}
                variant="orange"
                onClick={() => onRequest(project)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
