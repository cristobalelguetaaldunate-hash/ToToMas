# TOTOMAS DS - Plataforma de Dropshipping

Plataforma SaaS profesional para dropshipping con herramientas de análisis de productos, precios e imágenes. De cero a tienda Shopify completamente operativa.

## ¿Qué es TOTOMAS DS?

Una plataforma interactiva diseñada para toto y Tomás que combina:

- 🔍 **Búsqueda de Productos Ganadores** - Análisis automático de tendencias, margen y competencia
- 💰 **Análisis de Precios** - Comparativa en tiempo real y recomendaciones inteligentes
- 🖼️ **Análisis de Imágenes** - Mejora automática de calidad con sugerencias IA
- 📚 **Guía Interactiva** - Paso a paso desde 0 hasta tienda Shopify operativa
- 🏪 **Mi Tienda** - Conexión con Shopify API para visualizar métricas
- 💡 **Tips y Educación** - Recursos basados en experiencia real de dropshipping

## Stack Tecnológico

- **Frontend:** Next.js 14+ con React 18+
- **Styling:** Tailwind CSS
- **Backend:** API Routes de Next.js
- **Base de Datos:** Supabase (PostgreSQL)
- **Autenticación:** Supabase Auth
- **Hosting:** Vercel
- **Integraciones:** Shopify API, AutoDS, APIs de precios

## Instalación

### Prerequisitos

- Node.js 18+ (instalar desde https://nodejs.org/)
- npm o yarn

### Pasos de instalación

1. **Clona o navega al directorio del proyecto:**
   ```bash
   cd /Users/toto/Projects/totomas-ds
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Copia el archivo de variables de entorno:**
   ```bash
   cp .env.local.example .env.local
   ```

4. **Configura las variables de entorno en `.env.local`:**

   **Supabase:**
   - Ve a https://supabase.com
   - Crea un nuevo proyecto
   - Copia las credenciales a `.env.local`

   **Shopify:**
   - Ve a https://shopify.com/partners
   - Crea una app custom
   - Copia las credenciales

   **AutoDS:**
   - Ve a https://www.autods.com
   - Genera una clave API

5. **Inicia el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

6. **Abre en tu navegador:**
   ```
   http://localhost:3000
   ```

## Estructura del Proyecto

```
totomas-ds/
├── app/                          # App router de Next.js
│   ├── layout.tsx               # Layout global
│   ├── page.tsx                 # Landing page
│   ├── globals.css              # Estilos globales
│   ├── auth/                    # Autenticación
│   │   ├── login/
│   │   └── signup/
│   └── dashboard/               # Dashboard y herramientas
│       ├── layout.tsx           # Layout del dashboard
│       ├── page.tsx             # Dashboard principal
│       ├── productos/           # Búsqueda de productos
│       ├── precios/             # Análisis de precios
│       ├── imagenes/            # Análisis de imágenes
│       ├── guias/               # Guías interactivas
│       ├── mi-tienda/           # Integración Shopify
│       └── perfil/              # Perfil y configuración
├── components/                  # Componentes reutilizables
│   ├── ui/                      # Componentes de UI base
│   └── layout/                  # Componentes de layout
├── lib/                         # Funciones y utilidades
│   ├── supabase.ts             # Cliente de Supabase
│   └── utils.ts                # Utilidades generales
├── types/                       # Tipos de TypeScript
├── public/                      # Assets estáticos
└── package.json                # Dependencias del proyecto
```

## Configuración de Supabase

### Crear tablas en Supabase

Opción 1: **Script SQL completo** (recomendado)

1. Ve a tu proyecto en Supabase
2. Abre SQL Editor
3. Crea nueva query
4. Abre el archivo [`database.sql`](./database.sql) de este proyecto
5. Copia TODO el contenido y pégalo en Supabase
6. Ejecuta (Run)

Esto crea:
- 6 tablas (products, price_analysis, guide_progress, shop_configs, image_analysis, search_history)
- Índices para performance
- Row Level Security (RLS) - Solo los usuarios ven sus datos
- Vistas útiles (winning_products, user_stats)
- Triggers automáticos (updated_at)

Opción 2: **Crear tablas manualmente**

Si prefieres crear una a una, copia y ejecuta estas queries en el SQL Editor:

## Scripts disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Iniciar servidor de producción
npm start

# Lint del código
npm run lint
```

## Despliegue en Vercel

1. Push del código a GitHub
2. Ve a https://vercel.com
3. Importa el repositorio
4. Configura las variables de entorno
5. Deploy automático

## Fases de Desarrollo

### ✅ Fase 1: Setup Inicial (Base)
- [x] Crear repo Next.js
- [x] Configurar Supabase (auth + BD)
- [x] Setup de variables de entorno
- [x] Autenticación (signup/login/logout)
- [x] Layout base (navbar, sidebar)
- [x] Dashboard esqueleto

### ✅ Fase 2: Herramientas Básicas (COMPLETADA)
- [x] Búsqueda de productos (integración AutoDS)
- [x] Análisis de precios (cálculos + recomendaciones)
- [x] Análisis de imágenes (upload + análisis IA placeholder)
- [x] CRUD de productos guardados
- [x] API routes para todas las herramientas
- [x] UI completa y funcional para cada herramienta
- [x] Guardado en base de datos con Row Level Security

**APIs implementadas:**
- `POST /api/productos/search` - Buscar productos con AutoDS
- `POST /api/productos/save` - Guardar producto en BD
- `GET /api/productos/save` - Obtener productos guardados del usuario
- `POST /api/precios/analyze` - Analizar precios con recomendaciones
- `GET /api/precios/analyze` - Obtener historial de precios
- `POST /api/imagenes/analyze` - Analizar imagen y obtener puntuación

### ✅ Fase 3: Guías Interactivas (COMPLETADA)
- [x] 8 guías completas (28 pasos prácticos)
- [x] Sistema de progreso guardado por usuario
- [x] UI para mostrar guías paso a paso
- [x] Tips contextuales y recursos en cada paso
- [x] Navegación intuitiva (Siguiente/Anterior/Índice)
- [x] Integración con herramientas de Fase 2
- [x] Row Level Security en progreso
- [x] Categorización por tema (Inicio, Productos, Tienda, Marketing)

**Guías implementadas:**
1. 🚀 Crear tu Tienda Shopify (5 pasos)
2. 🌐 Configurar tu Dominio (3 pasos)
3. ⭐ Seleccionar Producto Ganador (5 pasos)
4. 📦 Importar Producto a tu Tienda (3 pasos)
5. 💎 Crear Página Persuasiva del Producto (3 pasos)
6. 💳 Configurar Checkout y Pagos (3 pasos)
7. 📢 Setup de Publicidad (3 pasos)
8. 🎯 Primeros Pasos de Marketing (3 pasos)

### 📋 Fase 4: Integración Shopify
- [ ] Autenticación OAuth con Shopify
- [ ] Visualización de tienda conectada
- [ ] Importación de productos a Shopify
- [ ] Métricas básicas (visitantes, conversión, revenue)
- [ ] Sincronización bidireccional

### 📋 Fase 5: Pulido y Deploy
- [ ] Testing (Jest + React Testing Library)
- [ ] Optimizaciones de performance
- [ ] SEO (meta tags, sitemap, structured data)
- [ ] Deploy en Vercel
- [ ] Monitoreo y logging

## Contacto y Soporte

Creado por toto y Tomás para TOTOMAS DS.

Para reportar issues o sugerencias, abre un issue en el repositorio.

---

**Última actualización:** 2026-12-08
