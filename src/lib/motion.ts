import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export const EASE = 'power3.out';
export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

let lenisRef: Lenis | null = null;
/** Pausa el scroll suave con el menú, la hoja o la tarjeta abiertos. */
export const pausarScroll = (v: boolean) => (v ? lenisRef?.stop() : lenisRef?.start());
export const refrescarScroll = () => { lenisRef?.resize(); ScrollTrigger.refresh(); };
export function irA(sel: string) {
  const el = document.querySelector<HTMLElement>(sel);
  if (!el) return;
  if (lenisRef) lenisRef.scrollTo(el, { offset: -8 });
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

/**
 * Movimiento sobrio (lógica 11:708 §7): hoja 250 ms ease-out; chips y etiquetas 150 ms.
 * Hero: titular sube por líneas, el arco se revela de abajo arriba y el logo se asienta.
 * [data-reveal]: fundido + 18 px. .grupo: filas en cascada. [data-filete]: se dibuja.
 * Con prefers-reduced-motion no se inicia nada: todo visible, solo cambios de estado.
 */
export function initMotion() {
  const reduced = prefersReducedMotion();
  document.documentElement.classList.toggle('reduce-motion', reduced);
  if (reduced) return () => undefined;

  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('motion-on');

  const lenis = new Lenis({ lerp: 0.11, smoothWheel: true, autoRaf: false, anchors: { offset: -8 } });
  lenisRef = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: EASE }, delay: 0.05 });
    tl.fromTo('[data-linea]', { yPercent: 105 }, { yPercent: 0, duration: 1.05, stagger: 0.1, ease: 'power4.out' }, 0.1)
      .fromTo('[data-hero-arco]', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power4.inOut', clearProps: 'clipPath' }, 0.15)
      .fromTo('[data-hero-arco] img', { scale: 1.1 }, { scale: 1, duration: 1.8, ease: 'power2.out', clearProps: 'transform' }, 0.15)
      .fromTo('.hero [data-filete]', { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power3.inOut' }, 0.4)
      .fromTo('.hero [data-reveal]', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.05)
      .fromTo('[data-hero-in]', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.07 }, 0.45);

    gsap.utils.toArray<HTMLElement>('main [data-reveal]').forEach((el) => {
      if (el.closest('.hero')) return;
      gsap.fromTo(el, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: EASE, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    gsap.utils.toArray<HTMLElement>('main .grupo').forEach((g) => {
      if (g.closest('.hoja-carta')) return;
      const items = g.querySelectorAll('.grupo__titulo, [data-fila]');
      gsap.fromTo(items, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.04, ease: EASE, scrollTrigger: { trigger: g, start: 'top 88%', once: true } });
    });
    gsap.utils.toArray<HTMLElement>('[data-cascada]').forEach((wrap) => {
      const items = wrap.querySelectorAll(':scope > *');
      gsap.fromTo(items, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.035, ease: EASE, clearProps: 'transform,opacity,visibility', scrollTrigger: { trigger: wrap, start: 'top 85%', once: true } });
    });
    gsap.utils.toArray<HTMLElement>('main [data-filete]').forEach((el) => {
      if (el.closest('.hero')) return;
      gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
    });
    gsap.utils.toArray<HTMLElement>('[data-arco]').forEach((el, i) => {
      gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, delay: (i % 3) * 0.1, ease: 'power4.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
  });

  const onLoad = () => ScrollTrigger.refresh();
  window.addEventListener('load', onLoad);
  return () => {
    window.removeEventListener('load', onLoad);
    ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); lenisRef = null;
    document.documentElement.classList.remove('motion-on');
  };
}

/** Entrada corta (150 ms) para elementos que cambian por un filtro o una elección. */
export function entrar(els: Element[] | NodeListOf<Element> | Element | null, opts: gsap.TweenVars = {}) {
  if (!els || prefersReducedMotion()) return;
  gsap.fromTo(els, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.15, ease: 'power1.out', stagger: 0.012, clearProps: 'transform,opacity,visibility', ...opts });
}
