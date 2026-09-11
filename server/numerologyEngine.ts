// Numerology Calculation Engine (Pythagorean & Master Numbers)
import { NumerologyCalculations } from '../src/types';

const PYTHAGOREAN_MAP: Record<string, number> = {
  a: 1, j: 1, s: 1,
  b: 2, k: 2, t: 2,
  c: 3, l: 3, u: 3,
  d: 4, m: 4, v: 4,
  e: 5, n: 5, w: 5,
  f: 6, o: 6, x: 6,
  g: 7, p: 7, y: 7,
  h: 8, q: 8, z: 8,
  i: 9, r: 9
};

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);

function reduceNumber(num: number, allowMasterNumbers: boolean = true): number {
  if (allowMasterNumbers && (num === 11 || num === 22 || num === 33)) {
    return num;
  }
  while (num > 9) {
    if (allowMasterNumbers && (num === 11 || num === 22 || num === 33)) {
      return num;
    }
    num = num
      .toString()
      .split('')
      .reduce((acc, digit) => acc + parseInt(digit, 10), 0);
  }
  return num;
}

export const NUMBER_MEANINGS: Record<number, { title: string; lifePath: string; expression: string; soulUrge: string }> = {
  1: {
    title: 'The Pioneer & Originator',
    lifePath: 'Your path is that of self-reliance, leadership, and carving original avenues where none existed before.',
    expression: 'Natural initiative, inventive mind, and an instinct for taking the first bold step.',
    soulUrge: 'Deep longing for autonomy, self-direction, and standing tall in your authentic individuality.'
  },
  2: {
    title: 'The Diplomat & Peacemaker',
    lifePath: 'Your path is one of harmony, partnership, intuition, and bringing balance to divided spaces.',
    expression: 'Gentle tact, collaborative grace, empathy, and acute sensitivity to subtle atmospheres.',
    soulUrge: 'Yearning for peaceful unity, soul companionship, and deep emotional resonance.'
  },
  3: {
    title: 'The Creative Catalyst & Expresser',
    lifePath: 'Your path is the joyful exploration of creative self-expression, inspiration, and uplifting others.',
    expression: 'Radiant optimism, poetic communication, artistic flair, and natural magnetic charm.',
    soulUrge: 'Desire to bring beauty, laughter, and authentic artistic expression into the world.'
  },
  4: {
    title: 'The Architect & Master Builder',
    lifePath: 'Your path is building solid, lasting foundations through discipline, integrity, and patient dedication.',
    expression: 'Methodical reliability, pragmatic wisdom, order, and enduring structural focus.',
    soulUrge: 'Need for tangible security, truth, grounded roots, and orderly systems.'
  },
  5: {
    title: 'The Free Spirit & Explorer',
    lifePath: 'Your path is experiencing the richness of life through dynamic freedom, adaptability, and adventure.',
    expression: 'Versatility, progressive vision, curiosity, and rapid adaptability to change.',
    soulUrge: 'Deep craving for personal liberation, sensory discovery, and broad horizons.'
  },
  6: {
    title: 'The Nurturer & Harmonizer',
    lifePath: 'Your path is compassionate responsibility, healing the home, and cultivating community sanctuary.',
    expression: 'Unconditional care, artistic balance, protective warmth, and noble devotion.',
    soulUrge: 'Longing to heal, nourish, and create a haven of love and beauty for loved ones.'
  },
  7: {
    title: 'The Mystic & Seeker of Truth',
    lifePath: 'Your path is deep spiritual introspection, intellectual contemplation, and piercing surface appearances.',
    expression: 'Analytical depth, intuitive contemplation, philosophical insight, and spiritual research.',
    soulUrge: 'Desire for quiet sanctuary, existential understanding, and communion with deeper mysteries.'
  },
  8: {
    title: 'The Sovereign & Master of Abundance',
    lifePath: 'Your path is mastering material and ethical power, orchestrating grand enterprises, and manifesting abundance.',
    expression: 'Executive authority, strategic courage, organizational mastery, and karmic fairness.',
    soulUrge: 'Yearning to achieve significant material impact, leave an enduring legacy, and lead ethically.'
  },
  9: {
    title: 'The Humanitarian & Sage',
    lifePath: 'Your path is universal compassion, global consciousness, spiritual completion, and selfless service.',
    expression: 'Broad philosophical empathy, artistic vision, generosity of spirit, and wisdom.',
    soulUrge: 'Longing to elevate humanity, forgive past chapters, and contribute to the collective good.'
  },
  11: {
    title: 'Master Number 11: The Illuminated Visionary',
    lifePath: 'A master path of high spiritual intuition, psychic sensitivity, and channeling inspirational light.',
    expression: 'Electrifying intuition, visionary insight, bridging practical reality with transcendent awareness.',
    soulUrge: 'Calling to serve as a beacon of illumination and uplift human consciousness.'
  },
  22: {
    title: 'Master Number 22: The Master Builder',
    lifePath: 'A master path of translating grand spiritual ideals into monumental, tangible worldly structures.',
    expression: 'Extraordinary executive vision combined with pragmatic engineering of collective systems.',
    soulUrge: 'Desire to construct enduring institutions that elevate generations.'
  },
  33: {
    title: 'Master Number 33: The Master Teacher & Healer',
    lifePath: 'A master path of selfless cosmic compassion, uplifting the vulnerable, and teaching through love.',
    expression: 'Profound devotional healing, spiritual mentorship, and radiating unconditional grace.',
    soulUrge: 'Total devotion to the spiritual awakening and comfort of all living beings.'
  }
};

export function calculateNumerology(
  birthDateStr?: string,
  fullNameStr?: string,
  motherNameStr?: string
): NumerologyCalculations {
  let lifePathNumber = 7;
  if (birthDateStr) {
    const parts = birthDateStr.split(/[-/]/);
    if (parts.length === 3) {
      const yearSum = parts[0].split('').reduce((a, b) => a + parseInt(b, 10), 0);
      const monthSum = parts[1].split('').reduce((a, b) => a + parseInt(b, 10), 0);
      const daySum = parts[2].split('').reduce((a, b) => a + parseInt(b, 10), 0);

      const rYear = reduceNumber(yearSum);
      const rMonth = reduceNumber(monthSum);
      const rDay = reduceNumber(daySum);

      lifePathNumber = reduceNumber(rYear + rMonth + rDay, true);
    }
  }

  const nameClean = (fullNameStr || 'Seeker of Truth').toLowerCase().replace(/[^a-z]/g, '');

  let expressionSum = 0;
  let soulUrgeSum = 0;
  let personalitySum = 0;

  for (const char of nameClean) {
    const val = PYTHAGOREAN_MAP[char] || 0;
    expressionSum += val;
    if (VOWELS.has(char)) {
      soulUrgeSum += val;
    } else {
      personalitySum += val;
    }
  }

  const expressionNumber = reduceNumber(expressionSum, true);
  const soulUrgeNumber = reduceNumber(soulUrgeSum, true);
  const personalityNumber = reduceNumber(personalitySum, false);
  const nameVibrationNumber = reduceNumber(expressionSum, false);

  let motherNameVibration: number | undefined = undefined;
  let motherNameSignificance: string | undefined = undefined;

  if (motherNameStr && motherNameStr.trim()) {
    const motherClean = motherNameStr.toLowerCase().replace(/[^a-z]/g, '');
    let mSum = 0;
    for (const char of motherClean) {
      mSum += PYTHAGOREAN_MAP[char] || 0;
    }
    motherNameVibration = reduceNumber(mSum, false);
    const mMeaning = NUMBER_MEANINGS[motherNameVibration] || NUMBER_MEANINGS[6];
    motherNameSignificance = `The symbolic heritage of your maternal root resonates with vibration ${motherNameVibration} (${mMeaning.title}), suggesting an underlying protective stream of ancestral resilience and intuitive endurance.`;
  }

  const lpMeaning = NUMBER_MEANINGS[lifePathNumber] || NUMBER_MEANINGS[7];
  const expMeaning = NUMBER_MEANINGS[expressionNumber] || NUMBER_MEANINGS[1];
  const suMeaning = NUMBER_MEANINGS[soulUrgeNumber] || NUMBER_MEANINGS[9];
  const persMeaning = NUMBER_MEANINGS[personalityNumber] || NUMBER_MEANINGS[4];

  return {
    lifePathNumber,
    expressionNumber,
    soulUrgeNumber,
    personalityNumber,
    nameVibrationNumber,
    motherNameVibration,
    pinnacleNumbers: [
      reduceNumber(lifePathNumber + expressionNumber, false),
      reduceNumber(expressionNumber + soulUrgeNumber, false),
      reduceNumber(soulUrgeNumber + personalityNumber, false)
    ],
    challengeNumbers: [
      Math.abs(lifePathNumber - expressionNumber),
      Math.abs(expressionNumber - soulUrgeNumber)
    ],
    interpretations: {
      lifePath: `${lpMeaning.title}: ${lpMeaning.lifePath}`,
      expression: `${expMeaning.title}: ${expMeaning.expression}`,
      soulUrge: `${suMeaning.title}: ${suMeaning.soulUrge}`,
      personality: `Outer Impression (${persMeaning.title}): ${persMeaning.expression}`,
      motherNameSignificance
    }
  };
}
