import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

const CATEGORIES_FILE = path.join(process.cwd(), 'content', 'categories.json')

export async function GET() {
  try {
    const data = await fs.readFile(CATEGORIES_FILE, 'utf-8')
    return NextResponse.json(JSON.parse(data))
  } catch {
    // Fichier inexistant → on retourne tableau vide
    return NextResponse.json([])
  }
}
