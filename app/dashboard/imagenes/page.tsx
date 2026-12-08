'use client'
/* eslint-disable react/no-unescaped-entities */

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

interface ImageAnalysis {
  quality: {
    resolution: string
    score: number
    status: string
  }
  composition: {
    productCoverage: number
    backgroundQuality: string
    lightingQuality: string
    score: number
  }
  recommendations: string[]
  overallScore: number
  status: string
  fileSize: number
  dimensions: { width: number; height: number }
}

export default function ImagenesPage() {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [analysis, setAnalysis] = useState<ImageAnalysis | null>(null)
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState<any>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('La imagen debe ser menor a 10MB')
        return
      }

      setUploadedImage(file)
      setAnalysis(null)

      // Preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAnalyze = async () => {
    if (!uploadedImage) {
      alert('Por favor carga una imagen')
      return
    }

    const { data: { user: authUser } } = await supabase.auth.getUser()

    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('file', uploadedImage)
      formData.append('userId', authUser?.id || '')

      const response = await fetch('/api/imagenes/analyze', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setAnalysis(data.analysis)
        setUser(authUser)
      } else {
        alert(data.error || 'Error en análisis')
      }
    } catch (error) {
      console.error('Analysis error:', error)
      alert('Error al analizar imagen')
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Análisis de Imágenes</h1>
        <p className="text-gray-600">
          Mejora la calidad de tus imágenes. Sugerencias automáticas basadas en IA.
        </p>
      </div>

      {/* Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle>Cargar Imagen de Producto</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-secondary transition cursor-pointer">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="cursor-pointer block">
                <div className="text-4xl mb-2">🖼️</div>
                <p className="font-semibold text-gray-700 mb-1">
                  Haz clic para cargar o arrastra una imagen
                </p>
                <p className="text-sm text-gray-500">
                  PNG, JPG, WebP (máx. 10MB)
                </p>
              </label>
            </div>

            {uploadedImage && (
              <div className="text-sm text-green-600">
                ✓ Imagen cargada: {uploadedImage.name}
              </div>
            )}

            {uploadedImage && (
              <Button onClick={handleAnalyze} isLoading={loading} className="w-full">
                🔍 Analizar Imagen
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Image Preview */}
      {imagePreview && (
        <Card>
          <CardHeader>
            <CardTitle>Vista Previa</CardTitle>
          </CardHeader>
          <CardContent>
            <img src={imagePreview} alt="Preview" className="max-w-full h-auto rounded-lg" />
          </CardContent>
        </Card>
      )}

      {/* Analysis Results */}
      {analysis && (
        <>
          {/* Overall Score */}
          <Card className={`border-2 ${
            analysis.overallScore >= 80 ? 'border-green-500 bg-green-50/30' :
            analysis.overallScore >= 60 ? 'border-yellow-500 bg-yellow-50/30' :
            'border-red-500 bg-red-50/30'
          }`}>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm">Score General</p>
                <p className={`text-5xl font-bold mt-2 ${getScoreColor(analysis.overallScore)}`}>
                  {analysis.overallScore}
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  Imagen: <strong>{analysis.status}</strong>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Quality Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Quality */}
            <Card>
              <CardHeader>
                <CardTitle>🎨 Calidad</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Resolución</p>
                  <p className="font-semibold text-gray-900">{analysis.quality.resolution}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Tamaño del Archivo</p>
                  <p className="font-semibold text-gray-900">{analysis.fileSize} KB</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Score de Calidad</p>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${analysis.quality.score}%` }}
                    />
                  </div>
                  <p className="text-sm font-semibold mt-1">{analysis.quality.score}%</p>
                </div>
              </CardContent>
            </Card>

            {/* Composition */}
            <Card>
              <CardHeader>
                <CardTitle>📐 Composición</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Cobertura del Producto</p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${analysis.composition.productCoverage}%` }}
                    />
                  </div>
                  <p className="text-sm font-semibold mt-1">{analysis.composition.productCoverage}%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Fondo</p>
                  <p className="font-semibold text-gray-900">{analysis.composition.backgroundQuality}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Iluminación</p>
                  <p className="font-semibold text-gray-900">{analysis.composition.lightingQuality}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recommendations */}
          {analysis.recommendations.length > 0 && (
            <Card className="border-yellow-200 bg-yellow-50/30">
              <CardHeader>
                <CardTitle>💡 Recomendaciones de Mejora</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {analysis.recommendations.map((rec, i) => (
                    <li key={i} className="flex gap-2 text-sm text-gray-700">
                      <span className="text-yellow-600">▸</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </>
      )}

      {/* Tips */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle>💡 Tips para Imágenes de Producto</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-gray-700">
          <p>
            • <strong>Resolución mínima:</strong> 1200x1200 píxeles (1920x1920 recomendado)
          </p>
          <p>
            • <strong>Fondo:</strong> Blanco o limpio - evita fondos complicados
          </p>
          <p>
            • <strong>Cobertura:</strong> El producto debe ocupar 60-80% de la imagen
          </p>
          <p>
            • <strong>Iluminación:</strong> Natural o profesional, sin sombras duras
          </p>
          <p>
            • <strong>Formato:</strong> PNG o WebP para mejor compresión
          </p>
          <p>
            • <strong>Múltiples vistas:</strong> Sube 3-5 imágenes diferentes del producto
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
