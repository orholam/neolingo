import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { usePostAuthRedirect, useAuth } from './contexts/AuthContext'
import { useSelectedLanguage } from './contexts/LanguageContext'
import { canAccessCourse } from './lib/courseAccess'
import Landing from './pages/Landing'
import Home from './pages/Home'
import Lesson from './pages/Lesson'
import Practice from './pages/Practice'
import Dictionary from './pages/Dictionary'
import SumerianDictionary from './pages/SumerianDictionary'
import KoreanDictionary from './pages/KoreanDictionary'
import FrenchDictionary from './pages/FrenchDictionary'
import MaldovianDictionary from './pages/MaldovianDictionary'
import GrammarReference from './pages/GrammarReference'
import FlashcardSessions from './pages/FlashcardSessions'
import Flashcards from './pages/Flashcards'
import FlashcardSessionPractice from './pages/FlashcardSessionPractice'
import MasteredWords from './pages/MasteredWords'
import DigitalBrain from './pages/DigitalBrain'
import SemanticBrainMap from './pages/SemanticBrainMap'
import MemoryMap from './pages/MemoryMap'
import Languages from './pages/Languages'
import PlacementTest from './pages/PlacementTest'
import AppShell from './components/AppShell'
import FocusLayout from './components/FocusLayout'

// Maldovian is only available to the allowed account: if a persisted
// selection points at it for anyone else, fall back to Dadjo once auth
// state is known.
function useMaldovianAccessGuard() {
  const { user, loading } = useAuth()
  const { selectedCourseId, setSelectedCourseId } = useSelectedLanguage()

  useEffect(() => {
    if (loading) return
    if (selectedCourseId === 'maldovian' && !canAccessCourse('maldovian', user?.email)) {
      setSelectedCourseId('dadjo')
    }
  }, [loading, user, selectedCourseId, setSelectedCourseId])
}

function MaldovianDictionaryRoute() {
  const { user, loading } = useAuth()
  if (loading) return null
  if (!canAccessCourse('maldovian', user?.email)) return <Navigate to="/languages" replace />
  return <MaldovianDictionary />
}

function App() {
  usePostAuthRedirect()
  useMaldovianAccessGuard()

  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />

        <Route element={<AppShell />}>
          <Route path="/home" element={<Home />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/flashcards" element={<FlashcardSessions />} />
          <Route path="/mastered" element={<MasteredWords />} />
          <Route path="/languages" element={<Languages />} />
          <Route path="/dictionary" element={<Dictionary />} />
          <Route path="/sumerian-dictionary" element={<SumerianDictionary />} />
          <Route path="/korean-dictionary" element={<KoreanDictionary />} />
          <Route path="/french-dictionary" element={<FrenchDictionary />} />
          <Route path="/maldovian-dictionary" element={<MaldovianDictionaryRoute />} />
          <Route path="/grammar" element={<GrammarReference />} />
          <Route path="/brain/:langId" element={<DigitalBrain />} />
          <Route path="/brain-map/:langId" element={<SemanticBrainMap />} />
          <Route path="/memory-map/:langId" element={<MemoryMap />} />
        </Route>

        <Route element={<FocusLayout />}>
          <Route path="/lesson" element={<Lesson />} />
          <Route path="/flashcards/new" element={<Flashcards />} />
          <Route path="/placement" element={<PlacementTest />} />
          <Route path="/flashcards/:sessionId" element={<FlashcardSessionPractice />} />
        </Route>
      </Routes>
      <Analytics />
    </>
  )
}

export default App
