// src/lib/progress.ts

// ─── Types ───────────────────────────────────────────────────────────────────

export type ActivityEntry = {
  type: 'fiche' | 'quiz' | 'exercice' | 'lab'
  slug: string
  title: string
  action: 'read' | 'completed' | 'started' | 'step_completed'
  date: string
  details?: string
}

export type FicheProgress = { readAt: string }
export type QuizProgress = { score: number; total: number; completedAt: string; attempts: number; bestScore: number }
export type ExerciceProgress = { completedAt: string; attempts: number }

export type LabProgress = {
  slug: string
  completedSteps: string[]
  currentStepIndex: number
  answers: Record<string, string | string[]>
  completedAt?: string
}

export type StreakData = { current: number; max: number; lastActivity: string }

export type ProgressData = {
  fiches: Record<string, FicheProgress>
  quiz: Record<string, QuizProgress>
  exercices: Record<string, ExerciceProgress>
  labs: Record<string, LabProgress>
  streak: StreakData
  xp: number
  history: ActivityEntry[]
}

export type GlobalStats = {
  xp: number
  level: number
  xpForCurrentLevel: number
  xpToNextLevel: number
  totalFiches: number
  totalQuiz: number
  totalExercices: number
  totalLabs: number
  streak: number
  maxStreak: number
}

// ─── Config ──────────────────────────────────────────────────────────────────

const STORAGE_KEY = 'beadmin-progress-v1'

const XP_REWARDS = {
  ficheRead: 10,
  quizCompleted: 20,
  quizPerfect: 10, // bonus
  exerciceCompleted: 25,
  labStepCompleted: 15,
  labCompleted: 100,
}

const LEVEL_THRESHOLDS = [0, 100, 250, 500, 1000, 2000, 3500, 5000, 7500, 10000]

export const EMPTY_PROGRESS: ProgressData = {
  fiches: {},
  quiz: {},
  exercices: {},
  labs: {},
  streak: { current: 0, max: 0, lastActivity: '' },
  xp: 0,
  history: [],
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function isClient() { return typeof window !== 'undefined' }
function todayISO() { return new Date().toISOString().split('T')[0] }
function nowISO() { return new Date().toISOString() }

function addHistory(data: ProgressData, entry: ActivityEntry) {
  data.history.unshift(entry)
  data.history = data.history.slice(0, 100)
}

function updateStreak(data: ProgressData) {
  const today = todayISO()
  const last = data.streak.lastActivity
  if (!last) { data.streak = { current: 1, max: 1, lastActivity: today }; return }
  if (last === today) return
  const diff = (new Date(today).getTime() - new Date(last).getTime()) / 86400000
  if (diff === 1) {
    data.streak.current += 1
    data.streak.max = Math.max(data.streak.max, data.streak.current)
  } else {
    data.streak.current = 1
  }
  data.streak.lastActivity = today
}

function computeLevel(xp: number): { level: number; xpForCurrentLevel: number; xpToNextLevel: number } {
  let level = 1
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i]) { level = i + 1; break }
  }
  const xpForCurrentLevel = LEVEL_THRESHOLDS[level - 1] ?? 0
  const xpToNextLevel = LEVEL_THRESHOLDS[level] ?? LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1]
  return { level, xpForCurrentLevel, xpToNextLevel }
}

// ─── Core ────────────────────────────────────────────────────────────────────

export function getProgress(): ProgressData {
  if (!isClient()) return EMPTY_PROGRESS
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY_PROGRESS
    return { ...EMPTY_PROGRESS, ...JSON.parse(raw) }
  } catch { return EMPTY_PROGRESS }
}

function saveProgress(data: ProgressData) {
  if (!isClient()) return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  window.dispatchEvent(new Event('progress-updated'))
}

export function getGlobalStats(): GlobalStats {
  const data = getProgress()
  const { level, xpForCurrentLevel, xpToNextLevel } = computeLevel(data.xp)
  return {
    xp: data.xp,
    level,
    xpForCurrentLevel,
    xpToNextLevel,
    totalFiches: Object.keys(data.fiches).length,
    totalQuiz: Object.keys(data.quiz).length,
    totalExercices: Object.keys(data.exercices).length,
    totalLabs: Object.keys(data.labs).length,
    streak: data.streak.current,
    maxStreak: data.streak.max,
  }
}

// ─── Fiches ──────────────────────────────────────────────────────────────────

export function markFicheRead(slug: string, title: string) {
  const data = getProgress()
  const already = !!data.fiches[slug]
  data.fiches[slug] = { readAt: nowISO() }
  if (!already) {
    data.xp += XP_REWARDS.ficheRead
    addHistory(data, { type: 'fiche', slug, title, action: 'read', date: nowISO() })
    updateStreak(data)
  }
  saveProgress(data)
}

export function unmarkFicheRead(slug: string) {
  const data = getProgress()
  if (data.fiches[slug]) {
    delete data.fiches[slug]
    data.xp = Math.max(0, data.xp - XP_REWARDS.ficheRead)
    saveProgress(data)
  }
}

export function isFicheRead(slug: string): boolean {
  return !!getProgress().fiches[slug]
}

// ─── Quiz ────────────────────────────────────────────────────────────────────

export function markQuizCompleted(slug: string, title: string, score: number, total: number) {
  const data = getProgress()
  const existing = data.quiz[slug]
  const isPerfect = score === total
  const isFirst = !existing

  data.quiz[slug] = {
    score,
    total,
    completedAt: nowISO(),
    attempts: (existing?.attempts ?? 0) + 1,
    bestScore: Math.max(score, existing?.bestScore ?? 0),
  }

  if (isFirst) {
    data.xp += XP_REWARDS.quizCompleted
    if (isPerfect) data.xp += XP_REWARDS.quizPerfect
    addHistory(data, {
      type: 'quiz', slug, title, action: 'completed',
      date: nowISO(), details: `Score: ${score}/${total}`
    })
    updateStreak(data)
  }
  saveProgress(data)
}

// ─── Exercices ───────────────────────────────────────────────────────────────

export function markExerciceCompleted(slug: string, title: string) {
  const data = getProgress()
  const existing = data.exercices[slug]
  data.exercices[slug] = {
    completedAt: nowISO(),
    attempts: (existing?.attempts ?? 0) + 1,
  }
  if (!existing) {
    data.xp += XP_REWARDS.exerciceCompleted
    addHistory(data, { type: 'exercice', slug, title, action: 'completed', date: nowISO() })
    updateStreak(data)
  }
  saveProgress(data)
}

// ─── Labs (localStorage séparé) ──────────────────────────────────────────────

export function initLabProgress(slug: string): LabProgress {
  if (!isClient()) return { slug, completedSteps: [], currentStepIndex: 0, answers: {} }
  const key = `lab-progress-${slug}`
  const stored = localStorage.getItem(key)
  if (stored) return JSON.parse(stored)
  const initial: LabProgress = { slug, completedSteps: [], currentStepIndex: 0, answers: {} }
  localStorage.setItem(key, JSON.stringify(initial))
  return initial
}

function saveLabProgress(progress: LabProgress) {
  if (!isClient()) return
  localStorage.setItem(`lab-progress-${progress.slug}`, JSON.stringify(progress))
}

export function getLabProgress(slug: string): LabProgress | null {
  if (!isClient()) return null
  const stored = localStorage.getItem(`lab-progress-${slug}`)
  return stored ? JSON.parse(stored) : null
}

export function completeLabStep(slug: string, stepId: string, answer?: string | string[]) {
  const progress = initLabProgress(slug)
  if (!progress.completedSteps.includes(stepId)) progress.completedSteps.push(stepId)
  if (answer !== undefined) progress.answers[stepId] = answer
  saveLabProgress(progress)
}

export function setLabCurrentStep(slug: string, index: number) {
  const progress = initLabProgress(slug)
  progress.currentStepIndex = index
  saveLabProgress(progress)
}

export function completeLab(slug: string) {
  const progress = initLabProgress(slug)
  progress.completedAt = new Date().toISOString()
  saveLabProgress(progress)
}

export function resetLabProgress(slug: string) {
  if (!isClient()) return
  localStorage.removeItem(`lab-progress-${slug}`)
}

// ─── Export / Import / Reset ─────────────────────────────────────────────────

export function exportProgress(): string {
  return JSON.stringify(getProgress(), null, 2)
}

export function importProgress(json: string): boolean {
  try {
    const data = JSON.parse(json) as ProgressData
    saveProgress({ ...EMPTY_PROGRESS, ...data })
    return true
  } catch { return false }
}

export function resetProgress(): void {
  if (!isClient()) return
  localStorage.removeItem(STORAGE_KEY)
  const labKeys = Object.keys(localStorage).filter(k => k.startsWith('lab-progress-'))
  labKeys.forEach(k => localStorage.removeItem(k))
  window.dispatchEvent(new Event('progress-updated'))
}
