import { useState } from 'react';
import { ArrowRight, Building2, Compass, HardHat, Layers } from 'lucide-react';
import type { LocaleDictionary } from '../data/translations';
import { BlueprintCrosshairs, EyebrowTag, SplitButton } from './AvelonPrimitives';

interface ServicesShowcaseProps {
  t: LocaleDictionary;
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS = [HardHat, Building2, Compass, Layers];

export function ServicesShowcase({ t, onSelectService }: ServicesShowcaseProps) {
  const [activeCard, setActiveCard] = useState<number>(3);
  const [hoveredRow, setHoveredRow] = useState<number>(1);

  return (
    <section id="services">
      {/* PART A: Avelon Concept 01 Dark Navy Services Band */}
      <div className="relative bg-[#081826] text-white blueprint-grid-dark py-16 sm:py-24 border-b border-white/10">
        <BlueprintCrosshairs dark />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <EyebrowTag text={t.servicesDark.eyebrow} light />
              <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl lg:text-[46px] leading-[1.02] tracking-[-0.02em]">
                {t.servicesDark.headline}
              </h2>
            </div>

            <div>
              <SplitButton label={t.servicesDark.allBtn} variant="light" href="#calculator" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {t.servicesDark.cards.map((card, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              const isHighlighted = activeCard === idx;

              return (
                <article
                  key={card.id}
                  onMouseEnter={() => setActiveCard(idx)}
                  onClick={() => setActiveCard(idx)}
                  className={`border transition-all duration-300 p-7 flex flex-col justify-between min-h-[340px] cursor-pointer ${
                    isHighlighted
                      ? 'bg-[#FF550D] border-[#FF550D] text-white shadow-2xl'
                      : 'bg-[#0C2133]/85 border-white/12 text-white hover:border-white/30'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className={`font-mono-tech text-xs font-semibold tracking-widest ${
                          isHighlighted ? 'text-white/90' : 'text-[#FF550D]'
                        }`}
                      >
                        // {card.num}
                      </span>
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider opacity-80">
                        {card.metricValue}
                      </span>
                    </div>

                    <h3 className="font-display font-bold uppercase text-xl tracking-[-0.01em] mb-3">
                      {card.title}
                    </h3>

                    <p
                      className={`text-sm leading-relaxed mb-5 ${
                        isHighlighted ? 'text-white/92' : 'text-white/70'
                      }`}
                    >
                      {card.shortDesc}
                    </p>

                    <ul className="space-y-1.5 border-t pt-4 border-white/15">
                      {card.scope.map((point) => (
                        <li
                          key={point}
                          className={`text-xs flex items-start gap-2 ${
                            isHighlighted ? 'text-white/95' : 'text-white/75'
                          }`}
                        >
                          <span className={isHighlighted ? 'text-white' : 'text-[#FF550D]'}>■</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-6 mt-4">
                    <div
                      className={`w-12 h-12 flex items-center justify-center border transition-colors ${
                        isHighlighted
                          ? 'bg-[#081826] border-[#081826] text-white'
                          : 'bg-[#FF550D] border-[#FF550D] text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectService(card.title);
                      }}
                      className={`inline-flex items-center gap-2 text-[11px] font-display font-bold uppercase tracking-wider cursor-pointer ${
                        isHighlighted
                          ? 'text-white hover:underline'
                          : 'text-white/75 hover:text-[#FF550D]'
                      }`}
                    >
                      <span>{card.metricLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* PART B: Avelon Concept 03 Interactive Numbered Contracting Matrix (Full-Bleed Photo Reveal) */}
      <div className="bg-white py-16 sm:py-24 border-b border-[#E4E7EB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <EyebrowTag text={t.servicesMatrix.eyebrow} />
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl lg:text-[42px] leading-[1.04] tracking-[-0.02em] text-[#0A0D12]">
              {t.servicesMatrix.headline}
            </h2>
          </div>

          <div className="space-y-3">
            {t.servicesMatrix.rows.map((row, idx) => {
              const isActive = hoveredRow === idx;
              return (
                <div
                  key={row.num}
                  onMouseEnter={() => setHoveredRow(idx)}
                  onClick={() => onSelectService(row.title)}
                  className={`group relative overflow-hidden border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-[#081826] bg-[#081826] text-white'
                      : 'border-[#E4E7EB] bg-[#F4F5F6] text-[#0A0D12] hover:border-[#081826]'
                  }`}
                >
                  {/* Full-bleed background photo revealed when row is active */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <img
                      src={row.image}
                      alt={row.title}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#06121D]/92 via-[#081826]/78 to-[#06121D]/85" />
                  </div>

                  <div className="relative z-10 px-6 sm:px-9 py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                    <div className="lg:col-span-5 flex items-center gap-5 sm:gap-7">
                      <span
                        className={`font-mono-tech text-base font-bold ${
                          isActive ? 'text-[#FF550D]' : 'text-[#FF550D]'
                        }`}
                      >
                        {row.num}
                      </span>
                      <div>
                        <span
                          className={`block font-mono-tech text-[10px] uppercase tracking-widest mb-1 ${
                            isActive ? 'text-white/65' : 'text-[#5A626B]'
                          }`}
                        >
                          {row.tag}
                        </span>
                        <h3 className="font-display font-bold uppercase text-lg sm:text-xl tracking-[-0.01em]">
                          {row.title}
                        </h3>
                      </div>
                    </div>

                    <p
                      className={`lg:col-span-5 text-sm leading-relaxed ${
                        isActive ? 'text-white/85' : 'text-[#5A626B]'
                      }`}
                    >
                      {row.desc}
                    </p>

                    <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-4">
                      <span
                        className={`text-[11px] font-display font-bold uppercase tracking-wider ${
                          isActive ? 'text-[#FF550D]' : 'text-[#0A0D12]/70'
                        }`}
                      >
                        {t.servicesMatrix.actionLabel}
                      </span>
                      <span
                        className={`w-10 h-10 flex items-center justify-center border transition-colors ${
                          isActive
                            ? 'bg-[#FF550D] border-[#FF550D] text-white'
                            : 'bg-white border-[#D1D5DB] text-[#0A0D12] group-hover:bg-[#FF550D] group-hover:border-[#FF550D] group-hover:text-white'
                        }`}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
