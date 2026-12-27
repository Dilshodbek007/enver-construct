import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Calculator } from 'lucide-react';
import type { LocaleDictionary } from '../data/translations';
import { HeroAiConcierge } from './HeroAiConcierge';
import { drawSite } from './construction';
import './hero.css';

const motionQuery = '(prefers-reduced-motion: reduce)';
const number = (n: number) => String(n).padStart(2, '0');
const targets = [0, 1, 2, 3.15, 4.18, 5];
const lastStep = 5.32;

const STAGE_DETAILS = [
  { spec: 'AR / KR · BIM 360 · SHNK', pct: 20 },
  { spec: 'B25–B30 · W8 · GEOTEXNIKA', pct: 40 },
  { spec: 'MONOLIT · A500C · 9 BALL', pct: 60 },
  { spec: 'VITRAJ · ANODLANGAN FASAD', pct: 80 },
  { spec: 'ISO 9001 · 14001 · 45001 · AAA', pct: 100 },
];

function KineticLine({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <span className="kinetic-line">
      {Array.from(text).map((ch, idx) => (
        <span
          key={idx}
          className={ch === ' ' ? 'kinetic-space' : 'kinetic-char'}
          style={{ '--char-i': offset + idx } as CSSProperties}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  );
}

export function HeroSection({ t }: { t: LocaleDictionary }) {
  const { hero } = t;
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const model = useRef<HTMLCanvasElement>(null);
  const progress = useRef(0);
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    const section = track.current!;
    const panel = stage.current!;
    const motion = window.matchMedia(motionQuery);
    let frameId = 0;
    let previous = -1;

    function update() {
      frameId = 0;
      if (motion.matches) return;
      const distance = Math.max(1, section.offsetHeight - panel.offsetHeight);
      const p = Math.max(
        0,
        Math.min(lastStep, (-section.getBoundingClientRect().top * lastStep) / distance)
      );
      if (previous === p) return;
      previous = p;
      progress.current = p;
      if (model.current) drawSite(model.current, p);
      const intro = Math.min(1, p * 1.8);
      panel.style.setProperty('--fade', String(intro));
      panel.style.setProperty('--progress', String(Math.min(1, p / 5)));
      setActive(
        p < 0.32 ? 0 : p < 1.22 ? 1 : p < 2.08 ? 2 : p < 3.23 ? 3 : p < 4.28 ? 4 : 5
      );
    }

    function schedule() {
      if (!frameId) frameId = requestAnimationFrame(update);
    }

    function resize() {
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
      if (
        motion.matches &&
        e.target instanceof Element &&
        e.target.closest('a[href="#home"]')
      ) {
        setActive(0);
      }
    }

    document.addEventListener('click', home);
    const observer = new ResizeObserver(resize);
    observer.observe(section);
    resize();
    window.addEventListener('scroll', schedule, { passive: true });
    motion.addEventListener('change', resize);

    return () => {
      observer.disconnect();
      document.removeEventListener('click', home);
      window.removeEventListener('scroll', schedule);
      motion.removeEventListener('change', resize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  // The same canvas stays mounted while the chapter text changes.
  const showingModel = active > 0;
  const manualStep = manual ? targets[active] : null;
  useLayoutEffect(() => {
    const canvas = model.current;
    if (!canvas) return;

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      drawSite(canvas, manualStep ?? progress.current);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    return () => observer.disconnect();
  }, [showingModel, manualStep]);

  const goTo = (index: number) => {
    if (index > 5) {
      document.getElementById('company')?.scrollIntoView();
      return;
    }
    if (manual) {
      setActive(index);
      return;
    }
    const el = track.current!;
    const target = targets[index];
    const top = window.scrollY + el.getBoundingClientRect().top;
    window.scrollTo({
      top:
        top +
        ((el.offsetHeight - stage.current!.offsetHeight) * target) / lastStep,
    });
  };

  const current = hero.stages[active - 1];
  const stageVisual = showingModel ? STAGE_DETAILS[active - 1] : null;

  return (
    <section ref={track} id="home" className="story">
      <div className={'scene' + (active ? ' building' : '')} ref={stage}>
        {/* Real Full-Bleed Drone Construction Video (swap public/video/hero.mp4 anytime) */}
        <div className="sky">
          <video
            className="hero-bg-video"
            src="./video/hero.mp4"
            poster="./images/enver-sunset.webp"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>

        <div className="wrap scene-body">
          {!current ? (
            <div className="hero-copy" key="intro">
              <div className="hero-badges">
                <span className="hero-badge-aaa">AAA · SHAFFOF QURILISH</span>
                <span className="hero-badge-iso">ISO 9001 · 14001 · 45001</span>
              </div>

              <div className="kicker">{hero.eyebrow}</div>

              <h1>
                <KineticLine text={hero.titleLine1} offset={0} />
                <br />
                <KineticLine text={hero.titleLine2} offset={hero.titleLine1.length} />
                <span className="kinetic-dot">.</span>
              </h1>

              <p>{hero.subtitle}</p>

              <div className="hero-actions">
                <a href="#projects" className="action primary">
                  {hero.primaryCta}
                  <ArrowUpRight size={21} />
                </a>
                <a href="#calculator" className="action secondary">
                  <Calculator size={18} />
                  {hero.secondaryCta}
                </a>
              </div>

              <HeroAiConcierge
                t={t}
                onJumpToCalculator={() =>
                  document.getElementById('calculator')?.scrollIntoView()
                }
                onJumpToContact={() =>
                  document.getElementById('contact')?.scrollIntoView()
                }
              />
            </div>
          ) : (
            <div className="stage-split">
              <div className="chapter" key={active}>
                <div className="kicker">
                  {hero.process} &nbsp; / &nbsp; {number(active)}
                </div>
                <h2>
                  <KineticLine text={current.title} offset={0} />
                  <span className="kinetic-dot">.</span>
                </h2>
                <p>{current.text}</p>
                <button onClick={() => goTo(active + 1)}>
                  {hero.stages[active]?.label ?? t.nav.company}
                  <ArrowRight size={19} />
                </button>
              </div>

              {stageVisual && (
                <div className="stage-visual">
                  <div className="stage-visual-frame">
                    <canvas ref={model} aria-hidden="true" />
                    <span className="stage-crosshair tl">+</span>
                    <span className="stage-crosshair tr">+</span>
                    <span className="stage-crosshair bl">+</span>
                    <span className="stage-crosshair br">+</span>

                    <div className="stage-hud">
                      <div>
                        <span className="stage-hud-tag">
                          STAGE {number(active)} / 05
                        </span>
                        <div className="stage-hud-spec">{stageVisual.spec}</div>
                      </div>
                      <div className="stage-hud-pct">{stageVisual.pct}%</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="wrap rail">
          <button className="scroll-cue" onClick={() => goTo(active + 1)}>
            <span>
              <ArrowDown size={20} />
            </span>
            {manual ? (hero.stages[active]?.label ?? t.nav.company) : hero.scrollHint}
          </button>

          <div className="milestones" role="group" aria-label={hero.process}>
            {hero.stages.map(({ label }, i) => (
              <button
                key={label}
                aria-current={i + 1 === active ? 'step' : undefined}
                className={i < Math.max(1, active) ? 'reached' : ''}
                aria-label={label}
                onClick={() => goTo(i + 1)}
              >
                <span>{number(i + 1)}</span>
                <b>{label}</b>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
