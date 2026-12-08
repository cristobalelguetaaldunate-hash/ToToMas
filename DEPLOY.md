# Guía de Deploy - TOTOMAS DS

## Desplegar en Vercel (Recomendado)

Vercel es la forma más fácil de desplegar aplicaciones Next.js. Es gratis para proyectos open-source y pequeños.

### Opción 1: Desde GitHub (Recomendado)

#### Paso 1: Crear Repositorio GitHub

```bash
cd /Users/toto/Projects/totomas-ds

# Inicializar git si no está hecho
git init

# Agregar archivos
git add .

# Hacer commit inicial
git commit -m "Initial commit: TOTOMAS DS platform"

# Crear repositorio en GitHub (manualmente en github.com)
# Luego agregar remote:
git remote add origin https://github.com/TU_USUARIO/totomas-ds.git

# Push
git branch -M main
git push -u origin main
```

#### Paso 2: Conectar a Vercel

1. Ve a https://vercel.com
2. Haz clic en "New Project"
3. Importa tu repositorio de GitHub
4. Vercel detectará automáticamente que es Next.js
5. Configura variables de entorno:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `AUTODS_API_KEY` (opcional)
   - `NEXT_PUBLIC_SHOPIFY_API_KEY` (opcional)
6. Haz clic en "Deploy"

**¡Listo!** Tu aplicación estará en vivo en `tu-proyecto.vercel.app`

### Opción 2: Desde CLI de Vercel

```bash
# Instalar CLI de Vercel
npm install -g vercel

# Ir al directorio del proyecto
cd /Users/toto/Projects/totomas-ds

# Deploy
vercel

# Vercel te hará preguntas:
# - Scope: selecciona tu account
# - Link: nuevo proyecto
# - Settings: press Enter para defaults
# - Deploy: se desplegará automáticamente

# Para despliegues futuros:
vercel --prod
```

---

## Configurar Dominio Personalizado

### En Vercel

1. Ve a tu proyecto en Vercel
2. Settings → Domains
3. Agrega tu dominio: `totomas-ds.com` (o el que uses)
4. Vercel te dará instrucciones de DNS
5. Ve a tu registrador (GoDaddy, Namecheap, etc)
6. Actualiza records DNS

### Tiempo de propagación: 24-48 horas

---

## Configurar Variables de Entorno en Producción

En Vercel dashboard:

1. Settings → Environment Variables
2. Agrega estas variables:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
NEXT_PUBLIC_APP_URL=https://totomas-ds.com
AUTODS_API_KEY=tu_clave_aqui (opcional)
NEXT_PUBLIC_SHOPIFY_API_KEY=tu_clave (opcional)
```

3. Vuelve a deployar para que los cambios tomen efecto

---

## Configurar HTTPS y Seguridad

### HTTPS
✅ Vercel proporciona HTTPS gratis automáticamente

### Headers de Seguridad
Vercel agrega automáticamente:
- Strict-Transport-Security (HSTS)
- X-Content-Type-Options
- X-Frame-Options
- Content-Security-Policy

### Proteger Rutas de API

Todas las rutas `/api/` requieren autenticación. Si quieres adicional:

Edita `vercel.json`:
```json
{
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "no-store" }
      ]
    }
  ]
}
```

---

## Monitoreo en Producción

### Vercel Analytics

Vercel incluye analytics gratis:
1. Dashboard → Analytics
2. Ve Core Web Vitals, rendimiento, etc.

### Logging

Vercel captura logs automáticamente:
1. Dashboard → Logs
2. Ve console.log, errores, etc.

---

## Optimizaciones de Performance

### Sitemap XML

Crear `/public/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://totomas-ds.com</loc>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://totomas-ds.com/auth/signup</loc>
    <priority>0.9</priority>
  </url>
</urlset>
```

### CDN y Caché

Vercel automáticamente:
- Servir desde CDN global
- Cache estático (images, CSS)
- Invalidar caché en deployments

---

## Backups y Recuperación

### Base de Datos (Supabase)

Supabase automáticamente:
- Realiza backups diarios
- Guarda últimos 30 días
- Punto de recuperación

Para recuperar:
1. Ve a Supabase dashboard
2. Settings → Backups
3. Selecciona punto de recuperación
4. Restaurar

### Código

GitHub guarda historial:
1. Ve a tu repo en GitHub
2. Puedes revertir a cualquier commit
3. `git revert <commit-id>`

---

## Escalar a Producción Real

### Si obtienes mucho tráfico

Vercel automáticamente:
- Escala sin intervención
- Proporciona recursos bajo demanda
- Cobra por uso (muy económico)

Optimizaciones adicionales:

1. **Caché más agresivo**
   ```typescript
   // En route handlers
   response.headers.set('Cache-Control', 'public, max-age=3600')
   ```

2. **Comprimir imágenes**
   - Next.js Image Optimization
   - Automático en Vercel

3. **Database pooling**
   - Supabase maneja automáticamente
   - No preocuparte

4. **Monitoreo**
   - Vercel Monitoring (Pro)
   - Alertas de rendimiento

---

## Troubleshooting

### "Build failed"

1. Revisa logs en Vercel: Deployments → Logs
2. Tipos TypeScript: `npm run type-check`
3. Build local: `npm run build`
4. Revisa variables de entorno

### "Cannot find module"

1. Revisa imports (case-sensitive en production)
2. Asegúrate que archivos están commiteados
3. `git add .` y push

### "API error"

1. Verifica variables de entorno en Vercel
2. Revisa network en DevTools
3. Logs del servidor: Vercel Logs

---

## Checklist Antes de Producción

```
PRE-DEPLOYMENT:
- [ ] Revisar CHANGELOG
- [ ] Verificar no hay console.log() importantes
- [ ] Tesear en staging
- [ ] SEO meta tags en lugar
- [ ] robots.txt configurado
- [ ] Sitemap.xml actualizado
- [ ] Variables de entorno guardadas en Vercel
- [ ] Email de recuperación en Vercel
- [ ] 2FA habilitado en Vercel

POST-DEPLOYMENT:
- [ ] Visitar https://tu-dominio.com
- [ ] Testear login/signup
- [ ] Testear herramientas (búsqueda, precios, imágenes)
- [ ] Testear guías
- [ ] Verificar no hay errores en console
- [ ] Revisar Analytics en Vercel
- [ ] Monitorear primeras 24 horas
- [ ] Preparar plan de comunicación
```

---

## Despliegues Continuos

### Automático (Recomendado)

Cada push a `main` automáticamente:
1. Vercel ejecuta `npm run build`
2. Corre linter
3. Despliega a production

### Manual

Si prefieres controlar:
1. Push a rama `develop`
2. Crea Pull Request
3. Vercel crea "preview deployment"
4. Testea en preview
5. Merge a `main` para producción

---

## Costos

### Vercel (Free Tier)

- ✅ Almacenamiento: 50 GB
- ✅ Función serverless: 10 GB/mes
- ✅ Ancho de banda: 100 GB/mes
- ✅ Dominios: Ilimitados
- ✅ SSL/HTTPS: Incluido

### Supabase (Free Tier)

- ✅ BD: 500 MB
- ✅ Auth: Ilimitado
- ✅ Storage: 1 GB
- ✅ Requests: 500K/mes

**Para comenzar: $0/mes** 🎉

A medida que creces, paga solo por lo que uses.

---

## Monitoreo y Mantenimiento

### Diariamente

- [ ] Revisar analytics en Vercel
- [ ] Revisar logs de errores
- [ ] Responder emails/chats

### Semanalmente

- [ ] Revisar performance metrics
- [ ] Actualizar dependencias (si es necesario)
- [ ] Revisar storage en Supabase

### Mensualmente

- [ ] Revisar costos (Vercel + Supabase)
- [ ] Hacer backup manual (si prefieres)
- [ ] Revisar logs de seguridad

---

## Próximos Pasos

1. ✅ Crear repositorio GitHub
2. ✅ Conectar a Vercel
3. ✅ Configurar variables de entorno
4. ✅ Desplegar a producción
5. ✅ Configurar dominio personalizado
6. ✅ Monitorear primeros días
7. ✅ Iterar según feedback

---

**¡Tu TOTOMAS DS está en la nube!** 🚀

Para soporte: docs.vercel.com
