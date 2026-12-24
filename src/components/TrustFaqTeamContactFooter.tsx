import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUp, Check, Copy, MessageSquare, Phone, Plus } from 'lucide-react';
import { company, dial } from '../data/company';
import type { LocaleDictionary } from '../data/translations';

interface ContactProps {
  t: LocaleDictionary;
  prefillNote: string;
  prefillType: string;
  onClearPrefill: () => void;
}

export function TrustFaqTeamContactFooter({ t, prefillNote, prefillType, onClearPrefill }: ContactProps) {
  const { contact, about } = t;
  const [note,setNote] = useState('');
  const [copied,setCopied] = useState(false);
  const [draft,setDraft] = useState('');

  useEffect(() => {
    if (prefillNote) setNote(prefillNote);
    setDraft('');
    setCopied(false);
  },[prefillNote]);

  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setDraft([data.get('name'),data.get('phone'),note].filter(Boolean).join('\n'));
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
          <div><div className="kicker">FAQ</div><h2>{t.faq.headline}</h2></div>
          <div>
            {t.faq.items.map(item => (
              <details key={item.id} name="faq">
                <summary>{item.q}<Plus/></summary><p>{item.a}</p>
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
            <a className="contact-phone" href={'tel:'+dial}><Phone/>{company.phone}</a>
            <p>{about.location}</p>
          </div>
          <form onSubmit={prepare} onChange={() => { setDraft(''); setCopied(false); }}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label>{contact.formName}<input name="name" required autoComplete="name" pattern=".*\S.*"/></label>
              <label>{contact.formPhone}<input type="tel" name="phone" required autoComplete="tel" placeholder="+998 XX XXX XX XX" pattern="(?:[+]998[ ]?)?(?:[0-9][ ]?){9}"/></label>
            </div>
            {prefillType && <button type="button" className="text-link" onClick={() => {
              onClearPrefill(); setNote(''); setDraft('');
            }}>{prefillType} ×</button>}
            <label>{contact.formNote}
              <textarea rows={3} value={note} onChange={e => setNote(e.target.value)} placeholder={contact.formNotePh}/>
            </label>
            {!draft ? (
              <button className="action primary">{contact.prepare}<MessageSquare size={18}/></button>
            ) : (
              <div className="animate-fade-up">
                <p>{contact.instructions}</p>
                <textarea id="message-preview" readOnly aria-label={contact.prepare} rows={4} value={draft}/>
                <div className="flex flex-wrap gap-4 mt-4">
                  <a className="action primary" href={'sms:'+dial+'?body='+encodeURIComponent(draft)}>{contact.sms}<MessageSquare size={18}/></a>
                  <button type="button" className="action secondary" onClick={copy}>{copied ? contact.copied : contact.copy}{copied ? <Check size={18}/> : <Copy size={18}/>}</button>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>
      <footer className="night">
        <div className="wrap flex flex-wrap items-center justify-between gap-5 py-8">
          <span>© {new Date().getFullYear()} {about.name} · {about.tin} {company.tin}</span>
          <a href={'tel:'+dial}>{company.phone}</a>
          <a href="#home" className="flex gap-2">{t.nav.home}<ArrowUp size={18}/></a>
        </div>
      </footer>
    </>
  );
}
