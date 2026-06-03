import { categories, getCategoryById } from "@/lib/categories";
import { getAllFiches } from "@/lib/fiches";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Props = {
  params: { category: string };
};

export function generateStaticParams() {
  return categories.map((cat) => ({
    category: cat.id,
  }));
}

export default function CategoryPage({ params }: Props) {
  const category = getCategoryById(params.category);
  if (!category) notFound();

  const fiches = getAllFiches().filter((f) => f.category === params.category);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Retour */}
        <Link
          href="/fiches"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition"
        >
          ← Retour aux catégories
        </Link>

        {/* En-tête */}
        <div className="mb-12">
          <div className="text-5xl mb-4">{category.emoji}</div>
          <h1 className="text-4xl font-bold text-white mb-2">{category.name}</h1>
          <p className="text-gray-400 text-lg mb-2">{category.description}</p>
          <p className="text-gray-500 text-sm">{fiches.length} fiches disponibles</p>
        </div>

        {/* Subcategories en cards */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6">Sujets</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {category.subcategories.map((subcategory) => {
              const subFiches = fiches.filter(
                (f) => f.subcategory === subcategory.id
              );
              return (
                <Link
                  key={subcategory.id}
                  href={`/fiches/${params.category}/${subcategory.id}`}
                  className="group relative overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-white/5 to-white/0 p-6 hover:border-purple-500/50 hover:bg-gradient-to-br hover:from-purple-500/10 hover:to-purple-600/5 transition-all duration-300"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition">
                        {subcategory.name}
                      </h3>
                      <p className="text-sm text-gray-400 mt-1">
                        {subcategory.description}
                      </p>
                    </div>
                    <div className="ml-4 text-gray-500 group-hover:text-purple-400 transition">
                      <ArrowRight size={20} />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-purple-500"></div>
                    <span className="text-xs text-gray-500">
                      {subFiches.length} fiche{subFiches.length > 1 ? "s" : ""}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Toutes les fiches */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Tous les contenus</h2>
          {fiches.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400">Aucune fiche pour le moment</p>
              <Link
                href="/creer-une-fiche"
                className="inline-block mt-4 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition"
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
                  <div className="mb-4">
                    {fiche.subcategory && (
                      <span className="inline-block px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full mb-3">
                        {fiche.subcategory}
                      </span>
                    )}
                    <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition line-clamp-2">
                      {fiche.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-400 line-clamp-2 mb-4">
                    {fiche.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="text-xs text-gray-500">
                      {fiche.difficulty}
                    </span>
                    <ArrowRight size={16} className="text-gray-500 group-hover:text-purple-400 transition" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
