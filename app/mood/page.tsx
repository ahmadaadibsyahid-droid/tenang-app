'use client';
import { useEffect, useState } from 'react';
import Nav from '@/components/Nav';
import Link from 'next/link';

const MOODS = [
  { emoji: '😔', value: 1, label: 'Sangat berat', color: 'text-red-300', barColor: 'bg-red-400/60' },
  { emoji: '😟', value: 2, label: 'Tak okay', color: 'text-orange-300', barColor: 'bg-orange-400/60' },
  { emoji: '😐', value: 3, label: 'Biasa je', color: 'text-yellow-300', barColor: 'bg-yellow-400/60' },
  { emoji: '🙂', value: 4, label: 'Okay', color: 'text-lime-300', barColor: 'bg-lime-400/60' },
  { emoji: '😊', value: 5, label: 'Baik', color: 'text-leaf', barColor: 'bg-leaf/70' },
];

const RESPONSES: Record<number, string> = {
  1: 'Hari ni berat. Tak apa. Awak tak perlu pretend okay. Minum air, ambil nafas. Saya bangga awak masih di sini. 💛',
  2: 'Awak tak okay hari ni. Tu valid. Nak cerita sikit? Atau just sit dengan rasa tu. Both okay. 🌙',
  3: 'Hari biasa. Tak high, tak low. Tu pun satu pencapaian. Awak ada, dan itu cukup. ✨',
  4: 'Elok sikit hari ni! Apa yang buat hari ni better? Catat — penting untuk hari yang tak okay nanti. 🌱',
  5: "Masha'Allah! Hari yang baik. Simpan rasa ni. Esok kalau susah, ingat — awak pernah rasa macam ni. 🌻",
};

const DAY_LABELS = ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'];
const SEED_HISTORY: (number | null)[] = [3, 4, 2, 4, 1, 5, null];

function flowerFor(mood: number | null): string {
  if (mood === null) return '✨';
  return ['', '🥀', '🌧️', '🌫️', '🌿', '🌻'][mood] ?? '🌱';
}

function getStreak(history: (number | null)[]): number {
  let streak = 0;
  for (let i = history.length - 1; i >= 0; i--) {
    if (history[i] !== null) streak++;
    else break;
  }
  return streak;
}

function getAverageMood(history: (number | null)[]): number | null {
  const filled = history.filter((m): m is number => m !== null);
  if (!filled.length) return null;
  return Math.round(filled.reduce((a, b) => a + b, 0) / filled.length);
}

export default function MoodPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [history, setHistory] = useState<(number | null)[]>(SEED_HISTORY);
  const [journal, setJournal] = useState('');
  const [journalSaved, setJournalSaved] = useState(false);
  const [showJournal, setShowJournal] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('tenang.mood.history');
      if (saved) {
        const parsed = JSON.parse(saved) as (number | null)[];
        if (Array.isArray(parsed) && parsed.length === 7) setHistory(parsed);
      }
      const today = new Date().toISOString().split('T')[0];
      const savedJournal = localStorage.getItem(`tenang.journal.${today}`);
      if (savedJournal) setJournal(savedJournal);
    } catch {
      // ignore
    }
  }, []);

  function pickMood(v: number) {
    setSelected(v);
    const next = [...history];
    next[6] = v;
    setHistory(next);
    setShowJournal(true);
    try {
      localStorage.setItem('tenang.mood.history', JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  function saveJournal() {
    const today = new Date().toISOString().split('T')[0];
    try {
      localStorage.setItem(`tenang.journal.${today}`, journal);
      setJournalSaved(true);
      setTimeout(() => setJournalSaved(false), 2500);
    } catch {
      // ignore
    }
  }

  const streak = getStreak(history);
  const avg = getAverageMood(history);
  const avgMood = avg !== null ? MOODS[avg - 1] : null;

  return (
    <main className="min-h-screen pt-16 relative z-10">
      <Nav />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-5">

        {/* Mood Picker */}
        <div className="glass border border-gold/15 rounded-3xl p-8 sm:p-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-center text-cream mb-2">
            Macam mana hari ni?
          </h1>
          <p className="text-center text-sm text-muted mb-8">Satu tap. Tu je. Tak payah explain.</p>

          <div className="flex flex-wrap justify-center gap-4 mb-6">
            {MOODS.map((m) => (
              <button
                key={m.value}
                onClick={() => pickMood(m.value)}
                aria-label={m.label}
                className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${
                  selected === m.value ? 'scale-115' : 'hover:scale-110'
                }`}
              >
                <div
                  className={`w-16 h-16 rounded-full text-3xl flex items-center justify-center border-2 transition-all duration-300 ${
                    selected === m.value
                      ? 'border-gold bg-gold/15 shadow-[0_0_28px_rgba(232,197,116,0.3)]'
                      : 'border-transparent bg-navy-elev/60 hover:border-gold/30'
                  }`}
                >
                  {m.emoji}
                </div>
                <span className={`text-[10px] font-medium transition-colors ${selected === m.value ? m.color : 'text-faded'}`}>
                  {m.label}
                </span>
              </button>
            ))}
          </div>

          <div
            className={`text-center min-h-[56px] text-cream leading-relaxed transition-all duration-500 ${
              selected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            {selected && <p className="text-sm">{RESPONSES[selected]}</p>}
          </div>
        </div>

        {/* Journal Entry */}
        {showJournal && (
          <div className="glass border border-gold/15 rounded-3xl p-6 animate-fade-up">
            <h2 className="text-sm font-semibold text-cream mb-1">📝 Tulis sikit (optional)</h2>
            <p className="text-xs text-faded mb-3">Apa yang buat awak rasa macam ni hari ni? Tak ada orang baca. Just awak.</p>
            <textarea
              value={journal}
              onChange={(e) => setJournal(e.target.value)}
              placeholder="Hari ni saya rasa..."
              rows={3}
              className="w-full bg-navy-soft/60 border border-gold/10 focus:border-gold/40 text-cream placeholder:text-faded text-sm px-4 py-3 rounded-2xl outline-none resize-none transition"
            />
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-faded">{journal.length} aksara</span>
              <button
                onClick={saveJournal}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition ${
                  journalSaved
                    ? 'bg-leaf/20 text-leaf border border-leaf/30'
                    : 'bg-gold/10 text-gold hover:bg-gold/20 border border-gold/20'
                }`}
              >
                {journalSaved ? '✓ Tersimpan' : 'Simpan jurnal'}
              </button>
            </div>
          </div>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass border border-gold/12 rounded-2xl p-5 text-center">
            <div className="text-3xl font-bold text-gold mb-1">{streak}</div>
            <div className="text-xs text-faded">
              {streak === 0 ? 'Mula rekod hari ni 🌱' :
               streak === 1 ? 'hari berturut-turut 🌿' :
               `hari berturut-turut ${streak >= 7 ? '🌻' : '🌿'}`}
            </div>
          </div>
          <div className="glass border border-gold/12 rounded-2xl p-5 text-center">
            {avgMood ? (
              <>
                <div className="text-3xl mb-1">{avgMood.emoji}</div>
                <div className={`text-xs font-medium ${avgMood.color}`}>{avgMood.label}</div>
                <div className="text-[10px] text-faded mt-0.5">purata minggu</div>
              </>
            ) : (
              <>
                <div className="text-3xl mb-1">✨</div>
                <div className="text-xs text-faded">Purata minggu</div>
              </>
            )}
          </div>
        </div>

        {/* Bar Chart + Garden */}
        <div className="glass border border-gold/12 rounded-3xl p-6">
          <h2 className="text-sm font-semibold text-cream mb-4">Mood minggu ni</h2>

          {/* Bar chart */}
          <div className="flex items-end gap-1.5 h-20 mb-3">
            {history.map((m, i) => {
              const mood = MOODS.find((x) => x.value === m);
              return (
                <div key={i} className="flex-1 flex flex-col items-center justify-end gap-1">
                  <div
                    className={`w-full rounded-t-lg transition-all duration-700 ${
                      m === null ? 'bg-white/8' : mood?.barColor ?? 'bg-white/20'
                    } ${i === 6 ? 'ring-1 ring-gold/50' : ''}`}
                    style={{
                      height: m !== null ? `${(m / 5) * 100}%` : '12%',
                      minHeight: '4px',
                      transitionDelay: `${i * 60}ms`,
                    }}
                  />
                  <span className="text-[9px] text-faded">{DAY_LABELS[i]}</span>
                </div>
              );
            })}
          </div>

          {/* Garden */}
          <div className="grid grid-cols-7 gap-2 mt-4 p-3 bg-leaf/5 rounded-2xl border border-leaf/10">
            {history.map((m, i) => (
              <div
                key={i}
                className={`aspect-square rounded-xl flex items-center justify-center text-xl border transition-all duration-300 ${
                  i === 6
                    ? 'border-gold/50 shadow-[0_0_16px_rgba(232,197,116,0.25)] scale-105'
                    : 'border-white/5 bg-white/[0.02]'
                }`}
                title={DAY_LABELS[i]}
              >
                {flowerFor(m)}
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-faded mt-3">
            Taman awak, 7 hari lepas · setiap hari penting
          </p>
        </div>

        <div className="text-center py-2">
          <Link
            href="/chat"
            className="inline-block px-7 py-3.5 rounded-full bg-gradient-to-br from-gold to-gold-soft text-navy-deep font-semibold hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(232,197,116,0.3)] transition-all text-sm"
          >
            💬 Cerita sikit dengan Tenang
          </Link>
        </div>
      </div>
    </main>
  );
}
