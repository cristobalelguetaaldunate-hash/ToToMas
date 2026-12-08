'use client'

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import Link from 'next/link'

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-secondary to-secondary/80 text-white rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-2">¡Bienvenido a TOTOMAS DS!</h1>
        <p className="text-white/90">
          Tu plataforma completa para dropshipping. Comienza analizando productos ganadores.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.id}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-primary mt-1">{stat.value}</p>
                </div>
                <div className="text-3xl">{stat.icon}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Tools */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tools.map((tool) => (
          <Link key={tool.id} href={tool.href}>
            <Card className="h-full hover:shadow-lg transition cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">{tool.icon}</span>
                  {tool.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4">{tool.description}</p>
                <span className="text-secondary font-semibold text-sm">Explorar →</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Actividad Reciente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            <p>No hay actividad aún. Comienza buscando productos ganadores.</p>
          </div>
        </CardContent>
      </Card>

      {/* Tips Section */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>💡</span>
            Tip del Día
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700">
            Los productos ganadores típicamente tienen márgenes entre 2-3x el costo de adquisición.
            Busca productos con reseñas positivas y tendencia alcista en búsquedas.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

const stats = [
  { id: 1, label: 'Productos Analizados', value: '0', icon: '📊' },
  { id: 2, label: 'Productos Guardados', value: '0', icon: '⭐' },
  { id: 3, label: 'Tiendas Conectadas', value: '0', icon: '🏪' },
  { id: 4, label: 'Guías Completadas', value: '0', icon: '✅' },
]

const tools = [
  {
    id: 1,
    icon: '🔍',
    title: 'Buscar Productos',
    description: 'Encuentra productos ganadores con análisis automático de tendencias, margen y competencia.',
    href: '/dashboard/productos',
  },
  {
    id: 2,
    icon: '💰',
    title: 'Análisis de Precios',
    description: 'Comparativa de precios en tiempo real. Recomendaciones inteligentes para tu tienda.',
    href: '/dashboard/precios',
  },
  {
    id: 3,
    icon: '🖼️',
    title: 'Análisis de Imágenes',
    description: 'Mejora la calidad de tus imágenes. Sugerencias automáticas basadas en IA.',
    href: '/dashboard/imagenes',
  },
  {
    id: 4,
    icon: '📚',
    title: 'Guía Interactiva',
    description: 'Paso a paso desde cero hasta tener tu tienda Shopify completamente operativa.',
    href: '/dashboard/guias',
  },
  {
    id: 5,
    icon: '🏪',
    title: 'Mi Tienda',
    description: 'Conecta tu Shopify y visualiza métricas clave en tiempo real.',
    href: '/dashboard/mi-tienda',
  },
  {
    id: 6,
    icon: '👤',
    title: 'Mi Perfil',
    description: 'Gestiona tu cuenta, preferencias y configuración de integraciones.',
    href: '/dashboard/perfil',
  },
]
