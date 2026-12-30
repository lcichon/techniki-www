const KROK = 5;
const MAX = KROK * 10; // 50

const stan = { licznik: 0 };

const wartosc = document.querySelector('#wartosc');
const info    = document.querySelector('#info');
const plus    = document.querySelector('#plus');
const minus   = document.querySelector('#minus');
const zeruj   = document.querySelector('#zeruj');

function render() {
  wartosc.textContent = stan.licznik;
  info.textContent = `Krok ${KROK}, maksimum ${MAX}`;

  plus.disabled  = stan.licznik === MAX;
  minus.disabled = stan.licznik === 0;

  wartosc.classList.toggle('max', stan.licznik === MAX);
}

plus.addEventListener('click', () => {
  stan.licznik = Math.min(MAX, stan.licznik + KROK);
  render();
});

minus.addEventListener('click', () => {
  stan.licznik = Math.max(0, stan.licznik - KROK);
  render();
});

zeruj.addEventListener('click', () => {
  stan.licznik = 0;
  render();
});

render();
