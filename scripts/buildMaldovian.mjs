// Generates Maldovian content from glyph codes / sounds:
//   src/data/maldovianDictionary.jsonl
//   src/data/maldovianExerciseData.js
//   src/data/maldovianCourseData.js
// Run: node scripts/buildMaldovian.mjs
// Edit WORDS (vocabulary) or LESSONS (exercise specs, by English gloss)
// below and re-run; do not edit the generated data files directly.
// Glyphs are signs identified by their sounds (see
// src/data/maldovianGlyphs.js); text is encoded at U+E000–U+E016.
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { MALDOVIAN_GLYPHS } from '../src/data/maldovianGlyphs.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const byId = new Map(MALDOVIAN_GLYPHS.map((g) => [g.glyphId, g]))
const bySound = new Map(MALDOVIAN_GLYPHS.map((g) => [g.phonetic, g]))

// Compact glyph codes as given, e.g. "g9g2g18g19". Every code is prefixed
// with "g", so each digit run is exactly one glyph number (1–23).
function parseCodes(spec) {
  const parts = spec.match(/g\d{1,2}/g) || []
  if (parts.join('') !== spec) throw new Error(`unparsable glyph codes: ${spec}`)
  return parts.map((code) => {
    const num = Number(code.slice(1))
    if (num < 1 || num > 23) throw new Error(`glyph code out of range: ${code}`)
    const glyph = byId.get('g' + String(num).padStart(2, '0'))
    if (!glyph) throw new Error(`unknown glyph code ${code}`)
    return glyph
  })
}

// Sound specs as given, e.g. "ne ja bu selg". Sounds are unique per glyph;
// the token "space" maps to the g10 separator.
function parseSounds(spec) {
  return spec.split(/\s+/).filter(Boolean).map((token) => {
    const glyph = token === 'space' ? byId.get('g10') : bySound.get(token)
    if (!glyph) throw new Error(`unknown sound token ${token}`)
    return glyph
  })
}

// Hyphen-join per-glyph sounds; the g10 separator becomes a real space.
function joinPhonetic(glyphs) {
  let out = ''
  for (const glyph of glyphs) {
    if (glyph.phonetic === '(space)') {
      out += ' '
    } else {
      out += (out && !out.endsWith(' ') ? '-' : '') + glyph.phonetic
    }
  }
  return out.trim()
}

const WORDS = [
  { codes: 'g12g16g7g16g13', senses: ['be'] },
  { codes: 'g16g21g16g4g16', senses: ['to'] },
  { codes: 'g22g17g16g12g12', senses: ['of'] },
  { codes: 'g9g2g18g19', senses: ['and'] },
  { codes: 'g20g3g4g13', senses: ['have'] },
  { codes: 'g6g18', senses: ['a'] },
  { codes: 'g15g16g22', senses: ['in'] },
  { codes: 'g23g5g3g16', senses: ['run'] },
  { codes: 'g17g13g22g16', senses: ['walk'] },
  { codes: 'g21g13g21', senses: ['sit'] },
  { codes: 'g18g16g18', senses: ['-ly'] },
  { codes: 'g8g3', senses: ['electricity'] },
  { codes: 'g4g14g2g12', senses: ['singing'] },
  { codes: 'g5g23g13', senses: ['without'] },
  { codes: 'g19g22g21', senses: ['outside'] },
  { codes: 'g9g14g16g8', senses: ['defense'] },
  { codes: 'g14g3', senses: ['gong'] },
  { codes: 'g20g11g1', senses: ['sick'] },
  { codes: 'g11g1g18g13', senses: ['here'] },
  { codes: 'g16g11g16g16g20', senses: ['know'] },
  { codes: 'g6g16g2g2', senses: ['what'] },
  { codes: 'g21g4', senses: ['she'] },
  { codes: 'g3g3g15', senses: ['he'] },
  { codes: 'g2g9g22g22', senses: ['mama'] },
  { codes: 'g7g19', senses: ['dad'] },
  { codes: 'g1g1g6g16', senses: ['mom'] },
  { codes: 'g21g17g7', senses: ['daddy'] },
  { codes: 'g13g12g22', senses: ['no one'] },
  { codes: 'g3g17g20g21g22', senses: ['people'] },
  { codes: 'g1g13g1', senses: ['him'] },
  { codes: 'g15g18g22', senses: ['word'] },
  { codes: 'g12g4g17', senses: ['please'] },
  { codes: 'g5g22', senses: ['S'] },
  { codes: 'g22g22g3g16', senses: ['key'] },
  { codes: 'g7g2', senses: ['okay'] },
  { codes: 'g19g4g4g21', senses: ['the'] },
  { codes: 'g21g15', senses: ['bathroom'] },
  { codes: 'g18g18g4g17', senses: ['food'] },
  { codes: 'g1g6g18g22g7', senses: ['that'] },
  { sounds: 'ne ja bu selg', senses: ['you'] },
  { sounds: 'hughj mon', senses: ['stop'] },
  { sounds: 'xni zd', senses: ['why'] },
  { sounds: 'ann du ahltu', senses: ['continue'] },
  { sounds: 'tzhrue shnl', senses: ['need'] },
  { sounds: 'du zit bu', senses: ['alphabet'] },
  { sounds: 'zith fy tiek hou', senses: ['where'] },
  { sounds: 'chi neyg', senses: ['when'] },
  { sounds: 'neyg zith du', senses: ['that'] },
  { sounds: 'chi', senses: ['I'] },
  { sounds: 'mon ann hughj tzhrue', senses: ['how'] },
  { sounds: 'shnl ja', senses: ['reason'] },
  { sounds: 'ann', senses: ['there'] },
  { sounds: 'zd tzhrue', senses: ['no'] },
  { sounds: 'ne ja bu selg space hughj mon', senses: ['you stop'] },
  { sounds: 'tiek zd', senses: ['do'] },
  { sounds: 'hughj zith mon', senses: ['man'] },
  { sounds: 'fy shnl ja', senses: ['woman'] },
  { sounds: 'mon hughj', senses: ['fortress'] },
  { sounds: 'du xni', senses: ['time'] },
  { sounds: 'zith fy tiek ne', senses: ['does'] },
  { sounds: 'tiek', senses: ['-ing'] },
  { sounds: 'ja zd', senses: ['is'] },
  { sounds: 'chi bu', senses: ['then'] },
  { sounds: 'fy hou', senses: ['they'] },
  { sounds: 'neyg hughj zith', senses: ['should'] },
]

const escPUA = (s) =>
  [...s].map((c) => '\\u' + c.codePointAt(0).toString(16).padStart(4, '0')).join('')

const glyphsByGloss = new Map()
const vocabEntries = WORDS.map(({ codes, sounds, senses }) => {
  const glyphs = codes ? parseCodes(codes) : parseSounds(sounds)
  if (!glyphsByGloss.has(senses[0])) glyphsByGloss.set(senses[0], glyphs)
  return {
    headword: glyphs.map((g) => g.glyphChar).join(''),
    phonetic: joinPhonetic(glyphs),
    senses,
    source: 'NeoLingo Maldovian core vocabulary',
  }
})

const dictLines = vocabEntries.map((entry) =>
  JSON.stringify({ ...entry, headword: '@@HW@@' }).split('@@HW@@').join(escPUA(entry.headword))
)
writeFileSync(join(root, 'src/data/maldovianDictionary.jsonl'), dictLines.join('\n') + '\n', 'utf8')

// --- Lessons -------------------------------------------------------------
// First entry wins for a gloss (the duplicate "that" is never referenced).
const byGloss = new Map()
for (const entry of vocabEntries) {
  if (!byGloss.has(entry.senses[0])) byGloss.set(entry.senses[0], entry)
}
function word(gloss) {
  const entry = byGloss.get(gloss)
  if (!entry) throw new Error(`lesson references unknown gloss "${gloss}"`)
  return entry
}
const G = (gloss) => word(gloss).headword
const SND = (gloss) => word(gloss).phonetic
function assert(cond, msg) {
  if (!cond) throw new Error(msg)
}
function assertDistinct(values, label) {
  assert(new Set(values).size === values.length, `duplicate ${label}: ${values.join(', ')}`)
}

function mcMeaning(target, options, correct) {
  assert(options[correct] === target, `mcMeaning ${target}: options[${correct}] is not the target`)
  assertDistinct(options, 'gloss options')
  options.forEach((g) => word(g))
  return {
    type: 'multiple-choice',
    question: 'What does this Maldovian word mean?',
    text: G(target),
    phonetic: SND(target),
    options: [...options],
    correct,
    xp: 10,
  }
}
const glyphOption = (gloss) => `${G(gloss)} [${SND(gloss)}]`
function mcWord(target, options, correct) {
  assert(options[correct] === target, `mcWord ${target}: options[${correct}] is not the target`)
  assertDistinct(options, 'gloss options')
  return {
    type: 'multiple-choice',
    question: `Which Maldovian word means "${target}"?`,
    options: options.map(glyphOption),
    correct,
    xp: 10,
  }
}
function matchPairs(question, glosses) {
  assertDistinct(glosses, 'match glosses')
  return {
    type: 'match-pairs',
    question,
    pairs: glosses.map((gloss) => ({ english: gloss, dadjo: glyphOption(gloss) })),
    xp: 10,
  }
}
function fillBlank(target, options, correct) {
  assert(options[correct] === target, `fillBlank ${target}: options[${correct}] is not the target`)
  assertDistinct(options, 'gloss options')
  return {
    type: 'fill-blank',
    question: 'Complete with the right word:',
    text: `___ means "${target}"`,
    options: options.map(glyphOption),
    correct,
    xp: 10,
  }
}
function translateSound(target) {
  const firstSound = SND(target).split(/[- ]/)[0]
  return {
    type: 'translate',
    question: `Type the sound of "${target}":`,
    text: target,
    answer: SND(target),
    hint: `Starts with "${firstSound}" - write each glyph sound with hyphens, like in the dictionary.`,
    xp: 10,
  }
}
// Teaching card shown before a word is ever quizzed. Every gloss used by a
// later exercise in a lesson (or an earlier lesson) must appear in a learn()
// exercise first, so lessons start from zero knowledge.
function learn(words, question = 'Learn these words:') {
  assertDistinct(words, 'learn glosses')
  return {
    type: 'learn',
    question,
    items: words.map((gloss) => ({ text: G(gloss), phonetic: SND(gloss), meaning: gloss })),
    xp: 10,
  }
}
function mcPhrase(words, options, correct) {
  const phrase = words.join(' ')
  assert(options[correct] === phrase, `mcPhrase ${phrase}: options[${correct}] is not the target`)
  assertDistinct(options, 'gloss options')
  const glyphs = words.flatMap((w, i) => [
    ...(i ? [byId.get('g10')] : []),
    ...(glyphsByGloss.get(w) ?? (() => { throw new Error(`mcPhrase: unknown word "${w}"`) })()),
  ])
  return {
    type: 'multiple-choice',
    question: 'What does this Maldovian phrase mean?',
    text: glyphs.map((g) => g.glyphChar).join(''),
    phonetic: joinPhonetic(glyphs),
    options: [...options],
    correct,
    xp: 10,
  }
}

const LESSONS = [
  {
    id: 401,
    name: 'People & family',
    unit: 401,
    exercises: [
      learn(['I', 'you', 'he', 'she', 'they', 'him'], 'Learn the pronouns:'),
      learn(['man', 'woman', 'mama', 'mom', 'dad', 'daddy', 'people', 'no one'], 'Learn people & family words:'),
      matchPairs('Match the family words:', ['mama', 'mom', 'dad', 'daddy']),
      mcMeaning('I', ['I', 'you', 'he', 'she'], 0),
      mcWord('she', ['he', 'she', 'they', 'man'], 1),
      fillBlank('they', ['they', 'he', 'she', 'I'], 0),
      mcMeaning('people', ['man', 'people', 'no one', 'woman'], 1),
      mcWord('him', ['he', 'they', 'him', 'she'], 2),
      translateSound('man'),
    ],
  },
  {
    id: 402,
    name: 'Actions',
    unit: 401,
    exercises: [
      learn(['be', 'have', 'do', 'does', 'run', 'walk', 'sit', 'stop'], 'Learn action words:'),
      learn(['continue', 'singing', 'need', 'should'], 'More action words:'),
      matchPairs('Match the movement words:', ['run', 'walk', 'sit', 'stop']),
      mcMeaning('run', ['run', 'walk', 'sit', 'stop'], 0),
      mcWord('continue', ['stop', 'continue', 'run', 'walk'], 1),
      fillBlank('need', ['should', 'need', 'do', 'does'], 1),
      mcMeaning('singing', ['run', 'singing', 'sit', 'stop'], 1),
      translateSound('have'),
      mcPhrase(['I', 'have'], ['you have', 'I have', 'I know', 'she has'], 1),
      mcPhrase(['you', 'stop'], ['you stop', 'you', 'stop', 'please'], 0),
    ],
  },
  {
    id: 403,
    name: 'Questions & essentials',
    unit: 402,
    exercises: [
      learn(['what', 'why', 'how', 'when', 'where', 'here', 'there'], 'Learn question & place words:'),
      learn(['please', 'okay', 'no', 'word', 'alphabet', 'reason', 'S', 'is'], 'Learn essential words:'),
      matchPairs('Match the question words:', ['what', 'why', 'how', 'when']),
      mcMeaning('where', ['where', 'here', 'there', 'when'], 0),
      mcWord('please', ['okay', 'please', 'no', 'word'], 1),
      fillBlank('here', ['there', 'here', 'where', 'when'], 1),
      mcMeaning('alphabet', ['word', 'reason', 'alphabet', 'S'], 2),
      mcWord('no', ['no', 'there', 'here', 'okay'], 0),
      translateSound('what'),
      mcPhrase(['she', 'is'], ['he is', 'they are', 'she is', 'she has'], 2),
    ],
  },
  {
    id: 404,
    name: 'Things & suffixes',
    unit: 402,
    exercises: [
      learn(['food', 'bathroom', 'fortress', 'gong', 'electricity', 'sick'], 'Learn thing words:'),
      learn(['outside', 'in', 'without', 'defense', 'time', '-ly', '-ing'], 'More everyday words:'),
      matchPairs('Match the thing words:', ['bathroom', 'fortress', 'gong', 'electricity']),
      mcMeaning('food', ['food', 'bathroom', 'fortress', 'gong'], 0),
      mcWord('sick', ['food', 'sick', 'outside', 'time'], 1),
      fillBlank('-ing', ['-ly', '-ing', 'and', 'the'], 1),
      mcWord('-ly', ['-ing', 'the', '-ly', 'then'], 2),
      translateSound('outside'),
      mcPhrase(['please', 'stop'], ['you stop', 'please stop', 'stop', 'please'], 1),
    ],
  },
]

const templates = Object.fromEntries(LESSONS.map((l) => [l.id, l.exercises]))
const exerciseBody = JSON.stringify(templates, null, 2).replace(
  /[\uE000-\uE016]/g,
  (ch) => '\\u' + ch.codePointAt(0).toString(16).padStart(4, '0')
)
writeFileSync(
  join(root, 'src/data/maldovianExerciseData.js'),
  [
    '// Maldovian lesson exercises (lessons 401-404).',
    '// Generated by scripts/buildMaldovian.mjs - edit the lesson specs there',
    '// and re-run it; do not edit this file directly. Glyph headwords are',
    '// written as \\uXXXX escapes (Private Use U+E000-U+E016); match-pairs',
    '// uses "dadjo" as the target-language field, like the other languages.',
    `export const maldovianExerciseTemplates = ${exerciseBody}`,
    '',
  ].join('\n'),
  'utf8'
)

const lessonMeta = (lesson) => ({
  id: lesson.id,
  name: lesson.name,
  exerciseCount: lesson.exercises.length,
  xp: 20,
})
const courseData = {
  language: 'Maldovian',
  code: 'maldovian',
  nativeName: 'Maldovian',
  description: 'Glyphs, sounds, and everyday words',
  icon: '🗿',
  sections: [
    {
      id: 401,
      title: 'First Maldovian',
      units: [
        {
          id: 401,
          title: 'People & actions',
          communicationGoal: 'Name people and say what they do',
          levels: [{ id: 401, title: 'Level 1', lessons: LESSONS.filter((l) => l.unit === 401).map(lessonMeta) }],
        },
        {
          id: 402,
          title: 'Questions & everyday words',
          communicationGoal: 'Ask questions and talk about everyday things',
          levels: [{ id: 402, title: 'Level 1', lessons: LESSONS.filter((l) => l.unit === 402).map(lessonMeta) }],
        },
      ],
    },
  ],
}
writeFileSync(
  join(root, 'src/data/maldovianCourseData.js'),
  [
    '// Maldovian course structure: Sections -> Units -> Levels -> Lessons.',
    '// Generated by scripts/buildMaldovian.mjs - edit the lesson specs there',
    '// and re-run it; do not edit this file directly. Lesson IDs start at',
    '// 401 so they do not collide with Dadjo (1-10), Sumerian (101-103),',
    '// Korean (201-204), or French (301-304).',
    `export const maldovianData = ${JSON.stringify(courseData, null, 2)}`,
    '',
  ].join('\n'),
  'utf8'
)

console.log(`Wrote ${vocabEntries.length} dictionary entries and ${LESSONS.length} lessons (${LESSONS.reduce((n, l) => n + l.exercises.length, 0)} exercises).`)
