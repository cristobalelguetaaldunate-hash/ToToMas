'use client'
/* eslint-disable react/no-unescaped-entities */

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useState } from 'react'

interface PriceAnalysis {
  current: number
  average: number
  highest: number
  lowest: number
  trend: string
  recommendedPrice: number
  recommendedMargin: number
}

export default function PreciosPage() {
  const [productUrl, setProductUrl] = useState('')
  const [analysis, setAnalysis] = useState<PriceAnalysis | null>(null)
  const [costPrice, setCostPrice] = useState('')
  const [loading, setLoading] = useState(false)
  const [sellingPrice, setSellingPrice] = useState('')

  const handleAnalyze = async () => {
    if (!productUrl.trim()) {
      alert('Por favor ingresa una URL válida')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/precios/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: productUrl,
          cost: costPrice ? parseFloat(costPrice) : undefined,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setAnalysis(data.analysis)
      } else {
        alert(data.error || 'Error en análisis')
      }
    } catch (error) {
      console.error('Analysis error:', error)
      alert('Error al analizar precios')
    } finally {
      setLoading(false)
    }
  }

  const getTrendEmoji = (trend: string) => {
    if (trend === 'up') return '📈 Subiendo'
    if (trend === 'down') return '📉 Bajando'
    return '➡️ Estable'
  }

  const calculatePriceRecommendation = () => {
    if (!costPrice || !sellingPrice) return null
    const margin = ((parseFloat(sellingPrice) - parseFloat(costPrice)) / parseFloat(sellingPrice)) * 100
    return { margin: margin.toFixed(1) }
  }

  const recommendation = calculatePriceRecommendation()

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Análisis de Precios</h1>
        <p className="text-gray-600">
          Comparativa de precios en tiempo real. Recomendaciones inteligentes para tu tienda.
        </p>
      </div>

      {/* Analysis Section */}
      <Card>
        <CardHeader>
          <CardTitle>Analizar Precios de un Producto</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL del Producto (AliExpress, Amazon, etc.)
              </label>
              <input
                type="url"
                value={productUrl}
                onChange={(e) => setProductUrl(e.target.value)}
                placeholder="https://www.aliexpress.com/item/..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Costo de Adquisición (Opcional)
              </label>
              <input
                type="number"
                value={costPrice}
                onChange={(e) => setCostPrice(e.target.value)}
                placeholder="$10.00"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              />
            </div>

            <Button onClick={handleAnalyze} isLoading={loading} className="w-full">
              💰 Analizar Precios
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Analysis Results */}
      {analysis && (
        <Card className="border-secondary/50 bg-blue-50/30">
          <CardHeader>
            <CardTitle>📊 Resultados del Análisis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <p className="text-xs text-gray-600">Precio Actual</p>
                <p className="text-2xl font-bold text-primary mt-1">
                  ${analysis.current.toFixed(2)}
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <p className="text-xs text-gray-600">Promedio</p>
                <p className="text-2xl font-bold text-secondary mt-1">
                  ${analysis.average.toFixed(2)}
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <p className="text-xs text-gray-600">Máximo</p>
                <p className="text-2xl font-bold text-green-600 mt-1">
                  ${analysis.highest.toFixed(2)}
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <p className="text-xs text-gray-600">Mínimo</p>
                <p className="text-2xl font-bold text-red-600 mt-1">
                  ${analysis.lowest.toFixed(2)}
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <p className="text-xs text-gray-600">Tendencia</p>
                <p className="text-sm font-bold mt-1">
                  {getTrendEmoji(analysis.trend)}
                </p>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-gradient-to-r from-secondary/10 to-secondary/5 rounded-lg p-6 border border-secondary/20">
              <h3 className="font-bold text-lg mb-4 text-gray-900">💡 Recomendaciones</h3>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3">
                  <p className="text-sm text-gray-600">Precio Recomendado en Tienda</p>
                  <p className="text-2xl font-bold text-secondary">
                    ${analysis.recommendedPrice.toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Genera margen de {analysis.recommendedMargin.toFixed(1)}%
                  </p>
                </div>
                <p className="text-sm text-gray-700">
                  Este precio permite cubrir costo de adquisición + gastos operacionales + margen de ganancia.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Price Calculator */}
      <Card>
        <CardHeader>
          <CardTitle>🧮 Calculadora de Margen</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Costo de Producto
                </label>
                <input
                  type="number"
                  value={costPrice}
                  onChange={(e) => setCostPrice(e.target.value)}
                  placeholder="$5.00"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Precio de Venta
                </label>
                <input
                  type="number"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(e.target.value)}
                  placeholder="$17.00"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>

            {recommendation && (
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <p className="text-sm text-green-900">
                  <strong>Margen de Ganancia:</strong> {recommendation.margin}%
                </p>
                <p className="text-xs text-green-700 mt-1">
                  Ganancia neta por venta: ${(parseFloat(sellingPrice) - parseFloat(costPrice)).toFixed(2)}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Info Section */}
      <Card className="bg-green-50 border-green-200">
        <CardHeader>
          <CardTitle>💡 Recomendaciones de Precios</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-gray-700">
          <p>
            • <strong>Margen ideal:</strong> 60-70% (después de todos los gastos)
          </p>
          <p>
            • <strong>Fórmula:</strong> Costo × 2.5-3 = Precio de venta
          </p>
          <p>
            • <strong>A/B Testing:</strong> Prueba precios diferentes durante 2 semanas
          </p>
          <p>
            • <strong>Monitoreo:</strong> Revisa precios de competencia semanalmente
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
