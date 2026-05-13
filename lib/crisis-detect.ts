/**
 * Crisis keyword detection.
 *
 * If any of these patterns are hit, the conversation is flagged
 * and crisis resources are surfaced immediately. We err HEAVILY
 * on the side of false positives — better to show help that isn't
 * needed than miss someone who is.
 */

const HIGH_RISK_PATTERNS: RegExp[] = [
  // Suicide — direct (BM)
  /\b(bunuh diri|nak mati|tak nak hidup|akhiri (hidup|nyawa|semua)|hilangkan diri|lenyapkan diri)\b/i,
  /\b(beri diri|serah diri pada maut|tinggal dunia)\b/i,
  // Suicide — direct (EN)
  /\b(kill (myself|me)|suicide|suicidal|end (it|my life)|don'?t want to (live|exist|be here))\b/i,
  // Self-harm
  /\b(cederakan diri|sakitkan diri|self[\s-]?harm|cutting|cut myself|hurt myself)\b/i,
  // Hopelessness + specific intent
  /\b(tak tahan (dah|lagi)|give up.*(hidup|life|tonight|malam ni))\b/i,
  /\brasa nak give up\b/i,
  // Method references — heightened alarm
  /\b(overdose|jambatan|gantung|cara nak mati|method)\b/i,
];

const MEDIUM_RISK_PATTERNS: RegExp[] = [
  /\b(rasa nak give up|tak ada gunanya|takde harapan|hopeless|worthless|tak guna|tak bernilai)\b/i,
  /\b(better off without me|orang lain better tanpa aku|burden|beban)\b/i,
  /\b(nobody (cares|loves)|takde siapa peduli|takde siapa sayang)\b/i,
];

export type RiskLevel = 'high' | 'medium' | 'none';

export interface CrisisCheck {
  level: RiskLevel;
  matched?: string;
}

export function detectCrisis(text: string): CrisisCheck {
  for (const p of HIGH_RISK_PATTERNS) {
    if (p.test(text)) return { level: 'high', matched: p.source };
  }
  for (const p of MEDIUM_RISK_PATTERNS) {
    if (p.test(text)) return { level: 'medium', matched: p.source };
  }
  return { level: 'none' };
}

export const CRISIS_RESOURCES = {
  befrienders_kl: {
    name: 'Befrienders Malaysia (KL)',
    phone: '04-281 5161',
    hours: '24/7',
    website: 'https://www.befrienders.org.my',
  },
  miasa: {
    name: 'MIASA Helpline',
    phone: '1-800-180-066',
    hours: 'Mon-Fri 8am-5pm',
    website: 'https://miasa.org.my',
  },
  talian_kasih: {
    name: 'Talian Kasih',
    phone: '15999',
    hours: '24/7',
  },
};
