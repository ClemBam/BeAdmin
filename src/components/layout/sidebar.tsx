'use client'
import { FlaskConical } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, BookOpen, Brain, Terminal,
  PlusCircle, BarChart2,
  ChevronDown, ChevronRight
} from 'lucide-react'
import SearchBar from '@/components/layout/search-bar'



const navLinks = [
  { href: '/', label: 'Accueil', icon: LayoutDashboard },
  { href: '/fiches', label: 'Mes fiches', icon: BookOpen },
  { href: '/quiz', label: 'Quiz', icon: Brain },
  { href: '/exercices', label: 'Exercices', icon: Terminal },
  { href: '/fiches/new', label: 'Créer une fiche', icon: PlusCircle },
  { href: '/progression', label: 'Progression', icon: BarChart2 },
  { href: '/labs', label: 'Labs', icon: FlaskConical },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [openCats, setOpenCats] = useState<Record<string, boolean>>({})

  const toggle = (label: string) =>
    setOpenCats(prev => ({ ...prev, [label]: !prev[label] }))

  return (
    <aside className="w-64 flex-shrink-0 bg-[#141414] border-r border-white/10 flex flex-col py-6 px-4 overflow-y-auto">
      {/* Logo */}
      <Link href="/" className="text-lg font-bold text-white mb-6 px-3">
        🧠 BeAdmin
      </Link>

      {/* Barre de recherche */}
      <div className="mb-6">
        <SearchBar />
      </div>

      <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
        Navigation
      </p>

      <nav className="flex flex-col gap-1 mb-8">
        {navLinks.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition
                ${active
                  ? 'bg-[#7c6af7] text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
            >
              <Icon size={18} /> {label}
            </Link>
          )
        })}
      </nav>

  

     

    </aside>
  )
}
