import { NextResponse } from 'next/server'
import { getAllProducts } from '@/lib/db'

export async function GET() {
  try {
    const products = getAllProducts()
    return NextResponse.json(products)
  } catch {
    return NextResponse.json({ error: 'Failed to read products' }, { status: 500 })
  }
}
