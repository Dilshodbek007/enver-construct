import type { LocaleDictionary } from '../data/translations';
import { EyebrowTag } from './AvelonPrimitives';

interface AboutBentoProps {
  t: LocaleDictionary;
}

const PARTNER_STANDARDS = [
  'ISO 9001:2015',
  'ШНК 2.01.03',
  'AUTODESK BIM 360',
  'SCHÜCO SYSTEMS',
  'KNAUF PRO',
  'LAFARGE B40',
];

export function AboutBento({ t }: AboutBentoProps) {
  return (
    <section id="company" className="bg-white border-b border-[#E4E7EB] overflow-hidden">
      {/* Avelon Monumental Outline Stroke Marquee */}
      <div className="border-b border-[#E4E7EB] py-6 sm:py-8 bg-[#F4F5F6] select-none overflow-hidden">
        <div className="animate-marquee">
          <span className="font-display font-extrabold uppercase text-4xl sm:text-6xl lg:text-[72px] tracking-[-0.02em] leading-none text-outline-orange pr-6">
            {t.marquee.line1}
          </span>
          <span className="font-display font-extrabold uppercase text-4xl sm:text-6xl lg:text-[72px] tracking-[-0.02em] leading-none text-outline-orange pr-6">
            {t.marquee.line1}
          </span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-24">
        {/* Top Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12 sm:mb-16">
          <div className="lg:col-span-6">
            <EyebrowTag text={t.about.eyebrow} />
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl lg:text-[44px] leading-[1.02] tracking-[-0.02em] text-[#0A0D12]">
              {t.about.headline}
            </h2>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1 text-sm text-[#5A626B] leading-relaxed">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>
        </div>

        {/* Avelon Concept 02 Bento Stats Grid: Left Hero Photo + Right 2x2 Stat Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] overflow-hidden border border-[#E4E7EB] group">
            <img
              src="./images/hero-engineer.jpg"
              alt="Structural engineer inspecting rebar on monolithic slab"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081826]/75 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <div className="bg-[#081826]/90 backdrop-blur-sm border border-white/15 px-4 py-3 text-white">
                <span className="block font-mono-tech text-[10px] text-[#FF550D] uppercase tracking-widest mb-1">
                  QA / QC PROTOCOL
                </span>
                <span className="font-display font-bold text-xs sm:text-sm uppercase tracking-wider">
                  B25–B40 · A500C · MSK-64
                </span>
              </div>
              <span className="font-mono-tech text-[11px] bg-[#FF550D] text-white px-2.5 py-1">
                2020–2026
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Stat 1: Deep Structural Navy */}
            <div className="bg-[#081826] text-white p-7 sm:p-8 flex flex-col justify-between min-h-[210px] relative overflow-hidden">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white/70 max-w-[200px]">
                {t.about.stats.lbl1}
              </span>
              <div className="font-display font-extrabold text-5xl sm:text-6xl tracking-[-0.03em] leading-none pt-6">
                {t.about.stats.val1}
              </div>
              <div className="absolute right-4 bottom-4 text-white/10 font-mono-tech text-xs">
                +01
              </div>
            </div>

            {/* Stat 2: Architectural Off-White */}
            <div className="bg-[#F4F5F6] text-[#0A0D12] border border-[#E4E7EB] p-7 sm:p-8 flex flex-col justify-between min-h-[210px] relative">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#5A626B] max-w-[210px]">
                {t.about.stats.lbl2}
              </span>
              <div className="font-display font-extrabold text-5xl sm:text-6xl tracking-[-0.03em] leading-none pt-6">
                {t.about.stats.val2}
              </div>
              <div className="absolute right-4 bottom-4 text-[#0A0D12]/20 font-mono-tech text-xs">
                +02
              </div>
            </div>

            {/* Stat 3: Blazing Safety Orange */}
            <div className="bg-[#FF550D] text-white p-7 sm:p-8 flex flex-col justify-between min-h-[210px] relative">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white/90 max-w-[210px]">
                {t.about.stats.lbl3}
              </span>
              <div className="font-display font-extrabold text-5xl sm:text-6xl tracking-[-0.03em] leading-none pt-6">
                {t.about.stats.val3}
              </div>
              <div className="absolute right-4 bottom-4 text-white/25 font-mono-tech text-xs">
                +03
              </div>
            </div>

            {/* Tile 4: Architectural Detail Photo */}
            <div className="relative min-h-[210px] overflow-hidden border border-[#E4E7EB] group">
              <img
                src="./images/modern-facade.jpg"
                alt="Architectural aluminum and glass facade detail"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#081826]/20 group-hover:bg-transparent transition-colors" />
            </div>
          </div>
        </div>

        {/* Monochrome Standards & Partners Strip */}
        <div className="mt-14 pt-8 border-t border-[#E4E7EB]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <EyebrowTag text={t.about.partnersEyebrow} />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 flex-1 max-w-4xl">
              {PARTNER_STANDARDS.map((item) => (
                <div
                  key={item}
                  className="border border-[#E4E7EB] bg-[#F4F5F6]/70 px-3 py-3 text-center font-mono-tech text-[11px] font-semibold tracking-wider text-[#0A0D12]/75 hover:border-[#FF550D] hover:text-[#0A0D12] transition-colors"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
