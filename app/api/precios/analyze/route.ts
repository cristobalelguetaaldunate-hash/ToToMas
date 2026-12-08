import { NextRequest, NextResponse } from 'next/server'
import { initPricingAnalyzer } from '@/lib/pricing-apis'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { url, productId, userId } = await request.json()

    if (!url) {
      return NextResponse.json(
        { error: 'URL del producto requerida' },
        { status: 400 }
      )
    }

    const analyzer = initPricingAnalyzer()

    // Analizar precio desde URL
    const priceData = await analyzer.analyzePriceFromUrl(url)

    // Guardar análisis en BD si se proporciona productId
    if (productId && userId) {
      const { data, error } = await supabase
        .from('price_analysis')
        .insert([
          {
            product_id: productId,
            current_price: priceData.current,
            average_price: priceData.average,
            highest_price: priceData.highest,
            lowest_price: priceData.lowest,
            trend: priceData.trend,
          },
        ])
        .select()

      if (error) console.error('DB error:', error)
    }

    // Recomendar precio de venta
    const recommendedPrice = analyzer.recommendPrice(priceData.current, 250)
    const margin = analyzer.calculateMargin(priceData.current, recommendedPrice)

    return NextResponse.json({
      success: true,
      analysis: {
        ...priceData,
        recommendedPrice: Math.round(recommendedPrice * 100) / 100,
        recommendedMargin: Math.round(margin * 100) / 100,
      },
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Price analysis error:', error)
    return NextResponse.json(
      { error: 'Error en análisis de precios' },
      { status: 500 }
    )
  }
}

// Obtener historial de precios
export async function GET(request: NextRequest) {
  try {
    const productId = request.nextUrl.searchParams.get('productId')

    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID requerido' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('price_analysis')
      .select('*')
      .eq('product_id', productId)
      .order('updated_at', { ascending: false })
      .limit(30)

    if (error) throw error

    return NextResponse.json({
      success: true,
      count: data.length,
      history: data,
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al obtener historial de precios' },
      { status: 500 }
    )
  }
}
