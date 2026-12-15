import { useCallback, useSyncExternalStore } from 'react'
import {
  LANGUAGES,
  getDefaultLanguagePlan,
  normalizeLanguagePlan,
} from '../data/languages'
import { useAuth } from '../contexts/AuthContext'
import { canAccessCourse } from '../lib/courseAccess'

const STORAGE_KEY = 'languagePlan'

function readPlan() {
  if (typeof window === 'undefined') return getDefaultLanguagePlan()

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return getDefaultLanguagePlan()
    return normalizeLanguagePlan(JSON.parse(stored))
  } catch {
    return getDefaultLanguagePlan()
  }
}

let plan = readPlan()
const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return plan
}

function getServerSnapshot() {
  return getDefaultLanguagePlan()
}

function commitPlan(next) {
  plan = next
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(plan))
    }
  } catch {
    // Ignore storage errors
  }
  for (const listener of listeners) listener()
}

export function useLanguagePlan() {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const toggleLanguage = useCallback((id) => {
    const next = plan.includes(id) ? plan.filter((langId) => langId !== id) : [...plan, id]
    commitPlan(next.length > 0 ? next : plan)
  }, [])

  const { user, loading } = useAuth()
  const isInPlan = (id) => current.includes(id)
  // While auth is loading, keep the stored plan as-is so a returning
  // allowed user's selection is not clobbered; once known, restricted
  // courses drop out of the enabled plan for everyone else.
  const enabledLanguages = LANGUAGES.filter(
    (lang) => current.includes(lang.id) && (loading || canAccessCourse(lang.id, user?.email))
  )

  return {
    plan: current,
    toggleLanguage,
    isInPlan,
    enabledLanguages,
    allLanguages: LANGUAGES,
  }
}
