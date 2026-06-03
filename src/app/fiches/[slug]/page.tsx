import { getFicheBySlug, getAllFicheSlugs } from "@/lib/fiches";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, BookOpen } from "lucide-react";

export async function generateStaticParams() {
  const slugs = getAllFicheSlugs();
  return slugs.map((slug) => ({ slug }));
}

type Props = {
  params: { slug: string };
};

const difficultyColor: Record<string, string> = {
  débutant: "text-green-400 bg-green-400/10",
  intermédiaire: "text-yellow-400 bg-yellow-400/10",
  avancé: "text-red-400 bg-red-400/10",
};

export default async function FichePage({ params }: Props) {
  const fiche = await getFicheBySlug(params.slug);

  if (!fiche) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900">
      {/* En-tête */}
      <div className="border-b border-white/10 bg-gradient-to-b from-purple-500/10 to-transparent p-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href={`/fiches/${fiche.category}`}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition"
          >
            <ArrowLeft size={16} />
            Retour
          </Link>

          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full font-semibold uppercase">
              {fiche.category}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {fiche.title}
          </h1>

          <p className="text-gray-300 text-lg mb-6">
            {fiche.description}
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <div className={`px-3 py-1 rounded-lg text-sm font-semibold ${difficultyColor[fiche.difficulty] || "text-gray-400 bg-gray-400/10"}`}>
              {fiche.difficulty}
            </div>

            {fiche.readingTime && (
              <div className="flex items-center gap-2 text-gray-400">
                <Clock size={16} />
                <span className="text-sm">{fiche.readingTime} min de lecture</span>
              </div>
            )}

            {fiche.tags && fiche.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {fiche.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-white/10 text-gray-300 text-xs rounded"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="p-8">
        <article className="max-w-4xl mx-auto">
          <div
            className="prose prose-invert prose-lg max-w-none
              prose-headings:text-white prose-headings:font-bold
              prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl
              prose-p:text-gray-300 prose-p:leading-relaxed
              prose-a:text-purple-400 prose-a:no-underline hover:prose-a:underline
              prose-code:text-purple-300 prose-code:bg-white/10 prose-code:px-2 prose-code:py-1 prose-code:rounded
              prose-pre:bg-slate-900 prose-pre:border prose-pre:border-white/10
              prose-blockquote:border-purple-500 prose-blockquote:text-gray-300
              prose-strong:text-white
              prose-li:text-gray-300
              prose-ul:list-disc prose-ul:pl-6
              prose-ol:list-decimal prose-ol:pl-6"
            dangerouslySetInnerHTML={{ __html: fiche.contentHtml }}
          />
        </article>
      </div>
    </div>
  );
}
