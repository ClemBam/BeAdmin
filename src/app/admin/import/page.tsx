"use client";

import { useState } from "react";

export default function ImportPage() {
  const [files, setFiles] = useState<FileList | null>(null);
  const [result, setResult] = useState<{
    imported: string[];
    errors: string[];
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!files || files.length === 0) return;

    setLoading(true);
    const formData = new FormData();
    Array.from(files).forEach((file) => formData.append("files", file));

    const res = await fetch("/api/fiches/import", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">📥 Importer des fiches</h1>

      {/* Zone d'upload */}
      <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center mb-6">
        <p className="text-gray-500 mb-4">
          Sélectionne un ou plusieurs fichiers <code>.md</code>
        </p>
        <input
          type="file"
          accept=".md"
          multiple
          onChange={(e) => setFiles(e.target.files)}
          className="hidden"
          id="file-input"
        />
        <label
          htmlFor="file-input"
          className="cursor-pointer bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Choisir des fichiers
        </label>

        {/* Fichiers sélectionnés */}
        {files && files.length > 0 && (
          <div className="mt-4 text-left">
            <p className="text-sm font-medium text-gray-700 mb-2">
              {files.length} fichier(s) sélectionné(s) :
            </p>
            <ul className="text-sm text-gray-600 space-y-1">
              {Array.from(files).map((f) => (
                <li key={f.name} className="flex items-center gap-2">
                  <span>📄</span> {f.name}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Bouton importer */}
      <button
        onClick={handleUpload}
        disabled={!files || files.length === 0 || loading}
        className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        {loading ? "Importation en cours..." : "⬆️ Importer les fiches"}
      </button>

      {/* Résultats */}
      {result && (
        <div className="mt-6 space-y-4">
          {result.imported.length > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="font-semibold text-green-700 mb-2">
                ✅ {result.imported.length} fiche(s) importée(s) :
              </p>
              <ul className="text-sm text-green-600 space-y-1">
                {result.imported.map((f) => (
                  <li key={f}>📄 {f}</li>
                ))}
              </ul>
            </div>
          )}

          {result.errors.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="font-semibold text-red-700 mb-2">
                ❌ Erreurs :
              </p>
              <ul className="text-sm text-red-600 space-y-1">
                {result.errors.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          )}

          <a
            href="/fiches"
            className="block text-center text-blue-600 hover:underline mt-2"
          >
            → Voir toutes les fiches
          </a>
        </div>
      )}
    </div>
  );
}
