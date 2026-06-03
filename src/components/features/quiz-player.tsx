'use client'


import { useState } from 'react'
import { Quiz, Question } from '@/lib/quiz'
import { CheckCircle, XCircle, ChevronRight, RotateCcw, Trophy } from 'lucide-react'
import { markQuizCompleted } from '@/lib/progress'

interface Props {
  quiz: Quiz
}

type QuizState = 'playing' | 'finished'

export default function QuizPlayer({ quiz }: Props) {
  const [state, setState] = useState<QuizState>('playing')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<(number | boolean | string | null)[]>([])
  const [selected, setSelected] = useState<number | boolean | string | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [textInput, setTextInput] = useState('')

  const question = quiz.questions[currentIndex]
  const isLast = currentIndex === quiz.questions.length - 1

  const handleAnswer = (answer: number | boolean | string) => {
    if (showExplanation) return
    setSelected(answer)
    setShowExplanation(true)
  }

 const handleNext = () => {
  const finalAnswers = [...answers, selected]
  setAnswers(finalAnswers)

  if (isLast) {
    // Calcul du score final
    const finalScore = finalAnswers.filter((ans, i) => isCorrect(quiz.questions[i], ans)).length
    markQuizCompleted(quiz.slug, quiz.title, finalScore, quiz.questions.length)
    setState('finished')
  } else {
    setCurrentIndex(i => i + 1)
    setSelected(null)
    setShowExplanation(false)
    setTextInput('')
  }
}

  const isCorrect = (q: Question, ans: number | boolean | string | null) => {
    if (ans === null) return false
    if (q.type === 'texte') {
      return String(ans).toLowerCase().trim() === String(q.answer).toLowerCase().trim()
    }
    return ans === q.answer
  }

  const score = answers.filter((ans, i) => isCorrect(quiz.questions[i], ans)).length

  // ÉCRAN RÉSULTATS
  if (state === 'finished') {
    const total = quiz.questions.length
    const pct = Math.round((score / total) * 100)

    return (
      <div className="flex items-center justify-center py-10 px-8">
        <div className="max-w-lg w-full text-center">
          <Trophy className={`mx-auto mb-6 ${pct >= 70 ? 'text-yellow-400' : 'text-gray-500'}`} size={64} />
          
          <h1 className="text-3xl font-bold text-white mb-2">Quiz terminé !</h1>
          <p className="text-gray-400 mb-8">{quiz.title}</p>

          <div className="bg-gray-900 rounded-2xl p-8 mb-8">
            <div className="text-6xl font-bold text-white mb-2">{pct}%</div>
            <div className="text-gray-400">{score} / {total} bonnes réponses</div>
            
            <div className="mt-6 w-full bg-gray-800 rounded-full h-3">
              <div 
                className={`h-3 rounded-full transition-all ${pct >= 70 ? 'bg-green-400' : pct >= 40 ? 'bg-yellow-400' : 'bg-red-400'}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          {/* Révision des erreurs */}
          <div className="space-y-3 mb-8 text-left">
            {quiz.questions.map((q, i) => {
              const correct = isCorrect(q, answers[i])
              return (
                <div key={q.id} className={`p-4 rounded-xl border ${correct ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
                  <div className="flex items-start gap-3">
                    {correct 
                      ? <CheckCircle className="text-green-400 mt-0.5 shrink-0" size={16} />
                      : <XCircle className="text-red-400 mt-0.5 shrink-0" size={16} />
                    }
                    <div>
                      <p className="text-white text-sm font-medium">{q.question}</p>
                      {!correct && (
                        <p className="text-gray-400 text-xs mt-1">✓ {
                          q.type === 'qcm' ? q.options![q.answer as number] :
                          q.type === 'vrai_faux' ? (q.answer ? 'Vrai' : 'Faux') :
                          String(q.answer)
                        }</p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <button
            onClick={() => {
              setCurrentIndex(0)
              setAnswers([])
              setSelected(null)
              setShowExplanation(false)
              setState('playing')
            }}
            className="flex items-center gap-2 mx-auto bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl transition-colors"
          >
            <RotateCcw size={16} />
            Recommencer
          </button>
        </div>
      </div>
    )
  }

  // ÉCRAN QUESTION
  return (
    <div className="px-10 py-10">
      <div className="max-w-2xl mx-auto">
        
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>{quiz.title}</span>
            <span>{currentIndex + 1} / {quiz.questions.length}</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div 
              className="bg-purple-500 h-2 rounded-full transition-all"
              style={{ width: `${((currentIndex + 1) / quiz.questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="bg-gray-900 rounded-2xl p-8 mb-6">
          <div className="text-xs text-purple-400 uppercase tracking-wider mb-4">
            {question.type === 'qcm' ? 'QCM' : question.type === 'vrai_faux' ? 'Vrai / Faux' : 'Réponse libre'}
          </div>
          <h2 className="text-xl text-white font-semibold mb-6">{question.question}</h2>

          {/* QCM */}
          {question.type === 'qcm' && (
            <div className="space-y-3">
              {question.options!.map((opt, i) => {
                let style = 'border-gray-700 bg-gray-800 text-gray-300 hover:border-purple-500'
                if (showExplanation) {
                  if (i === question.answer) style = 'border-green-500 bg-green-500/10 text-green-300'
                  else if (i === selected) style = 'border-red-500 bg-red-500/10 text-red-300'
                  else style = 'border-gray-700 bg-gray-800 text-gray-500'
                } else if (selected === i) {
                  style = 'border-purple-500 bg-purple-500/10 text-white'
                }

                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${style}`}
                  >
                    <span className="text-xs opacity-50 mr-3">{String.fromCharCode(65 + i)}.</span>
                    {opt}
                  </button>
                )
              })}
            </div>
          )}

          {/* VRAI / FAUX */}
          {question.type === 'vrai_faux' && (
            <div className="flex gap-4">
              {[true, false].map(val => {
                let style = 'border-gray-700 bg-gray-800 text-gray-300 hover:border-purple-500'
                if (showExplanation) {
                  if (val === question.answer) style = 'border-green-500 bg-green-500/10 text-green-300'
                  else if (val === selected) style = 'border-red-500 bg-red-500/10 text-red-300'
                  else style = 'border-gray-700 bg-gray-800 text-gray-500'
                } else if (selected === val) {
                  style = 'border-purple-500 bg-purple-500/10 text-white'
                }

                return (
                  <button
                    key={String(val)}
                    onClick={() => handleAnswer(val)}
                    className={`flex-1 p-4 rounded-xl border text-center font-semibold transition-all ${style}`}
                  >
                    {val ? '✓ Vrai' : '✗ Faux'}
                  </button>
                )
              })}
            </div>
          )}

          {/* TEXTE LIBRE */}
          {question.type === 'texte' && (
            <div>
              <input
                type="text"
                value={textInput}
                onChange={e => setTextInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !showExplanation && textInput && handleAnswer(textInput)}
                disabled={showExplanation}
                placeholder="Tape ta réponse..."
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono"
              />
              {!showExplanation && textInput && (
                <button
                  onClick={() => handleAnswer(textInput)}
                  className="mt-3 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors text-sm"
                >
                  Valider
                </button>
              )}
            </div>
          )}
        </div>

        {/* Explication */}
        {showExplanation && (
          <div className={`p-5 rounded-xl border mb-6 ${isCorrect(question, selected) ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
            <div className="flex items-center gap-2 mb-2">
              {isCorrect(question, selected) 
                ? <><CheckCircle className="text-green-400" size={18} /><span className="text-green-400 font-semibold">Correct !</span></>
                : <><XCircle className="text-red-400" size={18} /><span className="text-red-400 font-semibold">Incorrect</span></>
              }
            </div>
            <p className="text-gray-300 text-sm">{question.explanation}</p>
          </div>
        )}

        {/* Bouton suivant */}
        {showExplanation && (
          <button
            onClick={handleNext}
            className="flex items-center gap-2 ml-auto bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl transition-colors"
          >
            {isLast ? <><Trophy size={16} /> Voir les résultats</> : <><ChevronRight size={16} /> Question suivante</>}
          </button>
        )}
      </div>
    </div>
  )
}
