import { ArrowDownRight } from 'lucide-react';
import type { LocaleDictionary } from '../data/translations';
import { BlueprintCrosshairs, EyebrowTag, SplitButton } from './AvelonPrimitives';

interface HeroSectionProps {
  t: LocaleDictionary;
  onOpenQuote: () => void;
}

export function HeroSection({ t, onOpenQuote }: HeroSectionProps) {
  return (
    <section className="relative bg-[#081826] text-white overflow-hidden">
      {/* Full-bleed construction photography + structural navy vignette */}
      <div className="absolute inset-0">
        <img
          src="./images/hero-excavator.jpg"
          alt="ENVER construction site with heavy excavator and tower crane"
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06121D]/88 via-[#081826]/52 to-[#081826]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06121D]/90 via-transparent to-[#06121D]/35" />
      </div>

      {/* Signature Avelon blueprint gridlines & CAD crosshairs */}
      <div className="relative blueprint-grid-dark">
        <BlueprintCrosshairs dark />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-14 sm:pt-20 pb-12 sm:pb-16 min-h-[620px] lg:min-h-[700px] flex flex-col justify-between gap-12">
          {/* Top Eyebrow */}
          <div className="max-w-xl animate-fade-up">
            <EyebrowTag text={t.hero.eyebrow} light />
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/65 border-l-2 border-[#FF550D] pl-3">
              {t.hero.coords}
            </p>
          </div>

          {/* Bottom Split: Monumental Left Headline + Floating Solid Orange Stat Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="font-display font-extrabold uppercase tracking-[-0.025em] leading-[0.94] text-4xl sm:text-6xl xl:text-[72px]">
                <span className="block text-white">{t.hero.titleLine1}</span>
                <span className="block text-white">{t.hero.titleLine2}</span>
              </h1>

              <p className="max-w-2xl text-sm sm:text-base text-white/82 leading-relaxed">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <SplitButton label={t.hero.primaryCta} variant="orange" onClick={onOpenQuote} />
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/30 bg-[#081826]/65 backdrop-blur-sm text-[11px] font-display font-bold uppercase tracking-[0.1em] text-white hover:border-[#FF550D] hover:bg-[#FF550D] transition-colors"
                >
                  {t.hero.secondaryCta}
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Avelon Concept 01 Floating Orange Stat Block */}
            <div className="lg:col-span-4 lg:justify-self-end w-full lg:max-w-[360px]">
              <div className="bg-[#FF550D] text-white p-7 sm:p-8 shadow-2xl border border-white/15">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/80">
                    INDEX // 2020–2026
                  </span>
                  <span className="w-2.5 h-2.5 bg-white" />
                </div>

                <div className="font-display font-extrabold text-4xl sm:text-5xl tracking-[-0.03em] leading-none mb-3">
                  {t.hero.statNumber}
                </div>

                <p className="text-xs font-display font-semibold uppercase tracking-[0.06em] text-white/95 leading-snug mb-6">
                  {t.hero.statLabel}
                </p>

                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="w-full flex items-center justify-between border border-white/45 px-4 py-3 text-[11px] font-display font-bold uppercase tracking-[0.1em] hover:bg-white hover:text-[#081826] transition-colors cursor-pointer"
                >
                  <span>{t.nav.cta}</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Rail */}
        <div className="border-t border-white/10 bg-[#06121D]/75 backdrop-blur-sm">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-[0.16em] text-white/60">
            <span>ENVER CONSTRUCT // GENPODRYAD</span>
            <a
              href="#company"
              className="inline-flex items-center gap-2 text-white/80 hover:text-[#FF550D] transition-colors"
            >
              <span>{t.hero.scrollHint}</span>
              <span className="text-[#FF550D]">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
