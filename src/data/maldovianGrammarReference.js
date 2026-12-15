import { MALDOVIAN_GLYPHS } from './maldovianGlyphs'

/**
 * Maldovian grammar cheat-sheet for the in-app reference page.
 * The glyph chart mirrors the Korean Hangul tables: sign in column 1
 * (rendered in the BrotherScriptPainted font via `scriptFont`), then its
 * sound, font glyph id, and Private Use code point. The signs are not
 * Latin letters — each is identified by its sound.
 */
export const maldovianGrammarReference = {
  id: 'maldovian',
  title: 'Maldovian grammar',
  subtitle: 'Cheat sheet for the Maldovian glyphs (BrotherScriptPainted).',
  note: 'New course — the writing system is documented here first; grammar rules will be added as the course is built out.',
  accent: 'teal',

  sections: [
    {
      id: 'glyphs',
      title: 'Maldovian glyphs',
      blurb:
        'The 23 signs of the BrotherScriptPainted font, each with its sound. g10 is a space separator.',
      scriptFont: 'maldovian',
      columns: ['Glyph', 'Phonetic', 'Font glyph', 'Private Use'],
      rows: MALDOVIAN_GLYPHS.map((glyph) => [
        glyph.glyphChar,
        glyph.phonetic,
        glyph.glyphId,
        glyph.codePoint,
      ]),
      tip: 'g10 is a space separator with no sound, and g15 (“ahltu”) is drawn double-width. The font’s fallback glyph is empty, so any character outside these 23 signs renders blank.',
    },
    {
      id: 'writing',
      title: 'Writing Maldovian',
      items: [
        {
          label: 'Signs',
          value:
            '23 glyphs, each with its own sound (ne, zit, ann, zd, …). They are not letters of the Latin alphabet.',
        },
        {
          label: 'Sounds',
          value:
            'Every sign except the g10 space separator has a sound, listed in the Phonetic column above. Phonetic spellings are Latin transcription, so they can use letters like x, y, and z that have no glyphs.',
        },
        {
          label: 'Encoding',
          value:
            'Store Maldovian text as Private Use characters U+E000–U+E016 (one per sign, in glyph order) and render it in the BrotherScriptPainted font. Record pronunciation separately as Latin phonetic transcription.',
        },
        {
          label: 'Coverage',
          value:
            'Only these 23 signs exist so far — digits and punctuation have no glyphs, so avoid them in Maldovian text for now.',
        },
        {
          label: 'g15',
          value: 'The g15 sign (“ahltu”) is drawn double-width, like a compound sign.',
        },
      ],
    },
  ],
}
