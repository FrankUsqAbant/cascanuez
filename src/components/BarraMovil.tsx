import { useEffect, useState } from 'react';
import { NEGOCIO } from '../data/negocio';
import { useJardin } from '../lib/jardin';
import { irA } from '../lib/motion';
import { Boton } from './ui';

/**
 * Barra móvil fija 4:22: aparece al pasar el hero; se oculta con la hoja o la tarjeta abiertas.
 * Antes del Jardín, «Elegir» lleva al Jardín; dentro del Jardín, «Pedir» abre Deliver (lógica §8).
 */
export function BarraMovil() {
  const { vista } = useJardin();
  const [visible, setVisible] = useState(false);
  const [enJardin, setEnJardin] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('inicio');
    const jardin = document.getElementById('jardin');
    if (!hero || !jardin) return;
    const io1 = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0, rootMargin: '-140px 0px 0px 0px' });
    const io2 = new IntersectionObserver(([e]) => setEnJardin(e.isIntersecting), { rootMargin: '-40% 0px -40% 0px' });
    io1.observe(hero); io2.observe(jardin);
    return () => { io1.disconnect(); io2.disconnect(); };
  }, []);
  const mostrar = visible && vista === 'lista';
  return (
    <div className={`barra${mostrar ? ' barra--visible' : ''}`} aria-hidden={!mostrar} inert={!mostrar}>
      <div className="barra__resumen">
        <p className="t-ui-m">Jardín de infusiones</p>
        <p className="t-ui-s barra__detalle">23 teteras · chica S/&#8201;14 · grande S/&#8201;22</p>
      </div>
      {enJardin
        ? <Boton tipo="durazno" href={NEGOCIO.deliver} externo>Pedir</Boton>
        : <Boton tipo="durazno" flecha href="#jardin" onClick={() => irA('#jardin')}>Elegir</Boton>}
    </div>
  );
}
