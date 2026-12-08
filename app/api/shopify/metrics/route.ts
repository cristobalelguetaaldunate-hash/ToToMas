import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// Simulador de métricas de Shopify (en producción usaría API real)
function generateMockMetrics() {
  return {
    visitors: Math.floor(Math.random() * 500) + 50,
    conversions: Math.floor(Math.random() * 50) + 5,
    revenue: Math.floor(Math.random() * 5000) + 500,
    averageOrderValue: Math.floor(Math.random() * 100) + 30,
    conversionRate: (Math.random() * 5 + 0.5).toFixed(2),
    topProducts: [
      { name: 'Producto 1', sales: Math.floor(Math.random() * 50) + 10 },
      { name: 'Producto 2', sales: Math.floor(Math.random() * 50) + 10 },
      { name: 'Producto 3', sales: Math.floor(Math.random() * 30) + 5 },
    ],
  }
}

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID requerido' },
        { status: 400 }
      )
    }

    // Obtener tienda del usuario
    const { data: shop, error: shopError } = await supabase
      .from('shop_configs')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle()

    if (shopError) throw shopError

    if (!shop || !shop.connected) {
      return NextResponse.json({
        success: true,
        shop: null,
        metrics: null,
        message: 'Tienda no conectada',
      })
    }

    // En producción, aquí iría llamada real a Shopify API
    // Por ahora retornamos datos simulados
    const metrics = generateMockMetrics()

    return NextResponse.json({
      success: true,
      shop: {
        name: shop.shop_name,
        domain: shop.shop_domain,
      },
      metrics,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Metrics error:', error)
    return NextResponse.json(
      { error: 'Error al obtener métricas' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await request.json()

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID requerido' },
        { status: 400 }
      )
    }

    // Marcar tienda como conectada
    const { data, error } = await supabase
      .from('shop_configs')
      .update({ connected: true })
      .eq('user_id', userId)
      .select()

    if (error) throw error

    return NextResponse.json({
      success: true,
      message: 'Tienda conectada exitosamente',
      shop: data[0],
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al conectar tienda' },
      { status: 500 }
    )
  }
}
