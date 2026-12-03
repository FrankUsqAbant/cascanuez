import { useEffect, useState } from 'react';
import { NEGOCIO } from '../data/negocio';
import { asset } from '../lib/asset';
import { pausarScroll } from '../lib/motion';
import { Boton, IcoMenu } from './ui';

export const NAV_IZQ = [
  { href: '#jardin', label: 'Infusiones' },
  { href: '#carta', label: 'Carta' },
  { href: '#vitrina', label: 'Vitrina' },
];
const NAV_MOVIL = [
  { href: '#jardin', label: 'Jardín de infusiones' },
  { href: '#mananas', label: 'Mañanas en el salón' },
  { href: '#carta', label: 'La carta' },
  { href: '#vitrina', label: 'Vitrina' },
  { href: '#visitanos', label: 'Visítanos' },
];

/** Banner demo 3:2: fijo arriba (y repetido en el pie). Enlaza a frank-abanto.pages.dev, nunca a abanto.dev. */
export function BannerDemo() {
  return (
    <p className="banner">
      <a href={NEGOCIO.demoUrl} target="_blank" rel="noopener noreferrer">Demo de diseño por abanto.dev · no es el sitio oficial</a>
    </p>
  );
}

/** Cabecera 4:2: escritorio (navegación · marca · Visítanos + Pedir a domicilio) y móvil (marca + menú). */
export function Cabecera() {
  const [abierto, setAbierto] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-abierto', abierto);
    pausarScroll(abierto);
    if (!abierto) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [abierto]);
  return (
    <header className="cab">
      <div className="cab__fila wrap">
        <nav className="cab__nav" aria-label="Secciones">
          {NAV_IZQ.map((n) => <a key={n.href} className="t-ui-m cab__link" href={n.href}>{n.label}</a>)}
        </nav>
        <a className="cab__marca" href="#inicio" aria-label="Cascanuez, ir al inicio">
          <img src={asset('img/marca-crema.webp')} alt="" width="690" height="239" />
        </a>
        <div className="cab__der">
          <a className="t-ui-m cab__link" href="#visitanos">Visítanos</a>
          <Boton tipo="durazno" href={NEGOCIO.deliver} externo>Pedir a domicilio</Boton>
        </div>
        <button type="button" className="cab__menu" aria-expanded={abierto} aria-controls="menu-movil"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setAbierto((v) => !v)}>
          <IcoMenu abierto={abierto} />
        </button>
      </div>
      <div id="menu-movil" className={`menu${abierto ? ' menu--abierto' : ''}`} hidden={!abierto}>
        <nav aria-label="Menú">
          <ol>
            {NAV_MOVIL.map((n, i) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setAbierto(false)}>
                  <span className="t-etq-s menu__num">0{i + 1}</span>
                  <span className="menu__lbl t-italica-m">{n.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="menu__acciones">
          <Boton tipo="durazno" href={NEGOCIO.deliver} externo ancho>Pedir en Deliver Cajamarca</Boton>
          <Boton tipo="linea-clara" href={NEGOCIO.rappi} externo ancho>Pedir en Rappi</Boton>
        </div>
        <p className="t-cuerpo-s menu__pie">{NEGOCIO.direccion}, {NEGOCIO.ciudad} · horario por confirmar</p>
      </div>
    </header>
  );
}
