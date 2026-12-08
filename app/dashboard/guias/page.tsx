'use client'

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { guias } from '@/lib/guias-data'
import { supabase } from '@/lib/supabase'

export default function GuiasPage() {
  const [user, setUser] = useState<any>(null)
  const [progress, setProgress] = useState<Record<string, any>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getUser = async () => {
      const { data: { user: authUser } } = await supabase.auth.getUser()
      setUser(authUser)

      if (authUser) {
        // Obtener progreso del usuario
        try {
          const response = await fetch(`/api/guias/progress?userId=${authUser.id}`)
          const data = await response.json()
          if (data.success) {
            const progressMap: Record<string, any> = {}
            data.progress.forEach((p: any) => {
              progressMap[p.guide_id] = p
            })
            setProgress(progressMap)
          }
        } catch (error) {
          console.error('Error getting progress:', error)
        }
      }

      setLoading(false)
    }

    getUser()
  }, [])

  const getProgressPercentage = (guideId: string) => {
    const p = progress[guideId]
    if (!p) return 0
    const guide = guias.find(g => g.id === guideId)
    if (!guide) return 0
    return Math.round((p.current_step / guide.steps.length) * 100)
  }

  const categoryIcons: Record<string, string> = {
    inicio: '🚀',
    productos: '⭐',
    tienda: '💎',
    marketing: '📢',
  }

  const categoryLabels: Record<string, string> = {
    inicio: 'Inicio',
    productos: 'Productos',
    tienda: 'Tienda',
    marketing: 'Marketing',
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="spinner w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-gray-600">Cargando guías...</p>
        </div>
      </div>
    )
  }

  // Agrupar guías por categoría
  const guiasPorCategoria = guias.reduce((acc, guide) => {
    if (!acc[guide.category]) {
      acc[guide.category] = []
    }
    acc[guide.category].push(guide)
    return acc
  }, {} as Record<string, typeof guias>)

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Guías Interactivas</h1>
        <p className="text-gray-600">
          Aprende paso a paso cómo crear y hacer crecer tu tienda Shopify desde cero
        </p>
      </div>

      {/* Progreso General */}
      {user && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-3">
              <p className="font-semibold text-gray-900">Tu progreso general</p>
              <p className="text-sm text-gray-600">
                {Object.values(progress).filter(p => p.completed).length} de {guias.length} guías completadas
              </p>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-secondary h-3 rounded-full transition-all"
                style={{
                  width: `${
                    Object.values(progress).filter(p => p.completed).length / guias.length * 100
                  }%`,
                }}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Guías por Categoría */}
      {Object.entries(guiasPorCategoria).map(([category, categoryGuias]) => (
        <div key={category}>
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-3xl">{categoryIcons[category]}</span>
            {categoryLabels[category]}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categoryGuias.map((guide) => {
              const percent = getProgressPercentage(guide.id)
              const isCompleted = progress[guide.id]?.completed

              return (
                <Link key={guide.id} href={`/dashboard/guias/${guide.id}`}>
                  <Card className={`h-full hover:shadow-lg transition cursor-pointer ${
                    isCompleted ? 'border-green-200 bg-green-50/30' : ''
                  }`}>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <span className="text-2xl">{guide.icon}</span>
                          {guide.title}
                        </span>
                        {isCompleted && <span className="text-green-600">✅</span>}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-gray-600 text-sm">{guide.description}</p>

                      <div className="flex gap-2 text-xs text-gray-600">
                        <span>⏱️ {guide.estimatedTime}</span>
                        <span>•</span>
                        <span>
                          {guide.difficulty === 'fácil' && '🟢 Fácil'}
                          {guide.difficulty === 'intermedio' && '🟡 Intermedio'}
                          {guide.difficulty === 'avanzado' && '🔴 Avanzado'}
                        </span>
                      </div>

                      <div className="bg-gray-100 rounded-lg p-3">
                        <div className="flex justify-between items-center text-xs text-gray-600 mb-2">
                          <span>{Math.min(progress[guide.id]?.current_step || 0, guide.steps.length)} de {guide.steps.length} pasos</span>
                          <span className="font-semibold">{percent}%</span>
                        </div>
                        <div className="w-full bg-gray-300 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all ${
                              isCompleted ? 'bg-green-600' : 'bg-secondary'
                            }`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>

                      <span className="text-secondary font-semibold text-sm inline-block">
                        {isCompleted ? '✅ Completada' : 'Continuar →'}
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      ))}

      {/* Recursos Adicionales */}
      <Card>
        <CardHeader>
          <CardTitle>📚 Recursos Adicionales</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="border-l-4 border-secondary pl-4 py-2">
            <p className="font-semibold text-gray-900">Herramientas TOTOMAS DS</p>
            <p className="text-sm text-gray-600">
              Usa Búsqueda de Productos, Análisis de Precios e Imágenes mientras sigues las guías
            </p>
          </div>
          <div className="border-l-4 border-secondary pl-4 py-2">
            <p className="font-semibold text-gray-900">Documentación de Shopify</p>
            <p className="text-sm text-gray-600">
              <a href="https://help.shopify.com" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">
                Guía oficial de Shopify
              </a>
            </p>
          </div>
          <div className="border-l-4 border-secondary pl-4 py-2">
            <p className="font-semibold text-gray-900">Comunidad TOTOMAS DS</p>
            <p className="text-sm text-gray-600">Conecta con otros emprendedores y comparte experiencias</p>
          </div>
        </CardContent>
      </Card>

      {/* Tips */}
      <Card className="bg-yellow-50 border-yellow-200">
        <CardHeader>
          <CardTitle>💡 Tips para Aprovechar las Guías</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-gray-700">
          <p>✅ Sigue el orden: Las guías están diseñadas para seguirse secuencialmente</p>
          <p>✅ Toma notas: Anota datos importantes (dominios, contraseñas, etc)</p>
          <p>✅ Usa TOTOMAS DS: Integra las herramientas mientras avanzas</p>
          <p>✅ No tengas prisa: Mejor hacer bien cada paso que apurarse</p>
          <p>✅ Consulta recursos: Cada guía tiene links a documentación oficial</p>
        </CardContent>
      </Card>
    </div>
  )
}
