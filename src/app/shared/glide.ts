import { afterNextRender, DestroyRef, Directive, ElementRef, inject, input } from '@angular/core';

/** Móvil y tablet: tira con línea de progreso propia. En escritorio manda appScrollTrack. */
const LAYOUT_MEDIA = '(max-width: 63.99rem)';
/** El paneo automático, además, solo sin movimiento reducido. */
const MOTION_MEDIA = `${LAYOUT_MEDIA} and (prefers-reduced-motion: no-preference)`;

/** Velocidad del paneo, en px por segundo. Lento a propósito: un travelling de cámara. */
const PAN_SPEED = 80;
/** Tiempo que tarda en arrancar (y en frenar al salir de la pantalla) hasta su velocidad, en s. */
const RAMP = 0.6;
/** Parte de la tira que debe verse para que el paneo arranque: entera (con margen de redondeo). */
const FULLY_VISIBLE = 0.60;

/**
 * Paneo de cámara: cuando la tira se ve entera, empieza a recorrerse sola en horizontal, a
 * velocidad constante y con arranque suave, mientras siga en pantalla y hasta llegar al final.
 *
 * En cuanto el usuario la toca (dedo, ratón, rueda o teclado), el paneo se detiene y la tira
 * queda en sus manos. Si sale de la pantalla y vuelve a verse entera, el paneo se reanuda
 * desde donde estaba.
 *
 * Mueve el scroll nativo del contenedor (no un transform), así que el dedo continúa desde la
 * posición exacta, sin saltos. `glideProgress` es la línea que marca la posición; se actualiza
 * también con movimiento reducido (ahí la tira no se mueve sola, solo con el dedo).
 */
@Directive({ selector: '[appGlide]' })
export class Glide {
  /** Línea de progreso (opcional): se escala en horizontal de 0 a 1. */
  readonly glideProgress = input<HTMLElement>();

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const layout = matchMedia(LAYOUT_MEDIA);
      const motion = matchMedia(MOTION_MEDIA);

      let frame = 0;
      let last = 0;
      let position = host.scrollLeft;
      let velocity = 0;
      // En pantalla (aunque sea en parte) y si ya se vio entera desde la última vez que salió.
      let visible = false;
      let started = false;
      // El usuario la tocó: el paneo no vuelve hasta que la tira sale de la pantalla.
      let stopped = false;

      const maxScroll = () => host.scrollWidth - host.clientWidth;

      const paintProgress = () => {
        const line = this.glideProgress();
        if (!line) return;
        if (!layout.matches) {
          line.style.removeProperty('transform');
          return;
        }
        const max = maxScroll();
        line.style.transform = `scaleX(${(max > 0 ? host.scrollLeft / max : 0).toFixed(4)})`;
      };

      const halt = () => {
        cancelAnimationFrame(frame);
        frame = 0;
        velocity = 0;
      };

      const step = (time: number) => {
        const dt = last ? Math.min((time - last) / 1000, 1 / 30) : 1 / 60;
        last = time;
        velocity += (PAN_SPEED - velocity) * (1 - Math.exp(-dt / RAMP));
        position = Math.min(position + velocity * dt, maxScroll());
        host.scrollLeft = position;
        if (position >= maxScroll()) {
          halt();
          return;
        }
        frame = requestAnimationFrame(step);
      };

      const run = () => {
        if (frame === 0 && visible && started && !stopped && motion.matches && host.scrollLeft < maxScroll()) {
          last = 0;
          position = host.scrollLeft;
          frame = requestAnimationFrame(step);
        }
      };

      const takeOver = () => {
        stopped = true;
        halt();
      };

      const listeners: [EventTarget, string, () => void][] = [
        // Táctil: touchstart, porque al empezar el arrastre el navegador cancela el pointer.
        [host, 'touchstart', takeOver],
        [host, 'mousedown', takeOver],
        [host, 'wheel', takeOver],
        [host, 'keydown', takeOver],
        [host, 'scroll', paintProgress],
      ];
      for (const [target, type, handler] of listeners) {
        target.addEventListener(type, handler, { passive: true });
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          visible = !!entry?.isIntersecting;
          if (!visible) {
            // Fuera de la pantalla: se detiene y, al volver a verse entera, se reanuda.
            halt();
            started = false;
            stopped = false;
            return;
          }
          if ((entry?.intersectionRatio ?? 0) >= FULLY_VISIBLE) started = true;
          run();
        },
        { threshold: [0, FULLY_VISIBLE] },
      );
      observer.observe(host);

      const onLayoutChange = () => paintProgress();
      const onMotionChange = () => (motion.matches ? run() : halt());
      layout.addEventListener('change', onLayoutChange);
      motion.addEventListener('change', onMotionChange);
      paintProgress();

      destroyRef.onDestroy(() => {
        for (const [target, type, handler] of listeners) target.removeEventListener(type, handler);
        observer.disconnect();
        layout.removeEventListener('change', onLayoutChange);
        motion.removeEventListener('change', onMotionChange);
        halt();
      });
    });
  }
}
