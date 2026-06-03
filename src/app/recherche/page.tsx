import { Search, BookOpen, Brain, Terminal } from 'lucide-react'
import Link from 'next/link'
import type { SearchResult } from '@/app/api/search/route'

const typeIcon = {
  fiche:    <BookOpen size={15} className="text-blue-400" />,
  quiz:     <Brain size={15} className="text-purple-400" />,
  exercice: <Terminal size={15} className="text-green-400" />,
}

const typeBadge = {
  fiche:    'text-blue-400 bg-blue-400/10',
  quiz:     'text-purple-400 bg-purple-400/10',
  exercice: 'text-green-400 bg-green-400/10',
}

async function searchAll(query: string): Promise<SearchResult[]> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
  const res = await fetch(`${baseUrl}/api/search?q=${encodeURIComponent(query)}`, {
    cache: 'no-store'
  })
  const data = await res.json()
  return data.results ?? []
}

export default async function RecherchePage({
  searchParams,
}: {
  searchParams: { q?: string }
}) {
  const query = searchParams.q?.trim() ?? ''
  const results = query.length >= 2 ? await searchAll(query) : []

  const fiches    = results.filter(r => r.type === 'fiche')
  const quizzes   = results.filter(r => r.type === 'quiz')
  const exercices = results.filter(r => r.type === 'exercice')

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-1 flex items-center gap-3">
            <Search size={28} className="text-[#7c6af7]" />
            Recherche
          </h1>
          {query && (
            <p className="text-gray-400">
              {results.length} résultat{results.length > 1 ? 's' : ''} pour{' '}
              <span className="text-white font-medium">"{query}"</span>
            </p>
          )}
        </div>

        {/* Pas de query */}
        {!query && (
          <div className="text-center py-20 text-gray-500">
            Utilisez la barre de recherche dans le menu
          </div>
        )}

        {/* Aucun résultat */}
        {query && results.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-2">Aucun résultat</p>
            <p className="text-gray-600 text-sm">
              Essayez avec d'autres mots-clés
            </p>
          </div>
        )}

        {/* Résultats groupés par type */}
        {results.length > 0 && (
          <div className="flex flex-col gap-10">

            {fiches.length > 0 && (
              <section>
                <h2 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
                  <BookOpen size={18} className="text-blue-400" />
                  Fiches
                  <span className="text-xs text-gray-500 font-normal ml-1">({fiches.length})</span>
                </h2>
                <div className="flex flex-col gap-3">
                  {fiches.map(r => <ResultCard key={r.slug} result={r} />)}
                </div>
              </section>
            )}

            {quizzes.length > 0 && (
              <section>
                <h2 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
                  <Brain size={18} className="text-purple-400" />
                  Quiz
                  <span className="text-xs text-gray-500 font-normal ml-1">({quizzes.length})</span>
                </h2>
                <div className="flex flex-col gap-3">
                  {quizzes.map(r => <ResultCard key={r.slug} result={r} />)}
                </div>
              </section>
            )}

            {exercices.length > 0 && (
              <section>
                <h2 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
                  <Terminal size={18} className="text-green-400" />
                  Exercices
                  <span className="text-xs text-gray-500 font-normal ml-1">({exercices.length})</span>
                </h2>
                <div className="flex flex-col gap-3">
                  {exercices.map(r => <ResultCard key={r.slug} result={r} />)}
                </div>
              </section>
            )}

          </div>
        )}
      </div>
    </div>
  )
}

function ResultCard({ result }: { result: SearchResult }) {
  return (
    <Link
      href={result.href}
      className="flex items-start gap-4 p-4 bg-[#141414] border border-white/10
                 rounded-xl hover:border-[#7c6af7]/50 hover:bg-[#1a1a2e] transition-all"
    >
      <div className="mt-0.5 shrink-0">{typeIcon[result.type]}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-semibold text-white">{result.title}</span>
          <span className={`text-xs px-2 py-0.5 rounded font-medium ${typeBadge[result.type]}`}>
            {result.type}
          </span>
          {result.difficulty && (
            <span className="text-xs text-gray-500">{result.difficulty}</span>
          )}
        </div>
        <p className="text-sm text-gray-400 truncate">{result.description}</p>
        {result.tags && result.tags.length > 0 && (
          <div className="flex gap-2 mt-2 flex-wrap">
            {result.tags.slice(0, 5).map(tag => (
              <span key={tag} className="text-xs text-gray-600 bg-white/5 px-2 py-0.5 rounded">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
