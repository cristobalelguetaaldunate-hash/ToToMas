import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { guideId, currentStep, completed, userId } = await request.json()

    if (!userId || !guideId) {
      return NextResponse.json(
        { error: 'User ID y Guide ID requeridos' },
        { status: 400 }
      )
    }

    // Buscar si ya existe progreso
    const { data: existing } = await supabase
      .from('guide_progress')
      .select('*')
      .eq('user_id', userId)
      .eq('guide_id', guideId)
      .single()

    let result

    if (existing) {
      // Actualizar progreso existente
      const { data, error } = await supabase
        .from('guide_progress')
        .update({
          current_step: currentStep,
          completed: completed || false,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existing.id)
        .select()

      if (error) throw error
      result = data
    } else {
      // Crear nuevo progreso
      const { data, error } = await supabase
        .from('guide_progress')
        .insert([
          {
            user_id: userId,
            guide_id: guideId,
            current_step: currentStep,
            completed: completed || false,
          },
        ])
        .select()

      if (error) throw error
      result = data
    }

    return NextResponse.json({
      success: true,
      progress: result[0],
      message: 'Progreso actualizado',
    })
  } catch (error) {
    console.error('Progress update error:', error)
    return NextResponse.json(
      { error: 'Error al actualizar progreso' },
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
      .from('guide_progress')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })

    if (error) throw error

    return NextResponse.json({
      success: true,
      count: data.length,
      progress: data,
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al obtener progreso' },
      { status: 500 }
    )
  }
}
