import fs from 'fs'
import path from 'path'

export interface Exercise {
  id: number
  question: string
  hint: string
  answer: string
  explanation: string
}

export interface ExerciceSet {
  slug: string
  title: string
  description: string
  difficulty: string
  category: string
  exercises: Exercise[]
}

const DIR = path.join(process.cwd(), 'content/exercices')

export function getAllExercices(): ExerciceSet[] {
  const files = fs.readdirSync(DIR).filter(f => f.endsWith('.json'))
  return files.map(f => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf-8')))
}

export function getExerciceBySlug(slug: string): ExerciceSet | null {
  const filePath = path.join(DIR, `${slug}.json`)
  if (!fs.existsSync(filePath)) return null
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'))
}
