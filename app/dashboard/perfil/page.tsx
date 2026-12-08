'use client'

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export default function PerfilPage() {
  const [user, setUser] = useState<any>(null)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const getUser = async () => {
      const { data: { user: authUser } } = await supabase.auth.getUser()
      if (authUser) {
        setUser(authUser)
        setEmail(authUser.email || '')
        setName(authUser.user_metadata?.full_name || '')
      }
    }

    getUser()
  }, [])

  const handleSave = async () => {
    setLoading(true)
    try {
      const { error } = await supabase.auth.updateUser({
        data: { full_name: name },
      })

      if (error) throw error
      alert('Perfil actualizado exitosamente')
    } catch (error) {
      alert('Error al actualizar perfil')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Mi Perfil</h1>
        <p className="text-gray-600">
          Gestiona tu cuenta, preferencias y configuración
        </p>
      </div>

      {/* Profile Info */}
      <Card>
        <CardHeader>
          <CardTitle>Información Personal</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre Completo
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              disabled
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
            />
            <p className="text-xs text-gray-500 mt-1">
              El email no puede ser modificado
            </p>
          </div>

          <Button onClick={handleSave} isLoading={loading} className="w-full">
            Guardar Cambios
          </Button>
        </CardContent>
      </Card>

      {/* API Keys Section */}
      <Card>
        <CardHeader>
          <CardTitle>Integraciones</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Clave API de AutoDS
            </label>
            <input
              type="password"
              placeholder="••••••••••••••••"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            />
            <p className="text-xs text-gray-500 mt-1">
              Encuentra tu clave en https://www.autods.com/api
            </p>
          </div>

          <Button className="w-full">
            Guardar Claves
          </Button>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Preferencias</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Notificaciones por Email</p>
              <p className="text-sm text-gray-600">Recibe tips y recomendaciones semanales</p>
            </div>
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Análisis Automático</p>
              <p className="text-sm text-gray-600">Análisis nightly de tus productos guardados</p>
            </div>
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 cursor-pointer"
            />
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="text-red-900">Zona de Riesgo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            variant="outline"
            className="w-full text-red-600 border-red-200 hover:bg-red-50"
          >
            Cambiar Contraseña
          </Button>
          <Button
            variant="outline"
            className="w-full text-red-600 border-red-200 hover:bg-red-50"
          >
            Descargar Mis Datos
          </Button>
          <Button
            variant="outline"
            className="w-full text-red-600 border-red-200 hover:bg-red-50"
          >
            Eliminar Cuenta
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
