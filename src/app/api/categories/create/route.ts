import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

const CATEGORIES_FILE = path.join(process.cwd(), 'content', 'categories.json')

function slugify(str: string) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

async function readCategories() {
  try {
    const data = await fs.readFile(CATEGORIES_FILE, 'utf-8')
    return JSON.parse(data)
  } catch {
    return []
  }
}

async function writeCategories(cats: unknown[]) {
  await fs.mkdir(path.dirname(CATEGORIES_FILE), { recursive: true })
  await fs.writeFile(CATEGORIES_FILE, JSON.stringify(cats, null, 2), 'utf-8')
}

export async function POST(req: Request) {
  try {
    const { name, icon } = await req.json()

    if (!name || typeof name !== 'string' || !name.trim()) {
      return NextResponse.json({ error: 'Nom requis' }, { status: 400 })
    }

    const cleanName = name.trim()
    const slug = slugify(cleanName)

    if (!slug) {
      return NextResponse.json({ error: 'Nom invalide' }, { status: 400 })
    }

    const categories = await readCategories()

    // Vérif doublon
    if (categories.find((c: { slug: string }) => c.slug === slug)) {
      return NextResponse.json(
        { error: 'Cette catégorie existe déjà' },
        { status: 409 }
      )
    }

    const newCat = {
      slug,
      name: cleanName,
      icon: icon || '⚙️',
    }

    categories.push(newCat)
    await writeCategories(categories)

    return NextResponse.json(newCat, { status: 201 })
  } catch (err) {
    console.error('Erreur création catégorie:', err)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
