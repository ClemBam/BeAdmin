'use client'

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Trash2, ChevronRight } from "lucide-react";
import { useState } from "react";
import { FicheMetadata } from "@/lib/fiches";

type FicheListItemProps = {
  fiche: FicheMetadata;
};

const categoryColor: Record<string, string> = {
  linux:          "text-yellow-400 bg-yellow-400/10",
  reseau:         "text-blue-400 bg-blue-400/10",
  securite:       "text-red-400 bg-red-400/10",
  virtualisation: "text-purple-400 bg-purple-400/10",
  scripting:      "text-green-400 bg-green-400/10",
  windows:        "text-cyan-400 bg-cyan-400/10",
  autre:          "text-gray-400 bg-gray-400/10",
};

const difficultyColor: Record<string, string> = {
  débutant:      "text-green-400",
  intermédiaire: "text-yellow-400",
  avancé:        "text-red-400",
};

export function FicheListItem({ fiche }: FicheListItemProps) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const catKey = fiche.category?.toLowerCase() ?? "";
  const catStyle = categoryColor[catKey] ?? "text-gray-400 bg-gray-400/10";
  const diffStyle = difficultyColor[fiche.difficulty ?? ""] ?? "text-gray-500";

  async function handleDelete(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    if (!confirming) {
      setConfirming(true);
      setTimeout(() => setConfirming(false), 3000);
      return;
    }

    setDeleting(true);
    try {
      const res = await fetch('/api/fiches/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug: fiche.slug }),
      });

      if (res.ok) {
        router.refresh();
      } else {
        const data = await res.json();
        alert(data.error || 'Erreur lors de la suppression');
        setDeleting(false);
        setConfirming(false);
      }
    } catch {
      alert('Erreur réseau');
      setDeleting(false);
      setConfirming(false);
    }
  }

  return (
    <Link
      href={`/fiches/${fiche.slug}`}
      className="group block"
    >
      <div className="flex items-center justify-between px-6 py-4 
                      border-b border-white/10 
                      hover:bg-white/5 transition-all duration-200
                      relative">
        
        {/* Colonne gauche : titre + catégorie */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-base font-semibold text-white truncate 
                          group-hover:text-[#7c6af7] transition-colors">
              {fiche.title}
            </h3>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded whitespace-nowrap ${catStyle}`}>
              {fiche.category ?? "Général"}
            </span>
          </div>

          {/* Info qui s'affiche au hover */}
          <div className="max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-200">
            <p className="text-sm text-gray-400 mb-2 line-clamp-2">
              {fiche.description}
            </p>
            {fiche.tags && fiche.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {fiche.tags.slice(0, 5).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5 bg-white/5 text-gray-500 rounded"
                  >
                    #{tag}
                  </span>
                ))}
                {fiche.tags.length > 5 && (
                  <span className="text-xs text-gray-600">+{fiche.tags.length - 5}</span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Colonne droite : difficulté + actions */}
        <div className="flex items-center gap-4 ml-4 flex-shrink-0">
          {fiche.difficulty && (
            <span className={`text-sm font-medium whitespace-nowrap ${diffStyle}`}>
              {fiche.difficulty}
            </span>
          )}
          
          <ChevronRight size={18} className="text-gray-500 group-hover:text-[#7c6af7] transition-colors" />

          {/* Bouton supprimer */}
          <button
            onClick={handleDelete}
            disabled={deleting}
            className={`
              p-1.5 rounded-lg opacity-0 group-hover:opacity-100
              transition-all duration-200
              ${confirming
                ? 'bg-red-500 text-white opacity-100'
                : 'bg-white/5 text-gray-500 hover:bg-red-500/20 hover:text-red-400'
              }
              ${deleting ? 'opacity-50 cursor-not-allowed' : ''}
            `}
            title={confirming ? 'Cliquer pour confirmer' : 'Supprimer la fiche'}
          >
            {deleting ? (
              <span className="text-xs">...</span>
            ) : confirming ? (
              <span className="text-xs font-semibold">✓</span>
            ) : (
              <Trash2 size={14} />
            )}
          </button>
        </div>
      </div>
    </Link>
  );
}
