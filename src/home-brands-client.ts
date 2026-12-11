function initBrandRail(viewport: HTMLElement, track: HTMLUListElement, speed: number, reduced: MediaQueryList) {
  let copies: readonly [HTMLUListElement, HTMLUListElement] | undefined;
  let period = 0;
  let position = 0;
  let lastScroll = 0;
  let lastTime = 0;
  let frame = 0;
  let inView = false;
  let hovered = false;
  let keyboardFocus = false;
  let playback: 'auto' | 'pause' | 'play' = 'auto';
  let restUntil = 0;
  let pointer: {id:number;x:number;left:number;type:string} | undefined;
  let dragged = false;

  const scrollTo = (left: number) => {
    position = left;
    viewport.scrollLeft = position;
    lastScroll = viewport.scrollLeft;
  };

  // Keep the visible span between two equivalent seams with cards on both sides.
  const loopPosition = (left: number) => period + ((left % period + period) % period);

  const measure = () => {
    if (!copies) return;
    const nextPeriod = copies[1].getBoundingClientRect().left - track.getBoundingClientRect().left;
    if (nextPeriod <= 0 || nextPeriod === period) return;
    const phase = period > 0 ? viewport.scrollLeft % period / period : 0;
    period = nextPeriod;
    scrollTo(period * (1 + phase));
  };

  const tick = (now: number) => {
    if (!inView || !copies) {
      frame = 0;
      return;
    }
    const elapsed = lastTime ? Math.min(now - lastTime,50) / 1000 : 0;
    lastTime = now;
    const scroll = viewport.scrollLeft;
    if (scroll !== lastScroll) position = lastScroll = scroll;
    const paused = playback === 'pause' || (playback === 'auto' && keyboardFocus) ||
      hovered || pointer || now < restUntil;
    if (!paused && period > 0) scrollTo(loopPosition(position + speed * elapsed));
    frame = requestAnimationFrame(tick);
  };

  const updateFrame = () => {
    if (inView && copies) {
      if (!frame) {
        lastTime = 0;
        frame = requestAnimationFrame(tick);
      }
    } else if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  const updateMotion = () => {
    if (reduced.matches) {
      copies?.forEach(copy=>copy.remove());
      copies = undefined;
      period = 0;
      viewport.classList.remove('is-looping');
      viewport.removeAttribute('aria-describedby');
      scrollTo(0);
    } else if (!copies) {
      const copyTrack = () => {
        const copy = track.cloneNode(true) as HTMLUListElement;
        copy.classList.add('home-brands-repeat');
        copy.setAttribute('aria-hidden','true');
        copy.inert = true;
        return copy;
      };
      copies = [copyTrack(),copyTrack()];
      viewport.classList.add('is-looping');
      viewport.setAttribute('aria-describedby','home-brands-motion-hint');
      track.before(copies[0]);
      track.after(copies[1]);
      measure();
    }
    updateFrame();
  };

  const visibility = new IntersectionObserver(([entry])=>{
    inView = entry.isIntersecting;
    updateFrame();
  });
  visibility.observe(viewport);
  const size = new ResizeObserver(measure);
  size.observe(track);
  size.observe(viewport);
  reduced.addEventListener('change',updateMotion);
  updateMotion();

  const rest = () => {restUntil = performance.now() + 1050};
  const toggle = () => {playback = playback === 'pause' ? 'play' : 'pause'};
  viewport.addEventListener('pointerenter',event=>{hovered = event.pointerType === 'mouse'});
  viewport.addEventListener('pointerleave',event=>{
    hovered = false;
    if (pointer?.id === event.pointerId && pointer.type === 'mouse' && !dragged) pointer = undefined;
  });
  viewport.addEventListener('focus',()=>{keyboardFocus = viewport.matches(':focus-visible')});
  viewport.addEventListener('blur',()=>{keyboardFocus = false});
  viewport.addEventListener('wheel',rest,{passive:true});
  viewport.addEventListener('keydown',event=>{
    if (event.key === ' ' && copies) {
      event.preventDefault();
      if (!event.repeat) toggle();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') rest();
  });
  viewport.addEventListener('pointerdown',event=>{
    if (!event.isPrimary || event.button !== 0 || viewport.scrollWidth <= viewport.clientWidth) return;
    dragged = false;
    keyboardFocus = false;
    pointer = {id:event.pointerId,x:event.clientX,left:viewport.scrollLeft,type:event.pointerType};
  });
  viewport.addEventListener('pointermove',event=>{
    if (!pointer || event.pointerId !== pointer.id || pointer.type !== 'mouse') return;
    const distance = pointer.x - event.clientX;
    if (!dragged) {
      if (Math.abs(distance) < 6) return;
      dragged = true;
      viewport.classList.add('is-dragging');
      viewport.setPointerCapture(pointer.id);
    }
    event.preventDefault();
    viewport.scrollLeft = pointer.left + distance;
    position = lastScroll = viewport.scrollLeft;
  });
  for (const type of ['pointerup','pointercancel','lostpointercapture'] as const) {
    viewport.addEventListener(type,event=>{
      if (pointer?.id !== event.pointerId) return;
      pointer = undefined;
      viewport.classList.remove('is-dragging');
      rest();
    });
  }
  viewport.addEventListener('dragstart',event=>event.preventDefault());
  viewport.addEventListener('click',()=>{
    if (copies && !dragged) toggle();
    dragged = false;
  });
}

export function initHomeBrandScroll() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const speeds = [32,-25];
  document.querySelectorAll<HTMLElement>('.home-brands-viewport').forEach((viewport,index)=>{
    const track = viewport.querySelector<HTMLUListElement>('.home-brands-track');
    if (track) initBrandRail(viewport,track,speeds[index] ?? 30,reduced);
  });
}
