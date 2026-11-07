// Resize the explicitly marked, same-origin figure frames as their contents reflow.
document.querySelectorAll('iframe[data-auto-resize]').forEach((frame) => {
  let observer;

  const connect = () => {
    observer?.disconnect();
    let figureDocument;
    try {
      figureDocument = frame.contentDocument;
    } catch {
      return;
    }
    const content = figureDocument?.querySelector('.wrap');
    if (!content) return;

    let scheduled = false;
    const resize = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        // The wrapper's height can shrink; document.scrollHeight includes the
        // iframe viewport and would preserve the unwanted empty space.
        const height = Math.ceil(content.getBoundingClientRect().height);
        if (height > 0 && frame.style.height !== `${height}px`) {
          frame.style.height = `${height}px`;
        }
      });
    };

    observer = new ResizeObserver(resize);
    observer.observe(content);
    figureDocument.fonts?.ready.then(resize);
    resize();
  };

  frame.addEventListener('load', connect);
  connect();
});
