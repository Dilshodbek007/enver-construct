import { company, dial } from '../data/company';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Globe2, Menu, Phone, X } from 'lucide-react';
import type { Lang } from '../types';
import type { LocaleDictionary } from '../data/translations';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  t: LocaleDictionary;
  onQuickQuote: () => void;
}

const languages = { uz: 'O‘zbekcha', ru: 'Русский', en: 'English' };

export function Header({ lang, onChangeLang, t, onQuickQuote }: HeaderProps) {
  const [menu, setMenu] = useState<'nav' | 'lang' | null>(null);
  const [current, setCurrent] = useState('home');
  const [solid, setSolid] = useState(false);
  const header = useRef<HTMLElement>(null);
  const navLinks = [
    ['home', t.nav.home],
    ['company', t.nav.company],
    ['services', t.nav.services],
    ['projects', t.nav.projects],
    ['calculator', t.nav.calculator],
  ];

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    function update() {
      setSolid(window.scrollY > 35);
      let section = 'home';
      sections.forEach((el) => {
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.32)
          section = el.id;
      });
      setCurrent(section);
    }
    function dismiss(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) setMenu(null);
    }
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenu(null);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('scroll', update);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', key);
    };
  }, []);

  return (
    <header ref={header} className={'masthead' + (solid || menu ? ' solid' : '')}>
      <div className="wrap mast-inner">
        <a href="#home" className="wordmark" onClick={() => setMenu(null)}>
          <img
            src="./images/enver-logo.png"
            alt="Enver Invest Logo"
            className="brand-logo"
          />
          <span>
            ENVER<small>INVEST</small>
          </span>
        </a>
        <nav className={menu === 'nav' ? 'open' : ''}>
          {navLinks.map(([id, label]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={current === id ? 'location' : undefined}
              onClick={() => setMenu(null)}
            >
              {label}
            </a>
          ))}
          <a href={'tel:' + dial} className="mobile-phone">
            <Phone size={16} />
            {company.phone}
          </a>
        </nav>
        <div className="mast-actions">
          <div className="language">
            <button
              aria-expanded={menu === 'lang'}
              aria-label={languages[lang]}
              onClick={() => setMenu(menu === 'lang' ? null : 'lang')}
            >
              <Globe2 size={17} />
              {lang.toUpperCase()}
              <ChevronDown size={14} />
            </button>
            {menu === 'lang' && (
              <div className="languages">
                {(Object.keys(languages) as Lang[]).map((code) => (
                  <button
                    key={code}
                    lang={code}
                    aria-pressed={lang === code}
                    onClick={() => {
                      onChangeLang(code);
                      setMenu(null);
                    }}
                  >
                    {languages[code]}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            className="action primary"
            onClick={() => {
              setMenu(null);
              onQuickQuote();
            }}
          >
            {t.nav.cta}
            <ArrowUpRight size={19} />
          </button>
          <button
            className="menu-toggle"
            aria-expanded={menu === 'nav'}
            aria-label={t.nav.menu}
            onClick={() => setMenu(menu === 'nav' ? null : 'nav')}
          >
            {menu === 'nav' ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
