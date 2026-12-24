import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Calculator } from 'lucide-react';
import type { LocaleDictionary } from '../data/translations';
import { drawSite } from './construction';
import './hero.css';

const motionQuery = '(prefers-reduced-motion: reduce)';
const number = (n:number) => String(n).padStart(2, '0');
const targets = [0, 1, 2, 3.15, 4.18, 5];
const lastStep = 5.32;

export function HeroSection({ t }: { t: LocaleDictionary }) {
  const { hero } = t;
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const model = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    const section = track.current!;
    const panel = stage.current!;
    const canvas = model.current!;
    const motion = window.matchMedia(motionQuery);
    let frameId = 0;
    let previous = -1;
    function update() {
      frameId = 0;
      if (motion.matches) return;
      const distance = Math.max(1, section.offsetHeight - panel.offsetHeight);
      const p = Math.max(0, Math.min(lastStep, -section.getBoundingClientRect().top * lastStep / distance));
      if (previous === p) return;
      previous = p;
      const intro = Math.min(1,p*1.8);
      panel.style.setProperty('--fade', String(intro));
      panel.style.setProperty('--progress', String(Math.min(1,p/5)));
      setActive(p < .32 ? 0 : p < 1.22 ? 1 : p < 2.08 ? 2 : p < 3.23 ? 3 : p < 4.28 ? 4 : 5);
      if (p > 0) drawSite(canvas,p);
    }
    function schedule() {
      if (!frameId) frameId = requestAnimationFrame(update);
    }
    function resize() {
      const ratio = Math.min(2,window.devicePixelRatio);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      previous = -1;
      if (motion.matches) {
        setManual(true);
        panel.style.removeProperty('--fade');
        panel.style.removeProperty('--progress');
      } else {
        setManual(false);
        schedule();
      }
    }
    function home(e: MouseEvent) {
      if (motion.matches && e.target instanceof Element && e.target.closest('a[href="#home"]')) setActive(0);
    }
    document.addEventListener('click', home);
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    observer.observe(section);
    resize();
    window.addEventListener('scroll',schedule,{passive:true});
    motion.addEventListener('change',resize);
    return () => {
      observer.disconnect();
      document.removeEventListener('click',home);
      window.removeEventListener('scroll',schedule);
      motion.removeEventListener('change',resize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (!manual || !model.current) return;
    const canvas = model.current;
    const draw = () => drawSite(canvas,targets[active]);
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    draw();
    return () => observer.disconnect();
  },[active,manual]);

  const goTo = (index: number) => {
    if (index > 5) {
      document.getElementById('company')?.scrollIntoView();
      return;
    }
    if (manual) {
      setActive(index);
      return;
    }
    const el=track.current!;
    const target = targets[index];
    const top = window.scrollY + el.getBoundingClientRect().top;
    window.scrollTo({ top: top + (el.offsetHeight-stage.current!.offsetHeight)*target/lastStep });
  };
  const current = hero.stages[active-1];

  return (
    <section ref={track} id="home" className="story">
      <div className={'scene' + (active ? ' building' : '')} ref={stage}>
        <div className="sky">
          <img src="./images/enver-sunset.webp" fetchPriority="high" alt=""/>
        </div>
        <div className="wrap scene-body">
          <canvas ref={model} aria-hidden="true" />
          {!current ? (
            <div className="hero-copy" key="intro">
              <div className="kicker">{hero.eyebrow}</div>
              <h1>{hero.titleLine1}<br/>{hero.titleLine2}<span>.</span></h1>
              <p>{hero.subtitle}</p>
              <div className="hero-actions">
                <a href="#projects" className="action primary">{hero.primaryCta}<ArrowUpRight size={21}/></a>
                <a href="#calculator" className="action secondary"><Calculator size={18}/>{hero.secondaryCta}</a>
              </div>
            </div>
          ) : (
            <div className="chapter" key={active}>
              <div className="kicker">{hero.process} &nbsp; / &nbsp; {number(active)}</div>
              <h2>{current.title}<span>.</span></h2>
              <p>{current.text}</p>
              <button onClick={() => goTo(active+1)}>
                {hero.stages[active]?.label ?? t.nav.company}<ArrowRight size={19}/>
              </button>
            </div>
          )}
        </div>
        <div className="wrap rail">
          <button className="scroll-cue" onClick={() => goTo(active+1)}>
            <span><ArrowDown size={20}/></span>
            {manual ? (hero.stages[active]?.label ?? t.nav.company) : hero.scrollHint}
          </button>
          <div className="milestones" role="group" aria-label={hero.process}>
            {hero.stages.map(({label},i) => (
              <button key={label} aria-current={i+1===active ? 'step' : undefined}
                className={i < Math.max(1, active) ? 'reached' : ''}
                aria-label={label} onClick={() => goTo(i+1)}>
                <span>{number(i+1)}</span><b>{label}</b>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
