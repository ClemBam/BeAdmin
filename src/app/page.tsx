import Link from 'next/link'
import { BookOpen, Brain, Terminal, TrendingUp, Clock, ChevronRight, Zap, Star } from 'lucide-react'
import { getAllFiches } from '@/lib/fiches'
import { getAllQuiz } from '@/lib/quiz'
import { getAllExercices } from '@/lib/exercice'

export default function DashboardPage() {
  const fiches = getAllFiches()
  const quizList = getAllQuiz()
  const exercices = getAllExercices()

  const tempsTotal = fiches.length * 5 + quizList.reduce((acc, q) => acc + q.duration, 0) + exercices.length * 10
  const tempsLabel = tempsTotal < 60 ? `~${tempsTotal}min` : `~${Math.round(tempsTotal / 60)}h`

  const stats = [
    { label: 'Fiches', value: String(fiches.length), icon: BookOpen, color: 'text-blue-400', bg: 'bg-blue-400/10', href: '/fiches' },
    { label: 'Quiz', value: String(quizList.length), icon: Brain, color: 'text-purple-400', bg: 'bg-purple-400/10', href: '/quiz' },
    { label: 'Exercices', value: String(exercices.length), icon: Terminal, color: 'text-green-400', bg: 'bg-green-400/10', href: '/exercices' },
    { label: 'Temps estimé', value: tempsLabel, icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-400/10', href: '#' },
  ]

  const difficultyColor: Record<string, string> = {
    'débutant': 'text-green-400 bg-green-400/10',
    'intermédiaire': 'text-yellow-400 bg-yellow-400/10',
    'avancé': 'text-red-400 bg-red-400/10',
  }

  const recentFiches = fiches.slice(0, 3)
  const recentQuiz = quizList.slice(0, 3)

  return (
    <div className="px-10 py-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
              <Zap className="text-purple-400" size={20} />
            </div>
            <h1 className="text-4xl font-bold">Bienvenue sur BeAdmin</h1>
          </div>
          <p className="text-gray-400 ml-13">Ta plateforme pour maîtriser Linux, le réseau, la sécu et la virtualisation.</p>
        </div>

        {/* Stats cliquables */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {stats.map(stat => (
            <Link key={stat.label} href={stat.href}>
              <div className="bg-[#1a1a1a] border border-white/10 rounded-xl p-5 hover:border-white/20 transition-all group cursor-pointer">
                <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                  <stat.icon className={stat.color} size={20} />
                </div>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400 group-hover:text-gray-300 transition">{stat.label}</div>
              </div>
            </Link>
          ))}
        </div>

        {/* Deux colonnes : fiches récentes + quiz récents */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

          {/* Fiches récentes */}
          <div className="bg-[#1a1a1a] border border-white/10 rounded-xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold flex items-center gap-2">
                <BookOpen size={18} className="text-blue-400" />
                Fiches récentes
              </h2>
              <Link href="/fiches" className="text-xs text-gray-500 hover:text-blue-400 transition flex items-center gap-1">
                Tout voir <ChevronRight size={14} />
              </Link>
            </div>

            {recentFiches.length === 0 ? (
              <p className="text-gray-500 text-sm">Aucune fiche disponible</p>
            ) : (
              <div className="flex flex-col gap-3">
                {recentFiches.map(fiche => (
                  <Link key={fiche.slug} href={`/fiches/${fiche.slug}`}>
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition group">
                      <div>
                        <div className="text-sm font-medium text-white group-hover:text-blue-400 transition">{fiche.title}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{fiche.category}</div>
                      </div>
                      <ChevronRight size={16} className="text-gray-600 group-hover:text-blue-400 transition" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Quiz récents */}
          <div className="bg-[#1a1a1a] border border-white/10 rounded-xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold flex items-center gap-2">
                <Brain size={18} className="text-purple-400" />
                Quiz récents
              </h2>
              <Link href="/quiz" className="text-xs text-gray-500 hover:text-purple-400 transition flex items-center gap-1">
                Tout voir <ChevronRight size={14} />
              </Link>
            </div>

            {recentQuiz.length === 0 ? (
              <p className="text-gray-500 text-sm">Aucun quiz disponible</p>
            ) : (
              <div className="flex flex-col gap-3">
                {recentQuiz.map(quiz => (
                  <Link key={quiz.slug} href={`/quiz/${quiz.slug}`}>
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition group">
                      <div>
                        <div className="text-sm font-medium text-white group-hover:text-purple-400 transition">{quiz.title}</div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${difficultyColor[quiz.difficulty as keyof typeof difficultyColor]}`}>
                            {quiz.difficulty}
                          </span>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Clock size={10} /> {quiz.duration}min
                          </span>
                        </div>
                      </div>
                      <ChevronRight size={16} className="text-gray-600 group-hover:text-purple-400 transition" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Exercices récents */}
        <div className="bg-[#1a1a1a] border border-white/10 rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold flex items-center gap-2">
              <Terminal size={18} className="text-green-400" />
              Exercices récents
            </h2>
            <Link href="/exercices" className="text-xs text-gray-500 hover:text-green-400 transition flex items-center gap-1">
              Tout voir <ChevronRight size={14} />
            </Link>
          </div>

          {exercices.length === 0 ? (
            <p className="text-gray-500 text-sm">Aucun exercice disponible</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {exercices.slice(0, 3).map(ex => (
                <Link key={ex.slug} href={`/exercices/${ex.slug}`}>
                  <div className="p-4 rounded-lg border border-white/5 hover:border-green-500/30 hover:bg-white/5 transition group">
                    <div className="text-sm font-medium text-white group-hover:text-green-400 transition mb-2">{ex.title}</div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${difficultyColor[ex.difficulty as keyof typeof difficultyColor]}`}>
                        {ex.difficulty}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
