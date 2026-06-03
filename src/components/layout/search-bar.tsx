'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Search, BookOpen, Brain, Terminal, X } from 'lucide-react'
import Link from 'next/link'
import type { SearchResult } from '@/app/api/search/route'

const typeIcon = {
  fiche:    <BookOpen size={13} className="text-blue-400" />,
  quiz:     <Brain size={13} className="text-purple-400" />,
  exercice: <Terminal size={13} className="text-green-400" />,
}

const typeLabel = {
  fiche:    'text-blue-400',
  quiz:     'text-purple-400',
  exercice: 'text-green-400',
}

export default function SearchBar() {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Fermer au clic extérieur
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  // Raccourci clavier Ctrl+K
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
        setOpen(true)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [])

  // Debounce recherche
  useEffect(() => {
    if (query.length < 2) {
      setResults([])
      setOpen(false)
      return
    }

    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
        const data = await res.json()
        setResults(data.results)
        setOpen(true)
      } finally {
        setLoading(false)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [query])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (query.trim().length < 2) return
    setOpen(false)
    router.push(`/recherche?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <div ref={ref} className="relative w-full">
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onFocus={() => results.length > 0 && setOpen(true)}
            placeholder="Rechercher… (Ctrl+K)"
            className="w-full bg-white/5 border border-white/10 rounded-lg
                       pl-8 pr-8 py-2 text-sm text-gray-300 placeholder-gray-600
                       focus:outline-none focus:border-[#7c6af7]/50 focus:bg-white/8
                       transition"
          />
          {query && (
            <button
              type="button"
              onClick={() => { setQuery(''); setResults([]); setOpen(false) }}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400"
            >
              <X size={13} />
            </button>
          )}
        </div>
      </form>

      {/* Dropdown résultats */}
      {open && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1a1a] border border-white/10
                        rounded-xl shadow-2xl z-50 overflow-hidden max-h-80 overflow-y-auto">
          {loading && (
            <div className="px-4 py-3 text-sm text-gray-500">Recherche...</div>
          )}

          {!loading && results.length === 0 && (
            <div className="px-4 py-3 text-sm text-gray-500">
              Aucun résultat pour "<span className="text-white">{query}</span>"
            </div>
          )}

          {!loading && results.length > 0 && (
            <>
              <div className="px-4 pt-3 pb-1 text-xs text-gray-600">
                {results.length} résultat{results.length > 1 ? 's' : ''}
              </div>
              {results.slice(0, 8).map(result => (
                <Link
                  key={`${result.type}-${result.slug}`}
                  href={result.href}
                  onClick={() => { setOpen(false); setQuery('') }}
                  className="flex items-start gap-3 px-4 py-3 hover:bg-white/5 transition"
                >
                  <div className="mt-0.5">{typeIcon[result.type]}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white truncate">
                        {result.title}
                      </span>
                      <span className={`text-xs shrink-0 ${typeLabel[result.type]}`}>
                        {result.type}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 truncate mt-0.5">
                      {result.description}
                    </p>
                  </div>
                </Link>
              ))}

              {results.length > 8 && (
                <Link
                  href={`/recherche?q=${encodeURIComponent(query)}`}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 text-xs text-center text-[#7c6af7] hover:bg-white/5 border-t border-white/5 transition"
                >
                  Voir tous les résultats ({results.length})
                </Link>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}
