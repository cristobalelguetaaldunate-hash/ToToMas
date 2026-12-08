'use client'
/* eslint-disable react/no-unescaped-entities */

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import Image from 'next/image'

interface Product {
  id: string
  name: string
  price: number
  rating: number
  reviews: number
  image: string
  url: string
  margin?: number
  score?: number
  status?: string
}

export default function ProductosPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [savingProduct, setSavingProduct] = useState<string | null>(null)

  useEffect(() => {
    const getUser = async () => {
      const { data: { user: authUser } } = await supabase.auth.getUser()
      setUser(authUser)
    }
    getUser()
  }, [])

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      alert('Por favor ingresa un keyword')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/productos/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          keyword: searchQuery,
          category: category !== 'all' ? category : undefined,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setProducts(data.products || [])
      } else {
        alert(data.error || 'Error en búsqueda')
      }
    } catch (error) {
      console.error('Search error:', error)
      alert('Error al buscar productos')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveProduct = async (product: Product) => {
    if (!user) {
      alert('Debes estar logueado para guardar productos')
      return
    }

    setSavingProduct(product.id)
    try {
      const response = await fetch('/api/productos/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: product.name,
          description: `Producto encontrado en búsqueda: ${searchQuery}`,
          price: product.price,
          cost: product.price / 2.5, // Estimación
          imageUrl: product.image,
          sourceUrl: product.url,
          score: product.score || 0,
          userId: user.id,
        }),
      })

      const data = await response.json()

      if (data.success) {
        alert('✅ Producto guardado exitosamente')
        setSelectedProduct(null)
      } else {
        alert(data.error || 'Error al guardar')
      }
    } catch (error) {
      console.error('Save error:', error)
      alert('Error al guardar producto')
    } finally {
      setSavingProduct(null)
    }
  }

  const getScoreColor = (score?: number) => {
    if (!score) return 'text-gray-500'
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreLabel = (score?: number) => {
    if (!score) return 'Sin score'
    if (score >= 80) return 'Ganador ⭐'
    if (score >= 60) return 'Potencial 🔸'
    return 'Revisar 🔴'
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Búsqueda de Productos</h1>
        <p className="text-gray-600">
          Encuentra productos ganadores con análisis automático de tendencias y margen potencial
        </p>
      </div>

      {/* Search Section */}
      <Card>
        <CardHeader>
          <CardTitle>Buscar Productos Ganadores</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Keyword o Categoría
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="ej: fitness tracker, water bottle, phone case..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoría
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              >
                <option value="all">Todas las categorías</option>
                <option value="health">Salud y Fitness</option>
                <option value="tech">Tecnología</option>
                <option value="home">Hogar</option>
                <option value="fashion">Moda</option>
                <option value="sports">Deportes</option>
              </select>
            </div>

            <Button onClick={handleSearch} isLoading={loading} className="w-full">
              🔍 Buscar Productos
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <Card>
        <CardHeader>
          <CardTitle>
            Resultados {products.length > 0 && `(${products.length})`}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {products.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg mb-2">Realiza una búsqueda para ver productos ganadores</p>
              <p className="text-sm">
                Te mostraremos análisis de tendencias, margen potencial y competencia
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition cursor-pointer"
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="flex gap-4">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                      {product.image && (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 line-clamp-2">
                        {product.name}
                      </h3>
                      <div className="flex gap-4 mt-2 text-sm text-gray-600">
                        <span>💰 ${product.price?.toFixed(2)}</span>
                        <span>⭐ {product.rating || 0}/5</span>
                        <span>💬 {product.reviews || 0} reseñas</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-lg font-bold ${getScoreColor(product.score)}`}>
                        {product.score ? product.score.toFixed(1) : '-'}
                      </div>
                      <p className="text-xs text-gray-600 mt-1">
                        {getScoreLabel(product.score)}
                      </p>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="mt-2"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleSaveProduct(product)
                        }}
                        disabled={savingProduct === product.id}
                      >
                        {savingProduct === product.id ? '⏳' : '⭐'} Guardar
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Modal de producto */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-2xl w-full">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle>{selectedProduct.name}</CardTitle>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="text-2xl text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-6">
                <div className="w-48 h-48 bg-gray-100 rounded-lg overflow-hidden">
                  {selectedProduct.image && (
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="flex-1">
                  <div className="space-y-2">
                    <p><strong>Precio:</strong> ${selectedProduct.price?.toFixed(2)}</p>
                    <p><strong>Rating:</strong> {selectedProduct.rating || 0}/5</p>
                    <p><strong>Reseñas:</strong> {selectedProduct.reviews || 0}</p>
                    <p><strong>Score:</strong> <span className={getScoreColor(selectedProduct.score)}>
                      {selectedProduct.score?.toFixed(1)} - {getScoreLabel(selectedProduct.score)}
                    </span></p>
                    <p><strong>Margen Estimado:</strong> {selectedProduct.margin?.toFixed(0)}%</p>
                  </div>
                  <div className="flex gap-2 mt-6">
                    <Button
                      onClick={() => handleSaveProduct(selectedProduct)}
                      disabled={savingProduct === selectedProduct.id}
                      isLoading={savingProduct === selectedProduct.id}
                    >
                      Guardar Producto
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => window.open(selectedProduct.url, '_blank')}
                    >
                      Ver en origen
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Info Section */}
      <Card className="bg-yellow-50 border-yellow-200">
        <CardHeader>
          <CardTitle>💡 ¿Qué es un producto ganador?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-gray-700">
          <p>
            • Score 80+: Producto ganador confirmado
          </p>
          <p>
            • Score 60-79: Producto con potencial
          </p>
          <p>
            • Margen 200-300%: Rentable después de publicidad
          </p>
          <p>
            • Rating 4+: Calidad garantizada
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
