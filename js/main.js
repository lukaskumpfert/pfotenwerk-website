const knopf = document.querySelector('.menue');
const nav = document.querySelector('nav');
knopf?.addEventListener('click', () => {
  const offen = nav.classList.toggle('offen');
  knopf.setAttribute('aria-expanded', offen);
});

const form = document.querySelector('#termin-form');
if (form) {
  const datum = form.querySelector('#datum');
  const heute = new Date();
  heute.setMinutes(heute.getMinutes() - heute.getTimezoneOffset());
  datum.min = heute.toISOString().slice(0, 10);

  datum.addEventListener('input', () => {
    const sonntag = datum.value && new Date(datum.value + 'T12:00').getDay() === 0;
    datum.setCustomValidity(sonntag ? 'Sonntags ist die Praxis geschlossen. Bitte wählen Sie einen anderen Tag.' : '');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const meldung = form.querySelector('.meldung');
    const name = form.elements.tiername.value.trim();
    meldung.textContent = `Danke! Die Anfrage für ${name} ist ausgefüllt. Hinweis zum Entwurf: Es wurde noch nichts verschickt oder gespeichert.`;
    meldung.hidden = false;
    form.reset();
    meldung.scrollIntoView({ block: 'nearest' });
  });
}
