import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const index = resolve('dist/index.html')
const dest = resolve('dist/404.html')
if (!existsSync(index)) {
  console.error('No se encontró dist/index.html. Corre primero vite build.')
  process.exit(1)
}
copyFileSync(index, dest)
console.log('Listo: dist/404.html (copia de index.html, para rutas en GitHub Pages).')
