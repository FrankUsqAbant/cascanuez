import { useEffect, useRef, useState } from 'react';
import { CAFE, CARTA, CHOCOLATE, CHOCOLATE_M, DESAYUNOS, DESAYUNOS_M, NEGOCIO, POSTRES_TEMPORADA, VITRINA_RESENAS } from '../data/negocio';
import { asset } from '../lib/asset';
import { entrar, refrescarScroll } from '../lib/motion';
import { TRAMA } from '../lib/trama';
import { Antetitulo, Boton, GrupoCarta, IcoPin, Ramita } from './ui';

/** 02 · Mañanas en el salón: tres columnas (desayunos, chocolate caliente, café). */
export function Mananas() {
  return (
    <section id="mananas" className="mananas" data-modo="crema" aria-labelledby="mananas-titulo">
      <div className="franja-botanica" aria-hidden="true" style={{ backgroundImage: TRAMA.franjaEscritorio.url, backgroundSize: TRAMA.franjaEscritorio.size }} />
      <div className="wrap">
        <div className="enc enc--centro">
          <Antetitulo num="02">Mañanas en el salón</Antetitulo>
          <h2 id="mananas-titulo" className="t-display-m" data-reveal>Desayuno, café y<br />chocolate caliente.</h2>
        </div>
        <div className="tres-col">
          <GrupoCarta {...DESAYUNOS} className="solo-esc-b" />
          <GrupoCarta {...DESAYUNOS_M} className="solo-mov-b" />
          <span className="filete-v" aria-hidden="true" />
          <GrupoCarta {...CHOCOLATE} className="solo-esc-b" />
          <GrupoCarta {...CHOCOLATE_M} className="solo-mov-b" />
          <span className="filete-v" aria-hidden="true" />
          <GrupoCarta {...CAFE} />
        </div>
      </div>
    </section>
  );
}

/** 03 · La carta: 12 pestañas (role=tablist) y hoja de carta con dos columnas. */
export function Carta() {
  const [activa, setActiva] = useState(0);
  const hoja = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const prim = useRef(true);
  useEffect(() => {
    if (prim.current) { prim.current = false; return; }
    entrar(hoja.current?.querySelectorAll('.grupo__titulo, .grupo__nota, [data-fila]') ?? null, { y: 10, duration: 0.25, stagger: 0.015 });
    tabs.current[activa]?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    refrescarScroll();
  }, [activa]);
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? CARTA.length - 1 : (activa + d + CARTA.length) % CARTA.length;
    setActiva(n); tabs.current[n]?.focus();
  };
  const s = CARTA[activa];
  return (
    <section id="carta" className="carta" data-modo="crema" aria-labelledby="carta-titulo">
      <div className="wrap">
        <div className="enc">
          <div className="enc__titulos">
            <Antetitulo num="03">La carta</Antetitulo>
            <h2 id="carta-titulo" className="t-display-m" data-reveal>Carta de temporada.</h2>
          </div>
          <p className="enc__nota t-cuerpo-l muted solo-esc-b" data-reveal>Precios de la carta publicada en Deliver Cajamarca. Doce secciones, de los desayunos a las especialidades de la nonna.</p>
        </div>
        <div className="pestanas" role="tablist" aria-label="Secciones de la carta" onKeyDown={onKey} data-reveal>
          {CARTA.map((c, i) => (
            <button key={c.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`tab-${c.id}`} aria-selected={i === activa}
              aria-controls="hoja-carta" tabIndex={i === activa ? 0 : -1} className="pestana t-ui-m" onClick={() => setActiva(i)}>
              {c.tab}
            </button>
          ))}
        </div>
        <div id="hoja-carta" className="hoja-carta" role="tabpanel" aria-labelledby={`tab-${s.id}`} ref={hoja} data-reveal>
          <div className="hoja-carta__col">{s.izq.map((g) => <GrupoCarta key={g.titulo} {...g} />)}</div>
          <span className="filete-v" aria-hidden="true" />
          <div className="hoja-carta__col">{s.der.map((g) => <GrupoCarta key={g.titulo} {...g} />)}</div>
        </div>
        <div className="carta__pie">
          <p className="t-cuerpo-m muted"><span className="solo-esc">Infusiones: tetera chica S/&#8201;14 · grande S/&#8201;22. La carta completa está en Deliver Cajamarca.</span><span className="solo-mov">Precios de la carta publicada en Deliver Cajamarca.</span></p>
          <Boton tipo="linea" href={NEGOCIO.deliver} externo><span className="solo-esc">Ver carta completa en Deliver</span><span className="solo-mov">Carta completa en Deliver</span></Boton>
        </div>
      </div>
    </section>
  );
}

/** 04 · Vitrina (modo Bosque): tres postres con precio en arcos + vitrina del día con «Consultar». Sin fotos: no hay fotos propias de producto. */
const FOTO_POSTRE: Record<string, string> = { 'Cheese cake cascanuez': 'postre-cheesecake', 'Crep roll mango': 'postre-crepe', 'T. profiterol chocolate': 'postre-profiterol' };

export function Vitrina() {
  return (
    <section id="vitrina" className="vitrina" data-modo="bosque" aria-labelledby="vitrina-titulo">
      <div className="wrap">
        <div className="enc">
          <div className="enc__titulos">
            <Antetitulo num="04">Vitrina</Antetitulo>
            <h2 id="vitrina-titulo" className="t-display-m" data-reveal>Pastelería para<br />acompañar la tetera.</h2>
          </div>
          <p className="enc__nota t-cuerpo-l muted solo-esc-b" data-reveal>Tres postres con precio en la carta de temporada. La vitrina del día cambia: sabores y precios, consultar en el local.</p>
        </div>
        <div className="vitrina__cuerpo">
          <ul className="arcos" aria-label="Postres de la carta de temporada">
            {POSTRES_TEMPORADA.map((p) => (
              <li key={p.nombre} className="arco" data-arco>
                {FOTO_POSTRE[p.nombre] ? <span className="arco__foto" aria-hidden="true"><img src={asset(`img/${FOTO_POSTRE[p.nombre]}.webp`)} alt="" width="720" height="720" loading="lazy" /></span> : <Ramita w={16} h={25} className="arco__ramita" />}
                <span className="t-etq-s muted">De la carta · foto referencial</span>
                <span className="arco__nombre t-italica-m">{p.nombre}</span>
                <span className="arco__precio t-cifra-l">{p.precio.replace(' ', '\u2009')}</span>
              </li>
            ))}
          </ul>
          <GrupoCarta titulo="Mencionados en reseñas" filas={VITRINA_RESENAS.map((n) => ({ nombre: n, precio: 'Consultar' }))} className="vitrina__dia" />
        </div>
        <p className="t-cuerpo-s muted solo-mov-b vitrina__nota">La vitrina del día cambia: sabores y precios, consultar en el local.</p>
      </div>
    </section>
  );
}

function Dato({ k, v, nota, notaSoloEsc }: { k: string; v: string; nota?: string; notaSoloEsc?: boolean }) {
  return (
    <div className="vdato">
      <dt className="vdato__k t-etq-m muted">{k}</dt>
      <dd className="vdato__v"><span className="t-titular-s">{v}</span>{nota && <span className={`t-cuerpo-s muted${notaSoloEsc ? ' solo-esc-b' : ''}`}>{nota}</span>}</dd>
    </div>
  );
}

/** 05 · Visítanos: dirección (puerta por confirmar), datos, acciones y tarjeta de ubicación con calificaciones públicas. */
export function Visitanos() {
  return (
    <section id="visitanos" className="visitanos" data-modo="crema" aria-labelledby="visitanos-titulo">
      <div className="wrap visitanos__grid">
        <div className="visitanos__datos">
          <Antetitulo num="05">Visítanos</Antetitulo>
          <h2 id="visitanos-titulo" className="t-display-m" data-reveal>{NEGOCIO.direccion}</h2>
          <p className="t-cuerpo-l muted" data-reveal>A media cuadra de la Plaza de Armas, Cajamarca.</p>
          <dl className="vdatos" data-reveal>
            <Dato k="Horario" v="Consulta por teléfono" />
            <Dato k="Teléfono" v={NEGOCIO.telefono} />
            <Dato k="Delivery" v="Deliver Cajamarca · Rappi" nota="Deliver: lun–dom 10:00–22:00, envío desde S/ 4,90." />
            <Dato k="Redes" v="Facebook · 8.351 seguidores" />
          </dl>
          <div className="visitanos__acciones" data-reveal>
            <Boton tipo="bosque" href={NEGOCIO.deliver} externo>Pedir en Deliver</Boton>
            <Boton tipo="linea" href={NEGOCIO.rappi} externo>Pedir en Rappi</Boton>
            <Boton tipo="linea" href={NEGOCIO.mapa} externo>Cómo llegar</Boton>
          </div>
        </div>
        <div className="ubicacion" data-modo="bosque" data-reveal>
          <span className="acento"><IcoPin /></span>
          <div className="ubicacion__coord">
            <p className="t-italica-m">Centro histórico de Cajamarca</p>
          </div>
          <hr className="ubicacion__filete" />
          <ul className="notas">
            {[['4,1', 'Tripadvisor', '271 opiniones', '271'], ['3,9', 'Google', '183 opiniones', '183'], ['4,4', 'Rappi', '55 calificaciones', '55']].map(([n, f, l, c]) => (
              <li key={f}>
                <span className="nota__cifra t-cifra-l acento">{n}</span>
                <span className="t-ui-m">{f}</span>
                <span className="t-ui-s muted"><span className="solo-esc">{l}</span><span className="solo-mov">{c}</span></span>
              </li>
            ))}
          </ul>
          <p className="t-cuerpo-s muted ubicacion__nota">Calificaciones públicas consultadas para esta demo<span className="solo-esc">; cambian con el tiempo</span>.</p>
        </div>
      </div>
    </section>
  );
}

/** Pie (B950): marca, columnas y franja legal con razón social y RUC ficticios. */
export function Pie() {
  return (
    <footer className="pie" data-modo="bosque">
      <div className="wrap">
        <div className="pie__sup">
          <div className="pie__marca">
            <img src={asset('img/marca-crema.webp')} alt="Cascanuez" width="690" height="239" loading="lazy" />
            <p className="t-italica-s muted">{NEGOCIO.lema}</p>
          </div>
          <p className="t-cuerpo-s muted solo-mov-b pie__resumen">
            <a href={NEGOCIO.mapa} target="_blank" rel="noopener noreferrer">{NEGOCIO.direccion}</a>, {NEGOCIO.ciudad} · Horario: consultar<br />
            <a href={NEGOCIO.deliver} target="_blank" rel="noopener noreferrer">Deliver Cajamarca</a> · <a href={NEGOCIO.rappi} target="_blank" rel="noopener noreferrer">Rappi</a> · <a href={NEGOCIO.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          </p>
          <div className="pie__cols solo-esc-b">
            <div><p className="t-etq-m acento">Visítanos</p><ul className="t-cuerpo-s muted"><li><a href={NEGOCIO.mapa} target="_blank" rel="noopener noreferrer">{NEGOCIO.direccion}</a></li><li>{NEGOCIO.ciudad}</li><li>Horario: consultar</li></ul></div>
            <div><p className="t-etq-m acento">Pide</p><ul className="t-cuerpo-s muted"><li><a href={NEGOCIO.deliver} target="_blank" rel="noopener noreferrer">Deliver Cajamarca</a></li><li><a href={NEGOCIO.rappi} target="_blank" rel="noopener noreferrer">Rappi</a></li></ul></div>
            <div><p className="t-etq-m acento">Síguenos</p><ul className="t-cuerpo-s muted"><li><a href={NEGOCIO.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li></ul></div>
          </div>
        </div>
        <div className="pie__legal t-ui-s muted">
          <p>© 2026 Cascanuez · Café, pastelería y salón de té</p>
          <p><a href={NEGOCIO.demoUrl} target="_blank" rel="noopener noreferrer">Demo de diseño por abanto.dev · no es el sitio oficial</a></p>
        </div>
      </div>
    </footer>
  );
}
