import type { ReactNode } from 'react';
import type { Fila } from '../data/negocio';

type IcoP = { s?: number; className?: string };
export const IcoFlecha = ({ s = 20, className }: IcoP) => (
  <svg className={className} width={s} height={s} viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h11M11 5.5 15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" /></svg>
);
export const IcoExterno = ({ s = 18, className }: IcoP) => (
  <svg className={className} width={s} height={s} viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M7 4H4v10h10v-3M10 3h5v5M15 3 8.5 9.5" stroke="currentColor" strokeWidth="1.5" /></svg>
);
export const IcoMenu = ({ abierto }: { abierto: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    {abierto ? <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" /> : <path d="M3 8h18M3 16h18" stroke="currentColor" strokeWidth="1.8" />}
  </svg>
);
export const IcoPin = ({ s = 28 }: IcoP) => (
  <svg width={s} height={s} viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 18s6-5.4 6-10a6 6 0 1 0-12 0c0 4.6 6 10 6 10Z" stroke="currentColor" strokeWidth="1.6" /><circle cx="10" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.6" /></svg>
);
export const IcoCerrar = ({ s = 18 }: IcoP) => (
  <svg width={s} height={s} viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" /></svg>
);
export const Ramita = ({ w = 12, h = 19, className }: { w?: number; h?: number; className?: string }) => (
  <svg className={className} width={w} height={h} viewBox="0 0 18 28" fill="none" aria-hidden="true"><path d="M9 27V2M9 9C5 8 3 5 3 2c3 0 6 2 6 7Zm0 0c4-1 6-4 6-7-3 0-6 2-6 7Zm0 8c-4-1-6-4-6-7 3 0 6 2 6 7Zm0 0c4-1 6-4 6-7-3 0-6 2-6 7Z" stroke="currentColor" strokeWidth="1.1" /></svg>
);

export type TipoBoton = 'bosque' | 'durazno' | 'linea' | 'linea-clara';
type BotonP = {
  tipo?: TipoBoton; href?: string; externo?: boolean; flecha?: boolean; ancho?: boolean;
  onClick?: () => void; children: ReactNode; className?: string; ariaLabel?: string;
};
/** Botón 3:7 (Bosque, Durazno, Línea, Línea clara · Reposo/Hover/Foco). */
export function Boton({ tipo = 'bosque', href, externo, flecha, ancho, onClick, children, className = '', ariaLabel }: BotonP) {
  const cls = `btn btn--${tipo}${ancho ? ' btn--ancho' : ''} ${className}`.trim();
  const inner = (<><span>{children}</span>{flecha && <IcoFlecha className="btn__ico" />}{externo && <IcoExterno className="btn__ico" />}</>);
  if (href) {
    return (
      <a className={cls} href={href} onClick={onClick} aria-label={ariaLabel}
        {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}{externo && <span className="sr-only"> (abre en otra pestaña)</span>}
      </a>
    );
  }
  return <button type="button" className={cls} onClick={onClick} aria-label={ariaLabel}>{inner}</button>;
}

/** Antetítulo: número + filete 28 px + rótulo (Etiqueta/M). */
export function Antetitulo({ num, children, className = '' }: { num?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`antetitulo t-etq-m ${className}`} data-reveal>
      {num && <span>{num}</span>}<span className="antetitulo__filete" data-filete aria-hidden="true" /><span>{children}</span>
    </p>
  );
}

/** Fila de carta 3:139 (Valor=Cifra | Consultar). */
export function FilaCarta({ fila }: { fila: Fila }) {
  const consultar = fila.precio === 'Consultar';
  return (
    <li className="fila" data-fila>
      <div className="fila__linea">
        <span className="fila__nombre t-titular-s">{fila.nombre}</span>
        {consultar ? <span className="pill-consultar t-etq-s">Consultar</span> : <span className="fila__precio t-cifra-m">{fila.precio.replace(' ', '\u2009')}</span>}
      </div>
      {fila.detalle && <p className="fila__detalle t-cuerpo-s">{fila.detalle}</p>}
    </li>
  );
}

export function GrupoCarta({ titulo, filas, nota, className = '' }: { titulo: string; filas: Fila[]; nota?: string; className?: string }) {
  return (
    <div className={`grupo ${className}`}>
      <h3 className="grupo__titulo t-italica-m">{titulo}</h3>
      {nota && <p className="grupo__nota t-cuerpo-s">{nota}</p>}
      {filas.length > 0 && <ul>{filas.map((f) => <FilaCarta key={f.nombre} fila={f} />)}</ul>}
    </div>
  );
}
