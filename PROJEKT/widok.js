import { stan } from './stan.js';

const status  = document.querySelector('#status');
const ponow   = document.querySelector('#ponow');
const lista   = document.querySelector('#lista-miejsc');
const licznik = document.querySelector('#licznik-miejsc');

export default function render() {
  // jeszcze się ładuje
  if (stan.status === 'ladowanie') {
    status.textContent = 'Wczytywanie…';
    ponow.hidden = true;
    lista.replaceChildren();
    licznik.textContent = '';
    return;
  }

  // był błąd
  if (stan.status === 'blad') {
    status.textContent = stan.blad;
    ponow.hidden = false; // pokaż „Spróbuj ponownie"
    lista.replaceChildren();
    licznik.textContent = '';
    return;
  }

  // są dane
  status.textContent = '';
  ponow.hidden = true;

  const widoczne = stan.miejsca.filter((m) =>
    m.nazwa.toLowerCase().includes(stan.filtr)
  );

  if (stan.sortuj) {
    widoczne.sort((a, b) => b.ocena - a.ocena);
  }

  lista.replaceChildren();
  for (const m of widoczne) {
    const li = document.createElement('li');
    const nazwa = document.createElement('strong');
    nazwa.textContent = m.nazwa;
    const opis = document.createElement('span');
    opis.textContent = ` · ${m.miasto} · ${m.kategoria} · ocena ${m.ocena}`;
    li.append(nazwa, opis);
    lista.append(li);
  }

  licznik.textContent = `Pokazano ${widoczne.length} z ${stan.miejsca.length}`;
}
