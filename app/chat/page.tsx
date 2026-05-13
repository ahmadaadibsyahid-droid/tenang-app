'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import Nav from '@/components/Nav';
import CrisisModal from '@/components/CrisisModal';

interface Msg {
  role: 'user' | 'assistant';
  content: string;
  kind?: 'normal' | 'crisis' | 'system';
  streaming?: boolean;
}

const INITIAL: Msg[] = [
  { role: 'assistant', content: 'Hai. Saya perasan awak buka app ni malam ni. 🌙' },
  { role: 'assistant', content: 'Tak payah jawab apa-apa kalau tak ready. Saya ada je.' },
  { role: 'assistant', content: 'Tapi kalau nak cerita... saya dengar. Tak akan judge.' },
];

const QUICK_REPLIES = [
  { text: 'Saya rasa sunyi sangat malam ni', emoji: '🌙' },
  { text: 'Saya tak boleh tidur, banyak fikir', emoji: '💭' },
  { text: 'Saya rasa macam takde orang faham saya', emoji: '😔' },
  { text: 'Saya penat sangat lately', emoji: '😮‍💨' },
  { text: 'Boleh ajar saya bernafas sikit?', emoji: '🌬️' },
  { text: 'Saya rasa macam burden untuk orang lain', emoji: '🤍' },
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>(INITIAL);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [crisisOpen, setCrisisOpen] = useState(false);
  const [breathing, setBreathing] = useState(false);
  const [time, setTime] = useState('');
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const update = () => {
      const d = new Date();
      const h = d.getHours();
      const m = String(d.getMinutes()).padStart(2, '0');
      const ampm = h < 12 ? 'AM' : 'PM';
      const h12 = h % 12 || 12;
      setTime(`${String(h12).padStart(2, '0')}:${m} ${ampm}`);
    };
    update();
    const t = setInterval(update, 30000);
    return () => clearInterval(t);
  }, []);

  const scrollToBottom = useCallback((smooth = true) => {
    const el = bodyRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: smooth ? 'smooth' : 'instant' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading, scrollToBottom]);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const handle = () => {
      const near = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
      setShowScrollBtn(!near);
    };
    el.addEventListener('scroll', handle);
    return () => el.removeEventListener('scroll', handle);
  }, []);

  async function send(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;

    const newMsgs: Msg[] = [...messages, { role: 'user', content: msg }];
    setMessages(newMsgs);
    setInput('');
    setShowQuickReplies(false);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMsgs.map(({ role, content }) => ({ role, content })),
        }),
      });

      const contentType = res.headers.get('content-type') || '';

      if (contentType.includes('application/json')) {
        const data = await res.json();
        if (data.error) {
          setMessages((m) => [
            ...m,
            { role: 'assistant', content: `⚠️ ${data.error}`, kind: 'system' },
          ]);
        } else if (data.type === 'crisis') {
          setLoading(false);
          for (let i = 0; i < data.replies.length; i++) {
            await new Promise((r) => setTimeout(r, i === 0 ? 400 : 1000));
            setMessages((m) => [
              ...m,
              { role: 'assistant', content: data.replies[i], kind: 'crisis' },
            ]);
          }
          setTimeout(() => setCrisisOpen(true), 1500);
          return;
        }
      } else {
        // Streaming response
        const tenangType = res.headers.get('x-tenang-type') || 'normal';
        const reader = res.body!.getReader();
        const decoder = new TextDecoder();
        let accumulated = '';

        setLoading(false);
        setMessages((m) => [
          ...m,
          { role: 'assistant', content: '', streaming: true },
        ]);

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          accumulated += decoder.decode(value, { stream: true });
          setMessages((m) => {
            const updated = [...m];
            updated[updated.length - 1] = {
              role: 'assistant',
              content: accumulated,
              streaming: true,
            };
            return updated;
          });
        }

        setMessages((m) => {
          const updated = [...m];
          updated[updated.length - 1] = {
            role: 'assistant',
            content: accumulated || 'Saya ada. Cerita lagi ya.',
            streaming: false,
          };
          return updated;
        });

        if (tenangType === 'caution') {
          setTimeout(() => {
            setMessages((m) => [
              ...m,
              {
                role: 'assistant',
                content:
                  '💛 Kalau bila-bila awak nak cakap dengan manusia sebenar, tekan butang merah kat atas tu. Saya tak ke mana.',
              },
            ]);
          }, 700);
        }
        return;
      }
    } catch (e: unknown) {
      const errMsg = e instanceof Error ? e.message : 'Unknown error';
      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          content: `⚠️ Tak boleh connect: ${errMsg}`,
          kind: 'system',
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function toggleVoice() {
    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) {
      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          content: 'Browser awak tak support voice input. Cuba Chrome atau Edge ya.',
          kind: 'system',
        },
      ]);
      return;
    }
    const recognition = new SR();
    recognition.lang = 'ms-MY';
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (e: any) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const transcript = Array.from(e.results as any[])
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((r: any) => r[0].transcript)
        .join('');
      setInput(transcript);
    };
    recognitionRef.current = recognition;
    recognition.start();
  }

  function grounding() {
    setMessages((m) => [
      ...m,
      {
        role: 'assistant',
        content:
          'Cuba 5-4-3-2-1 dengan saya sekarang 🌿\n\nSebut dalam hati:\n• 5 benda yang awak nampak sekarang\n• 4 benda yang awak boleh sentuh\n• 3 bunyi yang awak dengar\n• 2 benda yang awak boleh bau\n• 1 rasa dalam mulut awak\n\nTak payah cepat. Saya tunggu.',
      },
    ]);
  }

  return (
    <main className="min-h-screen pt-16 relative z-10">
      <Nav />

      <div className="max-w-2xl mx-auto px-3 sm:px-6 py-6">
        <div className="glass border border-gold/20 rounded-3xl overflow-hidden shadow-[0_8px_80px_rgba(0,0,0,0.5)]">

          {/* HEADER */}
          <div className="px-5 py-4 bg-navy-soft/60 border-b border-gold/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold to-warm flex items-center justify-center text-xl shadow-[0_0_24px_rgba(232,197,116,0.35)]">
                  🌙
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-leaf border-2 border-navy-deep" />
              </div>
              <div>
                <div className="font-semibold text-cream text-sm">Tenang</div>
                <div className="text-xs text-leaf flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-leaf animate-pulse-soft" />
                  Tengah dengar awak
                </div>
              </div>
            </div>
            <div className="bg-indigo/10 text-indigo px-3 py-1 rounded-full text-xs font-medium border border-indigo/20">
              {time}
            </div>
          </div>

          {/* BODY */}
          <div
            ref={bodyRef}
            className="relative px-4 sm:px-6 py-6 min-h-[420px] max-h-[58vh] overflow-y-auto flex flex-col gap-3"
          >
            {messages.map((m, i) => (
              <Bubble key={i} msg={m} />
            ))}

            {/* Quick reply chips — shown only before first user message */}
            {showQuickReplies && !loading && (
              <div className="flex flex-wrap gap-2 mt-2 animate-fade-up">
                {QUICK_REPLIES.map(({ text, emoji }) => (
                  <button
                    key={text}
                    onClick={() => send(text)}
                    className="text-xs flex items-center gap-1.5 px-3 py-2 rounded-full glass border border-gold/20 text-muted hover:text-cream hover:border-gold/50 transition"
                  >
                    <span>{emoji}</span>
                    <span>{text}</span>
                  </button>
                ))}
              </div>
            )}

            {loading && <Typing />}

            {/* Scroll to bottom button */}
            {showScrollBtn && (
              <button
                onClick={() => scrollToBottom()}
                className="sticky bottom-2 self-center w-8 h-8 rounded-full bg-gold/90 text-navy-deep flex items-center justify-center shadow-lg hover:scale-110 transition text-sm font-bold"
              >
                ↓
              </button>
            )}
          </div>

          {/* TOOLBAR */}
          <div className="px-5 py-2.5 bg-navy-soft/40 border-t border-gold/5 flex gap-2 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setBreathing(true)}
              className="text-xs whitespace-nowrap px-3 py-1.5 rounded-full bg-gold/10 text-gold hover:bg-gold/20 transition border border-gold/20"
            >
              🫁 Nafas 4-7-8
            </button>
            <button
              onClick={grounding}
              className="text-xs whitespace-nowrap px-3 py-1.5 rounded-full bg-leaf/10 text-leaf hover:bg-leaf/20 transition border border-leaf/20"
            >
              🌿 5-4-3-2-1
            </button>
            <button
              onClick={() => setCrisisOpen(true)}
              className="text-xs whitespace-nowrap px-3 py-1.5 rounded-full bg-red-500/10 text-red-300 hover:bg-red-500/20 transition border border-red-400/30"
            >
              💛 Manusia Sebenar
            </button>
          </div>

          {/* INPUT */}
          <div className="px-4 py-4 bg-navy-soft/60 border-t border-gold/10 flex gap-2 items-end">
            <div className="flex-1 relative">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && send()}
                placeholder="Tulis apa yang awak rasa..."
                className="w-full bg-navy-soft/80 border border-gold/12 focus:border-gold/50 text-cream px-4 py-3 pr-12 rounded-2xl text-sm outline-none placeholder:text-faded transition"
                disabled={loading}
              />
              {/* Voice button inside input */}
              <button
                onClick={toggleVoice}
                title="Voice input"
                className={`absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center transition ${
                  isListening
                    ? 'bg-red-500/30 text-red-300 animate-pulse-soft'
                    : 'bg-white/5 text-faded hover:text-cream hover:bg-white/10'
                }`}
              >
                🎙️
              </button>
            </div>
            <button
              onClick={() => send()}
              disabled={loading || !input.trim()}
              className="w-11 h-11 rounded-2xl bg-gradient-to-br from-gold to-gold-soft text-navy-deep font-bold hover:scale-105 transition disabled:opacity-30 disabled:hover:scale-100 shadow-[0_0_20px_rgba(232,197,116,0.2)] flex items-center justify-center text-lg"
              aria-label="Send"
            >
              →
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-faded mt-4 italic">
          Tenang bukan ganti therapist. Kalau krisis, tekan butang merah atas.
        </p>
      </div>

      <CrisisModal open={crisisOpen} onClose={() => setCrisisOpen(false)} />
      {breathing && <Breathing onClose={() => setBreathing(false)} />}
    </main>
  );
}

function Bubble({ msg }: { msg: Msg }) {
  const isUser = msg.role === 'user';
  const isCrisis = msg.kind === 'crisis';
  const isSystem = msg.kind === 'system';

  if (isUser) {
    return (
      <div className="self-end max-w-[82%] px-4 py-2.5 rounded-2xl rounded-br-sm text-sm leading-relaxed bg-gradient-to-br from-gold-bright to-gold text-navy-deep font-medium animate-slide-in-right shadow-[0_4px_20px_rgba(232,197,116,0.2)]">
        {msg.content}
      </div>
    );
  }

  if (isCrisis) {
    return (
      <div className="self-start max-w-[88%] px-4 py-2.5 rounded-2xl rounded-bl-sm text-sm leading-relaxed bg-red-500/10 border border-red-400/30 text-cream animate-slide-in-left whitespace-pre-line">
        {msg.content}
      </div>
    );
  }

  if (isSystem) {
    return (
      <div className="self-center max-w-[88%] px-4 py-2 rounded-xl text-xs italic bg-yellow-500/8 border border-yellow-500/20 text-yellow-200 animate-fade-up">
        {msg.content}
      </div>
    );
  }

  return (
    <div
      className={`self-start max-w-[88%] px-4 py-2.5 rounded-2xl rounded-bl-sm text-sm leading-relaxed glass border border-white/5 text-cream animate-slide-in-left whitespace-pre-line ${
        msg.streaming ? 'typing-cursor' : ''
      }`}
    >
      {msg.content}
    </div>
  );
}

function Typing() {
  return (
    <div className="self-start glass border border-white/5 px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1.5 animate-fade-in">
      <span className="w-1.5 h-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: '0ms' }} />
      <span className="w-1.5 h-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: '160ms' }} />
      <span className="w-1.5 h-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: '320ms' }} />
    </div>
  );
}

function Breathing({ onClose }: { onClose: () => void }) {
  const phases = [
    { label: 'Tarik nafas...', sub: '4 saat · Perlahan', dur: 4000, scale: 1.55, color: 'rgba(232,197,116,0.18)', border: 'rgba(232,197,116,0.6)' },
    { label: 'Tahan...', sub: '7 saat · Jangan rush', dur: 7000, scale: 1.55, color: 'rgba(124,158,255,0.15)', border: 'rgba(124,158,255,0.6)' },
    { label: 'Hembus...', sub: '8 saat · Lepas semua', dur: 8000, scale: 1, color: 'rgba(143,188,143,0.15)', border: 'rgba(143,188,143,0.6)' },
  ];
  const [idx, setIdx] = useState(0);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => {
      const next = (idx + 1) % phases.length;
      if (next === 0) setCycles((c) => c + 1);
      setIdx(next);
    }, phases[idx].dur);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  const p = phases[idx];

  return (
    <div
      className="fixed inset-0 z-[200] bg-navy-deep/96 backdrop-blur-2xl flex flex-col items-center justify-center px-6"
      style={{ touchAction: 'none' }}
    >
      {/* Stars hint in background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb w-96 h-96 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ background: p.color, filter: 'blur(100px)', transition: `background ${p.dur}ms ease-in-out` }} />
      </div>

      <div className="relative flex items-center justify-center mb-10">
        {/* Ripple rings */}
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${210 + i * 55}px`,
              height: `${210 + i * 55}px`,
              border: `1px solid ${p.border}`,
              opacity: 0.15 / i,
              animation: `ripple ${1.8 + i * 0.5}s ease-out ${i * 0.35}s infinite`,
            }}
          />
        ))}

        {/* Main circle */}
        <div
          style={{
            transform: `scale(${p.scale})`,
            transition: `transform ${p.dur}ms ease-in-out, background ${p.dur}ms ease-in-out, border-color ${p.dur}ms ease-in-out`,
            width: '200px',
            height: '200px',
            border: `2px solid ${p.border}`,
            boxShadow: `0 0 60px ${p.color}`,
          }}
          className="rounded-full flex flex-col items-center justify-center gap-2"
          role="img"
          aria-label={p.label}
        >
          <span className="text-cream font-semibold text-base text-center px-6 leading-snug">
            {p.label}
          </span>
        </div>
      </div>

      <p className="text-muted text-sm mb-2">{p.sub}</p>

      {cycles > 0 && (
        <p className="text-gold-soft text-xs mb-4 animate-fade-in">
          Kitaran {cycles} selesai · Bagus! 💛
        </p>
      )}

      {/* Phase dots */}
      <div className="flex gap-2 mb-8">
        {phases.map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full transition-all duration-500"
            style={{ background: i === idx ? p.border : 'rgba(255,255,255,0.15)' }}
          />
        ))}
      </div>

      <button
        onClick={onClose}
        className="px-7 py-3 glass border border-gold/30 text-cream rounded-full hover:border-gold/60 transition text-sm"
      >
        Selesai · Saya rasa lebih tenang
      </button>
    </div>
  );
}
