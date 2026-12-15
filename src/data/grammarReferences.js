import { dadjoGrammarReference } from './dadjoGrammarReference'
import { koreanGrammarReference } from './koreanGrammarReference'
import { maldovianGrammarReference } from './maldovianGrammarReference'

export const GRAMMAR_BY_COURSE = {
  dadjo: dadjoGrammarReference,
  korean: koreanGrammarReference,
  maldovian: maldovianGrammarReference,
}

export function listGrammarCourses() {
  return Object.keys(GRAMMAR_BY_COURSE)
}
