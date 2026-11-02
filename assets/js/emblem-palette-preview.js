const emblemPaletteButtons = document.querySelectorAll('.emblem-palette-preview button');

emblemPaletteButtons.forEach((button) => {
  button.addEventListener('click', () => {
    document.getElementById(button.getAttribute('aria-controls')).dataset.palette = button.dataset.palette;
    emblemPaletteButtons.forEach((option) => {
      option.setAttribute('aria-pressed', String(option === button));
    });
  });
});
