import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import type { LocaleDictionary } from '../data/translations';

interface ServicesShowcaseProps {
  t: LocaleDictionary;
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesShowcase({ t, onSelectService }: ServicesShowcaseProps) {
  const [active, setActive] = useState(0);
  const { services } = t;
  return (
    <section id="services" className="band night">
      <div className="wrap duo">
        <figure className="portrait">
          {services.rows.map((row,i) => (
            <img src={row.image} key={row.image} loading="lazy" alt="" className={active===i ? 'visible-image' : 'hidden-image'}/>
          ))}
        </figure>
        <div>
          <div className="kicker">{t.nav.services}</div>
          <h2>{services.headline}</h2>
          {services.rows.map((row,i) => (
            <div className="service-row" key={row.image}>
              <button aria-expanded={active===i} onClick={() => setActive(i)}>
                <small>0{i+1}</small>{row.title}{active===i ? <Minus/> : <Plus/>}
              </button>
              {active===i && (
                <div className="animate-fade-up">
                  <p>{row.desc}</p>
                  <button className="text-link" onClick={() => onSelectService(row.title)}>
                    {services.action}<ArrowUpRight size={18}/>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
