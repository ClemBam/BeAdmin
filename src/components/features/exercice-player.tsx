'use client'

import { useState } from 'react'
import { ExerciceSet } from '@/lib/exercice'
import { CheckCircle, XCircle, Lightbulb, RotateCcw, Trophy, Terminal } from 'lucide-react'
import { markExerciceCompleted } from '@/lib/progress'

interface Props {
  exercice: ExerciceSet
}

export default function ExercicePlayer({ exercice }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [input, setInput] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const [correct, setCorrect] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = exercice.exercises[currentIndex]
  const isLast = currentIndex === exercice.exercises.length - 1

  const handleValidate = () => {
    if (!input.trim() || showExplanation) return
    const isCorrect = input.trim().toLowerCase() === question.answer.toLowerCase()
    setCorrect(isCorrect)
    if (isCorrect) setScore(s => s + 1)
    setShowExplanation(true)
  }

 const handleNext = () => {
  if (isLast) {
    markExerciceCompleted(exercice.slug, exercice.title)
    setFinished(true)
  } else {
    setCurrentIndex(i => i + 1)
    setInput('')
    setShowHint(false)
    setShowExplanation(false)
    setCorrect(null)
  }
}


  const handleReset = () => {
    setCurrentIndex(0)
    setInput('')
    setShowHint(false)
    setShowExplanation(false)
    setCorrect(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    const total = exercice.exercises.length
    const pct = Math.round((score / total) * 100)

    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-8">
        <div className="max-w-lg w-full text-center">
          <Trophy className={`mx-auto mb-6 ${pct >= 70 ? 'text-yellow-400' : 'text-gray-500'}`} size={64} />
          <h1 className="text-3xl font-bold text-white mb-2">Exercices terminés !</h1>
          <p className="text-gray-400 mb-8">{exercice.title}</p>

          <div className="bg-gray-900 rounded-2xl p-8 mb-8">
            <div className="text-6xl font-bold text-white mb-2">{pct}%</div>
            <div className="text-gray-400">{score} / {total} bonnes réponses</div>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-2 mx-auto bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl transition-colors"
          >
            <RotateCcw size={16} />
            Recommencer
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 p-8">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Terminal className="text-purple-400" size={24} />
            <h1 className="text-white font-bold text-xl">{exercice.title}</h1>
          </div>
          <span className="text-gray-400 text-sm">{currentIndex + 1} / {exercice.exercises.length}</span>
        </div>

        {/* Progress */}
        <div className="w-full bg-gray-800 rounded-full h-2 mb-8">
          <div
            className="bg-purple-500 h-2 rounded-full transition-all"
            style={{ width: `${((currentIndex) / exercice.exercises.length) * 100}%` }}
          />
        </div>

        {/* Question */}
        <div className="bg-gray-900 rounded-2xl p-8 mb-6">
          <p className="text-white text-xl font-semibold mb-6">{question.question}</p>

          {/* Terminal input */}
          <div className="bg-gray-950 rounded-xl border border-gray-800 p-4 font-mono">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-green-400">user@linux</span>
              <span className="text-gray-500">:</span>
              <span className="text-blue-400">~</span>
              <span className="text-gray-500">$</span>
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleValidate()}
                disabled={showExplanation}
                placeholder="tape ta commande..."
                className="flex-1 bg-transparent text-white placeholder-gray-600 focus:outline-none"
                autoFocus
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 mt-4">
            {!showExplanation && (
              <>
                <button
                  onClick={handleValidate}
                  disabled={!input.trim()}
                  className="bg-purple-600 hover:bg-purple-700 disabled:opacity-40 text-white px-5 py-2 rounded-lg transition-colors text-sm"
                >
                  Valider
                </button>
                <button
                  onClick={() => setShowHint(h => !h)}
                  className="flex items-center gap-1 text-yellow-400 hover:text-yellow-300 text-sm transition-colors"
                >
                  <Lightbulb size={14} />
                  {showHint ? 'Cacher l\'indice' : 'Indice'}
                </button>
              </>
            )}
          </div>

          {/* Hint */}
          {showHint && (
            <div className="mt-4 p-3 bg-yellow-400/10 border border-yellow-400/20 rounded-lg">
              <p className="text-yellow-300 text-sm">💡 {question.hint}</p>
            </div>
          )}
        </div>

        {/* Explication */}
        {showExplanation && (
          <div className={`p-5 rounded-xl border mb-6 ${correct ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
            <div className="flex items-center gap-2 mb-2">
              {correct
                ? <><CheckCircle className="text-green-400" size={18} /><span className="text-green-400 font-semibold">Correct !</span></>
                : <><XCircle className="text-red-400" size={18} /><span className="text-red-400 font-semibold">Incorrect — réponse : <code className="text-white">{question.answer}</code></span></>
              }
            </div>
            <p className="text-gray-300 text-sm">{question.explanation}</p>
          </div>
        )}

        {/* Next */}
        {showExplanation && (
          <button
            onClick={handleNext}
            className="flex items-center gap-2 ml-auto bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl transition-colors"
          >
            {isLast ? <><Trophy size={16} /> Voir les résultats</> : <>Exercice suivant →</>}
          </button>
        )}
      </div>
    </div>
  )
}
