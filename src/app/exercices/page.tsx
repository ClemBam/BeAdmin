import { getAllExercices } from '@/lib/exercice'
import Link from 'next/link'
import { Terminal, ChevronRight } from 'lucide-react'

const difficultyColor: Record<string, string> = {
  'débutant': 'text-green-400 bg-green-400/10',
  'intermédiaire': 'text-yellow-400 bg-yellow-400/10',
  'avancé': 'text-red-400 bg-red-400/10',
}

export default function ExercicesPage() {
  const exercices = getAllExercices()

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Exercices pratiques</h1>
        <p className="text-gray-400 mb-8">Entraîne-toi avec des exercices interactifs</p>

        <div className="grid gap-4">
          {exercices.map(ex => (
            <Link
              key={ex.slug}
              href={`/exercices/${ex.slug}`}
              className="group bg-[#1a1a1a] border border-white/10 hover:border-purple-500/50 rounded-xl p-6 flex items-center gap-6 transition-all"
            >
              <div className="bg-purple-500/10 p-3 rounded-xl">
                <Terminal className="text-purple-400" size={24} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h2 className="text-white font-semibold text-lg">{ex.title}</h2>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${difficultyColor[ex.difficulty] ?? 'text-gray-400 bg-gray-800'}`}>
                    {ex.difficulty}
                  </span>
                </div>
                <p className="text-gray-400 text-sm">{ex.description}</p>
                <p className="text-gray-600 text-xs mt-1">
                  {ex.exercises.length} exercices · {ex.category}
                </p>
              </div>
              <ChevronRight className="text-gray-600 group-hover:text-purple-400 transition-colors" size={20} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
