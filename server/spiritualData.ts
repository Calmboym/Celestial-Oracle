// Curated Verified Quran Verses & Spiritual Reflection Database
import { SpiritualVerseReference } from '../src/types';

export const VERIFIED_SPIRITUAL_VERSES: SpiritualVerseReference[] = [
  {
    id: 'verse_94_5_6',
    surahNumber: 94,
    surahNameArabic: 'الشرح',
    surahNameEnglish: 'Ash-Sharh (The Relief)',
    verseNumber: 5,
    arabicText: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    englishTranslation: 'For indeed, with hardship comes ease. Indeed, with hardship comes ease.',
    transliteration: 'Fa-inna ma\'al-\'usri yusra. Inna ma\'al-\'usri yusra.',
    themes: ['Patience', 'Relief', 'Hope', 'Renewal', 'Endurance'],
    reflectiveContext: 'A profound reminder that ease is not merely a distant sequel to hardship, but woven into the very fabric of the trial itself.'
  },
  {
    id: 'verse_2_286',
    surahNumber: 2,
    surahNameArabic: 'البقرة',
    surahNameEnglish: 'Al-Baqarah (The Cow)',
    verseNumber: 286,
    arabicText: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    englishTranslation: 'God does not burden any soul beyond what it can bear.',
    transliteration: 'La yukallifullahu nafsan illa wus\'aha.',
    themes: ['Inner Strength', 'Resilience', 'Self-Trust', 'Divine Grace', 'Reassurance'],
    reflectiveContext: 'A timeless comfort that your present challenges are within your capacity to meet with dignity, patience, and growth.'
  },
  {
    id: 'verse_13_28',
    surahNumber: 13,
    surahNameArabic: 'الرعد',
    surahNameEnglish: 'Ar-Ra\'d (The Thunder)',
    verseNumber: 28,
    arabicText: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    englishTranslation: 'Unquestionably, by the remembrance of God do hearts find rest.',
    transliteration: 'Ala bi-dhikrillahi tatma\'innul-quloob.',
    themes: ['Peace of Heart', 'Mindfulness', 'Serenity', 'Contemplation', 'Stillness'],
    reflectiveContext: 'Turning attention away from outer anxieties toward the eternal source of peace anchors the restless spirit.'
  },
  {
    id: 'verse_65_3',
    surahNumber: 65,
    surahNameArabic: 'الطلاق',
    surahNameEnglish: 'At-Talaq (The Divorcement)',
    verseNumber: 3,
    arabicText: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ',
    englishTranslation: 'And whoever relies upon God — then He is sufficient for him. Indeed, God will accomplish His purpose.',
    transliteration: 'Wa man yatawakkal \'alallahi fahuwa hasbuh. Innallaha balighu amrih.',
    themes: ['Trust (Tawakkul)', 'Surrender', 'Sovereignty', 'Release of Control', 'Abundance'],
    reflectiveContext: 'Releasing the burden of anxious micromanagement and trusting that universal wisdom guides the unfolding path.'
  },
  {
    id: 'verse_93_3_5',
    surahNumber: 93,
    surahNameArabic: 'الضحى',
    surahNameEnglish: 'Ad-Duha (The Morning Hours)',
    verseNumber: 3,
    arabicText: 'مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ ۝ وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ',
    englishTranslation: 'Your Lord has not taken leave of you, nor has He detested. And the future is better for you than the past.',
    transliteration: 'Ma wadda\'aka rabbuka wa ma qala. Wa lal-akhiratu khayrun laka minal-oola.',
    themes: ['Renewal of Hope', 'Transition', 'Compassion', 'Dawn After Darkness', 'Promise of Goodness'],
    reflectiveContext: 'Even during periods of silence and apparent solitude, you are not abandoned. The future holds greater grace than what has passed.'
  },
  {
    id: 'verse_3_139',
    surahNumber: 3,
    surahNameArabic: 'آل عمران',
    surahNameEnglish: 'Ali \'Imran (Family of Imran)',
    verseNumber: 139,
    arabicText: 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ',
    englishTranslation: 'So do not weaken and do not grieve, and you will be superior if you are true in faith.',
    transliteration: 'Wa la tahinu wa la tahzanu wa antumul-a\'lawna in kuntum mu\'mineen.',
    themes: ['Courage', 'Dignity', 'Overcoming Sorrow', 'Moral Fortitude', 'Integrity'],
    reflectiveContext: 'An inspiring call to lift one\'s head, stand tall in ethical integrity, and not let temporary setbacks diminish inner nobility.'
  },
  {
    id: 'verse_55_60',
    surahNumber: 55,
    surahNameArabic: 'الرحمن',
    surahNameEnglish: 'Ar-Rahman (The Beneficent)',
    verseNumber: 60,
    arabicText: 'هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ',
    englishTranslation: 'Is the reward for good anything but good?',
    transliteration: 'Hal jaza\'ul-ihsani illal-ihsan.',
    themes: ['Goodness (Ihsan)', 'Reciprocity', 'Beauty', 'Virtue', 'Spiritual Grace'],
    reflectiveContext: 'Every act of pure sincerity, kindness, and excellence leaves an indelible positive ripple in the universe.'
  }
];

export function getSpiritualReflection(theme?: string): SpiritualVerseReference {
  if (!theme) {
    return VERIFIED_SPIRITUAL_VERSES[Math.floor(Math.random() * VERIFIED_SPIRITUAL_VERSES.length)];
  }
  const match = VERIFIED_SPIRITUAL_VERSES.find((v) =>
    v.themes.some((t) => t.toLowerCase().includes(theme.toLowerCase()))
  );
  return match || VERIFIED_SPIRITUAL_VERSES[0];
}
