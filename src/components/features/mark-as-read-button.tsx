'use client'

import { useState, useEffect } from 'react'
import { CheckCircle, Circle } from 'lucide-react'
import { useProgress } from '@/hooks/useProgress'
import { markFicheRead, unmarkFicheRead } from '@/lib/progress'


export default function MarkAsReadButton({ slug, title }: { slug: string, title: string }) {
  const data = useProgress()
  const [justMarked, setJustMarked] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="h-9 w-36 rounded-lg bg-white/5 animate-pulse" />
  }

  const isRead = !!data.fiches[slug]

  const handleClick = () => {
    if (isRead) {
      unmarkFicheRead(slug)
    } else {
      markFicheRead(slug, title)
      setJustMarked(true)
      setTimeout(() => setJustMarked(false), 2000)
    }
  }

  if (isRead) {
    return (
      <button
        onClick={handleClick}
        title="Cliquer pour retirer"
        className="group flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
          bg-green-500/10 text-green-400 hover:bg-red-500/10 hover:text-red-400
          border border-green-500/20 hover:border-red-500/30
          transition-all duration-200 active:scale-95"
      >
        <CheckCircle size={16} className="group-hover:hidden" />
        <Circle size={16} className="hidden group-hover:block" />
        <span className="group-hover:hidden">Fiche lue ✓</span>
        <span className="hidden group-hover:inline">Retirer</span>
      </button>
    )
  }

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
        bg-[#7c6af7] hover:bg-[#6b5ce7] text-white transition-all duration-200
        active:scale-95"
    >
      {justMarked ? (
        <>
          <CheckCircle size={16} />
          Marqué comme lu !
        </>
      ) : (
        <>
          <Circle size={16} />
          Marquer comme lu
        </>
      )}
    </button>
  )
}
