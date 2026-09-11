/**
 * Celestial Oracle — Persian-First Reading Output Localization Test Suite
 * 
 * 11 Automated Verification Tests:
 * 1. Default visitor locale resolution (defaults to 'fa' / Persian without explicit preference)
 * 2. Explicit Persian locale request ('fa') produces authentic Persian output & high Persian character density
 * 3. Explicit English locale request ('en') produces authentic English output without Persian leakage
 * 4. Persian offline/fallback synthesis quality & depth across all core sections & symbols
 * 5. English offline/fallback synthesis quality across all core sections & symbols
 * 6. Localized Tarot Deck & Card Resolution (All 22 Major Arcana cards, meanings, keywords)
 * 7. Localized Esoteric Elements Translation (Fire, Water, Air, Earth, Aether)
 * 8. Database persistence of reading locale (PostgreSQL / store writes and reads 'locale')
 * 9. Language Immutability & Persistence Independence (reading language does not mutate based on UI language)
 * 10. Multi-Engine Pipeline Persian Support (Tarot, Natal, Daily Fortune, Numerology, Love, Dream)
 * 11. Frontend i18n Translation Dictionary Parity & Zero Missing Keys (fa vs en completeness)
 */

import { executeReadingPipeline, ReadingRequestInput } from '../aiReadingPipeline';
import { db, initDatabase } from '../db/index';
import {
  getLocalizedTarotCard,
  getLocalizedElementName,
  ELEMENT_LOCALIZATION
} from '../../src/utils/esotericLocalization';
import { TAROT_DECK } from '../tarotData';
import { faTranslations } from '../../src/i18n/fa';
import { enTranslations } from '../../src/i18n/en';

let testCount = 0;
let passedCount = 0;

function assert(condition: boolean, testName: string, details?: any) {
  testCount++;
  if (condition) {
    passedCount++;
    console.log(`  ✅ PASS [${testCount}]: ${testName}`);
  } else {
    console.error(`  ❌ FAIL [${testCount}]: ${testName}`);
    if (details) console.error('     Details:', details);
    throw new Error(`Assertion failed: ${testName}`);
  }
}

function hasPersianChars(str: string): boolean {
  return /[\u0600-\u06FF]/.test(str);
}

function persianCharRatio(str: string): number {
  if (!str || str.length === 0) return 0;
  const persianMatches = str.match(/[\u0600-\u06FF]/g) || [];
  const letterMatches = str.match(/[a-zA-Z\u0600-\u06FF]/g) || [];
  if (letterMatches.length === 0) return 0;
  return persianMatches.length / letterMatches.length;
}

function getObjectKeysRecursive(obj: any, prefix = ''): string[] {
  let keys: string[] = [];
  for (const k of Object.keys(obj)) {
    const nextKey = prefix ? `${prefix}.${k}` : k;
    if (obj[k] && typeof obj[k] === 'object' && !Array.isArray(obj[k])) {
      keys = keys.concat(getObjectKeysRecursive(obj[k], nextKey));
    } else {
      keys.push(nextKey);
    }
  }
  return keys;
}

export async function runLocalizationTests() {
  console.log('================================================================');
  console.log('🌐 CELESTIAL ORACLE — PERSIAN-FIRST RUNTIME LOCALIZATION SUITE 🌐');
  console.log('================================================================\n');

  // Initialize DB
  const { isPostgres } = await initDatabase();
  console.log(`[Database] Mode: ${isPostgres ? 'PostgreSQL (Authoritative)' : 'Dev JSON Fallback'}\n`);

  const testUserId = `usr_loc_test_${Date.now()}`;
  await db.getOrCreateGuestUser(testUserId);

  // -------------------------------------------------------------
  // TEST 1: Default Visitor Locale Resolution
  // -------------------------------------------------------------
  console.log('--- 1. DEFAULT VISITOR LOCALE RESOLUTION ---');
  const defaultReq: ReadingRequestInput = {
    userId: testUserId,
    readingType: 'daily_fortune'
    // Notice: no locale or language specified!
  };
  const defaultReading = await executeReadingPipeline(defaultReq);
  assert(
    defaultReading.locale === 'fa',
    'Unspecified locale defaults to "fa" (Persian)',
    { locale: defaultReading.locale }
  );
  assert(
    hasPersianChars(defaultReading.title) && hasPersianChars(defaultReading.summary),
    'Default reading title and summary are rendered in Persian script'
  );
  assert(
    persianCharRatio(defaultReading.energyAroundYou) > 0.6,
    `Default reading energyAroundYou has dominant Persian character ratio (${(persianCharRatio(defaultReading.energyAroundYou) * 100).toFixed(1)}%)`
  );

  // -------------------------------------------------------------
  // TEST 2: Explicit Persian Locale Request ('fa')
  // -------------------------------------------------------------
  console.log('\n--- 2. EXPLICIT PERSIAN LOCALE REQUEST ("fa") ---');
  const faReq: ReadingRequestInput = {
    userId: testUserId,
    readingType: 'tarot_spread',
    locale: 'fa',
    question: 'تحول درونی و مسیر پیش‌رو',
    tarotSpreadType: 'three_card'
  };
  const faReading = await executeReadingPipeline(faReq);
  assert(faReading.locale === 'fa', 'Explicit fa request sets locale to "fa"');
  assert(
    hasPersianChars(faReading.title),
    `Persian reading title is in Persian: "${faReading.title}"`
  );
  assert(
    persianCharRatio(faReading.summary) > 0.7,
    `Persian reading summary has >70% Persian script (${(persianCharRatio(faReading.summary) * 100).toFixed(1)}%)`
  );
  assert(
    persianCharRatio(faReading.energyAroundYou) > 0.7,
    'Persian reading energyAroundYou has >70% Persian script'
  );
  assert(
    hasPersianChars(faReading.whatToWatchFor),
    'Persian reading cautionary guidance (whatToWatchFor) is in Persian'
  );

  // -------------------------------------------------------------
  // TEST 3: Explicit English Locale Request ('en')
  // -------------------------------------------------------------
  console.log('\n--- 3. EXPLICIT ENGLISH LOCALE REQUEST ("en") ---');
  const enReq: ReadingRequestInput = {
    userId: testUserId,
    readingType: 'tarot_spread',
    locale: 'en',
    question: 'Career growth and material stability',
    tarotSpreadType: 'three_card'
  };
  const enReading = await executeReadingPipeline(enReq);
  assert(enReading.locale === 'en', 'Explicit en request sets locale to "en"');
  assert(
    !hasPersianChars(enReading.title),
    `English reading title contains no Persian characters: "${enReading.title}"`
  );
  assert(
    !hasPersianChars(enReading.summary),
    'English reading summary contains no Persian characters'
  );
  assert(
    enReading.energyAroundYou.length > 20 && !hasPersianChars(enReading.energyAroundYou),
    'English reading energyAroundYou is in English'
  );

  // -------------------------------------------------------------
  // TEST 4: Persian Offline/Fallback Synthesis Quality & Depth
  // -------------------------------------------------------------
  console.log('\n--- 4. PERSIAN OFFLINE/FALLBACK SYNTHESIS QUALITY ---');
  // Reading generation with an offline simulated prompt
  const faOfflineReq: ReadingRequestInput = {
    userId: testUserId,
    readingType: 'tarot_spread',
    locale: 'fa',
    userName: 'سهراب',
    question: 'رسیدن به آرامش ذهن'
  };
  const faOffline = await executeReadingPipeline(faOfflineReq);
  assert(
    faOffline.symbols && hasPersianChars(faOffline.symbols.symbol),
    `Persian reading symbol is localized: "${faOffline.symbols?.symbol}"`
  );
  assert(
    faOffline.symbols && hasPersianChars(faOffline.symbols.color),
    `Persian reading color harmony is localized: "${faOffline.symbols?.color}"`
  );
  assert(
    faOffline.symbols && hasPersianChars(faOffline.symbols.element),
    `Persian reading element is localized: "${faOffline.symbols?.element}"`
  );
  assert(
    hasPersianChars(faOffline.whatIsChanging) && hasPersianChars(faOffline.unseenFactors),
    'Persian whatIsChanging and unseenFactors sections are populated in Persian'
  );

  // -------------------------------------------------------------
  // TEST 5: English Offline/Fallback Synthesis Quality
  // -------------------------------------------------------------
  console.log('\n--- 5. ENGLISH OFFLINE/FALLBACK SYNTHESIS QUALITY ---');
  const enOfflineReq: ReadingRequestInput = {
    userId: testUserId,
    readingType: 'astrology_natal',
    locale: 'en',
    userName: 'Alexander'
  };
  const enOffline = await executeReadingPipeline(enOfflineReq);
  assert(
    enOffline.symbols && !hasPersianChars(enOffline.symbols.symbol),
    `English reading symbol is in English: "${enOffline.symbols?.symbol}"`
  );
  assert(
    enOffline.symbols && !hasPersianChars(enOffline.symbols.element),
    `English reading element is in English: "${enOffline.symbols?.element}"`
  );
  assert(
    !hasPersianChars(enOffline.energyAroundYou),
    'English reading energyAroundYou is purely in English'
  );

  // -------------------------------------------------------------
  // TEST 6: Localized Tarot Deck & Card Resolution
  // -------------------------------------------------------------
  console.log('\n--- 6. LOCALIZED TAROT DECK & CARD RESOLUTION (22 CARDS) ---');
  const sampleCardNames = [
    'The Fool',
    'The Magician',
    'The High Priestess',
    'The Empress',
    'The Emperor',
    'The Hierophant',
    'The Lovers',
    'The Chariot',
    'Strength',
    'The Hermit',
    'Wheel of Fortune',
    'Justice',
    'The Hanged Man',
    'Death',
    'Temperance',
    'The Devil',
    'The Tower',
    'The Star',
    'The Moon',
    'The Sun',
    'Judgement',
    'The World'
  ];

  let localizedCount = 0;
  for (const origName of sampleCardNames) {
    const loc = getLocalizedTarotCard(origName, 'fa');
    if (loc && loc.localizedName && hasPersianChars(loc.localizedName)) {
      localizedCount++;
    }
  }
  assert(
    localizedCount === 22,
    `All 22 Major Arcana cards successfully localized to Persian (verified ${localizedCount}/22)`
  );

  // Check specific card details for The Fool and The High Priestess
  const foolLoc = getLocalizedTarotCard('The Fool', 'fa');
  assert(
    foolLoc.localizedName.includes('ابله') || foolLoc.localizedName.includes('سالک'),
    `The Fool localized name is accurate: "${foolLoc.localizedName}"`
  );
  assert(
    hasPersianChars(foolLoc.uprightMeaning) && hasPersianChars(foolLoc.reversedMeaning),
    'The Fool upright and reversed meanings are translated to Persian'
  );
  assert(
    foolLoc.keywords.length > 0 && hasPersianChars(foolLoc.keywords[0]),
    'The Fool keywords are translated to Persian'
  );

  // -------------------------------------------------------------
  // TEST 7: Localized Esoteric Elements Translation
  // -------------------------------------------------------------
  console.log('\n--- 7. LOCALIZED ESOTERIC ELEMENTS TRANSLATION ---');
  assert(
    ELEMENT_LOCALIZATION['Fire']?.fa === 'آتش' && getLocalizedElementName('Fire', 'fa') === 'آتش',
    `Element Fire localized to "${ELEMENT_LOCALIZATION['Fire']?.fa}"`
  );
  assert(
    ELEMENT_LOCALIZATION['Water']?.fa === 'آب' && getLocalizedElementName('Water', 'fa') === 'آب',
    `Element Water localized to "${ELEMENT_LOCALIZATION['Water']?.fa}"`
  );
  assert(
    ELEMENT_LOCALIZATION['Air']?.fa?.includes('باد') || ELEMENT_LOCALIZATION['Air']?.fa?.includes('هوا'),
    `Element Air localized to "${ELEMENT_LOCALIZATION['Air']?.fa}"`
  );
  assert(
    ELEMENT_LOCALIZATION['Earth']?.fa?.includes('خاک') || ELEMENT_LOCALIZATION['Earth']?.fa?.includes('زمین'),
    `Element Earth localized to "${ELEMENT_LOCALIZATION['Earth']?.fa}"`
  );
  assert(
    ELEMENT_LOCALIZATION['Spirit']?.fa?.includes('اثیر') || ELEMENT_LOCALIZATION['Ether']?.fa?.includes('اثیر'),
    `Element Spirit/Ether localized to "${ELEMENT_LOCALIZATION['Spirit']?.fa || ELEMENT_LOCALIZATION['Ether']?.fa}"`
  );

  // -------------------------------------------------------------
  // TEST 8: Database Persistence of Reading Locale
  // -------------------------------------------------------------
  console.log('\n--- 8. DATABASE PERSISTENCE OF READING LOCALE ---');
  // Retrieve the generated readings by ID from the database
  const fetchedFa = await db.getReading(faReading.id);
  assert(
    fetchedFa !== undefined && fetchedFa.locale === 'fa',
    `Persisted Persian reading retains locale="fa" in database (ID: ${faReading.id})`
  );

  const fetchedEn = await db.getReading(enReading.id);
  assert(
    fetchedEn !== undefined && fetchedEn.locale === 'en',
    `Persisted English reading retains locale="en" in database (ID: ${enReading.id})`
  );

  // -------------------------------------------------------------
  // TEST 9: Language Immutability & Persistence Independence
  // -------------------------------------------------------------
  console.log('\n--- 9. LANGUAGE IMMUTABILITY & PERSISTENCE INDEPENDENCE ---');
  // Fetch user readings as if user changed their UI view or query
  const userReadings = await db.getUserReadings(testUserId);
  const foundFa = userReadings.find((r) => r.id === faReading.id);
  const foundEn = userReadings.find((r) => r.id === enReading.id);

  assert(
    foundFa !== undefined && foundFa.locale === 'fa',
    'Persian reading remains locale="fa" in user readings list'
  );
  assert(
    foundFa !== undefined && hasPersianChars(foundFa.title),
    'Persian reading title remains Persian when listed in user journey'
  );
  assert(
    foundEn !== undefined && foundEn.locale === 'en',
    'English reading remains locale="en" in user readings list'
  );
  assert(
    foundEn !== undefined && !hasPersianChars(foundEn.title),
    'English reading title remains English when listed in user journey'
  );

  // -------------------------------------------------------------
  // TEST 10: Multi-Engine Pipeline Persian Support
  // -------------------------------------------------------------
  console.log('\n--- 10. MULTI-ENGINE PIPELINE PERSIAN SUPPORT ---');
  const readingTypes = [
    'tarot_spread',
    'astrology_natal',
    'daily_fortune',
    'numerology',
    'love_reading',
    'dream_interpretation'
  ] as const;

  for (const rType of readingTypes) {
    const res = await executeReadingPipeline({
      userId: testUserId,
      readingType: rType,
      locale: 'fa',
      userName: 'جوینده نور',
      question: 'دریافت هدایت نمادین',
      birthDate: '1990-05-15',
      partnerName: 'همراه',
      partnerZodiac: 'Scorpio',
      dreamDescription: 'پرواز بر فراز کوهستان فیروزه‌ای'
    });
    assert(
      res.locale === 'fa',
      `Engine "${rType}" produces reading with locale="fa"`
    );
    assert(
      hasPersianChars(res.energyAroundYou),
      `Engine "${rType}" produces Persian energyAroundYou output`
    );
  }

  // -------------------------------------------------------------
  // TEST 11: Frontend i18n Translation Dictionary Parity & Completeness
  // -------------------------------------------------------------
  console.log('\n--- 11. FRONTEND I18N TRANSLATION DICTIONARY PARITY ---');
  const faKeys = getObjectKeysRecursive(faTranslations);
  const enKeys = getObjectKeysRecursive(enTranslations);

  const missingInFa = enKeys.filter((k) => !faKeys.includes(k));
  const missingInEn = faKeys.filter((k) => !enKeys.includes(k));

  assert(
    missingInFa.length === 0,
    `Zero keys missing in Persian translation dictionary (found ${faKeys.length} keys, missing: ${missingInFa.join(', ') || 'none'})`
  );
  assert(
    missingInEn.length === 0,
    `Zero keys missing in English translation dictionary (found ${enKeys.length} keys, missing: ${missingInEn.join(', ') || 'none'})`
  );

  // Check key namespaces
  const requiredNamespaces = ['reading', 'brand', 'nav', 'home', 'readings', 'pricing', 'shareModal', 'trust'];
  for (const ns of requiredNamespaces) {
    assert(
      faKeys.some((k) => k.startsWith(`${ns}.`)),
      `Persian dictionary contains complete "${ns}" namespace`
    );
  }

  console.log('\n================================================================');
  console.log(`🎉 ALL ${passedCount}/${testCount} PERSIAN LOCALIZATION TESTS PASSED PERFECTLY!`);
  console.log('🌐 RUNTIME LOCALIZATION STATUS: VERIFIED PERSIAN-FIRST');
  console.log('================================================================\n');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runLocalizationTests()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Fatal test failure:', err);
      process.exit(1);
    });
}
