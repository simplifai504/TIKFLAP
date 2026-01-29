# 🚀 Guía Rápida: Desplegar en Vercel

## Opción 1: Deploy desde GitHub (5 minutos) ⭐ Recomendado

### Paso 1: Subir a GitHub

```bash
cd C:\Users\danie\Downloads\dougain-nextjs

# Agregar remote
git remote add origin https://github.com/odiseo159-beep/DOUGAIN.git

# Cambiar rama a main
git branch -M main

# Push
git push -u origin main
```

### Paso 2: Deploy en Vercel

1. Ve a **https://vercel.com/new**
2. Click **"Import Git Repository"**
3. Selecciona tu repositorio: **`odiseo159-beep/DOUGAIN`**
4. Vercel detecta automáticamente Next.js
5. Click **"Deploy"**
6. ¡Listo! Tu sitio estará en: `https://dougain.vercel.app`

---

## Opción 2: Deploy con Vercel CLI (3 minutos)

### Paso 1: Instalar Vercel CLI

```bash
npm i -g vercel
```

### Paso 2: Login y Deploy

```bash
cd C:\Users\danie\Downloads\dougain-nextjs

# Login (abre el navegador)
vercel login

# Deploy a producción
vercel --prod
```

¡Listo! Vercel te dará la URL de tu sitio.

---

## Opción 3: Arrastrar y Soltar (1 minuto)

1. Ve a **https://vercel.com/new**
2. **Arrastra la carpeta** `dougain-nextjs` a la ventana
3. Click **"Deploy"**
4. ¡Listo!

---

## ⚙️ Configuración Avanzada (Opcional)

### Variables de Entorno en Vercel

Si necesitas variables de entorno:

1. En Vercel, ve a tu proyecto
2. Settings > Environment Variables
3. Agrega:
   ```
   NEXT_PUBLIC_TOKEN_ADDRESS=
   NEXT_PUBLIC_TOKEN_SYMBOL=DGAIN
   NEXT_PUBLIC_TOKEN_NAME=抖创利
   ```

### Dominio Personalizado

1. Settings > Domains
2. Agrega tu dominio (ej: `www.dougain.com`)
3. Sigue las instrucciones de Vercel para configurar DNS

### Regions (Optimización)

Por defecto está configurado para Hong Kong (`hkg1`) en `vercel.json`.
Para cambiar:

```json
{
  "regions": ["sin1"]  // Singapur
  // o "sfo1" para San Francisco
  // o "iad1" para Washington DC
}
```

---

## 🔍 Verificar el Deploy

Una vez desplegado:

1. **URL de producción:**
   - `https://dougain.vercel.app`
   - O tu dominio personalizado

2. **Verificar funcionalidad:**
   - ✅ Logo visible
   - ✅ Mariposas animadas
   - ✅ Cambio de idioma funciona
   - ✅ Links de navegación
   - ✅ Responsive (prueba en móvil)

3. **Performance:**
   - Ve a https://pagespeed.web.dev
   - Ingresa tu URL
   - Verifica el score (debería ser 90+)

---

## 🐛 Troubleshooting

### Error: "Build failed"

**Causa:** Error en el código TypeScript

**Solución:**
```bash
# Verificar errores localmente
npm run build

# Si hay errores, corrígelos y vuelve a hacer push
git add .
git commit -m "Fix build errors"
git push
```

### Error: "Module not found"

**Causa:** Dependencia faltante

**Solución:**
```bash
npm install
git add package.json package-lock.json
git commit -m "Update dependencies"
git push
```

### Imágenes no se ven

**Causa:** Ruta incorrecta

**Verificar:**
- Las imágenes deben estar en `public/assets/`
- Usar rutas absolutas: `/assets/logo.png`

---

## 📊 Monitorear el Deploy

### Ver Logs en Tiempo Real

1. En Vercel, ve a tu proyecto
2. Click en el deployment activo
3. Ve a "Deployment Logs"

### Analytics (Opcional)

Para agregar analytics:

```bash
npm install @vercel/analytics
```

En `app/layout.tsx`:

```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

Commit y push:

```bash
git add .
git commit -m "Add Vercel Analytics"
git push
```

---

## 🔄 Actualizar el Sitio

Cada vez que hagas cambios:

```bash
git add .
git commit -m "Descripción de cambios"
git push
```

Vercel detectará el push y **desplegará automáticamente** en ~2 minutos.

---

## ✅ Checklist Pre-Deploy

Antes de desplegar, verifica:

- [ ] `npm run build` funciona sin errores
- [ ] Todas las imágenes están en `public/assets/`
- [ ] No hay archivos sensibles (`.env`, `secrets`)
- [ ] `.gitignore` incluye `node_modules` y `.next`
- [ ] `vercel.json` está configurado correctamente

---

## 🎉 ¡Éxito!

Tu sitio está en vivo en:

**https://dougain.vercel.app**

Comparte el link y disfruta de tu plataforma en producción.

---

## 📞 Soporte

- **Vercel Docs:** https://vercel.com/docs
- **Next.js Docs:** https://nextjs.org/docs
- **Vercel Support:** https://vercel.com/support

---

**Última actualización:** 2026-01-27
