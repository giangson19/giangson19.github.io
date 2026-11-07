const researchDisclosure = document.querySelector('.research-disclosure');

researchDisclosure?.addEventListener('click', () => {
  const note = document.getElementById(researchDisclosure.getAttribute('aria-controls'));
  note.hidden = !note.hidden;
  researchDisclosure.setAttribute('aria-expanded', String(!note.hidden));
});
