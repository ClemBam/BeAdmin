import { getQuizBySlug, getAllQuiz } from '@/lib/quiz'
import { notFound } from 'next/navigation'
import QuizPlayer from '@/components/features/quiz-player'


export async function generateStaticParams() {
  const quizList = getAllQuiz()
  return quizList.map(q => ({ slug: q.slug }))
}

export default function QuizDetailPage({ params }: { params: { slug: string } }) {
  const quiz = getQuizBySlug(params.slug)
  if (!quiz) notFound()

  return <QuizPlayer quiz={quiz} />
}
