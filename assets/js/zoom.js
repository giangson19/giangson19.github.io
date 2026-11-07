// Article figures share the same click and keyboard zoom behavior.
var medium_zoom;

$(document).ready(function () {
  const images = Array.from(document.querySelectorAll('[data-zoomable], .post-content img, d-article img')).filter(
    (image) => !image.closest('a, button, [data-no-zoom]')
  );

  medium_zoom = mediumZoom(images, {
    background: getComputedStyle(document.documentElement).getPropertyValue('--global-bg-color').trim(),
    margin: 16,
  });

  images.forEach((image) => {
    image.setAttribute('data-zoomable', '');
    // Use the original asset when a picture element serves a smaller preview.
    if (!image.hasAttribute('data-zoom-src')) image.setAttribute('data-zoom-src', image.src);
    image.setAttribute('tabindex', '0');
    image.setAttribute('role', 'button');
    image.setAttribute('aria-label', image.alt ? `Enlarge figure: ${image.alt}` : 'Enlarge figure');
    image.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        medium_zoom.open({ target: image });
      }
    });
  });
});
