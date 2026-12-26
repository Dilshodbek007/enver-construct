import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUp, Check, Copy, Globe, MessageSquare, Phone, Plus } from 'lucide-react';
import { company, dial } from '../data/company';
import type { LocaleDictionary } from '../data/translations';

interface ContactProps {
  t: LocaleDictionary;
  prefillNote: string;
  prefillType: string;
  onClearPrefill: () => void;
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M21.9 4.6c.3-1.2-.8-2.2-1.9-1.7L2.8 9.6c-1.2.5-1.1 2.2.1 2.6l4.4 1.4 1.7 5.3c.3 1 1.6 1.3 2.3.5l2.5-2.6 4.7 3.4c.9.7 2.2.2 2.4-.9l3-14.7ZM8.6 13.1l9.5-6c.2-.1.4.1.2.3l-7.9 7.1-.3 3.4-1.5-4.8Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TrustFaqTeamContactFooter({
  t,
  prefillNote,
  prefillType,
  onClearPrefill,
}: ContactProps) {
  const { contact, about } = t;
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    if (prefillNote) setNote(prefillNote);
    setDraft('');
    setCopied(false);
  }, [prefillNote]);

  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setDraft([data.get('name'), data.get('phone'), note].filter(Boolean).join('\n'));
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
    } catch {
      document.querySelector<HTMLTextAreaElement>('#message-preview')?.select();
    }
  }

  return (
    <>
      <section id="faq" className="band">
        <div className="wrap duo">
          <div>
            <div className="kicker">FAQ</div>
            <h2>{t.faq.headline}</h2>
          </div>
          <div>
            {t.faq.items.map((item) => (
              <details key={item.id} name="faq">
                <summary>
                  {item.q}
                  <Plus />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="band night">
        <div className="wrap duo">
          <div>
            <div className="kicker">{t.nav.contacts}</div>
            <h2>{contact.headline}</h2>
            <p>{contact.subtitle}</p>

            <a className="contact-phone" href={'tel:' + dial}>
              <Phone />
              {company.phone}
            </a>

            {/* Social Links (Telegram & Instagram) + Domain replacing old Narpay line */}
            <div className="mt-6 space-y-3">
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-white/60">
                {contact.socialsLabel}
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={company.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-white/25 bg-white/5 hover:border-[#ff601c] hover:bg-[#ff601c] text-white text-sm font-medium rounded-[5px] transition-colors"
                >
                  <TelegramIcon />
                  <span>Telegram · {company.telegramHandle}</span>
                </a>
                <a
                  href={company.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-white/25 bg-white/5 hover:border-[#ff601c] hover:bg-[#ff601c] text-white text-sm font-medium rounded-[5px] transition-colors"
                >
                  <InstagramIcon />
                  <span>Instagram · {company.instagramHandle}</span>
                </a>
              </div>
              <div className="pt-2 inline-flex items-center gap-2 font-mono-tech text-xs text-[#f3b562]">
                <Globe size={14} />
                <span>
                  {contact.domainLabel}: {company.domain}
                </span>
              </div>
            </div>
          </div>

          <form
            onSubmit={prepare}
            onChange={() => {
              setDraft('');
              setCopied(false);
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label>
                {contact.formName}
                <input name="name" required autoComplete="name" pattern=".*\S.*" />
              </label>
              <label>
                {contact.formPhone}
                <input
                  type="tel"
                  name="phone"
                  required
                  autoComplete="tel"
                  placeholder="+998 XX XXX XX XX"
                  pattern="(?:[+]998[ ]?)?(?:[0-9][ ]?){9}"
                />
              </label>
            </div>
            {prefillType && (
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  onClearPrefill();
                  setNote('');
                  setDraft('');
                }}
              >
                {prefillType} ×
              </button>
            )}
            <label>
              {contact.formNote}
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={contact.formNotePh}
              />
            </label>
            {!draft ? (
              <button className="action primary">
                {contact.prepare}
                <MessageSquare size={18} />
              </button>
            ) : (
              <div className="animate-fade-up">
                <p>{contact.instructions}</p>
                <textarea
                  id="message-preview"
                  readOnly
                  aria-label={contact.prepare}
                  rows={4}
                  value={draft}
                />
                <div className="flex flex-wrap gap-4 mt-4">
                  <a
                    className="action primary"
                    href={'sms:' + dial + '?body=' + encodeURIComponent(draft)}
                  >
                    {contact.sms}
                    <MessageSquare size={18} />
                  </a>
                  <button type="button" className="action secondary" onClick={copy}>
                    {copied ? contact.copied : contact.copy}
                    {copied ? <Check size={18} /> : <Copy size={18} />}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      <footer className="night">
        <div className="wrap flex flex-wrap items-center justify-between gap-5 py-8">
          <div className="flex items-center gap-3">
            <img
              src="./images/enver-logo.png"
              alt="Enver Invest"
              className="w-9 h-9 rounded-full bg-white p-[1px]"
            />
            <span>
              © {new Date().getFullYear()} {about.name} · {company.domain} · {about.tin}{' '}
              {company.tin}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={company.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              <TelegramIcon />
              <span>Telegram</span>
            </a>
            <a
              href={company.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              <InstagramIcon />
              <span>Instagram</span>
            </a>
            <a href={'tel:' + dial}>{company.phone}</a>
            <a href="#home" className="flex items-center gap-2">
              {t.nav.home}
              <ArrowUp size={18} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
