import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { name, description, price, cost, imageUrl, sourceUrl, score, userId } = await request.json()

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID requerido' },
        { status: 401 }
      )
    }

    const { data, error } = await supabase
      .from('products')
      .insert([
        {
          user_id: userId,
          name,
          description,
          price: parseFloat(price),
          cost: parseFloat(cost),
          image_url: imageUrl,
          source_url: sourceUrl,
          score: parseFloat(score),
          status: 'saved',
        },
      ])
      .select()

    if (error) throw error

    return NextResponse.json({
      success: true,
      product: data[0],
      message: 'Producto guardado exitosamente',
    })
  } catch (error) {
    console.error('Save product error:', error)
    return NextResponse.json(
      { error: 'Error al guardar producto' },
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
        { status: 401 }
      )
    }

    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error

    return NextResponse.json({
      success: true,
      count: data.length,
      products: data,
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al obtener productos' },
      { status: 500 }
    )
  }
}
