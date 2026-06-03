'use client'

import { useState, useEffect } from 'react'
import { Lab, LabStep } from '@/lib/labs'
import {
  initLabProgress,
  completeLabStep,
  setLabCurrentStep,
  completeLab,
  getLabProgress,
} from '@/lib/progress'
import { CheckCircle2, Circle, ChevronRight, ChevronLeft, Lightbulb, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ReactMarkdown from 'react-markdown'

interface LabPlayerProps {
  lab: Lab
}

export default function LabPlayer({ lab }: LabPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<string[]>([])
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [showHint, setShowHint] = useState(false)
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null)
  const [labDone, setLabDone] = useState(false)
  const [checkedItems, setCheckedItems] = useState<Record<string, string[]>>({})

  const steps = lab.steps
  const currentStep = steps[currentIndex]
  const isCompleted = completedSteps.includes(currentStep?.id ?? '')

  // Init progression depuis localStorage
  useEffect(() => {
    const progress = initLabProgress(lab.slug)
    setCompletedSteps(progress.completedSteps)
    setCurrentIndex(progress.currentStepIndex)
    setAnswers(
      Object.fromEntries(
        Object.entries(progress.answers).map(([k, v]) => [k, String(v)])
      )
    )
    if (progress.completedAt) setLabDone(true)
  }, [lab.slug])

  // Reset feedback au changement d'étape
  useEffect(() => {
    setFeedback(null)
    setShowHint(false)
  }, [currentIndex])

  function goTo(index: number) {
    setCurrentIndex(index)
    setLabCurrentStep(lab.slug, index)
  }

  function markStepDone(stepId: string, answer?: string) {
    completeLabStep(lab.slug, stepId, answer)
    setCompletedSteps((prev) =>
      prev.includes(stepId) ? prev : [...prev, stepId]
    )
  }

  function handleValidate() {
    const step = currentStep
    if (!step) return

    if (step.type === 'qcm') {
  const userAnswer = answers[step.id] ?? ''
  if (!userAnswer) return
  const normalize = (s: string) => s.replace(/`/g, '').trim().toLowerCase()
  if (normalize(userAnswer) === normalize(step.answer ?? '')) {
    setFeedback('correct')
    markStepDone(step.id, userAnswer)
  } else {
    setFeedback('wrong')
  }
  return


      
    }

    if (step.type === 'text') {
      const userAnswer = (answers[step.id] ?? '').trim().toLowerCase()
      const expected = (step.expected ?? step.answer ?? '').trim().toLowerCase()
      if (userAnswer === expected) {
        setFeedback('correct')
        markStepDone(step.id, userAnswer)
      } else {
        setFeedback('wrong')
      }
      return
    }

    if (step.type === 'checklist') {
      const checked = checkedItems[step.id] ?? []
      const total = step.items?.length ?? 0
      if (checked.length === total) {
        markStepDone(step.id)
        setFeedback('correct')
      } else {
        setFeedback('wrong')
      }
      return
    }

    // info : validation libre
    markStepDone(step.id)
    handleNext()
  }

  function handleNext() {
    if (currentIndex < steps.length - 1) {
      goTo(currentIndex + 1)
    } else {
      // Fin du lab
      completeLab(lab.slug)
      setLabDone(true)
    }
  }

  function handleReset() {
    if (!confirm('Recommencer ce lab depuis le début ?')) return
    setCurrentIndex(0)
    setCompletedSteps([])
    setAnswers({})
    setCheckedItems({})
    setFeedback(null)
    setLabDone(false)
    initLabProgress(lab.slug)
  }

  function toggleCheckItem(stepId: string, item: string) {
    setCheckedItems((prev) => {
      const current = prev[stepId] ?? []
      return {
        ...prev,
        [stepId]: current.includes(item)
          ? current.filter((i) => i !== item)
          : [...current, item],
      }
    })
    setFeedback(null)
  }

  if (labDone) {
    return (
      <div className="border border-green-500/30 rounded-xl p-8 text-center space-y-4 bg-green-500/5">
        <div className="text-5xl">🎉</div>
        <h2 className="text-2xl font-bold text-green-400">Lab terminé !</h2>
        <p className="text-muted-foreground">
          Tu as complété les {steps.length} étapes de ce lab.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Button variant="outline" onClick={handleReset}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Recommencer
          </Button>
          <Button >
            <a href="/labs">← Retour aux labs</a>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Progress bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Étape {currentIndex + 1} / {steps.length}</span>
          <span>{completedSteps.length} complétée{completedSteps.length > 1 ? 's' : ''}</span>
        </div>
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all"
            style={{ width: `${(completedSteps.length / steps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Steps nav */}
      <div className="flex gap-2 flex-wrap">
        {steps.map((step, i) => (
          <button
            key={step.id}
            onClick={() => goTo(i)}
            className={`w-8 h-8 rounded-full text-xs font-medium transition-all border ${
              i === currentIndex
                ? 'border-primary bg-primary text-primary-foreground'
                : completedSteps.includes(step.id)
                ? 'border-green-500 bg-green-500/10 text-green-400'
                : 'border-border text-muted-foreground hover:border-primary/50'
            }`}
          >
            {completedSteps.includes(step.id) ? '✓' : i + 1}
          </button>
        ))}
      </div>

      {/* Step card */}
      <div className="border border-border rounded-xl overflow-hidden">
        {/* Step header */}
        <div className="bg-muted/40 px-5 py-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isCompleted ? (
              <CheckCircle2 className="w-5 h-5 text-green-400" />
            ) : (
              <Circle className="w-5 h-5 text-muted-foreground" />
            )}
            <h3 className="font-semibold">{currentStep.title}</h3>
          </div>
          <span className="text-xs text-muted-foreground capitalize border border-border rounded px-2 py-0.5">
            {currentStep.type}
          </span>
        </div>

        {/* Step body */}
        <div className="p-5 space-y-5">
          {/* Contenu markdown */}
          <div className="prose prose-invert prose-sm max-w-none">
            <ReactMarkdown>{currentStep.content}</ReactMarkdown>
          </div>

          {/* QCM */}
          {currentStep.type === 'qcm' && currentStep.options && (
            <div className="space-y-2">
              {currentStep.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    setAnswers((prev) => ({ ...prev, [currentStep.id]: opt }))
                    setFeedback(null)
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg border transition-all text-sm ${
                    answers[currentStep.id] === opt
                      ? feedback === 'correct'
                        ? 'border-green-500 bg-green-500/10 text-green-400'
                        : feedback === 'wrong'
                        ? 'border-red-500 bg-red-500/10 text-red-400'
                        : 'border-primary bg-primary/10 text-primary'
                      : 'border-border hover:border-primary/50 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {/* Text input */}
          {currentStep.type === 'text' && (
            <input
              type="text"
              value={answers[currentStep.id] ?? ''}
              onChange={(e) => {
                setAnswers((prev) => ({ ...prev, [currentStep.id]: e.target.value }))
                setFeedback(null)
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleValidate()}
              placeholder="Ta réponse..."
              className={`w-full px-4 py-3 rounded-lg bg-white text-black border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                feedback === 'correct'
                  ? 'border-green-500'
                  : feedback === 'wrong'
                  ? 'border-red-500'
                  : 'border-border focus:border-primary'
              }`}
            />
          )}

          {/* Checklist */}
          {currentStep.type === 'checklist' && currentStep.items && (
            <div className="space-y-2">
              {currentStep.items.map((item) => {
                const checked = (checkedItems[currentStep.id] ?? []).includes(item)
                return (
                  <button
                    key={item}
                    onClick={() => toggleCheckItem(currentStep.id, item)}
                    className={`w-full text-left px-4 py-3 rounded-lg border transition-all text-sm flex items-center gap-3 ${
                      checked
                        ? 'border-green-500/50 bg-green-500/5 text-green-400'
                        : 'border-border hover:border-primary/50 text-muted-foreground'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 shrink-0" />
                    )}
                    {item}
                  </button>
                )
              })}
            </div>
          )}

          {/* Feedback */}
          {feedback === 'correct' && (
            <div className="flex items-center gap-2 text-green-400 text-sm bg-green-500/10 border border-green-500/20 rounded-lg px-4 py-3">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Bonne réponse ! Tu peux passer à l'étape suivante.
            </div>
          )}
          {feedback === 'wrong' && (
            <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 space-y-1">
              <p className="font-medium">Mauvaise réponse, réessaie.</p>
              {currentStep.hint && (
                <p className="text-red-300/70">💡 Indice : {currentStep.hint}</p>
              )}
            </div>
          )}

          {/* Hint bouton */}
          {currentStep.hint && !feedback && (
            <button
              onClick={() => setShowHint(!showHint)}
              className="flex items-center gap-2 text-xs text-muted-foreground hover:text-yellow-400 transition-colors"
            >
              <Lightbulb className="w-3 h-3" />
              {showHint ? 'Masquer l\'indice' : 'Voir un indice'}
            </button>
          )}
          {showHint && currentStep.hint && !feedback && (
            <div className="text-xs text-yellow-400 bg-yellow-500/10 border border-yellow-500/20 rounded-lg px-4 py-3">
              💡 {currentStep.hint}
            </div>
          )}
        </div>

        {/* Footer nav */}
        <div className="px-5 py-4 border-t border-border flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => goTo(currentIndex - 1)}
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Précédent
          </Button>

          <div className="flex gap-2">
            {!isCompleted && currentStep.type !== 'info' && (
              <Button onClick={handleValidate}>
                Valider
              </Button>
            )}
            {(isCompleted || currentStep.type === 'info') && (
              <Button onClick={handleNext}>
                {currentIndex === steps.length - 1 ? 'Terminer le lab' : 'Suivant'}
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Reset */}
      <div className="text-right">
        <button
          onClick={handleReset}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 ml-auto"
        >
          <RotateCcw className="w-3 h-3" />
          Recommencer le lab
        </button>
      </div>
    </div>
  )
}
