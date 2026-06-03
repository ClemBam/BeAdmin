'use client'

import { useEffect, useState } from 'react'
import {
  getProgress,
  getGlobalStats,
  EMPTY_PROGRESS,
  type ProgressData,
  type GlobalStats,
} from '@/lib/progress'

const EMPTY_STATS: GlobalStats = {
  xp: 0,
  level: 1,
  xpForCurrentLevel: 0,
  xpToNextLevel: 100,
  totalFiches: 0,
  totalQuiz: 0,
  totalExercices: 0,
  totalLabs: 0,
  streak: 0,
  maxStreak: 0,
}

export function useProgress(): ProgressData {
  const [data, setData] = useState<ProgressData>(EMPTY_PROGRESS)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setData(getProgress())

    const refresh = () => setData(getProgress())
    window.addEventListener('progress-updated', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('progress-updated', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  if (!mounted) return EMPTY_PROGRESS
  return data
}

export function useGlobalStats(): GlobalStats {
  const [stats, setStats] = useState<GlobalStats>(EMPTY_STATS)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setStats(getGlobalStats())

    const refresh = () => setStats(getGlobalStats())
    window.addEventListener('progress-updated', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('progress-updated', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  if (!mounted) return EMPTY_STATS
  return stats
}
