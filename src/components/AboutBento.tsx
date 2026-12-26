import { ArrowUpRight, Award, CheckCircle2, ShieldCheck } from 'lucide-react';
import { company } from '../data/company';
import type { LocaleDictionary } from '../data/translations';

export function AboutBento({ t }: { t: LocaleDictionary }) {
  const { about } = t;
  const facts = [
    [about.region, about.location],
    [about.director, company.director],
    [about.date, company.registered],
    [about.tin, company.tin],
    [about.code, company.activityCode],
  ];

  return (
    <section id="company" className="band">
      <div className="wrap duo">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <img
              src="./images/enver-logo.png"
              alt="Enver Invest"
              className="w-16 h-16 rounded-full border border-[#081621]/15 bg-white p-0.5 shadow-sm"
            />
            <div className="kicker">{t.nav.company}</div>
          </div>

          <h2>{about.name}</h2>
          <p>{about.description}</p>
          <dl className="company-facts">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <a className="text-link" href="#contact">
            {t.nav.cta}
            <ArrowUpRight size={19} />
          </a>
        </div>
        <figure className="portrait">
          <img src="./images/hero-engineer.jpg" alt="Enver Invest engineering supervision" loading="lazy" />
        </figure>
      </div>

      {/* Shaffof Qurilish AAA Rating + ISO 9001 / 14001 / 45001 Grid */}
      <div className="wrap mt-14 sm:mt-20">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="kicker">{about.isoTitle}</div>
          <span className="font-mono-tech text-xs text-[#52606b] uppercase tracking-wider">
            {company.domain} · {about.tin} {company.tin}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Shaffof Qurilish AAA Featured Rating Card */}
          <div className="lg:col-span-5 bg-[#081621] text-white p-7 sm:p-8 flex flex-col justify-between border border-[#081621] relative overflow-hidden">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#ff601c]">
                  <ShieldCheck size={15} />
                  {about.ratingBadge.org}
                </span>
                <h3 className="font-display font-bold text-xl sm:text-2xl mt-2 text-white">
                  {about.ratingBadge.title}
                </h3>
              </div>
              <div className="bg-[#ff601c] text-white px-4 py-2 font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-none">
                {about.ratingBadge.code}
              </div>
            </div>

            <p className="text-sm text-[#c1cdd5] leading-relaxed mt-6">
              {about.ratingBadge.desc}
            </p>

            <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between font-mono-tech text-[11px] text-white/75">
              <span>{company.brand}</span>
              <span className="text-[#f3b562]">VERIFIED · {company.domain}</span>
            </div>
          </div>

          {/* ISO 9001, ISO 14001, ISO 45001 Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {about.isoItems.map((iso) => (
              <article
                key={iso.code}
                className="bg-[#f4f5f6] border border-[#162937]/15 border-b-2 border-b-[#ff601c] p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center justify-center w-9 h-9 bg-[#081621] text-[#ff601c]">
                      <Award size={18} />
                    </span>
                    <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest px-2 py-1 bg-white border border-[#162937]/15 text-[#081621]">
                      {iso.year}
                    </span>
                  </div>

                  <div className="font-display font-extrabold text-xl text-[#081621] tracking-tight">
                    {iso.code}
                  </div>
                  <h4 className="font-display font-semibold text-sm text-[#081621] mt-1 mb-2">
                    {iso.title}
                  </h4>
                  <p className="text-xs text-[#52606b] leading-relaxed">
                    {iso.scope}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#162937]/12 flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold text-[#0d9488]">
                  <CheckCircle2 size={14} />
                  <span>{iso.status}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
