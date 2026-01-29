# 抖创利 / DouGain - Next.js Version

Plataforma de monetización para creadores de Douyin (抖音) en BNB Chain, construida con Next.js para despliegue en Vercel.

## 🚀 Despliegue en Vercel

### Opción 1: Deploy desde GitHub (Recomendado)

1. **Sube el proyecto a GitHub:**
   ```bash
   git remote add origin https://github.com/odiseo159-beep/DOUGAIN.git
   git branch -M main
   git push -u origin main
   ```

2. **Conecta con Vercel:**
   - Ve a https://vercel.com
   - Click "Add New Project"
   - Importa tu repositorio de GitHub
   - Vercel detectará automáticamente Next.js
   - Click "Deploy"

### Opción 2: Deploy con Vercel CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel
```

## 📁 Estructura del Proyecto

```
dougain-nextjs/
├── app/
│   ├── layout.tsx          # Layout principal con metadata
│   ├── page.tsx             # Página principal (home)
│   ├── globals.css          # Estilos globales (tema oscuro + mariposas)
│   ├── how-it-works/
│   │   └── page.tsx         # Página "Cómo funciona"
│   └── claim/
│       └── [address]/
│           └── page.tsx     # Página de detalles dinámico
├── components/
│   ├── Header.tsx           # Header con navegación y i18n
│   ├── Footer.tsx           # Footer
│   ├── Butterflies.tsx      # Mariposas flotantes
│   └── ...
├── lib/
│   ├── i18n.ts              # Sistema de internacionalización
│   └── tokenConfig.ts       # Configuración de token
├── public/
│   └── assets/
│       ├── logo.png
│       └── butterfly.png
├── package.json
├── next.config.ts
└── tsconfig.json
```

## 🛠️ Desarrollo Local

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Abrir: http://localhost:3000
```

## 🌐 Características

- ✅ **Next.js 15** con App Router
- ✅ **TypeScript** para type safety
- ✅ **Tailwind CSS** para estilos
- ✅ **Internacionalización** (中文/English)
- ✅ **Tema oscuro** con gradientes púrpura/cyan
- ✅ **Mariposas flotantes** animadas
- ✅ **Responsive design**
- ✅ **SEO optimizado** con metadata
- ✅ **Listo para Vercel** con configuración optimizada

## 📝 Configuración

### Variables de Entorno (Opcional)

Crea un archivo `.env.local`:

```env
NEXT_PUBLIC_TOKEN_ADDRESS=
NEXT_PUBLIC_TOKEN_SYMBOL=DGAIN
NEXT_PUBLIC_TOKEN_NAME=抖创利
```

### Token Configuration

Edita `lib/tokenConfig.ts` para configurar el token:

```typescript
export const TOKEN_CONFIG = {
  isDeployed: false,
  tokenAddress: '',
  tokenSymbol: 'DGAIN',
  tokenName: '抖创利',
  // ...
};
```

## 🎨 Personalización

### Colores del Tema

Edita `app/globals.css`:

```css
:root {
  --bg-primary: #0a0a0a;
  --bg-secondary: #1a1a1a;
  --primary-color: #a855f7;
  --secondary-color: #06b6d4;
}
```

### Traducciones

Edita `lib/i18n.ts` para agregar o modificar traducciones.

## 📦 Build para Producción

```bash
# Build
npm run build

# Ejecutar build localmente
npm start
```

## 🔧 Scripts Disponibles

- `npm run dev` - Desarrollo local (puerto 3000)
- `npm run build` - Build para producción
- `npm start` - Ejecutar build de producción
- `npm run lint` - Linter de código

## 🌍 Rutas

- `/` - Página principal
- `/how-it-works` - Cómo funciona
- `/claim/[address]` - Detalles de claim dinámico

## ⚡ Optimizaciones de Vercel

- ✅ **Edge Runtime** para respuestas ultra rápidas
- ✅ **Image Optimization** automático
- ✅ **Automatic Static Optimization**
- ✅ **Incremental Static Regeneration** (ISR)
- ✅ **API Routes** serverless

## 📱 Responsive Breakpoints

```css
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

## 🔐 Seguridad

- Variables de entorno seguras en Vercel
- HTTPS automático
- Headers de seguridad configurados

## 📊 Analytics (Opcional)

Para agregar Vercel Analytics:

```bash
npm i @vercel/analytics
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

## 🆘 Soporte

- **Documentación Next.js:** https://nextjs.org/docs
- **Documentación Vercel:** https://vercel.com/docs
- **Tailwind CSS:** https://tailwindcss.com/docs

## 📄 Licencia

Privado - Todos los derechos reservados

---

Desarrollado con ❤️ para la comunidad de creadores de Douyin
