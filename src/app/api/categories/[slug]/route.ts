import { NextResponse } from 'next/server'
import { updateCategory, deleteCategory, getCategoryBySlug, getCategoryStats } from '@/lib/categories'

export async function GET(_: Request, { params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug)
  if (!category) return NextResponse.json({ error: 'Introuvable' }, { status: 404 })
  const stats = getCategoryStats(params.slug)
  return NextResponse.json({ ...category, stats })
}

export async function PATCH(req: Request, { params }: { params: { slug: string } }) {
  try {
    const body = await req.json()
    const updated = updateCategory(params.slug, body)
    return NextResponse.json(updated)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 })
  }
}

export async function DELETE(_: Request, { params }: { params: { slug: string } }) {
  try {
    deleteCategory(params.slug)
    return NextResponse.json({ ok: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 })
  }
}
