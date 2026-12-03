import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { FAMILIAS, INFUSIONES, PRECIO, slugify, type Familia, type Infusion, type Tamano } from '../data/negocio';

/**
 * Estado del Jardín de infusiones (lógica 11:708):
 * filtro de selección única, mezcla elegida (una a la vez), tamaño (chica por defecto),
 * hoja «Tetera servida» (móvil) y tarjeta «Tu tetera» (G5).
 * Estado compartible en la URL: ?familia=andino&te=coca-de-altar&tamano=grande (se restaura al cargar).
 */
type Vista = 'lista' | 'hoja' | 'ticket';
type Ctx = {
  familia: Familia | null; setFamilia: (f: Familia | null) => void;
  elegida: Infusion | null; elegir: (i: Infusion) => void;
  tamano: Tamano; setTamano: (t: Tamano) => void; total: number;
  vista: Vista; abrirHoja: (i: Infusion) => void; cerrarHoja: () => void; servir: () => void; cerrarTicket: () => void;
  visibles: Infusion[];
};
const JardinCtx = createContext<Ctx | null>(null);
export const useJardin = () => { const c = useContext(JardinCtx); if (!c) throw new Error('JardinProvider'); return c; };

const leerURL = () => {
  const q = new URLSearchParams(window.location.search);
  const fam = FAMILIAS.find((f) => slugify(f) === q.get('familia')) ?? null;
  const te = INFUSIONES.find((i) => i.slug === q.get('te')) ?? null;
  const tam: Tamano = q.get('tamano') === 'grande' ? 'grande' : 'chica';
  return { fam, te, tam };
};

export function JardinProvider({ children }: { children: ReactNode }) {
  const ini = useMemo(leerURL, []);
  const [familia, setFamilia] = useState<Familia | null>(ini.fam);
  const [elegida, setElegida] = useState<Infusion | null>(ini.te);
  const [tamano, setTamano] = useState<Tamano>(ini.tam);
  const [vista, setVista] = useState<Vista>('lista');
  const [tocado, setTocado] = useState(Boolean(ini.fam || ini.te || ini.tam === 'grande'));

  useEffect(() => {
    if (!tocado) return;
    const q = new URLSearchParams(window.location.search);
    const put = (k: string, v: string | null) => (v ? q.set(k, v) : q.delete(k));
    put('familia', familia ? slugify(familia) : null);
    put('te', elegida?.slug ?? null);
    put('tamano', elegida && tamano === 'grande' ? 'grande' : null);
    const s = q.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${s ? `?${s}` : ''}${window.location.hash}`);
  }, [familia, elegida, tamano, tocado]);

  const elegir = useCallback((i: Infusion) => { setTocado(true); setElegida(i); }, []);
  const abrirHoja = useCallback((i: Infusion) => { setTocado(true); setElegida(i); setVista('hoja'); }, []);
  const cerrarHoja = useCallback(() => setVista('lista'), []);
  const servir = useCallback(() => setVista('ticket'), []);
  const cerrarTicket = useCallback(() => setVista('lista'), []);

  const value: Ctx = {
    familia, setFamilia: (f) => { setTocado(true); setFamilia(f); },
    elegida, elegir, tamano, setTamano: (t) => { setTocado(true); setTamano(t); }, total: PRECIO[tamano],
    vista, abrirHoja, cerrarHoja, servir, cerrarTicket,
    visibles: INFUSIONES.filter((i) => !familia || i.familias.includes(familia)),
  };
  return <JardinCtx.Provider value={value}>{children}</JardinCtx.Provider>;
}
