import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const fichesDirectory = path.join(process.cwd(), 'content/fiches')

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    if (!fs.existsSync(fichesDirectory)) {
      fs.mkdirSync(fichesDirectory, { recursive: true })
    }

    // ── Import brut (.md avec frontmatter déjà présent) ──
    if (body._raw) {
      const slug = body.slug || 'fiche-importee'
      const filePath = path.join(fichesDirectory, `${slug}.md`)

      if (fs.existsSync(filePath)) {
        return NextResponse.json({ error: 'Une fiche avec ce nom existe déjà' }, { status: 409 })
      }

      fs.writeFileSync(filePath, body.content, 'utf8')
      return NextResponse.json({ success: true, slug })
    }

    // ── Création via éditeur ──
    const { title, description, category, tags, difficulty, content } = body

    if (!title || !content) {
      return NextResponse.json({ error: 'Titre et contenu requis' }, { status: 400 })
    }

    const slug = title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

    const date = new Date().toISOString().split('T')[0]
    const tagsArray = typeof tags === 'string'
      ? tags.split(',').map((t: string) => t.trim()).filter(Boolean)
      : (tags || [])

    const fileContent = `---
title: "${title}"
description: "${description || ''}"
category: "${category || 'autre'}"
tags: [${tagsArray.map((t: string) => `"${t}"`).join(', ')}]
difficulty: "${difficulty || 'débutant'}"
date: "${date}"
---

${content}`

    const filePath = path.join(fichesDirectory, `${slug}.md`)

    if (fs.existsSync(filePath)) {
      return NextResponse.json({ error: 'Une fiche avec ce slug existe déjà' }, { status: 409 })
    }

    fs.writeFileSync(filePath, fileContent, 'utf8')
    return NextResponse.json({ success: true, slug })

  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
