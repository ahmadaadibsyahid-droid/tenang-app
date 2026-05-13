'use client';
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import CrisisModal from './CrisisModal';

const LINKS = [
  { href: '/chat', label: 'Chat', icon: '💬' },
  { href: '/mood', label: 'Mood', icon: '🌱' },
  { href: '/islamic', label: 'Doa', icon: '📿' },
];

export default function Nav() {
  const [crisisOpen, setCrisisOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const path = usePathname();

  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-40 glass-dark border-b border-gold/10 px-4 sm:px-6 py-3 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-semibold text-cream hover:opacity-90 transition"
          onClick={() => setMenuOpen(false)}
        >
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-soft flex items-center justify-center shadow-[0_0_28px_rgba(232,197,116,0.35)] text-base animate-glow-pulse">
            🌙
          </span>
          <span className="glow-text">Tenang</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden sm:flex items-center gap-1">
          {LINKS.map(({ href, label }) => {
            const active = path === href;
            return (
              <Link
                key={href}
                href={href}
                className={`relative text-sm px-4 py-2 rounded-full transition font-medium ${
                  active
                    ? 'text-gold bg-gold/10'
                    : 'text-muted hover:text-cream hover:bg-white/5'
                }`}
              >
                {label}
                {active && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold" />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCrisisOpen(true)}
            className="flex items-center gap-1.5 bg-gradient-to-br from-[#ff6b6b] to-[#ff8a65] text-white px-3 sm:px-4 py-2 rounded-full text-xs font-semibold shadow-lg shadow-red-500/25 hover:-translate-y-0.5 hover:shadow-red-500/40 transition"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-soft" />
            <span className="hidden xs:inline sm:hidden md:inline">Nak cakap dengan manusia</span>
            <span className="xs:hidden sm:inline md:hidden">Bantuan</span>
          </button>

          {/* Mobile hamburger */}
          <button
            className="sm:hidden w-9 h-9 rounded-full flex flex-col items-center justify-center gap-1.5 bg-white/5 hover:bg-white/10 transition"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Menu"
          >
            <span className={`block w-4 h-px bg-cream transition-transform duration-200 ${menuOpen ? 'rotate-45 translate-y-[5px]' : ''}`} />
            <span className={`block w-4 h-px bg-cream transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-4 h-px bg-cream transition-transform duration-200 ${menuOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed top-[57px] inset-x-0 z-39 glass-dark border-b border-gold/10 py-3 px-4 flex flex-col gap-1 sm:hidden animate-slide-down">
          {LINKS.map(({ href, label, icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                path === href
                  ? 'text-gold bg-gold/10'
                  : 'text-muted hover:text-cream hover:bg-white/5'
              }`}
            >
              <span>{icon}</span>
              {label}
              {path === href && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-gold" />}
            </Link>
          ))}
        </div>
      )}

      <CrisisModal open={crisisOpen} onClose={() => setCrisisOpen(false)} />
    </>
  );
}
