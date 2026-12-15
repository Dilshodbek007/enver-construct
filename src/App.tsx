import { useEffect, useState } from 'react';
import { TRANSLATIONS } from './data/translations';
import type { Lang, ProjectItem } from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutBento } from './components/AboutBento';
import { ServicesShowcase } from './components/ServicesShowcase';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { PillarsAndCalculator } from './components/PillarsAndCalculator';
import { TrustFaqTeamContactFooter } from './components/TrustFaqTeamContactFooter';

export function App() {
  const [lang, setLang] = useState<Lang>('ru');
  const [prefillNote, setPrefillNote] = useState('');
  const [prefillType, setPrefillType] = useState('');

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
  }, [lang, t.metaTitle]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setPrefillType(serviceTitle);
    setPrefillNote(`${serviceTitle}`);
    scrollToContact();
  };

  const handleRequestProjectContract = (project: ProjectItem) => {
    setPrefillType(project.title);
    setPrefillNote(
      `${project.title} (${project.code}) — ${project.area}, ${project.contractType}`
    );
    scrollToContact();
  };

  const handleApplyEstimate = (summary: string, typeLabel: string) => {
    setPrefillNote(summary);
    setPrefillType(typeLabel);
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A0D12]">
      <Header
        lang={lang}
        onChangeLang={setLang}
        t={t}
        onQuickQuote={scrollToContact}
      />

      <main className="flex-1">
        <HeroSection t={t} onOpenQuote={scrollToContact} />
        <AboutBento t={t} />
        <ServicesShowcase t={t} onSelectService={handleSelectService} />
        <ProjectsShowcase
          t={t}
          onRequestProjectContract={handleRequestProjectContract}
        />
        <PillarsAndCalculator t={t} onApplyEstimate={handleApplyEstimate} />
        <TrustFaqTeamContactFooter
          t={t}
          prefillNote={prefillNote}
          prefillType={prefillType}
          onClearPrefill={() => {
            setPrefillNote('');
            setPrefillType('');
          }}
        />
      </main>
    </div>
  );
}

export default App;
