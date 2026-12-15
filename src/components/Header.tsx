import { useState } from 'react';
import { Clock, MapPin, Menu, Phone, X } from 'lucide-react';
import type { Lang } from '../types';
import type { LocaleDictionary } from '../data/translations';
import { AvelonMark, SplitButton } from './AvelonPrimitives';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  t: LocaleDictionary;
  onQuickQuote: () => void;
}

const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'ru', label: 'RU' },
  { code: 'uz', label: 'UZ' },
  { code: 'en', label: 'EN' },
];

export function Header({ lang, onChangeLang, t, onQuickQuote }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.company, href: '#company' },
    { label: t.nav.calculator, href: '#calculator' },
    { label: t.nav.contacts, href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#081826]/95 backdrop-blur-md border-b border-white/10">
      {/* Top Industrial Utility Bar */}
      <div className="border-b border-white/10 bg-[#06121D] text-white/75 text-[11px]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono-tech">
              <MapPin className="w-3.5 h-3.5 text-[#FF550D]" />
              {t.topbar.region}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono-tech">
              <Clock className="w-3.5 h-3.5 text-[#FF550D]" />
              {t.topbar.hours}
            </span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="tel:+998712004580"
              className="hidden md:inline-flex items-center gap-1.5 font-mono-tech text-white hover:text-[#FF550D] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#FF550D]" />
              +998 71 200 45 80
            </a>

            {/* Trilingual Switcher RU / UZ / EN */}
            <div
              className="inline-flex items-center border border-white/15 bg-[#081826]"
              role="group"
              aria-label="Language switcher"
            >
              {LANGUAGES.map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onChangeLang(item.code)}
                    className={`px-2.5 py-1 text-[10px] font-mono-tech font-semibold tracking-wider transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FF550D] text-white'
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Tier with Avelon Signature Orange Brand Block */}
      <div className="max-w-[1440px] mx-auto flex items-stretch justify-between h-16 sm:h-[72px] pr-4 sm:pr-8">
        <a
          href="#"
          className="bg-[#FF550D] hover:bg-[#E24604] transition-colors px-6 sm:px-9 flex items-center gap-3 text-white shrink-0"
        >
          <AvelonMark className="w-6 h-6" />
          <div className="flex flex-col leading-none">
            <span className="font-display font-extrabold text-lg sm:text-xl tracking-[0.06em]">
              ENVER
            </span>
            <span className="text-[9px] font-mono-tech tracking-[0.2em] uppercase text-white/85">
              CONSTRUCT
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 px-8" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-display font-semibold uppercase tracking-[0.11em] text-white/85 hover:text-[#FF550D] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <SplitButton label={t.nav.cta} variant="orange" onClick={onQuickQuote} />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-white/20 text-white hover:border-[#FF550D] hover:text-[#FF550D] transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#081826] px-6 py-6 space-y-5">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 border-b border-white/10 text-sm font-display font-semibold uppercase tracking-[0.1em] text-white hover:text-[#FF550D]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-3 pt-2">
            <a
              href="tel:+998712004580"
              className="text-sm font-mono-tech text-white/85 flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#FF550D]" />
              +998 71 200 45 80
            </a>
            <SplitButton
              label={t.nav.cta}
              variant="orange"
              onClick={() => {
                setMobileOpen(false);
                onQuickQuote();
              }}
              className="w-full justify-between"
            />
          </div>
        </div>
      )}
    </header>
  );
}
