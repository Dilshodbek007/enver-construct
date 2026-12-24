import type { LocaleDictionary } from '../data/translations';
import { company } from '../data/company';
import { ArrowUpRight } from 'lucide-react';

export function AboutBento({ t }: { t: LocaleDictionary }) {
  const { about } = t;
  const facts = [
    [about.region,about.location],
    [about.director,company.director],
    [about.date,company.registered],
    [about.tin,company.tin],
    [about.code,company.activityCode],
  ];

  return (
    <section id="company" className="band">
      <div className="wrap duo">
        <div>
          <div className="kicker">{t.nav.company}</div>
          <h2>{about.name}</h2>
          <p>{about.description}</p>
          <dl className="company-facts">
            {facts.map(([label,value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <a className="text-link" href="#contact">{t.nav.cta}<ArrowUpRight size={19}/></a>
        </div>
        <figure className="portrait">
          <img src="./images/hero-engineer.jpg" alt="" loading="lazy"/>
        </figure>
      </div>
    </section>
  );
}
