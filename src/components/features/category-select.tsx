'use client'

import { useState, useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import { Plus, X } from 'lucide-react'

const EmojiPicker = dynamic(() => import('emoji-picker-react'), { ssr: false })

type Category = {
  slug: string
  name: string
  icon: string
}

type Props = {
  value: string
  onChange: (slug: string) => void
}

export function CategorySelect({ value, onChange }: Props) {
  const [categories, setCategories] = useState<Category[]>([])
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [pendingName, setPendingName] = useState('')
  const [selectedEmoji, setSelectedEmoji] = useState('⚙️')
  const wrapperRef = useRef<HTMLDivElement>(null)

  // Charger les catégories existantes
  useEffect(() => {
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(() => setCategories([]))
  }, [])

  // Pré-remplir le champ si une value existe
  useEffect(() => {
    if (value && categories.length > 0) {
      const cat = categories.find(c => c.slug === value)
      if (cat) setQuery(cat.name)
    }
  }, [value, categories])

  // Fermer suggestions au clic extérieur
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const filtered = categories.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase())
  )

  const exactMatch = categories.find(
    c => c.name.toLowerCase() === query.toLowerCase()
  )

  const handleSelect = (cat: Category) => {
    setQuery(cat.name)
    onChange(cat.slug)
    setShowSuggestions(false)
  }

  const handleCreateClick = () => {
    setPendingName(query.trim())
    setShowEmojiPicker(true)
    setShowSuggestions(false)
  }

  const handleEmojiSelect = async (emojiData: { emoji: string }) => {
    setSelectedEmoji(emojiData.emoji)
  }

  const handleConfirmCreate = async () => {
    try {
      const res = await fetch('/api/categories/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: pendingName, icon: selectedEmoji }),
      })

      if (!res.ok) {
        const err = await res.json()
        alert(`Erreur : ${err.error || 'création impossible'}`)
        return
      }

      const newCat: Category = await res.json()
      setCategories(prev => [...prev, newCat])
      setQuery(newCat.name)
      onChange(newCat.slug)
      setShowEmojiPicker(false)
      setSelectedEmoji('⚙️')
      setPendingName('')
    } catch {
      alert('Erreur réseau lors de la création')
    }
  }

  return (
    <div className="relative" ref={wrapperRef}>
      <label className="block text-sm font-medium text-gray-300 mb-1">
        Catégorie
      </label>

      <input
        type="text"
        value={query}
        onChange={e => {
          setQuery(e.target.value)
          setShowSuggestions(true)
          // Si on tape et qu'aucun match exact, on reset la value
          const match = categories.find(
            c => c.name.toLowerCase() === e.target.value.toLowerCase()
          )
          if (match) onChange(match.slug)
          else onChange('')
        }}
        onFocus={() => setShowSuggestions(true)}
        placeholder="Tape pour chercher ou créer..."
        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
      />

      {/* Suggestions */}
      {showSuggestions && query.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-gray-800 border border-gray-700 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {filtered.map(cat => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => handleSelect(cat)}
              className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-700 text-left text-white"
            >
              <span className="text-xl">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}

          {!exactMatch && query.trim().length > 0 && (
            <button
              type="button"
              onClick={handleCreateClick}
              className="w-full flex items-center gap-3 px-4 py-2 hover:bg-blue-600/20 text-left text-blue-400 border-t border-gray-700"
            >
              <Plus className="w-4 h-4" />
              Créer la catégorie <strong>"{query.trim()}"</strong>
            </button>
          )}

          {filtered.length === 0 && exactMatch && (
            <div className="px-4 py-2 text-gray-500 text-sm">
              Aucune autre suggestion
            </div>
          )}
        </div>
      )}

      {/* Modal emoji picker */}
      {showEmojiPicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">
                Choisis une icône pour <span className="text-blue-400">{pendingName}</span>
              </h3>
              <button
                onClick={() => setShowEmojiPicker(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">{selectedEmoji}</span>
              <span className="text-gray-400">← icône sélectionnée</span>
            </div>

            <EmojiPicker
              onEmojiClick={handleEmojiSelect}
              theme={'dark' as never}
              width="100%"
              height={350}
            />

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setShowEmojiPicker(false)}
                className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
              >
                Annuler
              </button>
              <button
                onClick={handleConfirmCreate}
                className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
              >
                Créer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
