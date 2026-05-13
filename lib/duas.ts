/**
 * Curated dua and ayat library — matched to emotional states.
 *
 * Each entry was selected with care: not preachy, not "fix-it" energy.
 * These are companions, not prescriptions.
 */

export interface DuaEntry {
  id: string;
  category: string;
  emoji: string;
  trigger: string[];
  arabic: string;
  transliteration: string;
  meaning_bm: string;
  meaning_en: string;
  source: string;
  context_bm: string;
}

export const DUAS: DuaEntry[] = [
  {
    id: 'anxiety',
    category: 'Bila rasa anxious',
    emoji: '🌊',
    trigger: ['anxious','cemas','gelisah','panik','panic','risau','worried'],
    arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ',
    transliteration: "Allahumma inni a'udhu bika minal hammi wal hazan",
    meaning_bm: 'Ya Allah, aku berlindung kepada-Mu daripada kerunsingan dan kesedihan.',
    meaning_en: 'O Allah, I seek refuge in You from anxiety and sorrow.',
    source: 'Sahih al-Bukhari 6369',
    context_bm: 'Doa ni Nabi ﷺ ajar untuk hari yang berat. Awak tak sorang baca doa ni malam ni.',
  },
  {
    id: 'lonely',
    category: 'Bila rasa sunyi',
    emoji: '💙',
    trigger: ['lonely','sunyi','sorang','alone','isolated'],
    arabic: 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ',
    transliteration: 'Wa idha sa\'alaka \'ibadi \'anni fa inni qarib',
    meaning_bm: 'Apabila hamba-Ku bertanya tentang Aku, sesungguhnya Aku dekat.',
    meaning_en: 'When My servants ask you about Me, indeed I am near.',
    source: 'Al-Baqarah: 186',
    context_bm: 'Walaupun rasa macam takde siapa, Allah lebih dekat dari urat leher awak.',
  },
  {
    id: 'sad',
    category: 'Bila rasa sedih',
    emoji: '💛',
    trigger: ['sedih','sad','hancur','patah hati','broken','heartbroken'],
    arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    transliteration: 'Ala bi dhikrillahi tatma\'innul qulub',
    meaning_bm: 'Ingatlah, dengan mengingati Allah, hati menjadi tenang.',
    meaning_en: 'Verily, in the remembrance of Allah do hearts find rest.',
    source: 'Ar-Ra\'d: 28',
    context_bm: 'Tak payah doa panjang. Sebut "Ya Allah" pun dah cukup malam ni.',
  },
  {
    id: 'fear',
    category: 'Bila rasa takut',
    emoji: '🌙',
    trigger: ['takut','fear','scared','afraid'],
    arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    transliteration: 'Hasbunallahu wa ni\'mal wakeel',
    meaning_bm: 'Cukuplah Allah bagi kami, dan Dia sebaik-baik pelindung.',
    meaning_en: 'Allah is sufficient for us, and He is the best disposer of affairs.',
    source: 'Ali Imran: 173',
    context_bm: 'Bila dunia rasa terlalu besar, Allah lagi besar. Awak dilindungi.',
  },
  {
    id: 'family',
    category: 'Masalah keluarga',
    emoji: '🏠',
    trigger: ['keluarga','family','mak','ayah','parents'],
    arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    transliteration: 'Rabbir hamhuma kama rabbayani saghira',
    meaning_bm: 'Wahai Tuhanku, rahmatilah mereka berdua sebagaimana mereka memeliharaku waktu kecil.',
    meaning_en: 'My Lord, have mercy upon them as they brought me up when I was small.',
    source: 'Al-Isra: 24',
    context_bm: 'Boleh sayang ibu bapa walaupun mereka tak sempurna. Boleh sakit dan masih doakan mereka. Itu okay.',
  },
  {
    id: 'lost',
    category: 'Rasa hilang arah',
    emoji: '🧭',
    trigger: ['lost','hilang arah','confused','direction','tak tahu'],
    arabic: 'وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    transliteration: 'Wa man yatawakkal \'alallahi fahuwa hasbuh',
    meaning_bm: 'Dan barangsiapa bertawakal kepada Allah, nescaya Allah mencukupkannya.',
    meaning_en: 'Whoever places their trust in Allah, He will be sufficient for them.',
    source: 'At-Talaq: 3',
    context_bm: 'Tak payah tahu semua jawapan sekarang. Letak satu langkah, Allah uruskan yang lain.',
  },
  {
    id: 'hardship',
    category: 'Bila berat sangat',
    emoji: '🌅',
    trigger: ['susah','hardship','difficult','tough','berat'],
    arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    transliteration: 'Inna ma\'al \'usri yusra',
    meaning_bm: 'Sesungguhnya bersama kesulitan itu ada kemudahan.',
    meaning_en: 'Indeed, with hardship comes ease.',
    source: 'Ash-Sharh: 6',
    context_bm: 'Allah sebut "bersama" (ma\'a) — bukan "selepas". Kemudahan tu dah ada di sebelah awak sekarang. Cuma belum nampak.',
  },
  {
    id: 'overwhelm',
    category: 'Bila tak larat',
    emoji: '🍃',
    trigger: ['overwhelmed','tak larat','exhausted','burnt out','burnout'],
    arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    transliteration: 'La yukallifullahu nafsan illa wus\'aha',
    meaning_bm: 'Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya.',
    meaning_en: 'Allah does not burden a soul beyond what it can bear.',
    source: 'Al-Baqarah: 286',
    context_bm: 'Allah dah pilih awak untuk lalui benda ni — sebab Dia tahu awak cukup kuat. Walaupun awak rasa awak tak.',
  },
];
