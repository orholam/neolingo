function LearnCard({ exercise, onAnswer, disabled }) {
  const handleContinue = () => {
    onAnswer({ isCorrect: true, skipped: true })
  }

  return (
    <div className="space-y-4">
      <ul className="grid gap-2 sm:grid-cols-2">
        {exercise.items.map((item) => (
          <li
            key={`${item.text}-${item.meaning}`}
            className="flex items-center gap-3 rounded-xl bg-gray-50 dark:bg-gray-700/60 border border-gray-200 dark:border-gray-700 px-4 py-3"
          >
            <span className="font-maldovian text-3xl leading-tight text-gray-900 dark:text-gray-100 break-all">
              {item.text}
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-sm text-gray-500 dark:text-gray-400">
                [{item.phonetic}]
              </span>
              <span className="block font-semibold text-gray-900 dark:text-gray-100">
                {item.meaning}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={handleContinue}
        disabled={disabled}
        className="w-full bg-duo-green hover:bg-duo-green-dark text-white font-bold py-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Got it — continue
      </button>
    </div>
  )
}

export default LearnCard
