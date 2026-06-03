import fs from 'fs'
import path from 'path'

export interface Question {
  id: number
  type: 'qcm' | 'vrai_faux' | 'texte'
  question: string
  options?: string[]
  answer: number | boolean | string
  explanation: string
}

export interface Quiz {
  slug: string
  title: string
  description: string
  category: string
  difficulty: string
  duration: number
  questions: Question[]
}

const quizDir = path.join(process.cwd(), 'content/quiz')

export function getAllQuiz(): Quiz[] {
  if (!fs.existsSync(quizDir)) return []
  
  const files = fs.readdirSync(quizDir).filter(f => f.endsWith('.json'))
  
  return files.map(file => {
    const content = fs.readFileSync(path.join(quizDir, file), 'utf-8')
    return JSON.parse(content) as Quiz
  })
}

export function getQuizBySlug(slug: string): Quiz | null {
  try {
    const filePath = path.join(process.cwd(), 'content/quiz', `${slug}.json`)
    const raw = fs.readFileSync(filePath, 'utf-8')
    return JSON.parse(raw) as Quiz
  } catch {
    return null  // pas de quiz pour cette fiche, c'est normal
  }
}

