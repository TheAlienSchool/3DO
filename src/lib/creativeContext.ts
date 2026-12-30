import { EVENT } from './event'
import { PLACE_LIST } from '@/world/places'

/** One source of truth for the voice, look and sound of Three Days Off. Shared at /creative-context. */
export const creativeContext = {
  meta: { name: 'Three Days Off', version: '1.0', updated: '2026-12-30', home: 'https://threedaysoff.com', creator: 'Kamau Zuberi Akabueze', school: 'The Alien School', next: EVENT.short },
  philosophy: {
    promise: 'Three Days Off prepares us for what matters.',
    movementLine: 'The light we carry, and what it can become.',
    stance: 'Rest is activism.',
    practice: ['Pause :: Mind', 'Breathe :: Body', 'Observe :: Spirit'],
    movement: 'Lantern :: Lighthouse :: Network',
    breath: 'Four seconds in, six seconds out, read from the clock, so everyone shares one breath.',
  },
  tokens: {
    colour: { 'Warm cream': '#F5F1E8', 'Paper': '#F8F4EA', 'Deep brown': '#2C1810', 'Sage': '#6B8E6B', 'Sage for words': '#4A6A4C', 'Night': '#071518', 'Ocean teal': '#325259', 'Lantern glow': '#FFFEDB', 'Amber': '#F7C47A' },
    type: 'Inter, served from our own site',
    material: 'Folded paper, lit from inside',
    light: 'One flame. Every place faces it.',
    sound: 'A low D chord that opens on the inhale and settles on the exhale. Made live, by invitation.',
  },
  voice: {
    'Speak as we': 'Our and we, so the reader is already inside.',
    'Say what is': 'Lead with the outcome and the invitation.',
    'Leave room': 'A double colon :: marks a breath between two ideas.',
    'Stay true': 'Claims carry their source. Safety and privacy lines keep their plain words.',
  },
  glossary: {
    Light: 'What each of us carries, and what this movement passes on.',
    Stones: 'What settles over the light: exhaustion, noise, isolation, everything unanswered.',
    Lantern: 'Our own clarity, and also a phone in a paper shade that lights when someone breathes.',
    Lighthouse: 'What our clarity becomes for others.',
    'Breathing room': 'The live, anonymous count of who is here now.',
    'Practice space': 'A venue that opens its door to three days of rest.',
  },
  journey: ['Arrive :: one breath lights the candle', 'Pause :: the stones come down', 'Breathe :: the second shade opens', 'Observe :: the third shade opens', 'Shine :: the light crosses the hills', 'Map :: every page is a place', 'Keep :: a lantern to carry home'],
  places: PLACE_LIST.map((place) => ({ name: place.name, path: place.href, holds: place.line, within: place.pages.map((page) => page.href) })),
}
