'use client'
/* eslint-disable react/no-unescaped-entities */

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export default function MiTiendaPage() {
  const [user, setUser] = useState<any>(null)
  const [shopName, setShopName] = useState('')
  const [shop, setShop] = useState<any>(null)
  const [metrics, setMetrics] = useState<any>(null)
  const [connected, setConnected] = useState(false)
  const [loading, setLoading] = useState(true)
  const [connecting, setConnecting] = useState(false)

  useEffect(() => {
    const getUser = async () => {
      const { data: { user: authUser } } = await supabase.auth.getUser()
      if (authUser) {
        setUser(authUser)

        // Obtener tienda del usuario
        try {
          const response = await fetch(`/api/shopify/auth?userId=${authUser.id}`)
          const data = await response.json()

          if (data.success && data.shop) {
            setShop(data.shop)
            setShopName(data.shop.shop_name)
            setConnected(data.shop.connected)

            // Obtener métricas si está conectada
            if (data.shop.connected) {
              const metricsResponse = await fetch(
                `/api/shopify/metrics?userId=${authUser.id}`
              )
              const metricsData = await metricsResponse.json()
              if (metricsData.success) {
                setMetrics(metricsData.metrics)
              }
            }
          }
        } catch (error) {
          console.error('Error loading shop:', error)
        }
      }

      setLoading(false)
    }

    getUser()
  }, [])

  const handleConnect = async () => {
    if (!shopName.trim() || !user) {
      alert('Por favor ingresa un nombre de tienda válido')
      return
    }

    setConnecting(true)
    try {
      // Registrar tienda
      const registerResponse = await fetch('/api/shopify/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shopName: shopName.trim(),
          userId: user.id,
        }),
      })

      const registerData = await registerResponse.json()

      if (registerData.success) {
        setShop(registerData.shop)

        // En producción, aquí redirigiríamos a registerData.authUrl
        // Por ahora simulamos conexión exitosa
        await fetch('/api/shopify/metrics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId: user.id }),
        })

        setConnected(true)

        // Cargar métricas
        const metricsResponse = await fetch(
          `/api/shopify/metrics?userId=${user.id}`
        )
        const metricsData = await metricsResponse.json()
        if (metricsData.success) {
          setMetrics(metricsData.metrics)
        }

        alert('✅ Tienda conectada exitosamente')
      }
    } catch (error) {
      console.error('Connection error:', error)
      alert('Error al conectar tienda')
    } finally {
      setConnecting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="spinner w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-gray-600">Cargando tienda...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Mi Tienda</h1>
        <p className="text-gray-600">
          Conecta tu tienda Shopify y visualiza métricas clave en tiempo real
        </p>
      </div>

      {!connected ? (
        <Card>
          <CardHeader>
            <CardTitle>Conectar Tienda Shopify</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre de tu tienda Shopify
              </label>
              <input
                type="text"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                placeholder="tu-tienda (sin .myshopify.com)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <p className="text-xs text-gray-500 mt-2">
                Ejemplo: si tu tienda es "mitienda.myshopify.com", solo escribe "mitienda"
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900 mb-2">
                ℹ️ <strong>Cómo funciona:</strong>
              </p>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>✓ Verificaremos tu tienda Shopify</li>
                <li>✓ Te redireccionaremos a Shopify para autorizar</li>
                <li>✓ Regresarás automáticamente aquí</li>
                <li>✓ Verás métricas en tiempo real</li>
              </ul>
            </div>

            <Button
              onClick={handleConnect}
              disabled={!shopName.trim() || connecting}
              isLoading={connecting}
              className="w-full"
            >
              🔗 Conectar Tienda
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Connected State */}
          <Card className="bg-green-50 border-green-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">✅</span>
                  <div>
                    <p className="font-semibold text-green-900">Tienda conectada</p>
                    <p className="text-sm text-green-700">{shop?.shop_domain}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Desconectar
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Metrics */}
          {metrics && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-gray-600 text-sm">Visitantes</p>
                    <p className="text-3xl font-bold text-primary mt-1">
                      {metrics.visitors}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">Este mes</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <p className="text-gray-600 text-sm">Conversiones</p>
                    <p className="text-3xl font-bold text-green-600 mt-1">
                      {metrics.conversions}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">Órdenes completadas</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <p className="text-gray-600 text-sm">Tasa de Conversión</p>
                    <p className="text-3xl font-bold text-secondary mt-1">
                      {metrics.conversionRate}%
                    </p>
                    <p className="text-xs text-gray-500 mt-2">Visitantes → Compradores</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <p className="text-gray-600 text-sm">Revenue</p>
                    <p className="text-3xl font-bold text-blue-600 mt-1">
                      ${metrics.revenue.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">Este mes</p>
                  </CardContent>
                </Card>
              </div>

              {/* AOV */}
              <Card>
                <CardHeader>
                  <CardTitle>Valor Promedio de Orden</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-4xl font-bold text-primary">
                    ${metrics.averageOrderValue.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    Promedio por transacción
                  </p>
                </CardContent>
              </Card>

              {/* Top Products */}
              <Card>
                <CardHeader>
                  <CardTitle>Productos Más Vendidos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {metrics.topProducts.map((product: any, i: number) => (
                      <div
                        key={i}
                        className="flex justify-between items-center border-b pb-3 last:border-b-0"
                      >
                        <div>
                          <p className="font-semibold text-gray-900">{product.name}</p>
                          <p className="text-xs text-gray-600">Posición #{i + 1}</p>
                        </div>
                        <p className="text-lg font-bold text-secondary">
                          {product.sales} ventas
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </>
      )}

      {/* Info */}
      <Card className="bg-yellow-50 border-yellow-200">
        <CardHeader>
          <CardTitle>💡 Privacidad y Seguridad</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-gray-700">
          <p>
            • ✓ TOTOMAS DS solo puede LEER tus datos, no modificarlos
          </p>
          <p>
            • ✓ Tus credenciales de Shopify nunca se guardan en nuestros servidores
          </p>
          <p>
            • ✓ Puedes revocar acceso en cualquier momento desde Shopify
          </p>
          <p>
            • ✓ Los datos están protegidos con Row Level Security
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
