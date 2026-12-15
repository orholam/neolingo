import DictionaryView from '../components/DictionaryView'
import { maldovianDictionary } from '../data/maldovianDictionary'
import { maldovianData } from '../data/maldovianCourseData'
import { MALDOVIAN_GLYPHS } from '../data/maldovianGlyphs'

function GlyphChart() {
  return (
    <section className="max-w-5xl mx-auto pb-6">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 sm:p-5">
        <h2 className="text-base font-bold text-gray-900 dark:text-gray-100 mb-1">
          Maldovian glyphs
        </h2>
        <p className="text-xs text-gray-600 dark:text-gray-400 mb-4">
          The 23 signs of the BrotherScriptPainted font, each labelled with its
          sound. g10 is a space separator, and the font has no signs beyond
          these 23 yet.
        </p>
        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2">
          {MALDOVIAN_GLYPHS.map((glyph) => (
            <div
              key={glyph.glyphId}
              className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/60 px-2 py-3 text-center"
              title={`${glyph.glyphId} · ${glyph.phonetic} · ${glyph.codePoint} · ${glyph.svg}`}
            >
              <span className="font-maldovian block text-5xl leading-tight text-gray-900 dark:text-gray-100">
                {glyph.glyphChar}
              </span>
              <span className="mt-1 block font-mono text-[11px] font-semibold text-gray-500 dark:text-gray-400">
                {glyph.phonetic}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function MaldovianDictionary() {
  return (
    <>
      <DictionaryView
        variant="maldovian"
        icon={maldovianData.icon}
        title="Maldovian–English Dictionary"
        subtitle={`${maldovianData.description} • ${maldovianDictionary.length.toLocaleString()} entries.`}
        entries={maldovianDictionary}
        searchPlaceholder="Search by Maldovian, pronunciation, or English meaning..."
      />
      <GlyphChart />
    </>
  )
}
