import { asset } from '../lib/asset';
import { irA } from '../lib/motion';
import { TRAMA } from '../lib/trama';
import { Antetitulo, Boton } from './ui';

/** Hero (5:291 / 7:27): titular, arco de invernadero con el logo oficial y datos verificados. */
export function Hero() {
  const lineas = ['Un salón', 'de té en', 'el centro.'];
  const lineasM = ['Un salón de té', 'en el centro.'];
  return (
    <section id="inicio" className="hero" data-modo="bosque" aria-labelledby="hero-titulo">
      <div className="hero__trama" aria-hidden="true" style={{ ['--trama-esc' as string]: TRAMA.heroEscritorio.url, ['--trama-esc-t' as string]: TRAMA.heroEscritorio.size, ['--trama-mov' as string]: TRAMA.heroMovil.url, ['--trama-mov-t' as string]: TRAMA.heroMovil.size }} />
      <div className="hero__grid wrap">
        <div className="hero__titular">
          <Antetitulo className="hero__ante">Café · pastelería · salón de té</Antetitulo>
          <h1 id="hero-titulo" className="hero__h1">
            <span className="hero__h1-esc" aria-hidden="true">{lineas.map((l) => <span key={l} className="linea"><span data-linea>{l}</span></span>)}</span>
            <span className="hero__h1-mov" aria-hidden="true">{lineasM.map((l) => <span key={l} className="linea"><span data-linea>{l}</span></span>)}</span>
            <span className="sr-only">Un salón de té en el centro.</span>
          </h1>
          <p className="hero__bajada hero__bajada--esc t-cuerpo-l" data-hero-in>
            Infusiones de tetera con nombre propio, pastelería, café y cocina de salón, a media cuadra de la Plaza de Armas de Cajamarca.
          </p>
        </div>
        <div className="hero__arco" data-hero-arco>
          {/* Logo oficial de Cascanuez (avatar de su página de Facebook, mismo archivo que usa Deliver). Frank aprobó publicarlo; el permiso del negocio sigue pendiente. */}
          <div className="hero__arco-img">
            <img src={asset('img/te-hero.webp')} alt="Torta de chocolate de Cascanuez decorada con flores y figuras de colores pastel" width="840" height="1080" fetchPriority="high" />
            <span className="foto-ref">Foto del local</span>
          </div>
        </div>
        <div className="hero__datos">
          <p className="hero__bajada hero__bajada--mov t-cuerpo-m" data-hero-in>
            Infusiones de tetera con nombre propio, pastelería, café y cocina de salón, a media cuadra de la Plaza de Armas de Cajamarca.
          </p>
          <dl className="hero__lista">
            <div className="dato" data-hero-in><dt className="dato__cifra t-cifra-l">23</dt><dd className="t-cuerpo-m">infusiones de tetera con nombre propio</dd></div>
            <div className="dato" data-hero-in>
              <dt className="dato__cifra t-display-s"><span className="solo-esc">S/&#8201;14 · S/&#8201;22</span><span className="solo-mov">S/&#8201;14 · 22</span></dt>
              <dd className="t-cuerpo-m"><span className="solo-esc">tetera chica · tetera grande, mismo precio para todas</span><span className="solo-mov">tetera chica · tetera grande</span></dd>
            </div>
            <div className="dato" data-hero-in>
              <dt className="dato__cifra t-display-s">½ cuadra</dt>
              <dd className="t-cuerpo-m"><span className="solo-esc">de la Plaza de Armas · Jr. Amalia Puga 554</span><span className="solo-mov">de la Plaza de Armas</span></dd>
            </div>
          </dl>
          <div className="hero__acciones" data-hero-in>
            <Boton tipo="durazno" flecha href="#jardin" onClick={() => irA('#jardin')}>Elegir mi tetera</Boton>
            <Boton tipo="linea-clara" href="#carta">Ver la carta</Boton>
          </div>
        </div>
      </div>
    </section>
  );
}

const CINTA = ['Infusiones de tetera', 'Pastelería', 'Café', 'Desayunos', 'Sándwiches', 'Platos de fondo', 'Delivery por Deliver y Rappi'];
/** Cinta durazno con ramitas (Figma «Cinta»). En móvil se omite el último ítem, como en 7:27. */
export function Cinta() {
  return (
    <div className="cinta" role="list" aria-label="Lo que hay en Cascanuez">
      {CINTA.map((t, i) => (
        <span key={t} className={`cinta__item${i === CINTA.length - 1 ? ' cinta__item--ult' : ''}`} role="listitem">
          {i > 0 && <svg className="cinta__ramita" width="12" height="19" viewBox="0 0 18 28" fill="none" aria-hidden="true"><path d="M9 27V2M9 9C5 8 3 5 3 2c3 0 6 2 6 7Zm0 0c4-1 6-4 6-7-3 0-6 2-6 7Zm0 8c-4-1-6-4-6-7 3 0 6 2 6 7Zm0 0c4-1 6-4 6-7-3 0-6 2-6 7Z" stroke="currentColor" strokeWidth="1.1" /></svg>}
          <span className="t-etq-m">{t}</span>
        </span>
      ))}
    </div>
  );
}
