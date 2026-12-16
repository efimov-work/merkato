'use client';

import { MessageCircle, Phone, Send, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { asset } from '@/lib/asset';
import { CHAT } from '@/lib/chat';
import { answer, topicById } from '@/lib/chatEngine';
import { CONTACTS } from '@/lib/content';

const staticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === '1';

type Msg = { from: 'bot' | 'me'; text: string; request?: boolean };

const T = CHAT.theme;
const SESSION_KEY = 'chat:session';

function session(): string {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = Math.random().toString(36).slice(2, 8);
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return 'anon';
  }
}

function forward(text: string, reply: string, phone: string) {
  fetch(asset('/api/chat'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session: session(), page: location.pathname + location.hash, text, reply, phone }),
    keepalive: true
  }).catch(() => undefined);
}

const fab: CSSProperties = {
  position: 'fixed',
  right: 'max(14px, env(safe-area-inset-right))',
  bottom: 'max(14px, env(safe-area-inset-bottom))',
  zIndex: 45,
  width: 48,
  height: 48,
  borderRadius: '50%',
  border: '1px solid rgba(19, 34, 46, 0.16)',
  background: '#FAF8F4',
  color: '#13222E',
  cursor: 'pointer',
  boxShadow: '0 8px 24px -8px rgba(19, 34, 46, 0.26)',
  display: 'grid',
  placeItems: 'center'
};

const chip: CSSProperties = {
  border: '1px solid rgba(184, 146, 90, 0.55)',
  background: '#FAF8F4',
  color: '#13222E',
  borderRadius: 3,
  padding: '7px 11px',
  fontSize: 13,
  lineHeight: 1.25,
  cursor: 'pointer',
  textAlign: 'left'
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'bot', text: CHAT.greeting }]);
  const [next, setNext] = useState<string[]>(CHAT.start);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, typing]);

  const ask = (text: string, topicId?: string) => {
    const clean = text.trim();
    if (!clean || typing) return;
    const reply = answer(CHAT, clean, topicId);
    setMsgs((m) => [...m, { from: 'me', text: clean }]);
    if (reply.phone) {
      setMsgs((m) => [...m, { from: 'bot', text: 'Для обратного звонка отправьте номер через форму заявки.', request: true }]);
      setNext(reply.next);
      return;
    }
    setNext([]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: 'bot', text: reply.text }]);
      setNext(reply.next);
    }, 500);
    if (!staticExport) forward(clean, reply.text, reply.phone);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
    setInput('');
  };

  const toggle = () => setOpen((o) => !o);

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label={CHAT.title}
          style={{
            position: 'fixed',
            right: 'max(16px, env(safe-area-inset-right))',
            bottom: 'calc(max(16px, env(safe-area-inset-bottom)) + 68px)',
            zIndex: 90,
            width: 'min(380px, calc(100vw - 32px))',
            height: 'min(540px, calc(100svh - 120px))',
            display: 'flex',
            flexDirection: 'column',
            background: T.bg,
            color: T.text,
            border: `1px solid ${T.line}`,
            borderRadius: 6,
            overflow: 'hidden',
            boxShadow: '0 20px 54px -18px rgba(19, 34, 46, .28)',
            fontFamily: 'inherit'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderBottom: `1px solid ${T.line}`, background: T.panel }}>
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#3DBE6B', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 500, fontSize: 15 }}>{CHAT.title}</div>
              <div style={{ fontSize: 12, color: T.muted }}>{CHAT.subtitle}</div>
            </div>
            {CONTACTS.phoneHref && (
              <a
                href={CONTACTS.phoneHref}
                aria-label={`Позвонить ${CONTACTS.phone}`}
                style={{ color: '#9B7844', fontSize: 13, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap', textDecoration: 'none' }}
              >
                <Phone size={14} strokeWidth={1.8} aria-hidden />
                <span>Позвонить</span>
              </a>
            )}
            <button
              type="button"
              onClick={toggle}
              aria-label="Закрыть чат"
              style={{ border: 0, background: 'transparent', color: T.muted, cursor: 'pointer', padding: 6, display: 'grid', placeItems: 'center' }}
            >
              <X size={20} strokeWidth={1.8} aria-hidden />
            </button>
          </div>
          <div ref={list} style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {msgs.map((m, i) => (
              <div
                key={i}
                style={{
                  alignSelf: m.from === 'me' ? 'flex-end' : 'flex-start',
                  maxWidth: '86%',
                  padding: '10px 14px',
                  borderRadius: 12,
                  fontSize: 14,
                  lineHeight: 1.5,
                  whiteSpace: 'pre-line',
                  ...(m.from === 'me' ? { background: T.accent, color: T.accentText, borderBottomRightRadius: 4 } : { background: T.panel, borderBottomLeftRadius: 4 })
                }}
              >
                {m.text}
                {m.request && (
                  <Link href="/contacts" onClick={() => setOpen(false)} style={{ display: 'block', marginTop: 8, color: T.accent, textDecoration: 'underline' }}>
                    Открыть форму заявки
                  </Link>
                )}
              </div>
            ))}
            {typing && <div style={{ alignSelf: 'flex-start', padding: '10px 14px', borderRadius: 12, background: T.panel, color: T.muted, fontSize: 14 }}>печатает…</div>}
            {next.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                {next.map((id) => {
                  const t = topicById(CHAT, id);
                  return t ? (
                    <button type="button" key={id} style={chip} onClick={() => ask(t.label, t.id)}>
                      {t.label}
                    </button>
                  ) : null;
                })}
              </div>
            )}
          </div>
          <form onSubmit={submit} style={{ display: 'flex', gap: 8, padding: 12, borderTop: `1px solid ${T.line}`, background: T.panel }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Напишите вопрос"
              aria-label="Сообщение"
              maxLength={600}
              style={{ flex: 1, minWidth: 0, fontSize: 16, padding: '10px 12px', borderRadius: 8, border: `1px solid ${T.line}`, background: T.bg, color: T.text, outline: 'none' }}
            />
            <button
              type="submit"
              aria-label="Отправить"
              style={{ border: 0, borderRadius: 8, width: 44, height: 44, background: T.accent, color: T.accentText, cursor: 'pointer', display: 'grid', placeItems: 'center' }}
            >
              <Send size={18} strokeWidth={1.8} aria-hidden />
            </button>
          </form>
        </div>
      )}
      <button type="button" style={fab} onClick={toggle} aria-label={open ? 'Закрыть чат' : 'Открыть чат'} aria-expanded={open}>
        {open ? <X size={24} strokeWidth={1.8} aria-hidden /> : <MessageCircle size={24} strokeWidth={1.8} aria-hidden />}
      </button>
    </>
  );
}
