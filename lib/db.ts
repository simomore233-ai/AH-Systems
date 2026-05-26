import fs from 'fs'
import path from 'path'
import type { ProductData } from './products'

const productsPath = path.join(process.cwd(), 'data', 'products.json')
const homePath = path.join(process.cwd(), 'data', 'home.json')

export function getAllProducts(): Record<string, ProductData> {
  return JSON.parse(fs.readFileSync(productsPath, 'utf8'))
}

export function getProduct(slug: string): ProductData | null {
  const all = getAllProducts()
  return all[slug] ?? null
}

export function updateProduct(slug: string, data: Partial<ProductData>): void {
  const all = getAllProducts()
  all[slug] = { ...all[slug], ...data } as ProductData
  fs.writeFileSync(productsPath, JSON.stringify(all, null, 2))
}

export interface HomeContent {
  heroSubtitle: string
  welkomTitle: string
  welkomText1: string
  welkomText2: string
}

export function getHomeContent(): HomeContent {
  return JSON.parse(fs.readFileSync(homePath, 'utf8'))
}

export function updateHomeContent(data: Partial<HomeContent>): void {
  const current = getHomeContent()
  fs.writeFileSync(homePath, JSON.stringify({ ...current, ...data }, null, 2))
}

export function getProductList() {
  const all = getAllProducts()
  return Object.values(all).map((p) => ({
    name: p.name,
    price: p.price,
    slug: p.slug,
    image: p.gallery[0] ?? p.heroImage,
  }))
}
