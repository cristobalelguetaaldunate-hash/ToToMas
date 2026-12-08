# SETUP - Guía Rápida de Instalación

## 🚀 Inicio Rápido

Este proyecto está listo para instalar. Sigue estos pasos:

### Paso 1: Instalar Dependencias

Desde tu MacBook (donde tienes Node.js instalado):

```bash
cd /Users/toto/Projects/totomas-ds
npm install
```

Esto descargará e instalará todas las dependencias necesarias (~800MB).

### Paso 2: Configurar Variables de Entorno

```bash
cp .env.local.example .env.local
```

Luego abre `.env.local` y completa:

**Supabase:**
1. Ve a https://supabase.com
2. Crea un nuevo proyecto (ej: "TOTOMAS DS")
3. Ve a Settings → API
4. Copia `Project URL` a `NEXT_PUBLIC_SUPABASE_URL`
5. Copia `anon public` key a `NEXT_PUBLIC_SUPABASE_ANON_KEY`

**Shopify (opcional por ahora):**
1. Ve a https://shopify.com/partners
2. Crea una app custom en tu tienda de test
3. Copia las credenciales a las variables

**AutoDS (opcional por ahora):**
1. Ve a https://www.autods.com
2. Genera una API key en tu perfil
3. Pega en `AUTODS_API_KEY`

### Paso 3: Iniciar Servidor de Desarrollo

```bash
npm run dev
```

Deberías ver:

```
▲ Next.js 14.1.0
- Local:        http://localhost:3000
```

### Paso 4: Abre en el navegador

Ve a **http://localhost:3000**

Deberías ver la landing page de TOTOMAS DS con opciones de Login y Signup.

### Paso 5: Crear Cuenta de Test

1. Haz clic en "Regístrate"
2. Crea una cuenta con:
   - Email: `test@example.com`
   - Password: `password123`
   - Nombre: `Test User`

3. Deberías ser redireccionado al dashboard

## 🗄️ Configurar Base de Datos en Supabase

Una vez que tienes una cuenta en Supabase:

1. Ve a tu proyecto en Supabase
2. Abre el SQL Editor
3. Copia y pega el código de **README.md** (sección "Configurar Supabase")
4. Ejecuta cada query para crear las tablas

## 📁 Estructura de Carpetas

El proyecto está completamente estructurado:

```
totomas-ds/
├── app/                  ← Todas las páginas y rutas
├── components/           ← Componentes reutilizables
├── lib/                  ← Funciones, utils, clientes (Supabase, Shopify)
├── types/                ← Tipos de TypeScript
├── public/               ← Imágenes, icons, assets
├── package.json          ← Dependencias
├── tsconfig.json         ← Config de TypeScript
├── tailwind.config.ts    ← Config de Tailwind CSS
├── next.config.js        ← Config de Next.js
├── README.md             ← Documentación
└── SETUP.md              ← Este archivo
```

## 🔄 Flujo de Desarrollo

### Mientras desarrollas:

1. El servidor de Next.js recompila automáticamente al guardar archivos
2. Hot reload en el navegador (ves cambios al instante)
3. Errores se muestran tanto en consola como en el navegador

### Para hacer cambios:

```bash
# Haz cambios en los archivos
# Guarda (Cmd+S)
# El navegador se recarga automáticamente
```

### Para parar el servidor:

```bash
Ctrl+C en la terminal
```

## 🚢 Deploy en Vercel

Cuando quieras subir a producción:

1. Push el código a GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/tu-usuario/totomas-ds.git
   git push -u origin main
   ```

2. Ve a https://vercel.com
3. Haz clic en "New Project"
4. Importa tu repositorio de GitHub
5. Configura las variables de entorno en Vercel
6. Deploy automático (Vercel lo hace cada vez que haces push)

## 📚 Siguiente: Implementar Fase 2

Ahora que tienes el proyecto corriendo, el siguiente paso es implementar:

1. **Integración AutoDS** - Para búsqueda de productos
2. **APIs de Precios** - Para análisis de precios
3. **Análisis de Imágenes** - Upload y análisis básico

Cada herramienta está en su carpeta dentro de `/app/dashboard/`.

## ❓ Troubleshooting

### "npm: command not found"
- Node.js no está instalado
- Instala desde https://nodejs.org/ en tu MacBook

### "Port 3000 already in use"
```bash
# Usa otro puerto
npm run dev -- -p 3001
```

### "Module not found"
```bash
# Reinstala dependencias
rm -rf node_modules package-lock.json
npm install
```

### Error de Supabase
- Verifica que `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` sean correctas
- Revisa el archivo `.env.local`

## 📞 Próximas Acciones

1. ✅ Instalar dependencias (npm install)
2. ✅ Configurar Supabase
3. ✅ Crear tablas en Supabase
4. ✅ Iniciar servidor local (npm run dev)
5. 📋 Implementar integración AutoDS (Fase 2)
6. 📋 Implementar análisis de precios (Fase 2)
7. 📋 Implementar análisis de imágenes (Fase 2)

---

¡Listo! Comienza con `npm install` en tu MacBook. 🚀
