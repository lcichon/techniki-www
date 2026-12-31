import { stan } from './stan.js';
import render from './widok.js';
import { pobierzDane } from './api.js';

const szukaj = document.querySelector('#szukaj');
const sortuj = document.querySelector('#sortuj');
const ponow  = document.querySelector('#ponow');

async function wczytaj() {
  stan.status = 'ladowanie';
  render(); // najpierw pokaż „Wczytywanie…"
  try {
    stan.miejsca = await pobierzDane(stan.adres);
    stan.status = 'gotowe';
  } catch (err) {
    stan.status = 'blad';
    stan.blad = err.message;
  }
  render();
}

szukaj.addEventListener('input', (e) => {
  stan.filtr = e.target.value.trim().toLowerCase();
  render();
});

sortuj.addEventListener('click', () => {
  stan.sortuj = !stan.sortuj;
  render();
});

ponow.addEventListener('click', () => {
  wczytaj();
});

wczytaj(); // start
