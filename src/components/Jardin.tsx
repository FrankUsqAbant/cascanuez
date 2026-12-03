import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CUENTA, FAMILIAS, INFUSIONES, NEGOCIO, PRECIO, num2, soles, type Familia, type Infusion, type Tamano } from '../data/negocio';
import { useJardin } from '../lib/jardin';
import { Q_JARDIN_ESCRITORIO, useMedia } from '../lib/media';
import { entrar, irA, pausarScroll, prefersReducedMotion } from '../lib/motion';
import { Antetitulo, Boton, IcoCerrar, IcoFlecha } from './ui';

const POR_DEFECTO = INFUSIONES.find((i) => i.nombre === 'Coca de Altar')!;
const MAX_MOVIL = 6;

/** Filtro 3:80: chips de selección única («Todas» + 5 familias) con cuenta; <button aria-pressed>. */
function Filtros({ movil }: { movil?: boolean }) {
  const { familia, setFamilia } = useJardin();
  const fila = useRef<HTMLDivElement>(null);
  // Móvil: al elegir, la fila vuelve al inicio para que se vean «Todas» y la familia activa.
  useEffect(() => { if (movil && fila.current) fila.current.scrollTo({ left: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' }); }, [familia, movil]);
  let lista: [Familia | null, string, number][] = [[null, 'Todas', INFUSIONES.length], ...FAMILIAS.map((f) => [f, f, CUENTA[f]] as [Familia, string, number])];
  if (movil && familia) {
    // Móvil: la familia activa pasa al 2.º lugar para que se vea (lógica §2).
    const i = lista.findIndex((x) => x[0] === familia); const [a] = lista.splice(i, 1); lista.splice(1, 0, a);
  }
  return (
    <div ref={fila} className={movil ? 'chips chips--desliza' : 'chips'} role="group" aria-label="Filtrar por familia">
      {lista.map(([f, t, n]) => {
        const on = familia === f;
        return (
          <button key={t} type="button" className="chip" aria-pressed={on} onClick={() => setFamilia(f)}>
            <span className="t-ui-m">{t}</span><span className="chip__cuenta t-ui-s">{n}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Selector de tetera 3:124: radiogroup de 2 opciones, chica por defecto. */
export function Selector({ id }: { id: string }) {
  const { tamano, setTamano } = useJardin();
  const opciones: [Tamano, string][] = [['chica', 'Tetera chica'], ['grande', 'Tetera grande']];
  const onKey = (e: React.KeyboardEvent) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault(); const nt: Tamano = tamano === 'chica' ? 'grande' : 'chica'; setTamano(nt);
    (e.currentTarget.querySelector(`[data-op="${nt}"]`) as HTMLElement | null)?.focus();
  };
  return (
    <div className="selector" role="radiogroup" aria-label="Tamaño de la tetera" id={id} onKeyDown={onKey}>
      {opciones.map(([t, l]) => {
        const on = tamano === t;
        return (
          <button key={t} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} data-op={t} className="selector__seg" onClick={() => setTamano(t)}>
            <span className="t-ui-m">{l}</span><span className="selector__precio t-ui-s">{soles(PRECIO[t])}</span>
          </button>
        );
      })}
    </div>
  );
}

function Total({ etiqueta = 'Total' }: { etiqueta?: string }) {
  const { total } = useJardin();
  const ref = useRef<HTMLSpanElement>(null);
  const prim = useRef(true);
  useEffect(() => { if (prim.current) { prim.current = false; return; } entrar(ref.current, { y: 6, duration: 0.2 }); }, [total]);
  return (
    <div className="total">
      <span className="t-etq-m">{etiqueta}</span>
      <span ref={ref} className="total__cifra t-cifra-l" aria-live="polite">{soles(total)}</span>
    </div>
  );
}

/** Etiqueta de infusión 3:90 (Reposo · Hover · Elegida). */
/* Las filtradas se ocultan con [hidden] (no se desmontan) para conservar el estado de animación. */
function Etiqueta({ inf, elegida, oculta, onElegir }: { inf: Infusion; elegida: boolean; oculta: boolean; onElegir: () => void }) {
  return (
    <button type="button" className="etiqueta" aria-pressed={elegida} onClick={onElegir} data-slug={inf.slug} hidden={oculta}>
      <span className="etiqueta__marco">
        <span className="etiqueta__num t-etq-s">{num2(inf.n)}</span>
        <span className="etiqueta__nombre t-italica-s">{inf.nombre}</span>
        <span className="etiqueta__ing t-cuerpo-s">{inf.ingredientes}</span>
        <span className="etiqueta__fam t-etq-s">{inf.familias.join(' · ')}</span>
      </span>
    </button>
  );
}

/** Panel «Tu tetera» (escritorio, sticky): se actualiza en sitio, sin modal. */
function TuTetera() {
  const { elegida } = useJardin();
  const s = elegida ?? POR_DEFECTO;
  const ref = useRef<HTMLDivElement>(null);
  const prim = useRef(true);
  useEffect(() => { if (prim.current) { prim.current = false; return; } entrar(ref.current?.querySelectorAll('[data-cambia]') ?? null, { y: 10, duration: 0.25, stagger: 0.03 }); }, [s.slug]);
  return (
    <div className="tu-tetera" ref={ref} aria-labelledby="tu-tetera-nombre">
      <div className="tu-tetera__marco">
        <p className="t-etq-m acento-oliva">Tu tetera</p>
        <h3 id="tu-tetera-nombre" className="tu-tetera__nombre t-italica-l" data-cambia aria-live="polite">{s.nombre}</h3>
        <p className="t-cuerpo-m" data-cambia>{s.ingredientes}</p>
        <p className="t-etq-s acento-oliva" data-cambia>{s.familias.join(' · ')}</p>
        <Selector id="selector-escritorio" />
        <Total />
        <Boton tipo="bosque" href={NEGOCIO.deliver} externo ancho>Pedir en Deliver Cajamarca</Boton>
        <p className="t-cuerpo-s">En el salón, muestra esta tarjeta al pedir. Precio de la carta publicada en Deliver Cajamarca; el local confirma la disponibilidad.</p>
      </div>
    </div>
  );
}

function JardinEscritorio() {
  const { familia, elegida, elegir, visibles } = useJardin();
  const grid = useRef<HTMLDivElement>(null);
  const prim = useRef(true);
  useEffect(() => {
    if (prim.current) { prim.current = false; return; }
    entrar(grid.current?.querySelectorAll('.etiqueta:not([hidden])') ?? null);
  }, [familia]);
  const sel = (elegida ?? POR_DEFECTO).slug;
  const vis = new Set(visibles.map((v) => v.slug));
  return (
    <div className="jardin__cuerpo">
      <aside className="jardin__panel">
        <div className="jardin__filtros">
          <p className="t-etq-m muted">Filtrar por familia</p>
          <Filtros />
          <p className="sr-only" aria-live="polite">{familia ? `${visibles.length} infusiones · ${familia}` : '23 infusiones'}</p>
        </div>
        <TuTetera />
      </aside>
      <div className="jardin__etiquetas">
        <div className="rejilla" ref={grid} data-cascada>
          {INFUSIONES.map((inf) => (
            <Etiqueta key={inf.slug} inf={inf} oculta={!vis.has(inf.slug)} elegida={inf.slug === sel} onElegir={() => elegir(inf)} />
          ))}
        </div>
        <p className="t-cuerpo-s muted">Familias según los ingredientes publicados en la carta: una guía orientativa, no una clasificación del local.</p>
      </div>
    </div>
  );
}
/** Fila de infusión 3:109 (móvil). */
function FilaInfusion({ inf, elegida, onAbrir }: { inf: Infusion; elegida: boolean; onAbrir: (b: HTMLButtonElement) => void }) {
  return (
    <li>
      <button type="button" className="fila-inf" aria-pressed={elegida} aria-haspopup="dialog" onClick={(e) => onAbrir(e.currentTarget)} data-slug={inf.slug}>
        <span className="fila-inf__num t-etq-s">{num2(inf.n)}</span>
        <span className="fila-inf__textos">
          <span className="fila-inf__nombre t-italica-s">{inf.nombre}</span>
          <span className="fila-inf__ing t-cuerpo-s">{inf.ingredientes}</span>
        </span>
        <IcoFlecha className="fila-inf__flecha" />
      </button>
    </li>
  );
}

let ultimoDisparador: HTMLElement | null = null;

function JardinMovil() {
  const { familia, elegida, vista, abrirHoja, visibles } = useJardin();
  const [todas, setTodas] = useState(false);
  const lista = useRef<HTMLUListElement>(null);
  const prim = useRef(true);
  useEffect(() => {
    if (prim.current) { prim.current = false; return; }
    entrar(lista.current?.querySelectorAll('li') ?? null);
  }, [familia, todas]);
  const mostradas = todas ? visibles : visibles.slice(0, MAX_MOVIL);
  const resaltada = vista !== 'lista' ? elegida?.slug : undefined;
  return (
    <div className="jardin__movil">
      <Filtros movil />
      <p className="t-ui-s muted jardin__contador" aria-live="polite">{familia ? `${visibles.length} infusiones · ${familia}` : '23 infusiones'}</p>
      <ul className="lista-inf" ref={lista}>
        {mostradas.map((inf) => (
          <FilaInfusion key={inf.slug} inf={inf} elegida={resaltada === inf.slug} onAbrir={(b) => { ultimoDisparador = b; abrirHoja(inf); }} />
        ))}
      </ul>
      {visibles.length > MAX_MOVIL && (
        <Boton tipo="linea" flecha={!todas} ancho onClick={() => { setTodas((v) => !v); if (todas) irA('#jardin'); }}>
          {todas ? 'Ver menos' : `Ver las ${visibles.length} infusiones`}
        </Boton>
      )}
      <p className="t-cuerpo-s muted">Familias según los ingredientes publicados en la carta: guía orientativa.</p>
    </div>
  );
}

/** Foco atrapado dentro de un diálogo. */
function useTrampaFoco(ref: React.RefObject<HTMLElement | null>, activo: boolean, onEsc: () => void) {
  useEffect(() => {
    if (!activo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onEsc(); return; }
      if (e.key !== 'Tab' || !ref.current) return;
      const f = [...ref.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex="0"]')].filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [activo, onEsc, ref]);
}

/** Hoja «Tetera servida» (G3/G4): role=dialog, aria-modal, foco al nombre; cierra con ×, velo o Esc y devuelve el foco a la fila. */
export function HojaTetera() {
  const { elegida, vista, cerrarHoja, servir } = useJardin();
  const abierta = vista === 'hoja' && !!elegida;
  const [montada, setMontada] = useState(abierta);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const nombre = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    if (abierta) { setMontada(true); requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true))); }
    else { setVisible(false); const t = setTimeout(() => setMontada(false), prefersReducedMotion() ? 0 : 260); return () => clearTimeout(t); }
  }, [abierta]);
  useEffect(() => { if (visible) nombre.current?.focus(); }, [visible]);
  const cerrar = () => { cerrarHoja(); setTimeout(() => ultimoDisparador?.focus(), 30); };
  useTrampaFoco(ref, abierta, cerrar);
  if (!montada || !elegida) return null;
  return (
    <div className={`capa capa--hoja${visible ? ' capa--visible' : ''}`}>
      <div className="velo" onClick={cerrar} aria-hidden="true" />
      <div className="hoja" role="dialog" aria-modal="true" aria-labelledby="hoja-nombre" ref={ref}>
        <span className="hoja__asa" aria-hidden="true" />
        <div className="hoja__enc">
          <p className="t-etq-m acento-oliva">Tetera servida</p>
          <button type="button" className="btn-circ" onClick={cerrar} aria-label="Cerrar"><IcoCerrar /></button>
        </div>
        <h3 id="hoja-nombre" ref={nombre} tabIndex={-1} className="hoja__nombre t-italica-l">{elegida.nombre}</h3>
        <p className="t-cuerpo-m muted">{elegida.ingredientes}</p>
        <p className="t-etq-s acento-oliva">{elegida.familias.join(' · ')}</p>
        <Selector id="selector-hoja" />
        <Total />
        <Boton tipo="bosque" flecha ancho onClick={servir}>Servir mi tetera</Boton>
      </div>
    </div>
  );
}

/** Tarjeta «Tu tetera» (G5a/G5b): nombre, ingredientes, tamaño, total y enlaces a Deliver Cajamarca y Rappi. Sin carrito ni WhatsApp. */
export function TicketTetera() {
  const { elegida, vista, tamano, cerrarTicket } = useJardin();
  const abierta = vista === 'ticket' && !!elegida;
  const ref = useRef<HTMLDivElement>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!abierta) return;
    titulo.current?.focus();
    if (!prefersReducedMotion()) entrar(ref.current?.querySelectorAll('[data-in]') ?? null, { y: 16, duration: 0.25, stagger: 0.05 });
  }, [abierta]);
  const otra = () => { cerrarTicket(); setTimeout(() => irA('#jardin'), 20); };
  useTrampaFoco(ref, abierta, () => { cerrarTicket(); setTimeout(() => ultimoDisparador?.focus(), 30); });
  if (!abierta || !elegida) return null;
  return (
    <div className="ticket" data-modo="bosque" role="dialog" aria-modal="true" aria-labelledby="ticket-nombre" ref={ref}>
      <div className="ticket__contenido">
        <p className="antetitulo t-etq-m" data-in><span className="antetitulo__filete" aria-hidden="true" /><span>Tu tetera está lista</span></p>
        <div className="tarjeta-ticket" data-in>
          <div className="tarjeta-ticket__marco">
            <p className="t-etq-m acento-oliva">{num2(elegida.n)} · Tu tetera</p>
            <h3 id="ticket-nombre" ref={titulo} tabIndex={-1} className="t-italica-l tarjeta-ticket__nombre">{elegida.nombre}</h3>
            <p className="t-cuerpo-m">{elegida.ingredientes}</p>
            <p className="t-etq-s acento-oliva">{elegida.familias.join(' · ')}</p>
            <hr className="corte" />
            <div className="total total--ticket">
              <span className="t-titular-s">{tamano === 'chica' ? 'Tetera chica' : 'Tetera grande'}</span>
              <span className="total__cifra t-cifra-l">{soles(PRECIO[tamano])}</span>
            </div>
            <p className="t-cuerpo-s">Muestra esta tarjeta al pedir en el salón, o pide a domicilio:</p>
            <Boton tipo="bosque" href={NEGOCIO.deliver} externo ancho>Pedir en Deliver Cajamarca</Boton>
            <Boton tipo="linea" href={NEGOCIO.rappi} externo ancho>Pedir en Rappi</Boton>
          </div>
        </div>
        <div data-in><Boton tipo="linea-clara" ancho onClick={otra}>Elegir otra infusión</Boton></div>
        <p className="t-cuerpo-s muted" data-in>Precio de la carta publicada en Deliver Cajamarca; el local confirma la disponibilidad.</p>
      </div>
    </div>
  );
}

/** Sección 01 · Jardín de infusiones. */
export function Jardin() {
  const esc = useMedia(Q_JARDIN_ESCRITORIO);
  const { vista } = useJardin();
  useEffect(() => {
    const abierto = vista !== 'lista';
    document.documentElement.classList.toggle('hoja-abierta', abierto);
    pausarScroll(abierto);
  }, [vista]);
  return (
    <section id="jardin" className="jardin" data-modo="crema" aria-labelledby="jardin-titulo">
      <div className="wrap">
        <div className="enc">
          <div className="enc__titulos">
            <Antetitulo num="01">Jardín de infusiones</Antetitulo>
            <h2 id="jardin-titulo" className="t-display-m" data-reveal>Elige tu tetera por<br />lo que te gusta.</h2>
          </div>
          <p className="enc__nota t-cuerpo-l muted" data-reveal>
            <span className="solo-esc">23 mezclas de la carta. Filtra por familia, toca una etiqueta y elige el tamaño: tetera chica S/&#8201;14 o grande S/&#8201;22, el mismo precio para todas.</span>
            <span className="solo-mov">23 mezclas de la carta. Filtra por familia, toca una y elige tetera chica S/&#8201;14 o grande S/&#8201;22.</span>
          </p>
        </div>
        {esc ? <JardinEscritorio /> : <JardinMovil />}
      </div>
    </section>
  );
}
