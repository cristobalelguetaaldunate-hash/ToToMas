'use client'

import { useParams, useRouter } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useState, useEffect } from 'react'
import { guias, getGuideById } from '@/lib/guias-data'
import { supabase } from '@/lib/supabase'

export default function GuideDetailPage() {
  const params = useParams()
  const router = useRouter()
  const guideId = params.id as string

  const guide = getGuideById(guideId)
  const [currentStep, setCurrentStep] = useState(0)
  const [user, setUser] = useState<any>(null)
  const [completed, setCompleted] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const getUser = async () => {
      const { data: { user: authUser } } = await supabase.auth.getUser()
      setUser(authUser)
    }

    getUser()
  }, [])

  if (!guide) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-gray-600">Guía no encontrada</p>
            <Button
              onClick={() => router.push('/dashboard/guias')}
              className="w-full mt-4"
            >
              Volver a guías
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const step = guide.steps[currentStep]
  const progress = ((currentStep + 1) / guide.steps.length) * 100

  const saveProgress = async () => {
    if (!user) return

    setSaving(true)
    try {
      const response = await fetch('/api/guias/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guideId,
          currentStep: currentStep + 1,
          completed: currentStep + 1 >= guide.steps.length,
          userId: user.id,
        }),
      })

      if (response.ok) {
        if (currentStep + 1 >= guide.steps.length) {
          setCompleted(true)
        }
      }
    } catch (error) {
      console.error('Error saving progress:', error)
    } finally {
      setSaving(false)
    }
  }

  const handleNext = async () => {
    if (currentStep < guide.steps.length - 1) {
      setCurrentStep(currentStep + 1)
      await saveProgress()
    }
  }

  const handlePrev = async () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      await saveProgress()
    }
  }

  const handleComplete = async () => {
    await saveProgress()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-3xl">{guide.icon}</span>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{guide.title}</h1>
              <p className="text-sm text-gray-600">
                ⏱️ {guide.estimatedTime} •
                {guide.difficulty === 'fácil' && ' 🟢 Fácil'}
                {guide.difficulty === 'intermedio' && ' 🟡 Intermedio'}
                {guide.difficulty === 'avanzado' && ' 🔴 Avanzado'}
              </p>
            </div>
          </div>
        </div>
        <Button
          variant="outline"
          onClick={() => router.push('/dashboard/guias')}
        >
          ← Volver
        </Button>
      </div>

      {/* Progress Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-center mb-3">
            <p className="text-sm font-semibold text-gray-900">
              Paso {currentStep + 1} de {guide.steps.length}
            </p>
            <p className="text-sm text-gray-600">{Math.round(progress)}%</p>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all ${
                completed ? 'bg-green-600' : 'bg-secondary'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle>
            {step?.number}. {step?.title}
          </CardTitle>
          <p className="text-sm text-gray-600 mt-2">{step?.description}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Main Content */}
          <div className="prose prose-sm max-w-none">
            <div className="text-gray-700 whitespace-pre-wrap">
              {step?.content}
            </div>
          </div>

          {/* Tips */}
          {step?.tips && step.tips.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 className="font-semibold text-yellow-900 mb-3">💡 Tips para este paso:</h3>
              <ul className="space-y-2">
                {step.tips.map((tip, i) => (
                  <li key={i} className="text-sm text-yellow-800 flex gap-2">
                    <span className="flex-shrink-0">✓</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Resources */}
          {step?.resources && step.resources.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-3">📚 Recursos útiles:</h3>
              <ul className="space-y-2">
                {step.resources.map((resource, i) => (
                  <li key={i}>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline text-sm"
                    >
                      {resource.title} ↗️
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={handlePrev}
          disabled={currentStep === 0}
        >
          ← Anterior
        </Button>

        <div className="flex-1" />

        {currentStep === guide.steps.length - 1 ? (
          <Button
            onClick={handleComplete}
            isLoading={saving}
            className="bg-green-600 hover:bg-green-700"
          >
            ✅ Marcar como completada
          </Button>
        ) : (
          <Button onClick={handleNext} isLoading={saving}>
            Siguiente →
          </Button>
        )}
      </div>

      {/* Completion Message */}
      {completed && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6 text-center">
            <p className="text-2xl mb-2">🎉</p>
            <p className="text-lg font-semibold text-green-900">
              ¡Felicitaciones! Completaste esta guía
            </p>
            <p className="text-sm text-green-700 mt-2">
              Continúa con la siguiente guía para seguir avanzando en tu tienda
            </p>
            <Button
              onClick={() => router.push('/dashboard/guias')}
              className="mt-4"
            >
              Ver todas las guías
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Table of Contents */}
      <Card>
        <CardHeader>
          <CardTitle>📑 Índice de esta guía</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {guide.steps.map((s, i) => (
              <button
                key={i}
                onClick={() => setCurrentStep(i)}
                className={`block w-full text-left px-4 py-2 rounded-lg transition ${
                  currentStep === i
                    ? 'bg-secondary text-white'
                    : 'hover:bg-gray-100 text-gray-900'
                }`}
              >
                <span className="font-semibold">{s.number}.</span> {s.title}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
