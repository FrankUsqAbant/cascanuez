/** Ruta pública respetando la base de Vite (GitHub Pages bajo /cascanuez/). */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;
