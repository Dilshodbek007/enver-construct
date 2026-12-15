import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  FileCheck2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import type { LocaleDictionary } from '../data/translations';
import { AvelonMark, EyebrowTag, SplitButton } from './AvelonPrimitives';

interface TrustFaqTeamContactFooterProps {
  t: LocaleDictionary;
  prefillNote: string;
  prefillType: string;
  onClearPrefill: () => void;
}

const STICKY_ICONS = [Truck, Eye, ClipboardCheck, ShieldCheck];

export function TrustFaqTeamContactFooter({
  t,
  prefillNote,
  prefillType,
  onClearPrefill,
}: TrustFaqTeamContactFooterProps) {
  const [openFaq, setOpenFaq] = useState<string>(t.faq.items[0]?.id ?? 'q1');

  // Form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [inquiryType, setInquiryType] = useState(t.servicesDark.cards[0]?.title ?? '');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillNote) {
      setNote(prefillNote);
      setSubmitted(false);
    }
  }, [prefillNote]);

  useEffect(() => {
    if (prefillType) {
      setInquiryType(prefillType);
    } else if (t.servicesDark.cards[0]?.title) {
      setInquiryType(t.servicesDark.cards[0].title);
    }
  }, [prefillType, t.servicesDark.cards]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 9) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setPhone('+998 ');
    setNote('');
    onClearPrefill();
  };

  return (
    <>
      {/* 1. Avelon Concept 03 Sticky Features Split */}
      <section className="bg-[#F4F5F6] py-16 sm:py-24 border-b border-[#E4E7EB] overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-4">
              <EyebrowTag text={t.featuresSticky.eyebrow} />
              <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl lg:text-[44px] leading-[1.02] tracking-[-0.02em] text-[#0A0D12]">
                {t.featuresSticky.headline}
              </h2>
              <p className="text-sm sm:text-base text-[#5A626B] leading-relaxed max-w-md">
                {t.featuresSticky.subtitle}
              </p>

              <div className="pt-4 hidden lg:block select-none">
                <span className="font-display font-extrabold uppercase text-6xl tracking-tighter text-outline-dark">
                  ENVER 2026
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {t.featuresSticky.items.map((item, idx) => {
                const Icon = STICKY_ICONS[idx % STICKY_ICONS.length];
                return (
                  <div
                    key={item.id}
                    className="bg-white border border-[#E4E7EB] p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-6 hover:border-[#FF550D] transition-colors"
                  >
                    <div className="w-14 h-14 bg-[#FF550D] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="font-display font-bold uppercase text-lg sm:text-xl text-[#0A0D12]">
                          {item.title}
                        </h3>
                        <span className="font-mono-tech text-xs text-[#FF550D] font-semibold">
                          {item.num}
                        </span>
                      </div>
                      <p className="text-sm text-[#5A626B] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Avelon Concept 03 FAQ Accordion + Architectural Cutout */}
      <section id="faq" className="bg-white py-16 sm:py-24 border-b border-[#E4E7EB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 relative h-[340px] sm:h-[440px] border border-[#E4E7EB] overflow-hidden">
              <img
                src="./images/project-park.jpg"
                alt="Minimalist architectural grid facade"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081826]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                <span className="font-mono-tech text-xs uppercase tracking-widest">
                  FAQ // CONTRACT STANDARDS
                </span>
                <span className="bg-[#FF550D] px-2.5 py-1 font-mono-tech text-[10px]">
                  48H BOQ
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EyebrowTag text={t.faq.eyebrow} />
              <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl lg:text-[42px] leading-[1.04] tracking-[-0.02em] text-[#0A0D12] mb-8">
                {t.faq.headline}
              </h2>

              <div className="border-t border-[#E4E7EB]">
                {t.faq.items.map((item) => {
                  const isOpen = openFaq === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`border-b transition-colors ${
                        isOpen ? 'border-[#FF550D]' : 'border-[#E4E7EB]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? '' : item.id)}
                        className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <div className="flex items-center gap-4">
                          <span className="text-[#FF550D] shrink-0">
                            {isOpen ? (
                              <ArrowUp className="w-4 h-4" />
                            ) : (
                              <ArrowDown className="w-4 h-4" />
                            )}
                          </span>
                          <span className="font-display font-bold text-base sm:text-lg text-[#0A0D12] group-hover:text-[#FF550D] transition-colors">
                            {item.q}
                          </span>
                        </div>
                      </button>

                      {isOpen && (
                        <div className="pb-6 pl-8 pr-4 text-sm text-[#5A626B] leading-relaxed animate-fade-up">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Leadership & Engineering Team (Concept 02 Style) */}
      <section className="bg-[#F4F5F6] py-16 sm:py-24 border-b border-[#E4E7EB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-12">
            <EyebrowTag text={t.team.eyebrow} />
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl lg:text-[42px] leading-[1.04] tracking-[-0.02em] text-[#0A0D12]">
              {t.team.headline}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {t.team.members.map((member) => (
              <article
                key={member.id}
                className="bg-white border border-[#E4E7EB] border-b-2 border-b-[#FF550D] grid grid-cols-1 sm:grid-cols-12 overflow-hidden"
              >
                <div className="sm:col-span-5 h-64 sm:h-auto bg-[#081826]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
                  <div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#FF550D] block mb-1">
                      {member.role}
                    </span>
                    <h3 className="font-display font-extrabold uppercase text-2xl text-[#0A0D12] mb-2">
                      {member.name}
                    </h3>
                    <p className="text-sm text-[#5A626B] leading-relaxed">{member.bio}</p>
                  </div>
                  <div className="pt-4 border-t border-[#E4E7EB] font-mono-tech text-xs text-[#081826] font-semibold">
                    {member.exp}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Full-Width Safety Orange CTA Banner */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="bg-[#FF550D] text-white p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
            <div className="lg:col-span-8 space-y-3 relative z-10">
              <h2 className="font-display font-extrabold uppercase text-2xl sm:text-4xl leading-[1.02] tracking-[-0.02em]">
                {t.ctaBanner.headline}
              </h2>
              <p className="text-sm sm:text-base text-white/90 max-w-2xl">
                {t.ctaBanner.subtext}
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end relative z-10">
              <SplitButton label={t.ctaBanner.btn} variant="light" href="#contact" />
            </div>

            {/* Subtle Architectural Wireframe Mark */}
            <AvelonMark className="w-48 h-48 text-white/10 absolute -right-6 -bottom-10 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* 5. Consultation & Tender Form (#contact) */}
      <section id="contact" className="bg-[#081826] text-white py-16 sm:py-24 blueprint-grid-dark border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <EyebrowTag text={t.contact.eyebrow} light />
                <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl lg:text-[42px] leading-[1.04] tracking-[-0.02em] mb-4">
                  {t.contact.headline}
                </h2>
                <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                  {t.contact.subtitle}
                </p>
              </div>

              <div className="space-y-4 border-t border-white/15 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#FF550D] mt-1 shrink-0" />
                  <div>
                    <span className="block font-mono-tech text-[10px] uppercase text-white/55">
                      {t.contact.phoneLabel}
                    </span>
                    <a
                      href="tel:+998712004580"
                      className="font-display font-bold text-lg text-white hover:text-[#FF550D]"
                    >
                      +998 71 200 45 80
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FF550D] mt-1 shrink-0" />
                  <div>
                    <span className="block font-mono-tech text-[10px] uppercase text-white/55">
                      {t.contact.addressLabel}
                    </span>
                    <span className="text-white/90">{t.contact.addressValue}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#FF550D] mt-1 shrink-0" />
                  <div>
                    <span className="block font-mono-tech text-[10px] uppercase text-white/55">
                      {t.contact.emailLabel}
                    </span>
                    <a
                      href="mailto:tender@enverbuild.uz"
                      className="font-mono-tech text-white/90 hover:text-[#FF550D]"
                    >
                      tender@enverbuild.uz
                    </a>
                  </div>
                </div>

                <div className="pt-2 font-mono-tech text-xs text-white/60">
                  {t.contact.hoursLabel}: {t.contact.hoursValue}
                </div>
              </div>
            </div>

            {/* Right Lead Form */}
            <div className="lg:col-span-7 bg-[#0C2133] border border-white/15 p-6 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center space-y-5 animate-fade-up">
                  <div className="w-16 h-16 bg-[#FF550D] text-white mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl">
                    {t.contact.successTitle}
                  </h3>
                  <p className="text-sm text-white/75 max-w-md mx-auto leading-relaxed">
                    {t.contact.successBody}
                  </p>
                  <div className="pt-3">
                    <SplitButton
                      label={t.contact.resetBtn}
                      variant="light"
                      onClick={resetForm}
                    />
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {prefillNote && (
                    <div className="bg-[#FF550D]/15 border border-[#FF550D] px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
                      <span className="inline-flex items-center gap-2 font-mono-tech text-[#FF7E47]">
                        <FileCheck2 className="w-4 h-4" />
                        {t.contact.prefillNote}
                      </span>
                      <button
                        type="button"
                        onClick={onClearPrefill}
                        className="font-mono-tech text-white/70 hover:text-white cursor-pointer"
                      >
                        ×
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-white/75">
                        {t.contact.formName} *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contact.formNamePh}
                        className="w-full bg-[#081826] border border-white/20 px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#FF550D]"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-white/75">
                        {t.contact.formPhone} *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+998 90 123 45 67"
                        className="w-full bg-[#081826] border border-white/20 px-4 py-3.5 text-sm font-mono-tech text-white placeholder:text-white/35 focus:outline-none focus:border-[#FF550D]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-white/75">
                      {t.contact.formType}
                    </label>
                    <select
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="w-full bg-[#081826] border border-white/20 px-4 py-3.5 text-sm text-white focus:outline-none focus:border-[#FF550D]"
                    >
                      {t.servicesDark.cards.map((c) => (
                        <option key={c.id} value={c.title}>
                          {c.title}
                        </option>
                      ))}
                      {t.calculator.types.map((ct) => (
                        <option key={ct.id} value={ct.label}>
                          {ct.label}
                        </option>
                      ))}
                      {t.projects.items.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-white/75">
                      {t.contact.formNote}
                    </label>
                    <textarea
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={t.contact.formNotePh}
                      className="w-full bg-[#081826] border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#FF550D]"
                    />
                  </div>

                  <div className="pt-2">
                    <SplitButton
                      type="submit"
                      label={t.contact.submitBtn}
                      variant="orange"
                      className="w-full sm:w-auto justify-between"
                    />
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Iconic Avelon Floating Orange Footer over Crane Backdrop + Monumental ©2026 Watermark */}
      <footer className="relative bg-[#06121D] text-white pt-16 sm:pt-24 pb-8 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="./images/footer-crane.jpg"
            alt="Tower cranes silhouette backdrop"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#081826]/90 via-[#06121D]/75 to-[#06121D]/95" />
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 relative z-10">
          {/* Signature Centered Floating Orange Card */}
          <div className="bg-[#FF550D] text-white p-8 sm:p-12 lg:p-14 shadow-2xl max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/25">
              <div className="md:col-span-5 space-y-4">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/80 block">
                  {t.footer.touchTitle}
                </span>
                <a
                  href="mailto:tender@enverbuild.uz"
                  className="block font-display font-bold text-xl sm:text-2xl hover:underline"
                >
                  tender@enverbuild.uz
                </a>
                <a
                  href="tel:+998712004580"
                  className="block font-display font-bold text-xl sm:text-2xl underline underline-offset-4"
                >
                  +998 71 200 45 80
                </a>
                <p className="text-xs text-white/85 pt-2">{t.contact.addressValue}</p>
              </div>

              <div className="md:col-span-3 space-y-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/80 block">
                  {t.footer.companyTitle}
                </span>
                <ul className="space-y-2 text-sm font-medium">
                  {t.footer.companyLinks.map((lnk) => (
                    <li key={lnk.href}>
                      <a href={lnk.href} className="hover:underline text-white/95">
                        {lnk.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-4 space-y-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/80 block">
                  {t.footer.servicesTitle}
                </span>
                <ul className="space-y-2 text-sm font-medium text-white/95">
                  {t.footer.serviceLinks.map((srv) => (
                    <li key={srv}>{srv}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 text-center text-xs text-white/85 font-mono-tech">
              {t.footer.copyright}
            </div>
          </div>

          {/* Monumental Full-Width Watermark matching Behance Slide 05 & 07 */}
          <div
            className="mt-8 text-center select-none pointer-events-none overflow-hidden"
            aria-hidden="true"
          >
            <span className="font-display font-extrabold uppercase text-[14vw] sm:text-[12vw] lg:text-[150px] leading-[0.82] tracking-[-0.04em] text-white/15 block whitespace-nowrap">
              {t.footer.watermark}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
