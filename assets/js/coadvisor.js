const coadvisorReveal = document.querySelector('.coadvisor-reveal');

coadvisorReveal?.addEventListener('click', () => {
  const coadvisor = document.getElementById(coadvisorReveal.getAttribute('aria-controls'));
  const expanded = coadvisor.hidden;
  coadvisor.hidden = !expanded;
  coadvisorReveal.setAttribute('aria-expanded', String(expanded));
  coadvisorReveal.setAttribute('aria-label', `${expanded ? 'Hide' : 'Reveal'} more advising information`);
  coadvisorReveal.textContent = expanded ? '−' : '+';
});
