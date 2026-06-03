import { getAllLabs } from '@/lib/labs'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Clock, ChevronRight, FlaskConical } from 'lucide-react'

const DIFFICULTY_COLORS = {
  débutant: 'bg-green-500/10 text-green-400 border-green-500/20',
  intermédiaire: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  avancé: 'bg-red-500/10 text-red-400 border-red-500/20',
}

const CATEGORY_LABELS: Record<string, string> = {
  installation: '⚙️ Installation',
  configuration: '🔧 Configuration',
  sécurité: '🔒 Sécurité',
  réseau: '🌐 Réseau',
  scripting: '📜 Scripting',
  autre: '📦 Autre',
}

// Mapping slug sidebar → category dans le frontmatter des labs
const SLUG_TO_CATEGORY: Record<string, string> = {
  linux: 'linux',
  reseau: 'réseau',
  securite: 'sécurité',
  virtualisation: 'virtualisation',
  scripting: 'scripting',
}

export default function LabsPage({
  searchParams,
}: {
  searchParams: { categorie?: string }
}) {
  const allLabs = getAllLabs()

  const categorieSlug = searchParams.categorie
  const categorieLabel = categorieSlug ? SLUG_TO_CATEGORY[categorieSlug] : null

  const labs = categorieLabel
    ? allLabs.filter(lab =>
        lab.category.toLowerCase() === categorieLabel.toLowerCase() ||
        lab.tags.some(t => t.toLowerCase() === categorieSlug)
      )
    : allLabs

  const titre = categorieSlug
    ? `🧪 Labs — ${categorieSlug.charAt(0).toUpperCase() + categorieSlug.slice(1)}`
    : '🧪 Labs pratiques'

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-primary">
          <FlaskConical className="w-6 h-6" />
          <h1 className="text-3xl font-bold">{titre}</h1>
        </div>
        <p className="text-muted-foreground">
          Des exercices guidés pas-à-pas pour pratiquer en conditions réelles.
        </p>
      </div>

      {/* Stats */}
      <div className="flex gap-4 text-sm text-muted-foreground">
        <span>{labs.length} lab{labs.length > 1 ? 's' : ''} disponible{labs.length > 1 ? 's' : ''}</span>
        {categorieSlug && (
          <Link href="/labs" className="text-purple-400 hover:text-purple-300 transition">
            ✕ Voir tous les labs
          </Link>
        )}
      </div>

      {/* Liste */}
      {labs.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <FlaskConical className="w-12 h-12 mx-auto mb-4 opacity-20" />
          <p>Aucun lab pour cette catégorie.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {labs.map((lab) => (
            <Link
              key={lab.slug}
              href={`/labs/${lab.slug}`}
              className="group block border border-border rounded-xl p-5 hover:border-primary/50 hover:bg-primary/5 transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-muted-foreground">
                      {CATEGORY_LABELS[lab.category] ?? lab.category}
                    </span>
                    <Badge
                      variant="outline"
                      className={DIFFICULTY_COLORS[lab.difficulty]}
                    >
                      {lab.difficulty}
                    </Badge>
                  </div>

                  <h2 className="text-lg font-semibold group-hover:text-primary transition-colors">
                    {lab.title}
                  </h2>

                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {lab.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {lab.duration}
                    </span>
                    {lab.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-primary/60">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all mt-1 shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
