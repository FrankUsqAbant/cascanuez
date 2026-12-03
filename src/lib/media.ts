import { useEffect, useState } from 'react';
export function useMedia(q: string) {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q); const on = () => setM(mq.matches); on();
    mq.addEventListener('change', on); return () => mq.removeEventListener('change', on);
  }, [q]);
  return m;
}
/** Jardín en modo rejilla + panel lateral desde 900 px; por debajo, lista + hoja (diseño móvil). */
export const Q_JARDIN_ESCRITORIO = '(min-width: 900px)';
export const Q_MOVIL = '(max-width: 767px)';
