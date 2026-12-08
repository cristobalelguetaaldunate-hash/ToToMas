import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { shopName, userId } = await request.json()

    if (!shopName || !userId) {
      return NextResponse.json(
        { error: 'Shop name y User ID requeridos' },
        { status: 400 }
      )
    }

    // Validar nombre de tienda (debe ser válido)
    const shopDomain = `${shopName}.myshopify.com`

    // Generar URL de autenticación de Shopify
    // En producción, esto sería un OAuth flow completo
    // Por ahora, es un placeholder que muestra dónde iría

    const authUrl = `https://${shopDomain}/admin/oauth/authorize?client_id=${process.env.NEXT_PUBLIC_SHOPIFY_API_KEY}&scope=read_products,read_orders,read_fulfillments&redirect_uri=${encodeURIComponent(process.env.NEXT_PUBLIC_APP_URL + '/api/shopify/callback')}`

    // Guardar configuración de tienda en BD
    const { data, error } = await supabase
      .from('shop_configs')
      .upsert([
        {
          user_id: userId,
          shop_name: shopName,
          shop_domain: shopDomain,
          connected: false,
        },
      ])
      .select()

    if (error) throw error

    return NextResponse.json({
      success: true,
      shop: data[0],
      authUrl, // En producción, redirigir a esto
      message: 'Tienda registrada. Redirigiendo a Shopify...',
    })
  } catch (error) {
    console.error('Shopify auth error:', error)
    return NextResponse.json(
      { error: 'Error en autenticación Shopify' },
      { status: 500 }
    )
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

    const { data, error } = await supabase
      .from('shop_configs')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle()

    if (error) throw error

    return NextResponse.json({
      success: true,
      shop: data,
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al obtener tienda' },
      { status: 500 }
    )
  }
}
