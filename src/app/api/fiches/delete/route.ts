import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const fichesDirectory = path.join(process.cwd(), 'content/fiches')

export async function DELETE(req: NextRequest) {
  try {
    const { slug } = await req.json()

    if (!slug) {
      return NextResponse.json({ error: 'Slug manquant' }, { status: 400 })
    }

    const filePath = path.join(fichesDirectory, `${slug}.md`)

    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: 'Fiche introuvable' }, { status: 404 })
    }

    fs.unlinkSync(filePath)
    return NextResponse.json({ success: true })

  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
