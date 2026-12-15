import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useSelectedLanguage } from '../contexts/LanguageContext'
import { useLanguagePlan } from '../hooks/useLanguagePlan'
import { useAuth } from '../contexts/AuthContext'
import { canAccessCourse } from '../lib/courseAccess'
import { COURSES } from '../data/courses'

/** Keep LanguageContext aligned with language-scoped routes (brain, dictionary). */
export function useRouteLanguageSync() {
  const location = useLocation()
  const { selectedCourseId, setSelectedCourseId } = useSelectedLanguage()
  const { plan, toggleLanguage } = useLanguagePlan()
  const { user, loading } = useAuth()

  useEffect(() => {
    const path = location.pathname
    let routeCourseId = null

    if (
      path.startsWith('/memory-map/') ||
      path.startsWith('/brain-map/') ||
      path.startsWith('/brain/')
    ) {
      routeCourseId = path.split('/')[2]
    } else if (path === '/dictionary') {
      routeCourseId = 'dadjo'
    } else if (path === '/sumerian-dictionary') {
      routeCourseId = 'sumerian'
    } else if (path === '/korean-dictionary') {
      routeCourseId = 'korean'
    } else if (path === '/french-dictionary') {
      routeCourseId = 'french'
    } else if (path === '/maldovian-dictionary') {
      routeCourseId = 'maldovian'
    }

    if (!routeCourseId || !COURSES[routeCourseId]) return
    // Maldovian is restricted to one account; wait for auth, then skip it
    // entirely for anyone else (no plan add, no selection switch).
    if (routeCourseId === 'maldovian' && (loading || !canAccessCourse('maldovian', user?.email))) return

    // Visiting a language-scoped route implies using that language. Add it to
    // the plan if missing (like Languages "Open course" does) so Sidebar's
    // in-plan guard doesn't fight this sync and ping-pong the selection.
    if (!plan.includes(routeCourseId)) {
      toggleLanguage(routeCourseId)
    }
    if (routeCourseId !== selectedCourseId) {
      setSelectedCourseId(routeCourseId)
    }
  }, [location.pathname, selectedCourseId, setSelectedCourseId, plan, toggleLanguage, user, loading])
}
