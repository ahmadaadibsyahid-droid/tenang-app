'use client';
import Link from 'next/link';
import Nav from '@/components/Nav';
import { useEffect, useRef, useState } from 'react';

const FEATURES = [
  {
    href: '/chat',
    icon: '🌙',
    title: 'Mode 3 Pagi',
    desc: 'Bila dunia tidur, Tenang jaga awak. AI yang dengar dan faham, macam kawan baik yang tak pernah penat.',
    color: 'from-indigo/20 to-transparent',
    border: 'border-indigo/20 hover:border-indigo/50',
  },
  {
    href: '/mood',
    icon: '🌱',
    title: 'Taman Hati',
    desc: 'Rekod perasaan awak setiap hari. Tulis jurnal. Tengok pokok hati awak tumbuh perlahan-lahan.',
    color: 'from-leaf/20 to-transparent',
    border: 'border-leaf/20 hover:border-leaf/50',
  },
  {
    href: '/islamic',
    icon: '📿',
    title: 'Allah Sentiasa Ada',
    desc: 'Doa dan ayat Quran yang sepadan dengan apa yang awak rasa — dipilih dengan penuh kasih sayang.',
    color: 'from-gold/20 to-transparent',
    border: 'border-gold/20 hover:border-gold/50',
  },
  {
    href: '/chat',
    icon: '💨',
    title: 'Nafas 4-7-8',
    desc: 'Bila dada sesak dan kepala berat. Tarik 4 saat, tahan 7, hembus 8. Tenang dalam minit.',
    color: 'from-warm/20 to-transparent',
    border: 'border-warm/20 hover:border-warm/50',
  },
  {
    href: '/chat',
    icon: '🎙️',
    title: 'Cakap Atau Taip',
    desc: 'Tak larat nak taip? Cakap je. Voice input faham Bahasa Melayu. Luah dengan cara awak sendiri.',
    color: 'from-rose/20 to-transparent',
    border: 'border-rose/20 hover:border-rose/50',
  },
  {
    href: '/chat',
    icon: '💛',
    title: 'Manusia Sebenar',
    desc: 'Volunteer listener, counsellor, hotline — sentiasa nampak. Awak tak perlu hadapi ini sorang.',
    color: 'from-gold/20 to-transparent',
    border: 'border-gold/20 hover:border-gold/50',
  },
];

const QUOTES = [
  '"Awak tak perlu okay malam ni. Awak cuma perlu ada di sini."',
  '"Menangis bukan tanda lemah. Tu tanda awak masih rasa."',
  '"Satu nafas pada satu masa. Itu dah cukup."',
  '"Esok ada lagi. Dan awak layak tengok esok tu."',
];

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = target / 40;
          const t = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(t);
            } else {
              setCount(Math.floor(start));
            }
          }, 30);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Landing() {
  const [quoteIdx, setQuoteIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setQuoteIdx(i => (i + 1) % QUOTES.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <main className="relative z-10 pt-16 min-h-screen overflow-x-hidden">
      <Nav />

      {/* HERO */}
      <section className="relative min-h-[92vh] flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        {/* Ambient orbs */}
        <div className="orb w-[600px] h-[600px] bg-gold/8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-breathe" style={{ filter: 'blur(120px)' }} />
        <div className="orb w-80 h-80 bg-indigo/10 top-10 right-10 animate-float-slow" style={{ filter: 'blur(90px)' }} />
        <div className="orb w-64 h-64 bg-leaf/8 bottom-20 left-10 animate-float" style={{ filter: 'blur(80px)', animationDelay: '2s' }} />

        <div className="relative z-10 max-w-3xl mx-auto">
          {/* Floating moon orb */}
          <div className="relative w-24 h-24 mx-auto mb-10">
            <div className="absolute inset-0 rounded-full bg-gold/20 animate-ripple" />
            <div className="absolute inset-0 rounded-full bg-gold/15 animate-ripple" style={{ animationDelay: '0.6s' }} />
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold-bright to-gold-soft shadow-[0_0_80px_rgba(232,197,116,0.5)] animate-float flex items-center justify-center text-4xl">
              🌙
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6 bg-gradient-to-br from-cream via-gold-bright to-gold bg-clip-text text-transparent glow-text">
            Awak tak sorang
            <br />
            malam ni.
          </h1>

          <p className="text-base sm:text-lg text-muted mb-2 leading-relaxed max-w-xl mx-auto">
            Pukul 3 pagi. Tak boleh tidur. Air mata jatuh tapi tak tahu kenapa.
          </p>
          <p className="text-base sm:text-lg text-muted mb-8 leading-relaxed max-w-xl mx-auto">
            <span className="text-gold font-medium">Tenang ada untuk awak</span> — bila semua orang dah tidur.
          </p>

          <p className="text-sm text-faded italic mb-10 transition-all duration-700">
            {QUOTES[quoteIdx]}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-10">
            <Link
              href="/chat"
              className="group px-8 py-4 rounded-full font-semibold bg-gradient-to-br from-gold-bright to-gold-soft text-navy-deep shadow-[0_0_40px_rgba(232,197,116,0.3)] hover:shadow-[0_0_60px_rgba(232,197,116,0.5)] hover:-translate-y-1 transition-all duration-300"
            >
              <span className="flex items-center gap-2 justify-center">
                💬 <span>Mula cakap — sekarang</span>
              </span>
            </Link>
            <Link
              href="/mood"
              className="px-8 py-4 rounded-full font-semibold glass border border-gold/30 hover:border-gold/60 hover:-translate-y-1 transition-all duration-300 text-cream"
            >
              🌱 Macam mana hari ni?
            </Link>
          </div>

          {/* Live indicator */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-leaf/10 border border-leaf/25 text-leaf text-sm">
            <span className="w-2 h-2 rounded-full bg-leaf animate-pulse-soft" />
            <span>
              <strong><AnimatedCounter target={47} /></strong> orang online sekarang · semua rasa benda yang sama
            </span>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-faded animate-float-slow">
          <span className="text-xs">scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-faded to-transparent" />
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-cream mb-3">
            Apa yang Tenang ada untuk awak
          </h2>
          <p className="text-muted text-sm">Bukan aplikasi. Kawan. Yang faham.</p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              className={`group block rounded-2xl p-6 glass border ${f.border} hover:-translate-y-2 transition-all duration-300`}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {f.icon}
              </div>
              <h3 className="font-semibold text-cream mb-2">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-4xl mx-auto px-6 py-8">
        <div className="grid grid-cols-3 gap-4">
          {[
            { value: 47, suffix: '+', label: 'Online sekarang' },
            { value: 24, suffix: '/7', label: 'Sentiasa ada' },
            { value: 3, suffix: ', 4AM', label: 'Paling aktif' },
          ].map(({ value, suffix, label }) => (
            <div key={label} className="glass rounded-2xl p-6 text-center border border-gold/10">
              <div className="text-3xl font-bold text-gold mb-1">
                <AnimatedCounter target={value} suffix={suffix} />
              </div>
              <div className="text-xs text-faded">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="max-w-2xl mx-auto px-6 py-16">
        <div className="relative rounded-3xl p-10 sm:p-14 text-center glass border border-gold/20 overflow-hidden">
          <div className="orb w-72 h-72 bg-gold/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ filter: 'blur(60px)' }} />
          <div className="relative z-10">
            <div className="text-5xl mb-6">💛</div>
            <p className="text-lg sm:text-2xl leading-relaxed font-light mb-6 text-cream">
              Tenang dibina sebab{' '}
              <em className="text-gold not-italic font-semibold">satu malam</em>, ada orang dah hampir give up.
              <br />
              <br />
              Dia tak nak app. Dia nak{' '}
              <em className="text-gold not-italic font-semibold">seseorang</em>.
              <br />
              <br />
              Kalau awak baca ni dan awak tu orang tu —{' '}
              <em className="text-gold not-italic font-semibold">tunggu sat, please.</em>
              <br />
              Dunia ni perlukan awak ada di sini esok pagi.
            </p>
            <p className="text-xs text-faded italic mb-8">— Untuk semua yang menangis sorang di tengah malam.</p>
            <Link
              href="/chat"
              className="inline-block px-8 py-3.5 rounded-full bg-gradient-to-br from-gold to-gold-soft text-navy-deep font-semibold hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(232,197,116,0.4)] transition-all duration-300 text-sm"
            >
              💬 Saya nak cakap dengan Tenang
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-12 px-6 text-sm text-faded border-t border-gold/8">
        <p className="italic text-gold-soft mb-3 text-base">
          &quot;Awak tak perlu okay. Awak cuma perlu ada di sini.&quot;
        </p>
        <p className="mb-2">Tenang — dibina dengan hati untuk anak muda Malaysia.</p>
        <p>
          Krisis 24/7:{' '}
          <a href="tel:+60428154161" className="text-gold hover:underline font-semibold">
            04-281 5161
          </a>{' '}
          (Befrienders KL) ·{' '}
          <a href="tel:15999" className="text-gold hover:underline font-semibold">
            15999
          </a>{' '}
          (Talian Kasih)
        </p>
      </footer>
    </main>
  );
}
