import { useEffect, useState, type FormEvent } from 'react';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import type { LocaleDictionary } from '../data/translations';

interface HeroAiConciergeProps {
  t: LocaleDictionary;
  onJumpToCalculator: () => void;
  onJumpToContact: () => void;
}

interface ChatMsg {
  role: 'ai' | 'user';
  text: string;
}

export function HeroAiConcierge({
  t,
  onJumpToCalculator,
  onJumpToContact,
}: HeroAiConciergeProps) {
  const { ai } = t.hero;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    { role: 'ai', text: ai.welcome },
  ]);

  useEffect(() => {
    setMessages((prev) =>
      prev.length <= 1 ? [{ role: 'ai', text: ai.welcome }] : prev
    );
  }, [ai.welcome]);

  const answerFor = (query: string): string => {
    const q = query.toLowerCase();
    if (
      q.includes('iso') ||
      q.includes('aaa') ||
      q.includes('reyting') ||
      q.includes('рейтинг') ||
      q.includes('сертиф') ||
      q.includes('sertif') ||
      q.includes('cert') ||
      q.includes('shaffof')
    ) {
      return ai.replies.certs;
    }
    if (
      q.includes('muddat') ||
      q.includes('qancha vaqt') ||
      q.includes('срок') ||
      q.includes('когда') ||
      q.includes('time') ||
      q.includes('long')
    ) {
      return ai.replies.timeline;
    }
    if (
      q.includes('narx') ||
      q.includes('smeta') ||
      q.includes('стои') ||
      q.includes('цена') ||
      q.includes('смет') ||
      q.includes('cost') ||
      q.includes('price') ||
      q.includes('m²')
    ) {
      return ai.replies.cost;
    }
    if (
      q.includes('tel') ||
      q.includes('aloqa') ||
      q.includes('telegram') ||
      q.includes('insta') ||
      q.includes('контакт') ||
      q.includes('связ') ||
      q.includes('contact')
    ) {
      return ai.replies.contact;
    }
    return ai.replies.fallback;
  };

  const ask = (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;
    setOpen(true);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'ai', text: answerFor(trimmed) },
    ]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <div className="hero-ai-box">
      {!open ? (
        <div className="hero-ai-bar">
          <button
            type="button"
            className="hero-ai-trigger"
            onClick={() => setOpen(true)}
          >
            <span className="hero-ai-pulse" />
            <Bot size={16} />
            <strong>{ai.badge}</strong>
            <span className="hero-ai-domain">enverinvest.uz</span>
          </button>

          <div className="hero-ai-chips">
            {ai.prompts.map((p) => (
              <button
                key={p.label}
                type="button"
                className="hero-ai-chip"
                onClick={() => ask(p.query)}
              >
                <Sparkles size={12} />
                {p.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="hero-ai-panel animate-fade-up">
          <div className="hero-ai-panel-head">
            <div className="flex items-center gap-2">
              <span className="hero-ai-pulse" />
              <Bot size={16} className="text-[#ff601c]" />
              <span>{ai.title}</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="hero-ai-close"
              aria-label="Close AI"
            >
              <X size={16} />
            </button>
          </div>

          <div className="hero-ai-messages">
            {messages.slice(-4).map((m, idx) => (
              <div
                key={idx}
                className={`hero-ai-msg ${m.role === 'user' ? 'is-user' : 'is-ai'}`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="hero-ai-chips px-3 pb-2">
            {ai.prompts.map((p) => (
              <button
                key={p.label}
                type="button"
                className="hero-ai-chip"
                onClick={() => ask(p.query)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="hero-ai-form">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={ai.placeholder}
            />
            <button type="submit" aria-label={ai.send}>
              <Send size={15} />
            </button>
          </form>

          <div className="hero-ai-footer">
            <button type="button" onClick={onJumpToCalculator}>
              {ai.ctaCalculator} →
            </button>
            <button type="button" onClick={onJumpToContact}>
              {ai.ctaContact} →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
