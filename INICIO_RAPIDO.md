# ⚡ INICIO RÁPIDO - TOTOMAS DS

## 🎯 En 5 minutos tienes la plataforma funcionando

### Paso 1️⃣ - En tu MacBook, abre Terminal y ejecuta:

```bash
cd /Users/toto/Projects/totomas-ds
npm install
```

Esto descarga las librerías necesarias (~1 minuto).

### Paso 2️⃣ - Copia el archivo de configuración:

```bash
cp .env.local.example .env.local
```

### Paso 3️⃣ - Abre `.env.local` y llena esto:

Necesitas estas credenciales de Supabase:
1. Ve a https://supabase.com (crea cuenta gratis)
2. Crea un nuevo proyecto
3. Ve a Settings → API
4. Copia estos valores a tu `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5...
```

(Por ahora ignora las demás claves, son para después)

### Paso 4️⃣ - Inicia el servidor:

```bash
npm run dev
```

Deberías ver algo así:
```
▲ Next.js 14.1.0
- Local:        http://localhost:3000
```

### Paso 5️⃣ - Abre en el navegador:

Ve a **http://localhost:3000**

¡Listo! Verás la landing page de TOTOMAS DS

### Paso 6️⃣ - Regístrate y testa:

1. Haz clic en "Regístrate"
2. Llena:
   - Email: `tu@email.com`
   - Contraseña: `cualquierContraseña123`
   - Nombre: `Tu Nombre`
3. Haz clic en "Crear cuenta"
4. ¡Deberías ver el Dashboard! 🎉

---

## 🗄️ Configurar Base de Datos (5 min adicionales)

Una vez que tienes Supabase funcionando:

1. Ve a tu proyecto en https://supabase.com
2. Haz clic en "SQL Editor"
3. Haz clic en "New Query"
4. Copia esto y pégalo:

```sql
-- Tabla de productos
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  name VARCHAR NOT NULL,
  description TEXT,
  price DECIMAL(10, 2),
  cost DECIMAL(10, 2),
  image_url VARCHAR,
  source_url VARCHAR,
  score DECIMAL(3, 1),
  status VARCHAR DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla de análisis de precios
CREATE TABLE price_analysis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id),
  current_price DECIMAL(10, 2),
  average_price DECIMAL(10, 2),
  highest_price DECIMAL(10, 2),
  lowest_price DECIMAL(10, 2),
  trend VARCHAR,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tabla de progreso de guías
CREATE TABLE guide_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  guide_id VARCHAR NOT NULL,
  current_step INTEGER DEFAULT 0,
  completed BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tabla de configuración de tienda
CREATE TABLE shop_configs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  shop_name VARCHAR NOT NULL,
  shop_domain VARCHAR NOT NULL,
  shopify_access_token VARCHAR,
  connected BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

5. Haz clic en "Run"
6. ¡Listo! Las tablas están creadas

---

## 🗂️ Estructura Visual

```
Landing Page
    ↓
Login/Signup
    ↓
Dashboard
    ├── 🔍 Buscar Productos
    ├── 💰 Análisis de Precios
    ├── 🖼️ Análisis de Imágenes
    ├── 📚 Guías Interactivas
    ├── 🏪 Mi Tienda (Shopify)
    └── 👤 Mi Perfil
```

---

## 🔧 Comandos Útiles

```bash
# Ver los cambios en tiempo real
npm run dev

# Compilar para producción
npm run build

# Revisar errores de código
npm run lint

# Parar el servidor
Ctrl+C (en la terminal)
```

---

## 🆘 Si algo no funciona

**Error: "npm: command not found"**
→ Node.js no instalado en este Mac. Usa tu MacBook.

**Error: "Port 3000 already in use"**
```bash
npm run dev -- -p 3001
```

**Error de Supabase**
→ Verifica que copiaste correctamente las claves a `.env.local`

**Los cambios no aparecen en el navegador**
→ Recarga la página (Cmd+R)

---

## 📱 Probando

Mientras `npm run dev` esté ejecutándose:

1. **Landing page:** http://localhost:3000
2. **Login:** http://localhost:3000/auth/login
3. **Signup:** http://localhost:3000/auth/signup
4. **Dashboard:** http://localhost:3000/dashboard

---

## 🎯 Siguiente: Fase 2

Una vez que la plataforma esté corriendo, el siguiente paso es:

1. **Integrar AutoDS** - Para búsqueda de productos ganadores
2. **APIs de Precios** - Para análisis de precios en tiempo real
3. **Análisis de Imágenes** - Para mejorar imágenes automáticamente

Avísame cuando tengas esto corriendo localmente y pasamos a Fase 2.

---

## 💡 Tips

- El servidor se reinicia automáticamente al guardar archivos
- El navegador recarga automáticamente (Hot Reload)
- Todos los estilos están con Tailwind CSS
- El código está 100% tipado en TypeScript

---

¡Listo! Comienza con `npm install` 🚀
