import { useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import type { LocaleDictionary } from '../data/translations';
import { EyebrowTag, SplitButton } from './AvelonPrimitives';

interface PillarsAndCalculatorProps {
  t: LocaleDictionary;
  onApplyEstimate: (summary: string, typeLabel: string) => void;
}

export function PillarsAndCalculator({
  t,
  onApplyEstimate,
}: PillarsAndCalculatorProps) {
  // Calculator state
  const [selectedTypeId, setSelectedTypeId] = useState<
    'residential' | 'commercial' | 'industrial' | 'fitout'
  >('residential');
  const [selectedClassId, setSelectedClassId] = useState<
    'standard' | 'business' | 'heavy'
  >('business');
  const [areaSqm, setAreaSqm] = useState<number>(6500);

  const calcResult = useMemo(() => {
    const typeCfg =
      t.calculator.types.find((x) => x.id === selectedTypeId) ?? t.calculator.types[0];
    const classCfg =
      t.calculator.classes.find((x) => x.id === selectedClassId) ?? t.calculator.classes[0];

    const months = Math.max(
      3,
      Math.round((typeCfg.baseMonths + (areaSqm / 1000) * typeCfg.monthsPer1k) * classCfg.mult)
    );
    const concreteM3 = Math.round(areaSqm * typeCfg.concreteFactor * classCfg.mult);
    const crews = Math.max(2, Math.ceil(areaSqm / 2400));
    const minBudgetK = Math.round((areaSqm * typeCfg.rateUsdMin * classCfg.mult) / 1000);
    const maxBudgetK = Math.round((areaSqm * typeCfg.rateUsdMax * classCfg.mult) / 1000);

    return {
      typeCfg,
      classCfg,
      months,
      concreteM3,
      crews,
      minBudgetK,
      maxBudgetK,
    };
  }, [areaSqm, selectedClassId, selectedTypeId, t.calculator.classes, t.calculator.types]);

  const handleApply = () => {
    const formattedBudget = `$${calcResult.minBudgetK.toLocaleString('ru-RU')}K – $${calcResult.maxBudgetK.toLocaleString('ru-RU')}K`;
    const summary = `${calcResult.typeCfg.label} (${calcResult.classCfg.label}), ${areaSqm.toLocaleString('ru-RU')} m² | ~${calcResult.months} ${t.calculator.monthsUnit} | ~${calcResult.concreteM3.toLocaleString('ru-RU')} m³ | ${formattedBudget}`;
    onApplyEstimate(summary, calcResult.typeCfg.label);
  };

  return (
    <>
      <section id="calculator" className="bg-white py-16 sm:py-24 border-b border-[#E4E7EB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <EyebrowTag text={t.calculator.eyebrow} />
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl lg:text-[42px] leading-[1.04] tracking-[-0.02em] text-[#0A0D12] mb-3">
              {t.calculator.headline}
            </h2>
            <p className="text-sm sm:text-base text-[#5A626B] leading-relaxed">
              {t.calculator.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#081826]">
            {/* Left Controls Panel */}
            <div className="lg:col-span-7 bg-[#F4F5F6] p-6 sm:p-10 space-y-8">
              {/* Building Type */}
              <div className="space-y-3">
                <label className="block font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0A0D12]">
                  01 / {t.calculator.typeLabel}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {t.calculator.types.map((typeItem) => {
                    const active = typeItem.id === selectedTypeId;
                    return (
                      <button
                        key={typeItem.id}
                        type="button"
                        onClick={() => setSelectedTypeId(typeItem.id)}
                        className={`px-4 py-3.5 text-left border text-xs font-display font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#081826] border-[#081826] text-white'
                            : 'bg-white border-[#D1D5DB] text-[#0A0D12] hover:border-[#FF550D]'
                        }`}
                      >
                        {typeItem.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Structural Class */}
              <div className="space-y-3">
                <label className="block font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0A0D12]">
                  02 / {t.calculator.classLabel}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {t.calculator.classes.map((cls) => {
                    const active = cls.id === selectedClassId;
                    return (
                      <button
                        key={cls.id}
                        type="button"
                        onClick={() => setSelectedClassId(cls.id)}
                        className={`px-4 py-3 border text-xs font-display font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FF550D] border-[#FF550D] text-white'
                            : 'bg-white border-[#D1D5DB] text-[#0A0D12] hover:border-[#081826]'
                        }`}
                      >
                        {cls.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Area Slider */}
              <div className="space-y-4 bg-[#081826] text-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-white/75 flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-[#FF550D]" />
                    03 / {t.calculator.areaLabel}
                  </span>
                  <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#FF550D]">
                    {areaSqm.toLocaleString('ru-RU')} m²
                  </span>
                </div>

                <input
                  type="range"
                  min={500}
                  max={25000}
                  step={500}
                  value={areaSqm}
                  onChange={(e) => setAreaSqm(Number(e.target.value))}
                  className="arch-slider"
                  aria-label={t.calculator.areaLabel}
                />

                <div className="flex justify-between font-mono-tech text-[10px] text-white/55">
                  <span>500 m²</span>
                  <span>12 500 m²</span>
                  <span>25 000 m²</span>
                </div>
              </div>
            </div>

            {/* Right Specification Terminal */}
            <div className="lg:col-span-5 bg-[#081826] text-white p-6 sm:p-10 flex flex-col justify-between blueprint-grid-dark border-t lg:border-t-0 lg:border-l border-white/15">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#FF550D]">
                    {t.calculator.resultTitle}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#0C2133] border border-white/10 p-4">
                    <span className="block font-mono-tech text-[10px] uppercase text-white/60 mb-1">
                      {t.calculator.estDuration}
                    </span>
                    <div className="font-display font-extrabold text-3xl text-white">
                      {calcResult.months}{' '}
                      <span className="text-sm font-mono-tech text-[#FF550D]">
                        {t.calculator.monthsUnit}
                      </span>
                    </div>
                  </div>

                  <div className="bg-[#0C2133] border border-white/10 p-4">
                    <span className="block font-mono-tech text-[10px] uppercase text-white/60 mb-1">
                      {t.calculator.estConcrete}
                    </span>
                    <div className="font-display font-extrabold text-3xl text-white">
                      {calcResult.concreteM3.toLocaleString('ru-RU')}{' '}
                      <span className="text-sm font-mono-tech text-[#FF550D]">m³</span>
                    </div>
                  </div>

                  <div className="bg-[#0C2133] border border-white/10 p-4 col-span-2 flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] uppercase text-white/70">
                      {t.calculator.estCrews}
                    </span>
                    <span className="font-display font-bold text-lg text-white">
                      {calcResult.crews} × {areaSqm > 10000 ? '28' : '18'} {t.calculator.crewsUnit}
                    </span>
                  </div>
                </div>

                <div className="bg-[#FF550D] p-5">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-white/85 mb-1">
                    {t.calculator.estBudget}
                  </span>
                  <div className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                    ${calcResult.minBudgetK.toLocaleString('ru-RU')}K — $
                    {calcResult.maxBudgetK.toLocaleString('ru-RU')}K
                  </div>
                </div>

                <p className="text-xs text-white/65 leading-relaxed">{t.calculator.disclaimer}</p>
              </div>

              <div className="pt-6">
                <SplitButton
                  label={t.calculator.applyBtn}
                  variant="light"
                  onClick={handleApply}
                  className="w-full justify-between"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
