// Headwords are stored as Maldovian glyph characters (Private Use
// U+E000–U+E016, one JSON object per line in maldovianDictionary.jsonl) and
// rendered in the BrotherScriptPainted font; pronunciation lives in each
// entry's separate `phonetic` Latin transcription. See maldovianGlyphs.js.
import rawDictionary from './maldovianDictionary.jsonl?raw'

function parseDictionary(raw) {
  if (!raw) return []

  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => {
      try {
        return JSON.parse(line)
      } catch {
        return null
      }
    })
    .filter(Boolean)
    .sort((a, b) => {
      const ha = (a.headword || '').toLowerCase()
      const hb = (b.headword || '').toLowerCase()
      if (ha < hb) return -1
      if (ha > hb) return 1
      return 0
    })
}

export const maldovianDictionary = parseDictionary(rawDictionary)
