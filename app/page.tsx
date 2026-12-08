import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-primary/90">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-3xl font-bold text-white">TOTOMAS DS</div>
          <div className="flex gap-4">
            <Link
              href="/auth/login"
              className="px-6 py-2 rounded-lg text-white hover:bg-white/10 transition"
            >
              Inicia sesión
            </Link>
            <Link
              href="/auth/signup"
              className="px-6 py-2 rounded-lg bg-secondary text-white hover:bg-secondary/90 transition"
            >
              Regístrate
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            Tu plataforma de dropshipping profesional
          </h1>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Análisis de productos, precios e imágenes. Desde cero hasta una tienda Shopify completamente funcional.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/auth/signup"
              className="px-8 py-3 bg-secondary text-white rounded-lg font-semibold hover:bg-secondary/90 transition"
            >
              Comenzar gratis
            </Link>
            <Link
              href="#features"
              className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition"
            >
              Ver características
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white/5 backdrop-blur py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Lo que obtienes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="bg-white/10 backdrop-blur rounded-lg p-6 hover:bg-white/20 transition"
              >
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-white/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary/10 backdrop-blur py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">
            ¿Listo para empezar?
          </h2>
          <p className="text-white/80 mb-8">
            Únete a toto y Tomás en TOTOMAS DS. Sin tarjeta de crédito requerida.
          </p>
          <Link
            href="/auth/signup"
            className="inline-block px-8 py-3 bg-secondary text-white rounded-lg font-semibold hover:bg-secondary/90 transition"
          >
            Crear cuenta
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white/60">
          <p>&copy; 2026 TOTOMAS DS. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

const features = [
  {
    id: 1,
    icon: "🔍",
    title: "Búsqueda de Productos",
    description: "Encuentra productos ganadores con análisis automático de tendencias y margen potencial.",
  },
  {
    id: 2,
    icon: "💰",
    title: "Análisis de Precios",
    description: "Comparativa de precios en tiempo real y recomendaciones inteligentes para tu tienda.",
  },
  {
    id: 3,
    icon: "🖼️",
    title: "Análisis de Imágenes",
    description: "Mejora la calidad de tus imágenes de productos con sugerencias automáticas.",
  },
  {
    id: 4,
    icon: "📚",
    title: "Guía Interactiva",
    description: "Paso a paso desde 0 hasta tener tu tienda Shopify completamente operativa.",
  },
  {
    id: 5,
    icon: "🏪",
    title: "Mi Tienda",
    description: "Conecta tu tienda Shopify y visualiza métricas clave en tiempo real.",
  },
  {
    id: 6,
    icon: "💡",
    title: "Tips y Educación",
    description: "Acceso a recursos, guías y tips basados en experiencia real de dropshipping.",
  },
]
