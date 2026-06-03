'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Trophy, Flame, Zap, TrendingUp,
  BookOpen, Brain, Terminal, FlaskConical,
  Download, Upload, RotateCcw,
} from 'lucide-react'
import { useProgress, useGlobalStats } from '@/hooks/useProgress'
import { exportProgress, importProgress, resetProgress } from '@/lib/progress'
import type { ActivityEntry } from '@/lib/progress'

export default function ProgressionClient() {
  const data = useProgress()
  const stats = useGlobalStats()
  const [showResetConfirm, setShowResetConfirm] = useState(false)

  if (!data || !stats) return null

  const xpInLevel = stats.xp - stats.xpForCurrentLevel
  const xpNeededForLevel = stats.xpToNextLevel - stats.xpForCurrentLevel
  const xpPercent = Math.min(100, (xpInLevel / xpNeededForLevel) * 100)

  const totalCompleted =
    stats.totalFiches + stats.totalQuiz + stats.totalExercices + stats.totalLabs

  const handleExport = () => {
    const json = exportProgress()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `beadmin-progress-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const text = ev.target?.result as string
      if (importProgress(text)) {
        alert('Progression importée avec succès !')
      } else {
        alert("Erreur lors de l'import : fichier invalide.")
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 pt-32 pb-12 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">Progression</h1>
          <p className="text-gray-400">Suivi de votre apprentissage</p>
        </div>

        {/* Profil Gamification */}
        <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="flex items-center gap-3">
              <Trophy className="text-yellow-400" size={24} />
              <div>
                <p className="text-gray-400 text-sm">Niveau</p>
                <p className="text-3xl font-bold text-white">{stats.level}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Flame className="text-orange-400" size={24} />
              <div>
                <p className="text-gray-400 text-sm">Streak</p>
                <p className="text-3xl font-bold text-white">{stats.streak}j</p>
                <p className="text-xs text-gray-500">Max: {stats.maxStreak}j</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Zap className="text-purple-400" size={24} />
              <div>
                <p className="text-gray-400 text-sm">XP Total</p>
                <p className="text-3xl font-bold text-white">{stats.xp}</p>
              </div>
            </div>
          </div>

          {/* XP Progress Bar */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm text-gray-400">Progression niveau {stats.level}</p>
              <p className="text-xs text-gray-500">
                {xpInLevel} / {xpNeededForLevel} XP
              </p>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5">
              <div
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-2.5 rounded-full transition-all"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <StatCard
            icon={<BookOpen size={18} className="text-blue-400" />}
            label="Fiches lues"
            count={stats.totalFiches}
            href="/fiches"
            color="bg-blue-500"
          />
          <StatCard
            icon={<Brain size={18} className="text-purple-400" />}
            label="Quiz réussis"
            count={stats.totalQuiz}
            href="/quiz"
            color="bg-purple-500"
          />
          <StatCard
            icon={<Terminal size={18} className="text-green-400" />}
            label="Exercices"
            count={stats.totalExercices}
            href="/exercices"
            color="bg-green-500"
          />
          <StatCard
            icon={<FlaskConical size={18} className="text-pink-400" />}
            label="Labs complétés"
            count={stats.totalLabs}
            href="/labs"
            color="bg-pink-500"
          />
        </div>

        {/* Total */}
        <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-3">
            <TrendingUp className="text-green-400" size={20} />
            <div>
              <p className="text-gray-400 text-sm">Activités terminées</p>
              <p className="text-2xl font-bold text-white">{totalCompleted}</p>
            </div>
          </div>
        </div>

        {/* Historique */}
        {data.history.length > 0 && (
          <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 mb-8">
            <h2 className="text-lg font-semibold text-white mb-4">Historique récent</h2>
            <div className="space-y-1">
              {data.history.slice(0, 15).map((entry: ActivityEntry, i: number) => (
  <ActivityRow key={i} entry={entry} />
))}

            </div>
          </div>
        )}

        {/* Actions */}
        <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Données</h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Download size={16} />
              Exporter
            </button>
            <label className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors cursor-pointer">
              <Upload size={16} />
              Importer
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>
            <button
              onClick={() => setShowResetConfirm(true)}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <RotateCcw size={16} />
              Réinitialiser
            </button>
          </div>

          {showResetConfirm && (
            <div className="mt-4 p-4 bg-red-900/20 border border-red-700 rounded-lg">
              <p className="text-white mb-3">Êtes-vous sûr ? Cette action est irréversible.</p>
              <div className="flex gap-2">
                <button
                  onClick={() => { resetProgress(); setShowResetConfirm(false) }}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition-colors"
                >
                  Confirmer
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded transition-colors"
                >
                  Annuler
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

function StatCard({
  icon, label, count, href, color,
}: {
  icon: React.ReactNode
  label: string
  count: number
  href: string
  color: string
}) {
  return (
    <Link
      href={href}
      className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 hover:border-gray-600/50 transition-colors"
    >
      <div className="flex items-center gap-3 mb-2">
        {icon}
        <p className="text-gray-400 text-sm">{label}</p>
      </div>
      <p className="text-3xl font-bold text-white">{count}</p>
      <div className="mt-3 w-full bg-gray-700 rounded-full h-1.5">
        <div
          className={`${color} h-1.5 rounded-full`}
          style={{ width: `${Math.min(100, count * 15)}%` }}
        />
      </div>
    </Link>
  )
}

function ActivityRow({ entry }: { entry: ActivityEntry }) {
  const icons = {
    fiche: <BookOpen size={14} className="text-blue-400" />,
    quiz: <Brain size={14} className="text-purple-400" />,
    exercice: <Terminal size={14} className="text-green-400" />,
    lab: <FlaskConical size={14} className="text-pink-400" />,
  }

  const actionLabels = {
    read: 'lue',
    completed: 'complété',
    started: 'commencé',
    step_completed: 'étape validée',
  }

  const date = new Date(entry.date)
  const diffMs = Date.now() - date.getTime()
  const diffMin = Math.floor(diffMs / 60000)
  const diffH = Math.floor(diffMin / 60)
  const diffD = Math.floor(diffH / 24)

  const timeAgo =
    diffMin < 1 ? "à l'instant" :
    diffMin < 60 ? `il y a ${diffMin} min` :
    diffH < 24 ? `il y a ${diffH}h` :
    diffD < 7 ? `il y a ${diffD}j` :
    date.toLocaleDateString('fr-FR')

  return (
    <div className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-gray-700/30 transition-colors">
      <div className="shrink-0">{icons[entry.type]}</div>
      <div className="flex-1 min-w-0 text-sm text-white truncate">
        <span className="text-gray-400">{entry.type}</span>{' '}
        <span className="font-medium">{entry.title}</span>{' '}
        <span className="text-gray-500">{actionLabels[entry.action]}</span>
        {entry.details && <span className="text-gray-500 ml-2">· {entry.details}</span>}
      </div>
      <div className="text-xs text-gray-500 shrink-0">{timeAgo}</div>
    </div>
  )
}
