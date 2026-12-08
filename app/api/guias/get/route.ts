import { NextRequest, NextResponse } from 'next/server'
import { guias } from '@/lib/guias-data'

export async function GET(request: NextRequest) {
  try {
    const guiaId = request.nextUrl.searchParams.get('id')

    if (guiaId) {
      // Obtener una guía específica
      const guia = guias.find(g => g.id === guiaId)

      if (!guia) {
        return NextResponse.json(
          { error: 'Guía no encontrada' },
          { status: 404 }
        )
      }

      return NextResponse.json({
        success: true,
        guide: guia,
      })
    }

    // Obtener todas las guías
    return NextResponse.json({
      success: true,
      count: guias.length,
      guides: guias,
    })
  } catch (error) {
    console.error('Error getting guides:', error)
    return NextResponse.json(
      { error: 'Error al obtener guías' },
      { status: 500 }
    )
  }
}
