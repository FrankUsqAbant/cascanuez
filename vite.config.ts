import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Base de GitHub Pages: `/cascanuez/` por defecto, sobreescribible con VITE_BASE.
 * En desarrollo (`npm run dev`) se deja `/` para que :5177 siga sirviendo en la raíz.
 * `vite build` y `vite preview` (mode production) usan la base del repo.
 */
export default defineConfig(({ mode }) => {
  const fromEnv = process.env.VITE_BASE?.trim()
  const pagesBase = fromEnv && fromEnv.length > 0 ? normalizeBase(fromEnv) : '/cascanuez/'
  const base = mode === 'development' && !fromEnv ? '/' : pagesBase

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'public-url-base',
        // Reescribe url(/fonts/...) y url(/img/...) en CSS para que respeten `base`.
        transform(code, id) {
          if (!id.includes('.css') || id.includes('node_modules')) return
          const re = /url\(\s*(['"]?)\/((?:fonts|img)\/[^'")]+)\1\s*\)/g
          if (!re.test(code)) return
          return { code: code.replace(re, (_m, q, p) => `url(${q}${base}${p}${q})`), map: null }
        },
      },
    ],
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
  }
})

function normalizeBase(value: string) {
  const withSlash = value.startsWith('/') ? value : `/${value}`
  return withSlash.endsWith('/') ? withSlash : `${withSlash}/`
}
