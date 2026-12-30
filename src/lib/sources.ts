// Every research claim on the site rests on this list. Each entry says what was found, and how far it reaches.
// Checked 30 December 2026. To add one, read the source first, then write its limits as plainly as its finding.

export interface Source {
  topic: string
  finding: string
  reach: string
  cite: string
  url: string
}

export const SOURCES: Source[] = [
  {
    topic: 'Meditation and anxiety',
    finding: 'In a review of 47 randomised trials of meditation, with 3,515 people, the mindfulness programmes brought a small to moderate improvement in anxiety.',
    reach: 'The effect was smaller three to six months later. Most programmes ran for weeks, with a teacher.',
    cite: 'Goyal and colleagues, JAMA Internal Medicine, 2014',
    url: 'https://pubmed.ncbi.nlm.nih.gov/24395196/',
  },
  {
    topic: 'Mindfulness beside medication',
    finding: 'In a trial of 276 adults with anxiety disorders, an eight-week mindfulness course worked about as well as a common medication.',
    reach: 'One trial of a taught course. Changes to medication belong with a clinician.',
    cite: 'Hoge and colleagues, JAMA Psychiatry, 2023',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9647561/',
  },
  {
    topic: 'Slow breathing and the heart',
    finding: 'A review of 223 studies found that slow breathing raises heart rate variability, a sign of the body’s calming system at work.',
    reach: 'The review measured the heart. How we feel is a separate question.',
    cite: 'Laborde and colleagues, Neuroscience & Biobehavioral Reviews, 2022',
    url: 'https://doi.org/10.1016/j.neubiorev.2022.104711',
  },
  {
    topic: 'Stress in the body',
    finding: 'A review of 45 randomised trials found that meditation lowered markers of stress, including cortisol, blood pressure and heart rate.',
    reach: 'A later review found the cortisol benefit mostly among people already under strain.',
    cite: 'Pascoe and colleagues, Journal of Psychiatric Research, 2017',
    url: 'https://pubmed.ncbi.nlm.nih.gov/28863392/',
  },
  {
    topic: 'Stepping away and new ideas',
    finding: 'A review of 117 studies found that setting a problem aside helps us solve it later, most of all when the task calls for many ideas.',
    reach: 'A modest effect, found with short breaks in experiments.',
    cite: 'Sio and Ormerod, Psychological Bulletin, 2009',
    url: 'https://pubmed.ncbi.nlm.nih.gov/19210055/',
  },
  {
    topic: 'Time away from work',
    finding: 'A 2025 review of 32 studies found that vacations improve wellbeing. Mentally letting go of work appears to help most.',
    reach: 'Researchers still disagree on how long the benefit lasts. An earlier review saw it fade soon after work resumed.',
    cite: 'Grant and colleagues, Journal of Applied Psychology, 2025, reported by the British Psychological Society',
    url: 'https://www.bps.org.uk/research-digest/holiday-benefits-last-longer-we-thought',
  },
  {
    topic: 'Moving and breathing together',
    finding: 'A review of experiments found that people who move in time with each other feel closer and cooperate more.',
    reach: 'The effects are small to medium, and some researchers think expectation explains part of them. These studies gathered people in one place.',
    cite: 'Mogan, Fischer and Bulbulia, Journal of Experimental Social Psychology, 2017',
    url: 'https://doi.org/10.1016/j.jesp.2017.03.009',
  },
  {
    topic: 'Hearts in a choir',
    finding: 'When people sang together in unison, their heart rates rose and fell at the same time, guided by shared breathing.',
    reach: 'A small study of healthy 18-year-olds.',
    cite: 'Vickhoff and colleagues, Frontiers in Psychology, 2013',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3705176/',
  },
  {
    topic: 'The cost of strain at work',
    finding: 'Depression and anxiety cost the world about 12 billion working days a year, and US$ 1 trillion in lost productivity.',
    reach: 'This shows the size of the need. It measures no single remedy.',
    cite: 'World Health Organization, Mental health at work',
    url: 'https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work',
  },
  {
    topic: 'A designer’s time off',
    finding: 'Every seven years, designer Stefan Sagmeister closes his studio for a year. He traces the work that follows back to that time.',
    reach: 'One person’s account, and the spark for our own three days.',
    cite: 'Stefan Sagmeister, The power of time off, TED',
    url: 'https://www.ted.com/talks/stefan_sagmeister_the_power_of_time_off',
  },
]
