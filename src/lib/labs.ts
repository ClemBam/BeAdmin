import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export type StepType = 'info' | 'qcm' | 'text' | 'checklist'

export interface LabStep {
  id: string
  type: StepType
  title: string
  content: string
  options?: string[]
  answer?: string
  expected?: string   // ← ajouter
  hint?: string
  items?: string[]
}



export interface Lab {
  slug: string
  title: string
  description: string
  category: string
  tags: string[]
  difficulty: 'débutant' | 'intermédiaire' | 'avancé'
  duration: string
  date: string
  intro: string
  steps: LabStep[]
}

const LABS_DIR = path.join(process.cwd(), 'content/labs')

function parseSteps(content: string): { intro: string; steps: LabStep[] } {
  const lines = content.split('\n')
  const steps: LabStep[] = []
  let intro = ''
  let currentStep: Partial<LabStep> | null = null
  let contentLines: string[] = []
  let optionLines: string[] = []
  let stepIndex = 0
  let inIntro = true

  function flushStep() {
    if (!currentStep) return
    const rawContent = contentLines.join('\n').trim()
    
    if (currentStep.type === 'qcm') {
      // Sépare les options (lignes commençant par "- ")
      const bodyLines = rawContent.split('\n')
      const descLines: string[] = []
      const opts: string[] = []
      
      for (const line of bodyLines) {
        if (line.startsWith('- ') && !line.startsWith('- [')) {
          opts.push(line.slice(2))
        } else {
          descLines.push(line)
        }
      }
      currentStep.content = descLines.join('\n').trim()
      currentStep.options = opts
    } else if (currentStep.type === 'checklist') {
      const bodyLines = rawContent.split('\n')
      const items: string[] = []
      const descLines: string[] = []
      for (const line of bodyLines) {
        if (line.startsWith('- ')) {
          items.push(line.slice(2))
        } else {
          descLines.push(line)
        }
      }
      currentStep.content = descLines.join('\n').trim()
      currentStep.items = items
    } else {
      currentStep.content = rawContent
    }

    steps.push({
      id: `step-${stepIndex}`,
      type: currentStep.type ?? 'info',
      title: currentStep.title ?? `Étape ${stepIndex + 1}`,
      content: currentStep.content ?? '',
      options: currentStep.options,
      answer: currentStep.answer,
      hint: currentStep.hint,
      items: currentStep.items,
    })
    stepIndex++
    currentStep = null
    contentLines = []
    optionLines = []
  }

  for (const line of lines) {
    // Détection d'un titre de step (## Étape...)
    if (line.startsWith('## ')) {
      if (inIntro) {
        inIntro = false
      } else {
        flushStep()
      }
      currentStep = { title: line.slice(3).trim() }
      contentLines = []
      continue
    }

    // Commentaires HTML → métadonnées
    if (line.trim().startsWith('<!-- type:')) {
      const type = line.match(/<!-- type:\s*(\w+)\s*-->/)?.[1] as StepType
      if (currentStep) currentStep.type = type ?? 'info'
      continue
    }
    if (line.trim().startsWith('<!-- answer:')) {
      const answer = line.match(/<!-- answer:\s*(.+?)\s*-->/)?.[1]
      if (currentStep) currentStep.answer = answer
      continue
    }
    if (line.trim().startsWith('<!-- hint:')) {
      const hint = line.match(/<!-- hint:\s*(.+?)\s*-->/)?.[1]
      if (currentStep) currentStep.hint = hint
      continue
    }

    if (inIntro) {
      intro += line + '\n'
    } else if (currentStep !== null) {
      contentLines.push(line)
    }
  }

  flushStep()

  return { intro: intro.trim(), steps }
}

export function getAllLabs(): Lab[] {
  if (!fs.existsSync(LABS_DIR)) return []
  
  return fs
    .readdirSync(LABS_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((filename) => {
      const slug = filename.replace(/\.md$/, '')
      return getLabBySlug(slug)!
    })
    .filter(Boolean)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getLabBySlug(slug: string): Lab | null {
  const filePath = path.join(LABS_DIR, `${slug}.md`)
  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)
  const { intro, steps } = parseSteps(content)

  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? '',
    category: data.category ?? 'autre',
    tags: data.tags ?? [],
    difficulty: data.difficulty ?? 'débutant',
    duration: data.duration ?? '?',
    date: data.date ?? '',
    intro,
    steps,
  }
}
