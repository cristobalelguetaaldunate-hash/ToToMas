import { NextRequest, NextResponse } from 'next/server'
import { initAutoDS } from '@/lib/autods'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { keyword, category } = await request.json()
    const userId = request.headers.get('x-user-id')

    if (!keyword) {
      return NextResponse.json(
        { error: 'Keyword requerido' },
        { status: 400 }
      )
    }

    const autoDS = initAutoDS(process.env.AUTODS_API_KEY || '')

    // Buscar productos
    const products = await autoDS.searchProducts(keyword, category)

    // Analizar cada producto
    const analyzedProducts = await Promise.all(
      products.map(async (product: any) => {
        const analyzed = await autoDS.analyzeProduct({
          id: product.id,
          name: product.title || product.name,
          price: parseFloat(product.price) || 0,
          rating: product.rating || 0,
          reviews: product.reviews_count || 0,
          image: product.image_url || product.image,
          url: product.url || '',
          margin: (parseFloat(product.price) || 0) * 2.5, // Estimación inicial
        })
        return analyzed
      })
    )

    // Ordenar por score descendente
    const sorted = analyzedProducts.sort((a: any, b: any) => (b.score || 0) - (a.score || 0))

    return NextResponse.json({
      success: true,
      count: sorted.length,
      products: sorted.slice(0, 20), // Top 20
      keyword,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { error: 'Error en búsqueda de productos' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const keyword = request.nextUrl.searchParams.get('q')
    const category = request.nextUrl.searchParams.get('category')

    if (!keyword) {
      return NextResponse.json(
        { error: 'Query parameter "q" requerido' },
        { status: 400 }
      )
    }

    const autoDS = initAutoDS(process.env.AUTODS_API_KEY || '')
    const products = await autoDS.searchProducts(keyword, category || undefined)

    return NextResponse.json({ products, success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al buscar productos' },
      { status: 500 }
    )
  }
}
