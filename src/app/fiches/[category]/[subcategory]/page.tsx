import { categories, getCategoryById, getSubcategoryById } from "@/lib/categories";
import { getAllFiches } from "@/lib/fiches";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Props = {
  params: { category: string; subcategory: string };
};

export function generateStaticParams() {
  const params: Array<{ category: string; subcategory: string }> = [];
  categories.forEach((cat) => {
    cat.subcategories.forEach((sub) => {
      params.push({ category: cat.id, subcategory: sub.id });
    });
  });
  return params;
}

export default function SubcategoryPage({ params }: Props) {
  const category = getCategoryById(params.category);
  const subcategory = getSubcategoryById(params.category, params.subcategory);

  if (!category || !subcategory) {
    notFound();
  }

  const fiches = getAllFiches().filter(
    (f) => f.category === params.category && f.subcategory === params.subcategory
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Navigation */}
        <div className="mb-8 flex items-center gap-2 text-gray-400 text-sm">
          <Link href="/fiches" className="hover:text-white transition">
            Fiches
          </Link>
          <span>/</span>
          <Link
            href={`/fiches/${params.category}`}
            className="hover:text-white transition"
          >
            {category.name}
          </Link>
          <span>/</span>
          <span className="text-white">{subcategory.name}</span>
        </div>

        {/* En-tête */}
        <div className="mb-12">
          <Link
            href={`/fiches/${params.category}`}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition"
          >
            <ArrowLeft size={16} />
            Retour à {category.name}
          </Link>

          <h1 className="text-4xl font-bold text-white mb-3">
            {subcategory.name}
          </h1>
          <p className="text-gray-400 text-lg mb-4">
            {subcategory.description}
          </p>
          <p className="text-gray-500 text-sm">
            {fiches.length} fiche{fiches.length > 1 ? "s" : ""} disponible{fiches.length > 1 ? "s" : ""}
          </p>
        </div>

        {/* Fiches */}
        {fiches.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 mb-4">Aucune fiche pour le moment</p>
            <Link
              href="/creer-une-fiche"
              className="inline-block px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition"
            >
              Créer une fiche
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fiches.map((fiche) => (
              <Link
                key={fiche.slug}
                href={`/fiches/${fiche.slug}`}
                className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 p-6"
              >
                <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition line-clamp-2 mb-2">
                  {fiche.title}
                </h3>
                <p className="text-sm text-gray-400 line-clamp-2 mb-4">
                  {fiche.description}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="text-xs text-gray-500">
                    {fiche.difficulty}
                  </span>
                  <ArrowRight
                    size={16}
                    className="text-gray-500 group-hover:text-purple-400 transition"
                  />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
