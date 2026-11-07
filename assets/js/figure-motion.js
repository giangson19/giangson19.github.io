// Shared interaction physics for the article's two 3D illustrations.
window.createFigureMotion = ({ surface, slider, view, render, replayLabel, smoothInput = true }) => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const initialValue = Number(slider.value);
  const minimum = Number(slider.min);
  const maximum = Number(slider.max);
  let value = initialValue;
  let target = value;
  let speed = 0;
  let yawSpeed = 0;
  let pitchSpeed = 0;
  let drag = null;
  let frame = null;
  let lastTime = 0;
  let replaying = false;
  let visible = true;
  const clamp = (n, low, high) => Math.max(low, Math.min(high, n));

  const paint = () => {
    if (replaying) slider.value = String(value);
    render(value);
  };

  const tick = (time) => {
    frame = null;
    const dt = Math.min((time - lastTime) / 1000, 0.04);
    lastTime = time;
    if (preference.matches) {
      value = target;
      speed = yawSpeed = pitchSpeed = 0;
    } else {
      // A critically damped spring settles without making quantitative values bounce.
      const omega = 14;
      const offset = value - target;
      const impulse = speed + omega * offset;
      const decay = Math.exp(-omega * dt);
      value = clamp(target + (offset + impulse * dt) * decay, minimum, maximum);
      speed = (speed - omega * impulse * dt) * decay;
      if (!drag) {
        // Integrate exponential friction so release motion is independent of frame rate.
        const friction = Math.exp(-5 * dt);
        view.yaw += yawSpeed * (1 - friction) / 5;
        const pitch = view.pitch + pitchSpeed * (1 - friction) / 5;
        view.pitch = clamp(pitch, -1.2, 1.2);
        if (view.pitch !== pitch) pitchSpeed = 0;
        yawSpeed *= friction;
        pitchSpeed *= friction;
      }
    }
    const movingValue = Math.abs(value - target) > 0.0001 || Math.abs(speed) > 0.001;
    const movingView = !drag && Math.hypot(yawSpeed, pitchSpeed) > 0.005;
    if (!movingValue) { value = target; speed = 0; }
    paint();
    if (movingValue || movingView) wake();
    else replaying = false;
  };

  const wake = () => {
    if (frame !== null || document.hidden || !visible) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  };

  slider.addEventListener('input', () => {
    target = Number(slider.value);
    replaying = false;
    if (preference.matches || !smoothInput) { value = target; speed = 0; paint(); }
    else wake();
  });

  surface.addEventListener('pointerdown', (event) => {
    if (drag || (event.pointerType === 'mouse' && event.button !== 0)) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp };
    yawSpeed = pitchSpeed = 0;
    surface.setPointerCapture(event.pointerId);
    surface.style.cursor = 'grabbing';
  });
  surface.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const dt = Math.max((event.timeStamp - drag.time) / 1000, 0.008);
    const scale = 0.006 * 600 / Math.max(surface.getBoundingClientRect().width, 200);
    const dx = (event.clientX - drag.x) * scale;
    const nextPitch = clamp(view.pitch + (event.clientY - drag.y) * scale, -1.2, 1.2);
    yawSpeed = clamp(0.5 * yawSpeed + 0.5 * dx / dt, -3, 3);
    pitchSpeed = clamp(0.5 * pitchSpeed + 0.5 * (nextPitch - view.pitch) / dt, -3, 3);
    view.yaw += dx;
    view.pitch = nextPitch;
    drag = { ...drag, x: event.clientX, y: event.clientY, time: event.timeStamp };
    paint();
  });
  const release = (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    if (event.type !== 'pointerup' || event.timeStamp - drag.time > 100 || preference.matches) {
      yawSpeed = pitchSpeed = 0;
    }
    drag = null;
    surface.style.cursor = 'grab';
    wake();
  };
  surface.addEventListener('pointerup', release);
  surface.addEventListener('pointercancel', release);
  surface.addEventListener('lostpointercapture', release);

  const replay = document.createElement('button');
  replay.type = 'button';
  replay.textContent = 'Replay';
  replay.setAttribute('aria-label', replayLabel);
  replay.addEventListener('click', () => {
    target = replaying ? target : Number(slider.value) || initialValue;
    value = preference.matches ? target : minimum;
    speed = 0;
    replaying = true;
    paint();
    wake();
  });
  slider.parentElement.appendChild(replay);

  const settle = () => {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    value = target;
    speed = yawSpeed = pitchSpeed = 0;
    drag = null;
    surface.style.cursor = 'grab';
    paint();
    replaying = false;
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) settle(); });
  preference.addEventListener('change', settle);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) settle();
    }).observe(surface);
  }
  paint();
};
