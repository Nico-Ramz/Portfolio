# Portfolio — Nicolás Ramírez (`Nico-Ramz`)

Portafolio profesional bilingüe (**ES / EN**) con layout editorial fijo + columna de casos de estudio, orientado a **Ingeniería en Sistemas de Información (UTN)**, desarrollo **Full-Stack** y orientación en **Ciberseguridad**.

## Stack

- **React 19** + **TypeScript** (strict mode)
- **Vite** + **Tailwind CSS v4**
- **Lucide React**
- **GitHub Actions** (`lint` + `tsc -b && vite build`)

## Desarrollo Local

```bash
npm install
npm run dev
```

## Validación y Build de Producción

```bash
npm run lint
npm run build
npm run preview
```

## Despliegue en Vercel

1. Subir este repositorio a GitHub (`main`).
2. Importar el repositorio en [vercel.com](https://vercel.com).
3. Verificar configuración:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Configurar el dominio personalizado o subdominio limpio (por ejemplo `nicolasramirez.vercel.app`).
