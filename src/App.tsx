import { useEffect } from 'react';
import { BannerDemo, Cabecera } from './components/Cabecera';
import { Cinta, Hero } from './components/Hero';
import { HojaTetera, Jardin, TicketTetera } from './components/Jardin';
import { Carta, Mananas, Pie, Visitanos, Vitrina } from './components/Secciones';
import { BarraMovil } from './components/BarraMovil';
import { JardinProvider } from './lib/jardin';
import { initMotion } from './lib/motion';

export default function App() {
  useEffect(() => initMotion(), []);
  return (
    <JardinProvider>
      <a className="saltar" href="#jardin">Saltar al Jardín de infusiones</a>
      <div className="arriba">
        <BannerDemo />
        <Cabecera />
      </div>
      <main>
        <Hero />
        <Cinta />
        <Jardin />
        <Mananas />
        <Carta />
        <Vitrina />
        <Visitanos />
      </main>
      <Pie />
      <BarraMovil />
      <HojaTetera />
      <TicketTetera />
    </JardinProvider>
  );
}
