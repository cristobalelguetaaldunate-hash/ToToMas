export interface GuideStep {
  number: number
  title: string
  description: string
  content: string
  tips?: string[]
  resources?: {
    title: string
    url: string
  }[]
}

export interface Guide {
  id: string
  title: string
  description: string
  icon: string
  category: 'inicio' | 'productos' | 'tienda' | 'marketing'
  estimatedTime: string
  difficulty: 'fácil' | 'intermedio' | 'avanzado'
  steps: GuideStep[]
}

export const guias: Guide[] = [
  {
    id: 'crear-tienda-shopify',
    title: 'Crear tu Tienda Shopify',
    description: 'Aprende a crear tu tienda desde cero en Shopify, configurar los datos básicos y prepararte para vender.',
    icon: '🚀',
    category: 'inicio',
    estimatedTime: '30 minutos',
    difficulty: 'fácil',
    steps: [
      {
        number: 1,
        title: 'Crear Cuenta en Shopify',
        description: 'Registrate en Shopify y crea tu tienda',
        content: `1. Ve a https://www.shopify.com
2. Haz clic en "Empezar prueba gratis"
3. Ingresa tu email y contraseña
4. Completa los datos básicos
5. Selecciona tu plan (Plan Básico recomendado para comenzar)
6. Confirma tu email
7. ¡Tu tienda está creada!

Tu tienda estará disponible en: tu-tienda.myshopify.com`,
        tips: [
          'Usa un email profesional (no personal)',
          'Elige una contraseña fuerte',
          'La prueba gratis dura 3 meses',
          'Puedes cambiar el nombre de la tienda después',
        ],
        resources: [
          { title: 'Shopify Help - Crear tienda', url: 'https://help.shopify.com/es/manual/primeros-pasos' },
        ],
      },
      {
        number: 2,
        title: 'Configurar Información de la Tienda',
        description: 'Completa los datos básicos de tu tienda',
        content: `1. En el admin de Shopify, ve a Configuración → Información de la tienda
2. Llena los datos:
   - Nombre de la tienda (ej: "Mi Tienda Dropshipping")
   - Dirección (puedes usar dirección dummy para comenzar)
   - Teléfono (opcional)
   - Email de contacto
3. Selecciona tu zona horaria
4. Selecciona tu moneda
5. Guarda los cambios

Estos datos aparecerán en tus emails de orden.`,
        tips: [
          'El nombre de la tienda es importante para branding',
          'Puedes usar un email de Gmail con +alias',
          'La zona horaria afecta reportes y horarios automáticos',
          'Puedes cambiar la moneda después',
        ],
      },
      {
        number: 3,
        title: 'Configurar Métodos de Pago',
        description: 'Activa formas de pago para que tus clientes puedan comprar',
        content: `1. Ve a Configuración → Pagos
2. En "Proveedor de pagos", configura:
   - Shopify Payments (recomendado)
   - O PayPal
   - O Stripe
3. Para Shopify Payments:
   - Haz clic en "Configurar"
   - Completa los datos bancarios
   - Espera aprobación (1-3 días)
4. Configura qué métodos ofrecer:
   - Tarjeta de crédito
   - Google Pay
   - Apple Pay

Mientras esperas, puedes usar "Pago pendiente" para pruebas.`,
        tips: [
          'Shopify Payments tiene comisiones del ~2.9%',
          'Necesitas cuenta bancaria en tu país',
          'Las transacciones se procesan en 24-48 horas',
          'Prueba primero con montos pequeños',
        ],
      },
      {
        number: 4,
        title: 'Configurar Envíos',
        description: 'Configura las zonas de envío y tarifas',
        content: `1. Ve a Configuración → Envíos y entrega
2. Haz clic en "Crear zona de envío"
3. Selecciona regiones (ej: América Latina, Mundo, etc)
4. Configura tarifas:
   - Tarifa fija: $X por envío
   - Tarifa por peso: $X por kg
   - Envío gratis (si margen lo permite)
5. Establece tiempos de envío esperados:
   - Ej: 15-30 días (AliExpress típicamente)
6. Guarda

Para dropshipping, típicamente:
- Envío gratis (incluido en precio)
- O tarifa fija ($5-10)
- Tiempo: 15-30 días (según proveedor)`,
        tips: [
          'El tiempo de envío afecta conversiones',
          'Envío gratis aumenta conversión vs envío pago',
          'Puedes usar cupones para envío gratis',
          'Los clientes esperan envío lento en dropshipping',
        ],
      },
      {
        number: 5,
        title: 'Configurar Impuestos',
        description: 'Activa la recolección de impuestos (si aplica)',
        content: `1. Ve a Configuración → Impuestos
2. Si tu tienda es:
   - En EE.UU.: Activa recolección de sales tax
   - En EU: Activa IVA
   - En Latinoamérica: Generalmente no aplica (verificar)
3. Shopify puede:
   - Calcular automáticamente
   - O puedes configurar manualmente
4. Declara exenciones si aplica

Para dropshipping inicial, típicamente:
- Si vendes internacionalmente: sin impuestos locales
- Si tu país requiere: Shopify lo gestiona automáticamente

⚠️ Consulta con contador si tienes dudas.`,
        tips: [
          'Los impuestos dependen de tu país y clientes',
          'Shopify puede calcular automáticamente',
          'Consulta normativa local',
          'El marcado debe cubrir impuestos potenciales',
        ],
      },
    ],
  },

  {
    id: 'configurar-dominio',
    title: 'Configurar tu Dominio',
    description: 'Cambia de tu-tienda.myshopify.com a un dominio personalizado profesional.',
    icon: '🌐',
    category: 'inicio',
    estimatedTime: '20 minutos',
    difficulty: 'fácil',
    steps: [
      {
        number: 1,
        title: 'Comprar un Dominio',
        description: 'Adquiere un dominio personalizado',
        content: `Opciones:
1. Shopify Domains (lo más fácil)
   - Ve a Configuración → Dominio
   - Haz clic en "Comprar un dominio"
   - Busca tu nombre
   - Paga (~$11/año)
   - ¡Listo! Se conecta automáticamente

2. Registrador Externo (Godaddy, Namecheap, etc)
   - Compra el dominio en el registrador
   - Ve a Configuración → Dominio en Shopify
   - Haz clic en "Conectar un dominio existente"
   - Sigue las instrucciones
   - Espera 24-48 horas para que funcione

Recomendación: Shopify Domains es más simple.`,
        tips: [
          'Elige un dominio corto y fácil de recordar',
          '.com es mejor que .store o .shop',
          'El dominio es importante para SEO',
          'Puedes cambiarlo después (con costo)',
        ],
      },
      {
        number: 2,
        title: 'Conectar el Dominio',
        description: 'Vincula tu dominio a tu tienda Shopify',
        content: `1. Ve a Configuración → Dominio
2. Si compraste en Shopify:
   - Ya estará conectado automáticamente
   - Tu tienda aparecerá en: mitienda.com

3. Si compraste en otro lugar:
   - Haz clic en "Conectar un dominio existente"
   - Ingresa tu dominio: mitienda.com
   - Shopify te dará instrucciones
   - Ve al panel de tu registrador (Godaddy, etc)
   - Actualiza los servidores DNS:
     • Apunta a: shopify.com
     • Shopify te dará los DNS exactos
   - Espera 24-48 horas

4. Verifica:
   - Espera a que Shopify confirme el DNS
   - Visita tu dominio en el navegador
   - ¡Debe funcionar!`,
        tips: [
          'Los cambios de DNS toman 24-48 horas',
          'Shopify te avisará cuando esté listo',
          'Puedes usar www o sin www',
          'Mantén el DNS apuntando a Shopify',
        ],
      },
      {
        number: 3,
        title: 'Configurar SSL/HTTPS',
        description: 'Activa certificado SSL para seguridad',
        content: `Shopify automáticamente:
✅ Proporciona certificado SSL gratis
✅ Activa HTTPS
✅ Redirige HTTP → HTTPS

Lo que ves:
- Tu URL tendrá 🔒 (candado verde)
- Los clientes saben que es seguro
- Mejora SEO

No necesitas hacer nada, Shopify lo gestiona.

Verifica:
1. Ve a tu tienda
2. Busca el candado 🔒 en la barra de direcciones
3. Debe decir "Conexión segura"`,
        tips: [
          'HTTPS es obligatorio para comercio electrónico',
          'Los navegadores advierten si no tiene HTTPS',
          'Shopify lo proporciona gratis',
          'No afecta velocidad de la tienda',
        ],
      },
    ],
  },

  {
    id: 'seleccionar-producto-ganador',
    title: 'Seleccionar Producto Ganador',
    description: 'Aprende a identificar y elegir los mejores productos para tu tienda usando TOTOMAS DS.',
    icon: '⭐',
    category: 'productos',
    estimatedTime: '45 minutos',
    difficulty: 'intermedio',
    steps: [
      {
        number: 1,
        title: 'Usar Búsqueda de TOTOMAS DS',
        description: 'Busca productos usando la herramienta de búsqueda',
        content: `1. En TOTOMAS DS, ve a Dashboard → Buscar Productos
2. Ingresa keywords relacionadas a tu nicho:
   - Ej: "phone case", "water bottle", "fitness tracker"
3. Selecciona categoría (opcional)
4. Haz clic en "🔍 Buscar Productos"
5. TOTOMAS DS analizará automáticamente:
   - Margen potencial
   - Rating y reseñas
   - Competencia
   - Score ganador

Los resultados se ordenan por score (mejor primero).`,
        tips: [
          'Busca palabras clave de largo volumen',
          'Evita productos muy específicos',
          'Busca en nichos que te interesen',
          'Realiza 5-10 búsquedas antes de decidir',
        ],
      },
      {
        number: 2,
        title: 'Evaluar el Score',
        description: 'Entiende qué significa el score de producto',
        content: `Score de Producto Ganador (0-100):

🟢 Score 80-100: GANADOR CONFIRMADO
   - Excelente margen
   - Rating alto (4+)
   - Muchas reseñas (100+)
   - Baja competencia
   → Listos para vender

🟡 Score 60-79: POTENCIAL
   - Buen margen
   - Rating decente (3.5+)
   - Algunas reseñas
   → Requieren más análisis

🔴 Score <60: REVISAR PRIMERO
   - Margen bajo O
   - Rating bajo O
   - Pocas reseñas
   → Riesgosos, evitar

Factores que aumentan score:
✅ Margen 200-300%
✅ Rating 4.5+
✅ 200+ reseñas
✅ Keywords en tendencia`,
        tips: [
          'No es regla absoluta, solo guía',
          'Considera tu nicho específico',
          'Un producto con score 85 > 50 productos con 60',
          'Calidad > Cantidad de productos',
        ],
      },
      {
        number: 3,
        title: 'Análisis de Precios',
        description: 'Verifica rentabilidad del producto',
        content: `1. En TOTOMAS DS, ve a Dashboard → Análisis de Precios
2. Pega la URL del producto (en AliExpress, Amazon, etc)
3. TOTOMAS mostrará:
   - Precio actual
   - Promedio histórico
   - Máximo y mínimo (últimos 30 días)
   - Tendencia (📈📉)

4. Recomienda precio de venta automáticamente
   - Basado en fórmula: Costo × 2.5 = Precio venta

5. Calcula el margen esperado (típicamente 60-70%)

Rentabilidad:
- Costo producto: $5
- Precio venta: $15-20
- Margen: $10-15 por venta
- Si vendes 10/día: $100-150 de ganancia

Mínimo recomendado:
- Margen de al menos 60% (después de publicidad)`,
        tips: [
          'El margen debe cubrir: Publicidad (40%) + Tienda (20%)',
          'No vendas a pérdida por "probar"',
          'Revisa tendencia: ¿está subiendo o bajando?',
          'Compara con 2-3 proveedores',
        ],
      },
      {
        number: 4,
        title: 'Análisis de Imágenes',
        description: 'Verifica calidad de imágenes del producto',
        content: `1. Descarga imágenes del producto (desde AliExpress)
2. En TOTOMAS DS, ve a Dashboard → Análisis de Imágenes
3. Sube cada imagen
4. TOTOMAS analizará:
   - Calidad (resolución, nitidez)
   - Composición (cómo se ve el producto)
   - Fondo (limpio o complicado)
   - Iluminación

5. Te dará recomendaciones:
   - Si está bien → Úsala directamente
   - Si necesita mejora → Puedes editarla

Imágenes buenas son críticas:
- Aumentan conversión 30-50%
- Muestran el producto claramente
- Fondo profesional
- Iluminación clara

Score mínimo para usar: 70/100
Score ideal para usar: 80+/100`,
        tips: [
          'Las imágenes son lo más importante después del precio',
          'Busca 3-5 imágenes diferentes del producto',
          'Si están en chino, edita el texto',
          'Usa imágenes de varios ángulos',
        ],
      },
      {
        number: 5,
        title: 'Decisión Final',
        description: 'Decide si el producto es ganador',
        content: `Checklist antes de agregar a tu tienda:

✅ Score TOTOMAS DS ≥ 70 (preferible 80+)
✅ Margen ≥ 60% después de publicidad
✅ Rating ≥ 4 estrellas
✅ Mínimo 100 reseñas (preferible 500+)
✅ Imágenes con score ≥ 70
✅ Tendencia de precio: estable o subiendo
✅ Producto diferenciable (no lo vende todo el mundo)
✅ Nicho con demanda real (no moda pasajera)

SI CUMPLE TODO:
→ Es un GANADOR CONFIRMADO
→ Procede a Paso 4: Importar a tu tienda

SI NO CUMPLE ALGUNOS:
→ Busca otro producto
→ Realiza 10-20 búsquedas hasta encontrar ganador`,
        tips: [
          'No tienes prisa, mejor producto > más rápido',
          'El primer producto es el más importante',
          'Prueba solo 1-2 productos inicialmente',
          'Aprende del primero antes de agregar más',
        ],
      },
    ],
  },

  {
    id: 'importar-producto-tienda',
    title: 'Importar Producto a tu Tienda',
    description: 'Agrega tu producto ganador a tu tienda Shopify lista para vender.',
    icon: '📦',
    category: 'tienda',
    estimatedTime: '30 minutos',
    difficulty: 'intermedio',
    steps: [
      {
        number: 1,
        title: 'Preparar Información del Producto',
        description: 'Recopila todos los datos antes de agregar',
        content: `Información que necesitas:

📸 IMÁGENES
- 3-5 imágenes del producto
- Descargar desde AliExpress/proveedor
- Mínimo 1200x1200px
- Formato: JPG o PNG
- Guardar localmente

📝 TEXTO
- Nombre: Claro y descriptivo (ej: "Smartwatch Deportivo Sumergible")
- Descripción: 300-500 palabras
  • Qué es
  • Para quién
  • Características principales
  • Cómo usar
  • Beneficios
- Especificaciones técnicas (si aplica)

💰 PRECIOS
- Precio de costo: $X (que obtuviste en análisis)
- Precio de venta: $Y (que recomendó TOTOMAS DS)
- Margen verificado: ___%

🏷️ CATEGORÍA/ETIQUETAS
- Categoría principal
- Tags (ej: "deportes", "tech", "verano")

Preparar esto primero hace más rápido el siguiente paso.`,
        tips: [
          'Copia nombre y descripción en un documento',
          'Revisa descripción 2 veces antes de agregar',
          'Mejor descripción = más conversión',
          'Mención de beneficios > solo especificaciones',
        ],
      },
      {
        number: 2,
        title: 'Crear Producto en Shopify',
        description: 'Agrega el producto a tu tienda',
        content: `1. En admin de Shopify, ve a Productos
2. Haz clic en "Crear producto"
3. Llena los campos:

INFORMACIÓN BÁSICA:
- Título: Nombre del producto
- Descripción: Tu texto preparado
- Proveedor (opcional): "AutoDS" o nombre del proveedor
- Colección: Selecciona categoría

IMÁGENES:
- Haz clic en "Agregar imágenes"
- Sube las 3-5 imágenes
- Ordena (la primera es la principal)
- Puedes agregar alt text (mejora SEO)

PRECIO:
- Precio: Lo que cobrará el cliente (ej: $19.99)
- Costo: Lo que pagas (ej: $5) - solo para ti
- Shopify calculará margen automáticamente

INVENTARIO:
- SKU: Identificador único (ej: "PROD-001")
- Cantidad: "1" o "No rastrear" (dropshipping)
- Si está disponible: "Sí"

4. IMPORTANTE - VARIANTES (si aplica):
- Si el producto tiene colores/tamaños:
  • Haz clic en "Agregar variante"
  • Ej: Rojo, Azul, Negro
  • Cada variante puede tener precio/imagen diferente

5. Guarda el producto (botón "Guardar")

¡Tu producto está en la tienda!`,
        tips: [
          'El título y primeras líneas de descripción = lo más visto',
          'Usa palabras clave en título y descripción (SEO)',
          'Primera imagen es crítica (ej: color principal)',
          'Incluye dimensiones y peso si aplica',
        ],
      },
      {
        number: 3,
        title: 'Configurar Detalles y SEO',
        description: 'Optimiza el producto para conversión y búsqueda',
        content: `1. En tu producto, ve a "SEO"
2. Configura:

TITLE SEO:
- Visible en Google Search
- Máx 60 caracteres
- Ej: "Smartwatch Deportivo Sumergible - Envío Gratis"

DESCRIPTION SEO:
- Visible en Google Search
- Máx 160 caracteres
- Ej: "Smartwatch resistente al agua con GPS y pulsómetro. Seguimiento de actividad. Envío rápido desde..."

SLUG/URL:
- La URL de tu producto
- Shopify lo genera automático
- Puedes editarlo
- Ej: "mitienda.com/products/smartwatch-deportivo"

IMAGEN ALT TEXT:
- Para cada imagen, agrega descripción
- Mejora SEO
- Ej: "Smartwatch negro frente y lado"

3. Detalles Adicionales:
- Haz clic en "Detalles del producto"
- Agrega:
  • Tipo: "Electrónica" (si aplica)
  • Etiquetas: "deportes", "tech", "verano"
  • Categoría: Principal categoría

4. Guarda

Esto mejora:
✅ Posicionamiento en Google
✅ Conversión de visitantes
✅ Búsqueda dentro de tu tienda`,
        tips: [
          'SEO es importante para traer tráfico orgánico',
          'Usa palabras clave reales (que buscan clientes)',
          'Mejor descripción específica que genérica',
          'Las etiquetas ayudan a filtrar en tu tienda',
        ],
      },
    ],
  },

  {
    id: 'crear-pagina-producto',
    title: 'Crear Página Persuasiva del Producto',
    description: 'Mejora tu página de producto para aumentar conversión de visitantes a clientes.',
    icon: '💎',
    category: 'tienda',
    estimatedTime: '45 minutos',
    difficulty: 'avanzado',
    steps: [
      {
        number: 1,
        title: 'Estructura de Descripción Persuasiva',
        description: 'Escribe descripción que convierte',
        content: `Fórmula TOTOMAS para descripción que VENDE:

GANCHO (1 párrafo - primero que ven)
- Frase impactante sobre el problema
- Ej: "¿Te cansas rápido al hacer ejercicio?"
- Presenta la solución (tu producto)

BENEFICIOS PRINCIPALES (3-5 viñetas)
- Qué te GANAS con este producto
- NO especificaciones técnicas
- Ej: "✅ Entrena más tiempo sin cansarte"
- Ej: "✅ Mejora tu rendimiento deportivo"
- Ej: "✅ Ve tu progreso en tiempo real"

DESCRIPCIÓN TÉCNICA (1-2 párrafos)
- Especificaciones reales
- Ej: "Pantalla AMOLED de 1.4 pulgadas"
- Ej: "Batería: 14 días de autonomía"
- Ej: "Resistente al agua hasta 50m"

PRUEBA SOCIAL (si tienes)
- Reseñas de clientes
- Número de ventas
- Ej: "⭐⭐⭐⭐⭐ 4.8/5 estrellas (500+ reseñas)"

LLAMADA A ACCIÓN (últimas líneas)
- Urgencia o escasez (si aplica)
- Garantía
- Ej: "Envío GRATIS ahora"
- Ej: "Garantía 30 días - Devolución sin preguntas"

Largo: 300-500 palabras ideal`,
        tips: [
          'Beneficios > Especificaciones',
          'Escribir para quien COMPRA, no para técnicos',
          'Primera línea es crítica (60% de personas se van si no es buena)',
          'Incluye palabras clave naturalmente',
        ],
      },
      {
        number: 2,
        title: 'Fotografía y Presentación',
        description: 'Optimiza imágenes para máxima conversión',
        content: `ORDEN DE IMÁGENES (importante):

Imagen 1: PRINCIPAL
- Producto completo en ángulo 45°
- Fondo limpio/blanco
- El producto ocupa 70% de la imagen
- Color principal bien visible
- Lo primero que ve el cliente

Imagen 2: DETALLE
- Close-up de características importantes
- Muestra botones, pantalla, logo, etc.
- Demuestra calidad

Imagen 3: TAMAÑO/ESCALA
- Producto junto a referencia (mano, moneda, etc)
- Muestra tamaño real
- Evita decepciones

Imagen 4: CONTEXTO DE USO
- Alguien usando el producto (si aplica)
- En ambiente real
- Muestra para qué sirve

Imagen 5: DETALLES ESPECIALES
- Si hay características especiales
- Colores disponibles
- Lo que lo diferencia

IMPORTANTE:
- NO incluir logos/textos chinos
- Edita si es necesario
- Mínimo 1200x1200px
- Fondo blanco o muy limpio

Los clientes compran primero con los OJOS.`,
        tips: [
          'Primera imagen determina si el cliente entra',
          'Muchas imágenes diferentes = más confianza',
          'Video aumenta conversión 40%+ (si tienes)',
          'Muestra el producto desde varios ángulos',
        ],
      },
      {
        number: 3,
        title: 'Agregar Elementos de Confianza',
        description: 'Convence a los clientes de que es seguro comprar',
        content: `Elementos que AUMENTAN conversión:

1. GARANTÍA/RETORNO
   - Texto en descripción:
   "✅ Garantía 30 días - Devolución sin preguntas"
   "✅ Reembolso 100% si no estás satisfecho"

2. VERIFICACIÓN SOCIAL
   - Reseñas reales del proveedor
   - Número de personas que compraron
   - Ratings/estrellas
   - Texto: "⭐⭐⭐⭐⭐ 4.8/5 (500+ compradores)"

3. CERTIFICACIONES/CALIDAD
   - Si es resistente al agua: "Resistente al agua IPX7"
   - Si es original: "Producto original + garantía"
   - Certifications: CE, FCC, etc

4. TESTIMONIOS
   - Si tienes cliente real: incluir review
   - Mejora confianza exponencialmente

5. URGENCIA MODERADA
   - "Pocos en stock"
   - "Envío GRATIS por hoy"
   - Pero SIN mentir (reduce retornos)

6. ENVÍO Y RETORNO
   - Claro: "Envío GRATIS"
   - Tiempo: "Entrega 15-30 días"
   - Retorno: "30 días para devolución"

Texto en descripción:
"✅ ENVÍO GRATIS
✅ GARANTÍA 30 DÍAS
✅ 4.8/5 ⭐ (500+ compradores)
✅ 100% ORIGINAL"`,
        tips: [
          'La confianza es la barrera más grande',
          'Sé honesto - mentir causa retornos/refunds',
          'Incluye política de retorno clara',
          'Garantía = reduce fricción de compra',
        ],
      },
    ],
  },

  {
    id: 'configurar-checkout',
    title: 'Configurar Checkout y Pagos',
    description: 'Optimiza el proceso de compra para máxima conversión.',
    icon: '💳',
    category: 'tienda',
    estimatedTime: '25 minutos',
    difficulty: 'fácil',
    steps: [
      {
        number: 1,
        title: 'Simplificar el Checkout',
        description: 'Reduce pasos de compra',
        content: `Shopify tiene 2 tipos de checkout:

1. CHECKOUT ESTÁNDAR (Recomendado)
   - Shopify maneja pagos
   - Seguridad máxima
   - Conversión alta
   - Comisión: ~2.9% + $0.30 por transacción

2. CHECKOUT ACELERADO
   - Carrito express (Google Pay, Apple Pay)
   - Más rápido
   - Mayor conversión

OPTIMIZACIONES:

Ve a Configuración → Checkout:

1. Información del cliente:
   - Desactiva campos opcionales
   - Mantén solo: Email, Nombre, Dirección
   - Menos campos = menos abandonos

2. Opciones de dirección:
   - Permite mismo envío y facturación
   - Reduce clics

3. Métodos de pago:
   - Shopify Payments (principal)
   - Google Pay / Apple Pay
   - PayPal (opcional)
   - Más opciones = mejor conversión

4. Configuración avanzada:
   - Activa "carrito expresado"
   - Permite autocompletar direcciones

RESULTADO:
- Checkout en 2-3 clics
- Tiempo: 30-60 segundos
- Abandonos: Mínimos`,
        tips: [
          'Cada campo adicional reduce conversión 7%',
          'Menos información = más ventas',
          'Google Pay/Apple Pay = 15% más conversión',
          'No pidas información que no necesites',
        ],
      },
      {
        number: 2,
        title: 'Configurar Cupones y Descuentos',
        description: 'Crea incentivos para comprar',
        content: `Ve a Descuentos → Crear descuento:

TIPO 1: DESCUENTO POR CÓDIGO
- Ej: "PRIMERA10" = 10% descuento
- Uso: Campañas publicitarias
- Clientes deben escribir código

TIPO 2: DESCUENTO AUTOMÁTICO
- Ej: Compra > $50 = envío gratis
- Se aplica automáticamente
- Aumenta valor promedio

RECOMENDACIONES PARA INICIAR:

Cupón 1: PRIMERA10
- 10% descuento
- Primera compra (si tienes email)
- Usa en landing o email inicial

Cupón 2: ENVIOGRATIS
- Para envío: Dinámico (gratis)
- Mínimo: Según tu margen
- Usa en anuncios
- Aumenta conversión 30%+

Cupón 3: BIENVENIDA
- 15% descuento nuevo cliente
- Límite: 1 por cliente
- Genera emails para retargeting

ESTRATEGIA:
- Ofrece descuento: Captura email
- Luego: Email marketing (retención)
- Siguiente compra: Cliente leal (40% más margen)`,
        tips: [
          'Envío gratis aumenta conversión más que descuento',
          'Código simple (5 caracteres) = mejor tasa',
          'Límite de usos: previene abuso',
          'Rastrear ROI de cada cupón',
        ],
      },
      {
        number: 3,
        title: 'Configurar Notificaciones y Emails',
        description: 'Automatiza comunicación con clientes',
        content: `Ve a Configuración → Notificaciones:

EMAILS AUTOMÁTICOS (Shopify envía):

1. EMAIL DE CONFIRMACIÓN
   - Se envía cuando compra
   - Incluye: Número de orden, total, detalles
   - Genera confianza

2. EMAIL DE ENVÍO
   - Se envía cuando despachas
   - Incluye: Número de tracking
   - Reduce "dónde está mi pedido"

3. EMAIL DE ENTREGA
   - Se envía cuando llega
   - Incluye: Período de retorno
   - Inicio de retención

4. EMAIL DE RETORNO
   - Si cliente acepta devolución
   - Instrucciones de retorno

PERSONALIZACIÓN:
- Shopify permite editar templates
- Agregar logo de tu tienda
- Cambiar colores

RECOMENDACIÓN:
- Mantén emails predeterminados
- Luego: Instala Klaviyo/Omnisend para:
  • Email marketing
  • Retargeting
  • Automatizaciones avanzadas

IMPORTANTE:
- Emails transaccionales = 50% de las ventas
- Responde rápido a preguntas (WhatsApp/Email)
- Excelente servicio = clientes recurrentes`,
        tips: [
          'Automatiza pero mantén toque humano',
          'Responde emails dentro de 24 horas',
          'Tracking número = reduce ansiedad',
          'Período de retorno claro = menos disputas',
        ],
      },
    ],
  },

  {
    id: 'setup-publicidad',
    title: 'Setup de Publicidad',
    description: 'Crea campañas publicitarias en Facebook e Instagram para traer visitantes a tu tienda.',
    icon: '📢',
    category: 'marketing',
    estimatedTime: '60 minutos',
    difficulty: 'avanzado',
    steps: [
      {
        number: 1,
        title: 'Crear Cuenta de Publicidad en Facebook',
        description: 'Prepara tu cuenta para lanzar anuncios',
        content: `1. Ve a facebook.com
2. En esquina superior, abre el menú
3. Ve a "Administrador de anuncios"
4. Haz clic en "Crear cuenta"
5. Nombre de empresa: "Mi Tienda Dropshipping"
6. Completa información:
   - Sector: "Comercio electrónico"
   - País: Tu país
   - Zona horaria: Tu zona horaria
7. Conexión con Shopify (opcional, manual después):
   - Puedes sincronizar catálogo
   - Automat conversiones
   - Mejora targeting

IMPORTANTE - CONFIGURAR EVENTO PIXELADO:
8. Ve a "Píxel de Facebook"
9. Crea nuevo píxel (si no tienes)
10. Instala en tu tienda Shopify:
    - Settings → Sales channels
    - Integración Facebook/Instagram
    - Autoriza conexión
    - Shopify instala píxel automáticamente

Este píxel rastrea:
✅ Visitantes a tu tienda
✅ Productos vistos
✅ Carritos (abandonados)
✅ Compras (conversiones)

Esto permite:
- Retargeting (anuncios a quienes visitaron)
- Lookalike audience (personas similares a compradores)
- Medición de ROI

Presupuesto inicial: $5-10/día`,
        tips: [
          'El píxel es CRÍTICO - sin él no puedes retargetar',
          'Espera 24-48 horas antes de lanzar anuncios',
          'Comienza pequeño ($5/día) y escala qué funciona',
          'Mide TODO: ROI, ROAS, CPC, CTR',
        ],
      },
      {
        number: 2,
        title: 'Crear Primera Campaña',
        description: 'Lanza tu primer anuncio',
        content: `En Administrador de Anuncios:

PASO 1: OBJETIVO
- Selecciona: "Conversiones" o "Tráfico"
- Conversiones: Optimiza para compras (mejor)
- Tráfico: Optimiza para clicks a tienda

PASO 2: AUDIENCIA
Opciones:
A. Intereses relacionados
   - Ej: "Fitness", "Deporte"
   - Edad: 18-50 años
   - Países: Donde envías

B. Lookalike (si tienes compradores)
   - Crea "Audiencia similar"
   - Basada en tus compradores
   - Mejor conversión

C. Retargeting (clientes previos)
   - Anunciar a quienes visitaron
   - Carrito abandonado
   - Visualizaron producto

Recomendación inicial: Intereses + Edad + País

PASO 3: PRESUPUESTO
- Presupuesto diario: $5-10
- Duración: 7-14 días (prueba)
- Horario: Mantén anuncios todo el día

PASO 4: CREATIVIDAD (El anuncio)
Opciones:
1. Carrusel (3-5 productos)
   - Producto 1 con imagen
   - Descripción corta
   - CTA "Comprar ahora"

2. Imagen única
   - 1 imagen del producto
   - Texto breve
   - CTA

3. Video
   - 15-30 segundos
   - Muestra producto en uso
   - Música pegajosa
   - Mejor conversión

TEXTO DEL ANUNCIO:
Fórmula:
1. Gancho (problema): "¿Te cansas rápido?"
2. Solución: "Este smartwatch te ayuda"
3. CTA: "Compra ahora" / "Descubre más"
4. Urgencia: "Envío GRATIS por hoy"

Largo: 125 caracteres máximo

CALL-TO-ACTION:
- "Comprar ahora"
- "Aprende más"
- "Envío gratis"
- "Oferta limitada"

LANDING PAGE:
- Destino: Tu producto en Shopify
- NO homepage
- Específico: Anuncio → Producto

PASO 5: REVISAR Y LANZAR
- Revisa todo 2 veces
- Haz clic en "Publicar"
- ¡Tu primer anuncio está vivo!`,
        tips: [
          'Primera campaña: aprenderás qué funciona',
          'Lleva 3-7 días optimizar',
          'No aumentes presupuesto los primeros 3 días',
          'Revisa diario: CTR, CPC, ROAS',
        ],
      },
      {
        number: 3,
        title: 'Optimizar Según Resultados',
        description: 'Ajusta anuncios para mejorar ROI',
        content: `MÉTRICAS A MONITOREAR:

📊 IMPORTANTE:

CTR (Click-through rate): % de clicks vs impresiones
- Bueno: 1-3%
- Si CTR bajo: Cambiar imagen/texto

CPC (Costo por click): Cuánto pagas por click
- Bueno: $0.20-1.00
- Si CPC alto: Revisar audiencia

ROAS (Return on ad spend): $ ganados / $ gastados
- Bueno: 3+ (ganas $3 por cada $1 gastado)
- Mínimo viable: 2 (cubres gastos)
- Pobre: <2 (revisar)

Conversión: % que compra
- Bueno: 1-5%
- Si bajo: Revisar landing page

CÓMO OPTIMIZAR:

Si CTR es bajo (< 1%):
❌ La imagen no llama atención
Acción: Cambia imagen/video
       Revisa creatividad (ej: más color)

Si CPC es alto (> $1):
❌ Audiencia no es relevante
Acción: Cambiar intereses
       Ajustar rango edad
       Cambiar país

Si ROAS es bajo (< 2):
❌ Margen de tu producto es muy bajo
  O anuncio no es relevante
Acción: Revisar precio del producto
       Cambiar público
       Cambiar mensaje

Si conversión es baja (< 1%):
❌ La página del producto no convence
Acción: Revisar descripción
       Mejorar imágenes
       Agregar garantía/prueba social

ESCALAR CUANDO FUNCIONE:
- Si ROAS > 3: Aumenta presupuesto 10-20%
- Espera 3 días, mide de nuevo
- Continúa aumentando

REGLA: "Rápido y ágil"
- Prueba frecuentemente
- No tengas miedo a gastar $20-50 en pruebas
- Una campaña que funciona = $1,000+ de ganancia`,
        tips: [
          'No cambies todo a la vez - aislá variables',
          'Espera 100+ conversiones antes de decidir',
          'El 80% de ganancias vienen del 20% de anuncios',
          'Muchas pequeñas pruebas > una grande',
        ],
      },
    ],
  },

  {
    id: 'primeros-pasos-marketing',
    title: 'Primeros Pasos de Marketing',
    description: 'Estrategias clave para los primeros 30 días de tu tienda.',
    icon: '🎯',
    category: 'marketing',
    estimatedTime: '45 minutos',
    difficulty: 'intermedio',
    steps: [
      {
        number: 1,
        title: 'Semana 1: Validación',
        description: 'Prueba si el producto puede vender',
        content: `OBJETIVO: Obtener primeras 5-10 ventas

ACCIONES:

1. PRESUPUESTO MÍNIMO
   - Gasta solo $20-30 en anuncios
   - 1 anuncio, 1 producto
   - $5/día durante 5 días

2. TRÁFICO GRATIS
   - Comparte en redes sociales (si tienes)
   - Reddit/Foros de tu nicho
   - TikTok (1-2 videos)
   - NO envíes spam

3. EMAIL A AMIGOS
   - Pide que compartan
   - Da cupón: "PRIMEROS10" (10% desc)
   - No es "venta", es validación

4. MONITOREO
   - Revisa anuncios diario
   - Revisa sitio web (accesos, carritos)
   - Responde comentarios/mensajes al instante

ÉXITO SEMANA 1:
✅ 5-10 ventas
✅ Margen verificado (ganas dinero)
✅ Tiempos de envío realistas
✅ Satisfacción del cliente

SI NO:
❌ Producto no es ganador (cambiar)
❌ Precio es muy alto (bajar)
❌ Anuncio no es relevante (cambiar)
❌ Landing page no convence (mejorar)`,
        tips: [
          'Primera venta es difícil - no te desanimes',
          'Aprende del cliente: pide feedback',
          'Email del cliente = oro (retención)',
          'No gastes más de $100 total',
        ],
      },
      {
        number: 2,
        title: 'Semana 2-3: Escalar y Retención',
        description: 'Aumenta ventas y construye base de clientes',
        content: `OBJETIVO: 10-30 ventas, generar repetición

ESCALAR ANUNCIOS:
1. Si Semana 1 tuvo buena respuesta:
   - Aumenta presupuesto a $10-15/día
   - Lanza 2 creatividades diferentes
   - Prueba nuevo público

2. RETARGETING:
   - Anunciar a quienes visitaron (no compraron)
   - Presupuesto: $3-5/día
   - Mensaje: "Se te olvidó algo"
   - Descuento: "10% si compras hoy"

EMAIL MARKETING:
1. Captura emails de visitantes:
   - Instala Popups en Shopify (Privy, Lemlist)
   - Oferta: "10% desc si das email"
   - Objetivo: 100+ emails

2. Automatización:
   - Email 1: Bienvenida + 10% descuento
   - Email 2: "Qué otros recomiendan" (3 días)
   - Email 3: "Última oportunidad" (7 días)
   - Resultado: 20-30% de email list compra

CONTENT:
- 1-2 posts en redes por semana
- TikTok: 1 video viral vale 100 ads
- Stories/Reels: Muestra producto en uso

COMMUNITY:
- Responde TODOS los comentarios
- Rápido = favorece el algoritmo
- Amable = más compartidas

FEEDBACK:
- Pide reseñas a clientes
- Pregunta qué mejorar
- 1 reseña positiva = 5 compras potenciales`,
        tips: [
          'Email list es tu mayor activo',
          'Retargeting tiene 5-10x mejor ROI que cold',
          'Video > Imagen > Texto',
          'Consistencia > Perfección',
        ],
      },
      {
        number: 3,
        title: 'Semana 4+: Mantener y Expandir',
        description: 'Estabiliza el negocio y prepara siguiente etapa',
        content: `OBJETIVO: 30-100 ventas, margen positivo confirmado

MANTENIMIENTO:
1. Anuncios en "automático"
   - Shopify puede optimizar automáticamente
   - Establece presupuesto diario
   - Deja que aprenda (7-14 días)

2. Email automático (semanal):
   - 1 email por semana al list
   - Nuevos productos
   - Tips útiles
   - Resultados: 10-15% de tasa abierta = excelente

3. Monitoreo mínimo:
   - 10 minutos/día máximo
   - Revisar: Órdenes, chats, reviews
   - Escala solo si ROAS > 3

EXPANDIR:
Opciones (elige 1 primero):

A. NUEVO PRODUCTO
   - Busca otro ganador en TOTOMAS DS
   - Repite proceso
   - Dos productos = 2x oportunidad

B. NUEVO MERCADO
   - Mismo producto, diferente país
   - Ej: Si vendiste en USA, ahora EU
   - Copia anuncios pero ajusta moneda/idioma

C. PROGRAMA DE AFILIADOS
   - Paga comisión por referral
   - Redes sociales dan dinero
   - Pasivo para clientes

D. GOOGLE ADS
   - Captura búsquedas directas
   - Ej: "Smartwatch barato" vs "Smartwatch X"
   - Presupuesto: $10-20/día

MÉTRICAS DE ÉXITO (después de mes):
✅ ROAS promedio: > 2 (ideal 3+)
✅ Margen neto: Positivo después de publicidad
✅ Clientes repetición: 10-20%
✅ Email list: 100+ suscriptores
✅ Reseñas: Mínimo 4/5 estrellas

SI LLEGASTE AQUÍ:
🎉 Tu tienda funciona
🎉 Tu modelo de negocio es viable
🎉 El siguiente paso: Escalar o diversificar

PRÓXIMO: Repite con más productos
         O contrata ayuda
         O automatiza más procesos`,
        tips: [
          'Mes 1 es de aprendizaje - ganas poco pero aprendes mucho',
          'Paciencia = clave del éxito',
          'No saltes a "grande" sin entender "pequeño"',
          'Documentar todo = poder repetir éxito',
        ],
      },
    ],
  },
]

export const getGuideById = (id: string) => {
  return guias.find(g => g.id === id)
}

export const getGuidesByCategory = (category: Guide['category']) => {
  return guias.filter(g => g.category === category)
}
