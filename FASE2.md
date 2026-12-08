# Fase 2: Herramientas Básicas - Documentación Completa

## ✅ Estado: COMPLETADA

Toda la Fase 2 está implementada y lista para usar. Las siguientes herramientas ahora tienen:
- API routes funcionales
- UI completa y responsiva
- Integración con base de datos
- Validación y manejo de errores

---

## 🔍 1. Búsqueda de Productos

### Ubicación
- **Página:** `app/dashboard/productos/page.tsx`
- **API:** `POST /api/productos/search`
- **API:** `GET /api/productos/save`
- **API:** `POST /api/productos/save`

### Funcionalidades Implementadas

#### ✅ Búsqueda en Tiempo Real
```
1. Usuario ingresa keyword (ej: "fitness tracker")
2. Frontend hace POST a /api/productos/search
3. Backend usa AutoDS para buscar productos
4. AutoDS analiza cada producto:
   - Rating/Reseñas
   - Margen potencial
   - Competencia
5. Se calcula un "score" (0-100)
   - Score 80+: Producto ganador ⭐
   - Score 60-79: Producto potencial 🔸
   - Score <60: Revisar primero 🔴
6. Se muestran resultados ordenados por score
```

#### ✅ Guardado de Productos
```
1. Usuario ve producto interesante
2. Hace clic en "Guardar"
3. Se envía POST a /api/productos/save
4. Se guarda en tabla `products` de Supabase
5. Se asocia automáticamente al usuario logueado
```

#### ✅ Visualización de Resultados
- Lista de productos con:
  - Thumbnail de imagen
  - Nombre y descripción
  - Precio actual
  - Rating ⭐
  - Número de reseñas
  - **Score de producto ganador**
  - Botón para guardar

#### ✅ Modal de Detalles
- Click en producto abre modal con:
  - Imagen grande
  - Todos los detalles
  - Opciones: Guardar o ver en origen
  - Score y recomendaciones

### API Reference

#### `POST /api/productos/search`
**Busca productos**

Request:
```json
{
  "keyword": "fitness tracker",
  "category": "health" // opcional
}
```

Response:
```json
{
  "success": true,
  "count": 15,
  "products": [
    {
      "id": "123",
      "name": "Smartwatch Fitness",
      "price": 49.99,
      "rating": 4.5,
      "reviews": 250,
      "image": "https://...",
      "url": "https://...",
      "margin": 125,
      "score": 85.5,
      "status": "winning"
    }
  ],
  "keyword": "fitness tracker",
  "timestamp": "2026-12-08T..."
}
```

#### `POST /api/productos/save`
**Guarda un producto en BD**

Request:
```json
{
  "name": "Smartwatch Fitness",
  "description": "Producto encontrado en búsqueda",
  "price": 49.99,
  "cost": 15.00,
  "imageUrl": "https://...",
  "sourceUrl": "https://...",
  "score": 85.5,
  "userId": "user-id-123"
}
```

Response:
```json
{
  "success": true,
  "product": { /* saved product */ },
  "message": "Producto guardado exitosamente"
}
```

#### `GET /api/productos/save?userId=xxx`
**Obtiene productos guardados del usuario**

Response:
```json
{
  "success": true,
  "count": 5,
  "products": [ /* array de productos */ ]
}
```

---

## 💰 2. Análisis de Precios

### Ubicación
- **Página:** `app/dashboard/precios/page.tsx`
- **API:** `POST /api/precios/analyze`
- **API:** `GET /api/precios/analyze`

### Funcionalidades Implementadas

#### ✅ Análisis de URL
```
1. Usuario pega URL de producto (AliExpress, Amazon, etc)
2. Sistema analiza el precio actual
3. Genera análisis:
   - Precio actual
   - Promedio histórico
   - Máximo/Mínimo (últimos 30 días)
   - Tendencia (Subiendo/Bajando/Estable)
4. Recomendación de precio para tienda
5. Margen sugerido (típicamente 60-70%)
```

#### ✅ Recomendaciones Inteligentes
- Basadas en costo de adquisición
- Fórmula: Costo × 2.5-3 = Precio de venta
- Genera margen suficiente para:
  - Costo del producto
  - Publicidad (Facebook/Google ads)
  - Hosting/Dominio
  - Ganancia

#### ✅ Calculadora de Margen
- Input: Costo + Precio venta
- Output: Margen %
- Shows ganancia neta por unidad

#### ✅ Historial de Análisis
- GET para obtener últimos 30 análisis
- Guardados en tabla `price_analysis`

### API Reference

#### `POST /api/precios/analyze`
**Analiza precios de un producto**

Request:
```json
{
  "url": "https://www.aliexpress.com/item/...",
  "productId": "product-id-123", // opcional
  "userId": "user-id-123"
}
```

Response:
```json
{
  "success": true,
  "analysis": {
    "current": 15.99,
    "average": 16.50,
    "highest": 19.99,
    "lowest": 12.99,
    "trend": "stable",
    "recommendedPrice": 44.99,
    "recommendedMargin": 64.5
  },
  "timestamp": "2026-12-08T..."
}
```

#### `GET /api/precios/analyze?productId=xxx`
**Obtiene historial de precios**

Response:
```json
{
  "success": true,
  "count": 15,
  "history": [
    {
      "current_price": 15.99,
      "average_price": 16.50,
      "trend": "stable",
      "updated_at": "2026-12-08T..."
    }
  ]
}
```

---

## 🖼️ 3. Análisis de Imágenes

### Ubicación
- **Página:** `app/dashboard/imagenes/page.tsx`
- **API:** `POST /api/imagenes/analyze`

### Funcionalidades Implementadas

#### ✅ Upload de Imagen
- Drag & drop o click para seleccionar
- Validación:
  - Solo imágenes (PNG, JPG, WebP)
  - Máximo 10MB
  - Preview automático
- Almacenamiento: Preparado para Supabase Storage

#### ✅ Análisis Automático
```
Calidad:
  - Resolución (en píxeles)
  - Score (0-100)
  - Estado (Buena/Aceptable/Pobre)

Composición:
  - % del área que ocupa el producto
  - Calidad del fondo (limpio/complicado)
  - Iluminación (bien/regular/pobre)
  - Score (0-100)

Recomendaciones:
  - Aumentar/reducir tamaño del producto
  - Mejorar iluminación
  - Cambiar fondo
  - Ajustar resolución
  - Etc.
```

#### ✅ Score General (0-100)
- Basado en calidad + composición
- **80+:** Recomendada
- **60-79:** Aceptable
- **<60:** Mejorar antes de usar

#### ✅ Métricas Visuales
- Barras de progreso para cada métrica
- Score total con color indicador
- Archivo detallado de recomendaciones

### API Reference

#### `POST /api/imagenes/analyze`
**Analiza una imagen**

Request:
```
Content-Type: multipart/form-data

file: <image file>
userId: "user-id-123"
```

Response:
```json
{
  "success": true,
  "fileName": "product.jpg",
  "fileType": "image/jpeg",
  "analysis": {
    "quality": {
      "resolution": "1920x1080",
      "score": 85,
      "status": "buena"
    },
    "composition": {
      "productCoverage": 65,
      "backgroundQuality": "limpio",
      "lightingQuality": "bien iluminado",
      "score": 80
    },
    "recommendations": [
      "Aumentar el tamaño del producto (ocupa menos del 70%)",
      "La iluminación es buena, mantenerla",
      "El fondo es limpio, perfecto para conversión"
    ],
    "overallScore": 82,
    "status": "recomendada",
    "fileSize": 350,
    "dimensions": { "width": 1920, "height": 1080 }
  },
  "timestamp": "2026-12-08T..."
}
```

---

## 🗄️ Base de Datos - Schema

### Tablas Creadas

#### 1. `products`
```sql
id (UUID)
user_id (UUID) -- Foreign key a auth.users
name (VARCHAR)
description (TEXT)
price (DECIMAL)
cost (DECIMAL)
image_url (VARCHAR)
source_url (VARCHAR)
score (DECIMAL 0-100)
status (VARCHAR) -- pending, saved, imported
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

#### 2. `price_analysis`
```sql
id (UUID)
product_id (UUID) -- Foreign key
current_price (DECIMAL)
average_price (DECIMAL)
highest_price (DECIMAL)
lowest_price (DECIMAL)
trend (VARCHAR) -- up, down, stable
updated_at (TIMESTAMP)
```

#### 3. `image_analysis`
```sql
id (UUID)
user_id (UUID)
product_id (UUID)
image_url (VARCHAR)
quality_score (INTEGER 0-100)
composition_score (INTEGER 0-100)
overall_score (INTEGER 0-100)
recommendations (TEXT[])
analyzed_at (TIMESTAMP)
```

#### 4. `guide_progress`
```sql
id (UUID)
user_id (UUID)
guide_id (VARCHAR)
current_step (INTEGER)
completed (BOOLEAN)
updated_at (TIMESTAMP)
```

#### 5. `shop_configs`
```sql
id (UUID)
user_id (UUID)
shop_name (VARCHAR)
shop_domain (VARCHAR)
shopify_access_token (VARCHAR)
connected (BOOLEAN)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

#### 6. `search_history`
```sql
id (UUID)
user_id (UUID)
keyword (VARCHAR)
category (VARCHAR)
results_count (INTEGER)
searched_at (TIMESTAMP)
```

### Row Level Security (RLS)
✅ Habilitado para todas las tablas
- Los usuarios solo ven sus propios datos
- No pueden acceder a datos de otros usuarios
- Aplicado automáticamente en todas las queries

### Índices de Performance
✅ Creados para:
- Búsquedas por user_id
- Ordenamiento por created_at
- Filtros por status
- Búsquedas por product_id

---

## 🧪 Testing Manual

### Probar Búsqueda de Productos

```bash
# En el navegador:
1. Ve a Dashboard → Buscar Productos
2. Ingresa: "phone case"
3. Categoría: "tech"
4. Haz clic en "🔍 Buscar Productos"
5. Deberías ver ~20 productos con scores

# Verificar que funciona:
- ✅ Se cargan resultados
- ✅ Cada producto tiene score (80+, 60-79, <60)
- ✅ Puedes hacer click para ver detalles
- ✅ Puedes guardar el producto
- ✅ Se guarda en BD (verifica en Supabase)
```

### Probar Análisis de Precios

```bash
1. Ve a Dashboard → Análisis de Precios
2. Pega URL: "https://www.aliexpress.com/item/32962914826.html"
3. Ingresa costo: "10"
4. Haz clic en "💰 Analizar Precios"
5. Deberías ver análisis completo

# Verificar que funciona:
- ✅ Se muestra precio actual/promedio/max/min
- ✅ Se muestra tendencia
- ✅ Se recomienda precio de venta
- ✅ Calculadora de margen funciona
```

### Probar Análisis de Imágenes

```bash
1. Ve a Dashboard → Análisis de Imágenes
2. Descarga una imagen de producto (o usa una que tengas)
3. Arrastra la imagen al área de upload
4. Haz clic en "🔍 Analizar Imagen"
5. Deberías ver análisis detallado

# Verificar que funciona:
- ✅ Se muestra preview de imagen
- ✅ Se calcula score
- ✅ Se muestran métricas (calidad, composición)
- ✅ Se dan recomendaciones
```

---

## 🔌 Integración con AutoDS

### Configurar API Key

1. Ve a https://www.autods.com
2. Login a tu cuenta
3. Ve a Settings → API
4. Copia tu API Key
5. En `.env.local`, asigna:
   ```
   AUTODS_API_KEY=tu_clave_aqui
   ```

### Cómo Funciona

El endpoint `/api/productos/search` internamente:

```typescript
1. Recibe keyword y categoría
2. Llama a AutoDS API con initAutoDS(API_KEY)
3. AutoDS busca en su base de proveedores
4. Para cada producto calcula:
   - Margen = Precio × estimación
   - Rating/Reviews
   - Competencia
5. Genera un "score ganador" (0-100)
6. Retorna top 20 ordenados por score
```

---

## 📊 Vistas (Views) en BD

Creadas dos vistas útiles:

### `winning_products`
```sql
SELECT productos con score >= 70
Con el precio más reciente
Ordenados por score DESC
```

### `user_stats`
```sql
Por usuario:
  - Total de productos
  - Productos guardados
  - Productos importados
  - Productos ganadores
  - Score promedio
```

Úsalas para dashboards y reporting.

---

## 🚀 Próximo: Fase 3

Cuando estés listo, la Fase 3 implementará:

1. **Guías Interactivas**
   - Paso a paso desde cero a tienda Shopify
   - Sistema de progreso
   - Tips contextuales
   - Integración de videos/recursos

2. **Contenido de Guías**
   - Setup de Shopify
   - Seleccionar productos ganadores
   - Crear páginas de producto
   - Configurar checkout
   - Setup de publicidad (Facebook/Google)
   - Primeros pasos de marketing

---

## 📝 Notas

- Todas las APIs están documentadas en el código
- El error handling está implementado
- Base de datos está protegida con RLS
- Performance optimizado con índices
- Preparado para escalar a miles de usuarios

¡Fase 2 completada! 🎉
