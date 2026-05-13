'use client';
import { useState, useMemo } from 'react';
import Nav from '@/components/Nav';
import Link from 'next/link';
import { DUAS, type DuaEntry } from '@/lib/duas';

const FILTERS = ['Semua', 'Kebimbangan', 'Kesunyian', 'Kesedihan', 'Ketakutan', 'Kesukaran'];

export default function IslamicPage() {
  const [open, setOpen] = useState<DuaEntry | null>(null);
  const [filter, setFilter] = useState('Semua');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return DUAS.filter((d) => {
      const matchFilter = filter === 'Semua' || d.category.toLowerCase().includes(filter.toLowerCase());
      const matchSearch =
        !search ||
        d.category.toLowerCase().includes(search.toLowerCase()) ||
        d.meaning_bm.toLowerCase().includes(search.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [filter, search]);

  return (
    <main className="min-h-screen pt-16 relative z-10">
      <Nav />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">

        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-cream mb-2">
            Allah sentiasa ada
          </h1>
          <p className="text-sm text-muted">
            Pilih apa awak rasa — kami ada doa untuk awak.
          </p>
        </div>

        {/* Featured ayat */}
        <div className="glass border border-gold/25 rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden">
          <div className="orb w-64 h-64 bg-gold/6 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ filter: 'blur(60px)' }} />
          <div className="relative z-10">
            <div className="font-arabic text-3xl sm:text-4xl text-gold mb-4 leading-relaxed animate-breathe" dir="rtl">
              إِنَّ مَعَ الْعُسْرِ يُسْرًا
            </div>
            <p className="text-cream italic mb-1 text-base sm:text-lg">
              &quot;Sesungguhnya bersama kesulitan itu ada kemudahan.&quot;
            </p>
            <p className="text-xs text-faded mb-3">— Ash-Sharh: 6</p>
            <p className="text-xs text-gold-soft italic max-w-md mx-auto leading-relaxed">
              Allah sebut &quot;bersama&quot; (ma&apos;a) — bukan &quot;selepas&quot;. Kemudahan tu dah ada di
              sebelah awak sekarang. Cuma belum nampak.
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari doa atau perasaan..."
            className="w-full glass border border-gold/15 focus:border-gold/40 text-cream placeholder:text-faded text-sm px-5 py-3 pl-10 rounded-2xl outline-none transition"
          />
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-faded text-sm">🔍</span>
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition border ${
                filter === f
                  ? 'bg-gold/15 text-gold border-gold/40'
                  : 'glass text-muted border-white/8 hover:text-cream hover:border-white/20'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Dua cards */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 gap-3">
            {filtered.map((d) => (
              <button
                key={d.id}
                onClick={() => setOpen(d)}
                className="group text-left glass border border-gold/12 hover:border-gold/35 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(0,0,0,0.3)]"
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300 inline-block">
                  {d.emoji}
                </div>
                <div className="font-semibold text-cream text-sm mb-1">{d.category}</div>
                <div className="text-xs text-faded mb-3 line-clamp-2 leading-relaxed">{d.meaning_bm}</div>
                <div className="text-xs text-gold/70 flex items-center gap-1 group-hover:text-gold transition-colors">
                  <span>Baca doa</span>
                  <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-faded text-sm">
            Tiada doa yang sepadan. Cuba cari dengan kata lain.
          </div>
        )}

        <div className="text-center pt-2 pb-4">
          <Link
            href="/chat"
            className="inline-block px-6 py-3 rounded-full glass border border-gold/30 text-cream hover:border-gold/60 hover:-translate-y-0.5 transition-all text-sm"
          >
            💬 Atau cerita dengan Tenang
          </Link>
        </div>
      </div>

      {open && <DuaModal dua={open} onClose={() => setOpen(null)} />}
    </main>
  );
}

function DuaModal({ dua, onClose }: { dua: DuaEntry; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-xl flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="glass border border-gold/30 rounded-3xl p-7 max-w-md w-full animate-scale-in max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">{dua.emoji}</div>
          <h3 className="text-xl font-bold text-cream">{dua.category}</h3>
        </div>

        {/* Arabic */}
        <div
          className="font-arabic text-2xl sm:text-3xl text-gold text-right leading-loose mb-5 p-4 bg-gold/5 rounded-2xl border border-gold/10"
          dir="rtl"
        >
          {dua.arabic}
        </div>

        {/* Transliteration */}
        <p className="text-sm text-muted italic mb-4 text-center leading-relaxed">
          &quot;{dua.transliteration}&quot;
        </p>

        {/* Meanings */}
        <div className="glass rounded-2xl p-4 mb-4 space-y-2 border border-white/5">
          <p className="text-sm text-cream leading-relaxed">{dua.meaning_bm}</p>
          <p className="text-xs text-faded italic leading-relaxed">{dua.meaning_en}</p>
        </div>

        {/* Context */}
        <p className="text-xs text-gold-soft text-center italic mb-1 leading-relaxed">{dua.context_bm}</p>
        <p className="text-xs text-faded text-center mb-5">— {dua.source}</p>

        <button
          onClick={onClose}
          className="w-full glass border border-white/10 text-muted py-3 rounded-2xl hover:border-gold/30 hover:text-cream transition text-sm"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
