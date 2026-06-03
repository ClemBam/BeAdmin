import { getLabBySlug, getAllLabs } from '@/lib/labs'
import { notFound } from 'next/navigation'
import LabPlayer from '@/components/features/lab-player'
import { Badge } from '@/components/ui/badge'
import { Clock, Tag, FlaskConical } from 'lucide-react'

export async function generateStaticParams() {
  return getAllLabs().map((lab) => ({ slug: lab.slug }))
}

const DIFFICULTY_COLORS = {
  débutant: 'bg-green-500/10 text-green-400 border-green-500/20',
  intermédiaire: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  avancé: 'bg-red-500/10 text-red-400 border-red-500/20',
}

export default async function LabPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const lab = getLabBySlug(slug)
  if (!lab) notFound()

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-primary text-sm">
          <FlaskConical className="w-4 h-4" />
          <span>Lab pratique</span>
        </div>

        <h1 className="text-3xl font-bold">{lab.title}</h1>
        <p className="text-muted-foreground">{lab.description}</p>

        <div className="flex items-center gap-3 flex-wrap">
          <Badge
            variant="outline"
            className={DIFFICULTY_COLORS[lab.difficulty]}
          >
            {lab.difficulty}
          </Badge>
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            {lab.duration}
          </span>
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <Tag className="w-4 h-4" />
            {lab.tags.join(', ')}
          </span>
        </div>
      </div>

      {/* Intro */}
      {lab.intro && (
        <div className="prose prose-invert prose-sm max-w-none border border-border rounded-xl p-5 bg-muted/30">
          <p>{lab.intro}</p>
        </div>
      )}

      {/* Player */}
      <LabPlayer lab={lab} />
    </div>
  )
}
