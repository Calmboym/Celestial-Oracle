// Dream Interpretation & Symbolic Archetype Engine

export interface DreamSymbolPattern {
  keyword: string;
  archetype: string;
  coreMeanings: string[];
  psychologicalContext: string;
  reflectiveQuestions: string[];
}

export const DREAM_SYMBOLS: Record<string, DreamSymbolPattern> = {
  water: {
    keyword: 'water',
    archetype: 'The Subconscious & Emotional Tide',
    coreMeanings: ['Emotional state', 'Deep unconscious currents', 'Purification or feeling overwhelmed'],
    psychologicalContext: 'Water often reflects the fluidity and volume of emotions currently moving beneath your conscious surface. Clear water indicates emotional lucidity; turbulent waters suggest unresolved inner currents.',
    reflectiveQuestions: [
      'What emotions have you recently felt were too vast to fully articulate?',
      'Are you allowing yourself to flow with change, or attempting to hold back the tide?'
    ]
  },
  flying: {
    keyword: 'flying',
    archetype: 'Transcendence, Freedom & Perspective',
    coreMeanings: ['Desire for liberation', 'Rising above constraints', 'Higher vantage point'],
    psychologicalContext: 'Flight dreams frequently symbolize a subconscious urge to rise above day-to-day limitations or to observe an earthly dilemma from an expansive, objective altitude.',
    reflectiveQuestions: [
      'Where in your waking life do you feel an urge to break free from heavy expectations?',
      'What situation becomes clearer when you view it from a higher bird\'s-eye view?'
    ]
  },
  falling: {
    keyword: 'falling',
    archetype: 'Surrender, Loss of Control & Grounding',
    coreMeanings: ['Fear of uncertainty', 'Release of tight control', 'Insecurity about foundation'],
    psychologicalContext: 'Falling often emerges when your conscious mind is exhausted from maintaining rigid control. It is an invitation from the subconscious to trust the ground beneath you.',
    reflectiveQuestions: [
      'What outcomes have you been trying anxiously to micromanage?',
      'What would happen if you allowed yourself to be supported rather than carrying everything alone?'
    ]
  },
  door: {
    keyword: 'door',
    archetype: 'Threshold, Opportunity & Transition',
    coreMeanings: ['New life chapter', 'Unlocking hidden aspects of self', 'Hesitation at the threshold'],
    psychologicalContext: 'Doors represent the transitional boundary between who you have been and the unexplored potential awaiting your conscious choice to cross.',
    reflectiveQuestions: [
      'What new opportunity stands before you that you have felt hesitant to step through?',
      'What old room or cycle needs to be gently closed before the new door can be honored?'
    ]
  },
  snake: {
    keyword: 'snake',
    archetype: 'Kundalini, Rebirth & Instinctual Healing',
    coreMeanings: ['Shedding old skin', 'Instinctive intuition', 'Deep healing and transformation'],
    psychologicalContext: 'In traditional dream psychology, serpents embody the primordial life-force, the shedding of outgrown identities, and the awakening of profound intuitive discernment.',
    reflectiveQuestions: [
      'What outdated layer of identity or habit is ready to be shed like dry skin?',
      'How can you honor your instinctual bodily wisdom in a current decision?'
    ]
  },
  house: {
    keyword: 'house',
    archetype: 'The Architecture of the Self',
    coreMeanings: ['Internal psyche', 'Different rooms representing facets of life', 'Hidden chambers'],
    psychologicalContext: 'A house in dream symbolism mirrors your total psyche. Finding secret rooms suggests undiscovered creative talents or forgotten memories waiting to be integrated.',
    reflectiveQuestions: [
      'Which room or area of your personal life feels neglected and in need of light?',
      'What forgotten passion or creative talent might be waiting in your subconscious "secret room"?'
    ]
  }
};

export function analyzeDreamInput(description: string, emotions?: string) {
  const descLower = description.toLowerCase();
  const matchedSymbols: DreamSymbolPattern[] = [];

  for (const [key, pattern] of Object.entries(DREAM_SYMBOLS)) {
    if (descLower.includes(key)) {
      matchedSymbols.push(pattern);
    }
  }

  if (matchedSymbols.length === 0) {
    matchedSymbols.push({
      keyword: 'journey',
      archetype: 'The Soul Quest & Internal Horizon',
      coreMeanings: ['Inner exploration', 'Subconscious sorting', 'Integration of life themes'],
      psychologicalContext: 'Your dream represents a symbolic sorting of recent waking impressions, translating emotional nuances into vivid personal metaphors.',
      reflectiveQuestions: [
        'What subtle feeling has stayed with you since you woke from this dream?',
        'How does the atmosphere of the dream mirror your current waking priorities?'
      ]
    });
  }

  return {
    matchedSymbols,
    emotionalTone: emotions || 'Reflective contemplation',
    synthesis: `The imagery of your dream brings forth themes around ${matchedSymbols.map((s) => s.archetype).join(' and ')}. Rather than predicting a literal event, the dream acts as an emotional mirror highlighting subconscious processing.`
  };
}
