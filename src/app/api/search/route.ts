import { NextRequest, NextResponse } from 'next/server'
import { getAllFiches } from '@/lib/fiches'
import { getAllQuiz } from '@/lib/quiz'
import { getAllExercices } from '@/lib/exercice'

export type SearchResult = {
  type: 'fiche' | 'quiz' | 'exercice'
  slug: string
  title: string
  description: string
  category?: string
  difficulty?: string
  tags?: string[]
  href: string
}

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get('q')?.toLowerCase().trim()

  if (!query || query.length < 2) {
    return NextResponse.json({ results: [] })
  }

  const results: SearchResult[] = []

  // ── Fiches ──
  const fiches = getAllFiches()
  for (const fiche of fiches) {
    const haystack = [
      fiche.title,
      fiche.description,
      fiche.category,
      fiche.difficulty,
      ...(fiche.tags ?? []),
    ].join(' ').toLowerCase()

    if (haystack.includes(query)) {
      results.push({
        type: 'fiche',
        slug: fiche.slug,
        title: fiche.title,
        description: fiche.description ?? '',
        category: fiche.category,
        difficulty: fiche.difficulty,
        tags: fiche.tags,
        href: `/fiches/${fiche.slug}`,
      })
    }
  }

  // ── Quiz ──
  const quizList = getAllQuiz()
  for (const quiz of quizList) {
    const haystack = [
      quiz.title,
      quiz.description,
      quiz.category,
      quiz.difficulty,
    ].join(' ').toLowerCase()

    if (haystack.includes(query)) {
      results.push({
        type: 'quiz',
        slug: quiz.slug,
        title: quiz.title,
        description: quiz.description ?? '',
        category: quiz.category,
        difficulty: quiz.difficulty,
        href: `/quiz/${quiz.slug}`,
      })
    }
  }

  // ── Exercices ──
  const exercices = getAllExercices()
  for (const exo of exercices) {
    const haystack = [
      exo.title,
      exo.description,
      exo.category,
      exo.difficulty,
    ].join(' ').toLowerCase()

    if (haystack.includes(query)) {
      results.push({
        type: 'exercice',
        slug: exo.slug,
        title: exo.title,
        description: exo.description ?? '',
        category: exo.category,
        difficulty: exo.difficulty,
        href: `/exercices/${exo.slug}`,
      })
    }
  }

  return NextResponse.json({ results })
}
