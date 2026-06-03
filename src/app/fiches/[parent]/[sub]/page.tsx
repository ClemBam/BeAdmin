import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { getCategoryById, getSubcategoryById } from '@/lib/categories'
import { getAllFiches } from '@/lib/fiches'
import { FicheListItem } from '@/components/features/fiche-list-item'

export default function SubcategoryPage({
  params
}: {
  params: { parent: string; sub: string }
}) {
  const category = getCategoryById(params.parent)
  const subcategory = getSubcategoryById(params.parent, params.sub)
  if (!category || !subcategory) notFound()

  const allFiches = getAllFiches()
  const fiches = allFiches.filter(
    f => f.category === params.parent && f.subcategory === params.sub
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
      <main className="max-w-7xl mx-auto px-4 py-12">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link href="/fiches" className="hover:text-white transition">Fiches</Link>
          <ChevronRight size={14} />
          <Link href={`/fiches/${category.id}`} className="hover:text-white transition">
            {category.name}
          </Link>
          <ChevronRight size={14} />
          <span className="text-white">{subcategory.name}</span>
        </div>

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2">{subcategory.name}</h1>
          <p className="text-gray-400">{fiches.length} fiche{fiches.length > 1 ? 's' : ''}</p>
        </div>

        {/* Liste fiches */}
        {fiches.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <p className="mb-4">Aucune fiche dans cette sous-catégorie</p>
            <Link href="/fiches/new" className="text-purple-400 hover:text-purple-300">
              + Créer une fiche
            </Link>
          </div>
        ) : (
          <div className="bg-[#141414] border border-white/10 rounded-xl overflow-hidden">
            {fiches.map((fiche, idx) => (
              <div key={fiche.slug}>
                <FicheListItem fiche={fiche} />
                {idx < fiches.length - 1 && <div className="border-b border-white/5" />}
              </div>
            ))}
          </div>
        )}

      </main>
    </div>
  )
}
