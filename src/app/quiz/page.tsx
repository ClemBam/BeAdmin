import Link from 'next/link'
import { getAllQuiz } from '@/lib/quiz'
import { Clock, Brain, ChevronRight } from 'lucide-react'

const difficultyColor = {
  'débutant': 'text-green-400 bg-green-400/10',
  'intermédiaire': 'text-yellow-400 bg-yellow-400/10',
  'avancé': 'text-red-400 bg-red-400/10',
}

export default function QuizPage() {
  const quizList = getAllQuiz()

  return (
    <div className="px-10 py-10">
      <div className="max-w-4xl mx-auto">

          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <Brain className="text-purple-400" size={32} />
            Quiz
          </h1>
          <p className="text-gray-400 mb-8">Teste tes connaissances avec des QCM, vrai/faux et questions ouvertes</p>

          <div className="grid gap-4">
            {quizList.map(quiz => (
              <Link key={quiz.slug} href={`/quiz/${quiz.slug}`}>
                <div className="bg-[#1a1a1a] border border-white/10 rounded-xl p-6 hover:border-purple-500/50 transition-all group">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-white font-semibold text-lg">{quiz.title}</h2>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${difficultyColor[quiz.difficulty as keyof typeof difficultyColor]}`}>
                          {quiz.difficulty}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm mb-3">{quiz.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Brain size={12} />
                          {quiz.questions.length} questions
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          ~{quiz.duration} min
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="text-gray-600 group-hover:text-purple-400 transition-colors" size={20} />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {quizList.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              Aucun quiz disponible pour le moment
            </div>
          )}
        </div>
        </div>
  )
}
