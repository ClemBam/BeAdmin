// src/components/labs/lab-detail.tsx

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { remark } from "remark";
import html from "remark-html";
import type { Lab, LabDifficulty } from "@/types/lab";
import {
  getLabProgress,
  initLabProgress,
  resetLabProgress,
} from "@/lib/progress";

const difficultyColors: Record<LabDifficulty, string> = {
  débutant: "bg-green-500/10 text-green-400 border-green-500/30",
  intermédiaire: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
  avancé: "bg-red-500/10 text-red-400 border-red-500/30",
};

interface LabDetailProps {
  lab: Lab;
}

export function LabDetail({ lab }: LabDetailProps) {
  const [started, setStarted] = useState(false);
  const [introHtml, setIntroHtml] = useState("");
  const [hasProgress, setHasProgress] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);

  // Convertir l'intro MD en HTML
  useEffect(() => {
    remark()
      .use(html)
      .process(lab.intro)
      .then((result) => setIntroHtml(result.toString()));
  }, [lab.intro]);

  // Charger l'état de progression
  useEffect(() => {
    const progress = getLabProgress(lab.slug);
    if (progress) {
      setHasProgress(progress.completedSteps.length > 0);
      setIsCompleted(!!progress.completedAt);
      setCompletedCount(progress.completedSteps.length);
    }
  }, [lab.slug]);

  const handleStart = () => {
    initLabProgress(lab.slug);
    setStarted(true);
  };

  const handleReset = () => {
    if (confirm("Réinitialiser toute la progression de ce lab ?")) {
      resetLabProgress(lab.slug);
      setHasProgress(false);
      setIsCompleted(false);
      setCompletedCount(0);
    }
  };

  // Si le lab est démarré → afficher le Player
  if (started) {
    // TODO message 3 : remplacer par <LabPlayer lab={lab} onExit={() => setStarted(false)} />
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 text-center">
          <div className="text-6xl mb-4">🚧</div>
          <h2 className="text-2xl font-bold mb-2">Player en construction</h2>
          <p className="text-zinc-400 mb-6">
            Le composant LabPlayer arrive au message 3 !
          </p>
          <button
            onClick={() => setStarted(false)}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg"
          >
            ← Retour
          </button>
        </div>
      </div>
    );
  }

  const progressPercent =
    lab.steps.length > 0
      ? Math.round((completedCount / lab.steps.length) * 100)
      : 0;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Breadcrumb */}
      <div className="mb-6 text-sm text-zinc-500">
        <Link href="/labs" className="hover:text-blue-400">
          🧪 Labs
        </Link>
        <span className="mx-2">/</span>
        <span className="text-zinc-400">{lab.frontmatter.title}</span>
      </div>

      {/* Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs uppercase tracking-wider text-zinc-500">
            {lab.frontmatter.category}
          </span>
          <span
            className={`text-xs px-3 py-1 rounded-full border ${
              difficultyColors[lab.frontmatter.difficulty]
            }`}
          >
            {lab.frontmatter.difficulty}
          </span>
        </div>

        <h1 className="text-3xl font-bold mb-3">{lab.frontmatter.title}</h1>
        <p className="text-zinc-400 mb-6">{lab.frontmatter.description}</p>

        {/* Métadonnées */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-zinc-800/50 rounded-lg p-3">
            <div className="text-xs text-zinc-500 mb-1">Étapes</div>
            <div className="font-semibold">📋 {lab.steps.length}</div>
          </div>
          <div className="bg-zinc-800/50 rounded-lg p-3">
            <div className="text-xs text-zinc-500 mb-1">Durée</div>
            <div className="font-semibold">⏱️ {lab.frontmatter.duration} min</div>
          </div>
          <div className="bg-zinc-800/50 rounded-lg p-3">
            <div className="text-xs text-zinc-500 mb-1">Difficulté</div>
            <div className="font-semibold capitalize">{lab.frontmatter.difficulty}</div>
          </div>
          <div className="bg-zinc-800/50 rounded-lg p-3">
            <div className="text-xs text-zinc-500 mb-1">Progression</div>
            <div className="font-semibold">
              {isCompleted ? "✅ Terminé" : `${progressPercent}%`}
            </div>
          </div>
        </div>

        {/* Tags */}
        {lab.frontmatter.tags && lab.frontmatter.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {lab.frontmatter.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 bg-zinc-800 rounded text-zinc-400"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Prérequis */}
        {lab.frontmatter.prerequisites && lab.frontmatter.prerequisites.length > 0 && (
          <div className="mb-6 bg-zinc-800/50 rounded-lg p-4">
            <div className="text-sm font-semibold mb-2 text-yellow-400">
              📚 Prérequis
            </div>
            <ul className="text-sm text-zinc-400 space-y-1">
              {lab.frontmatter.prerequisites.map((p, i) => (
                <li key={i}>• {p}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Boutons d'action */}
        <div className="flex gap-3">
          <button
            onClick={handleStart}
            className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold transition-colors"
          >
            {hasProgress && !isCompleted
              ? "▶️ Reprendre"
              : isCompleted
              ? "🔄 Refaire"
              : "🚀 Commencer le lab"}
          </button>
          {hasProgress && (
            <button
              onClick={handleReset}
              className="px-4 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm"
              title="Réinitialiser la progression"
            >
              🗑️
            </button>
          )}
        </div>
      </div>

      {/* Intro / Présentation */}
      {introHtml && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 mb-6">
          <h2 className="text-xl font-bold mb-4">📖 Présentation</h2>
          <div
            className="prose prose-invert prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: introHtml }}
          />
        </div>
      )}

      {/* Aperçu des étapes */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8">
        <h2 className="text-xl font-bold mb-4">🗺️ Programme</h2>
        <ol className="space-y-2">
          {lab.steps.map((step, i) => (
            <li
              key={step.id}
              className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg"
            >
              <span className="flex-shrink-0 w-8 h-8 bg-zinc-700 rounded-full flex items-center justify-center text-sm font-semibold">
                {i + 1}
              </span>
              <span className="flex-1">{step.title}</span>
              <span className="text-xs text-zinc-500 uppercase">{step.type}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
