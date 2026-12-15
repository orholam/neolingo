// Maldovian glyphs, from BrotherScriptPainted.otf (public/fonts/).
//
// The glyphs are signs, not Latin letters: each of the 23 signs has its own
// sound (its phonetic transcription, e.g. g01 = "ne"), and g10 is a space
// separator with no sound. Canonical text encoding is the font's Private
// Use mappings U+E000–U+E016 (one code point per sign, in glyph order);
// store Maldovian text as those glyph characters and render it with
// .font-maldovian, recording pronunciation separately as Latin phonetic
// transcription (e.g. a dictionary entry's `phonetic` field). The .otf's
// cmap also binds Latin A–W keys to the same glyphs; that is only a typing
// encoding in the font file, not an alphabet correspondence.
//
// The font covers only these 23 signs (no digits or punctuation) and its
// .notdef is empty, so unsupported characters render blank. Individual
// glyph sources live in public/fonts/maldovian-glyphs/.
const PHONETICS = [
  'ne', // g01
  'zit', // g02
  'ann', // g03
  'zd', // g04
  'hughj', // g05
  'tiek', // g06
  'hou', // g07
  'che', // g08
  'du', // g09
  '(space)', // g10 — separator, no sound
  'fy', // g11
  'ja', // g12
  'chi', // g13
  'pa', // g14
  'ahltu', // g15
  'mon', // g16
  'shnl', // g17
  'bu', // g18
  'selg', // g19
  'tzhrue', // g20
  'xni', // g21
  'zith', // g22
  'neyg', // g23
]

export const MALDOVIAN_GLYPHS = PHONETICS.map((phonetic, i) => {
  const n = String(i + 1).padStart(2, '0')
  const codePointNumber = 0xe000 + i
  return {
    glyphChar: String.fromCodePoint(codePointNumber),
    glyphId: `g${n}`,
    phonetic,
    svg: `/fonts/maldovian-glyphs/glyph-${n}.svg`,
    codePoint: `U+${codePointNumber.toString(16).toUpperCase().padStart(4, '0')}`,
  }
})
