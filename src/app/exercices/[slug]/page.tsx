import { getExerciceBySlug, getAllExercices } from '@/lib/exercice'
import { notFound } from 'next/navigation'
import ExercicePlayer from '@/components/features/exercice-player'

export async function generateStaticParams() {
  return getAllExercices().map(e => ({ slug: e.slug }))
}

export default function ExerciceDetailPage({ params }: { params: { slug: string } }) {
  const exercice = getExerciceBySlug(params.slug)
  if (!exercice) notFound()

  return <ExercicePlayer exercice={exercice} />
}
