import { categories } from "@/lib/categories";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FichesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-3">📚 Fiches</h1>
          <p className="text-gray-400 text-lg">
            Sélectionne une catégorie pour explorer les fiches
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/fiches/${category.id}`}
              className="group relative overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-white/5 to-white/0 p-8 hover:border-purple-500/50 hover:from-purple-500/10 hover:to-purple-600/5 transition-all duration-300"
            >
              <div className="text-5xl mb-4">{category.emoji}</div>
              <h2 className="text-2xl font-bold text-white group-hover:text-purple-300 transition mb-2">
                {category.name}
              </h2>
              <p className="text-gray-400 text-sm mb-6">
                {category.description}
              </p>
              <div className="flex flex-wrap gap-1">
                {category.subcategories.slice(0, 3).map((sub) => (
                  <span
                    key={sub.id}
                    className="text-xs px-2 py-1 bg-white/10 text-gray-300 rounded"
                  >
                    {sub.name}
                  </span>
                ))}
                {category.subcategories.length > 3 && (
                  <span className="text-xs px-2 py-1 text-gray-500">
                    +{category.subcategories.length - 3}
                  </span>
                )}
              </div>
              <div className="mt-4 inline-flex items-center gap-2 text-purple-400 opacity-0 group-hover:opacity-100 transition">
                <span className="text-sm font-semibold">Explorer</span>
                <ArrowRight size={16} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
