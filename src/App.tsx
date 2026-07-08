import { Link, Route, Routes } from 'react-router-dom'
import GamesPage from './pages/GamesPage'
import GamePage from './pages/GamePage'
import QuizPage from './pages/QuizPage'

function App() {
  return (
    <div className="min-h-full bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <header className="border-b border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-semibold">
            <span className="text-2xl">🎮</span>
            Konter-Trainer
          </Link>
          <p className="hidden text-sm text-neutral-500 sm:block">
            Lerne die richtige Antwort auf jede gegnerische Karte
          </p>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-6">
        <Routes>
          <Route path="/" element={<GamesPage />} />
          <Route path="/games/:gameId" element={<GamePage />} />
          <Route path="/games/:gameId/quiz" element={<QuizPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
