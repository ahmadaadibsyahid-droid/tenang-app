'use client';

interface Props {
  open: boolean;
  onClose: () => void;
}

const options = [
  {
    title: '📞 Befrienders Malaysia (KL)',
    desc: '24/7. Free. Confidential. Tak akan judge.',
    phone: '04-281 5161',
    href: 'tel:0428815161',
  },
  {
    title: '📞 MIASA Helpline',
    desc: 'Mental Illness Awareness & Support Association',
    phone: '1-800-180-066',
    href: 'tel:1800180066',
  },
  {
    title: '📞 Talian Kasih',
    desc: '24/7. Government hotline.',
    phone: '15999',
    href: 'tel:15999',
  },
];

export default function CrisisModal({ open, onClose }: Props) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        className="bg-navy-card border border-red-400/30 rounded-3xl p-8 max-w-md w-full animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-2xl font-bold text-cream text-center mb-2">Awak penting. ❤️</h3>
        <p className="text-sm text-muted text-center mb-6">
          Pilih cara nak dapat bantuan sekarang. Semua selamat dan sulit.
        </p>
        {options.map((o) => (
          <a
            key={o.title}
            href={o.href}
            className="block bg-navy-elev border border-white/5 hover:border-gold p-4 rounded-2xl mb-3 transition hover:bg-gold/5"
          >
            <div className="font-semibold text-cream mb-1">{o.title}</div>
            <div className="text-xs text-muted mb-1.5">{o.desc}</div>
            <div className="text-gold font-bold">{o.phone}</div>
          </a>
        ))}
        <button
          onClick={onClose}
          className="w-full mt-2 bg-transparent border border-white/10 text-muted py-2.5 rounded-xl hover:bg-white/5 transition"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
