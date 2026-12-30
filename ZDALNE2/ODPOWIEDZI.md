Imię i nazwisko: Laura Cichoń
Oddane ćwiczenia: 1

Serwer uruchamiam przez GitHub Pages. Po commicie otwieram stronę pod
adresem https://lcichon.github.io/techniki-www/ZDALNE2/cw1/.

Po rozbiciu wpisz w konsoli stan. Co się dzieje i dlaczego? Dlaczego widok.js sam 
importuje stan, zamiast skorzystać z importu w main.js?

W konsoli "stan" daje błąd (ReferenceError), bo kod jest teraz w modułach, a
zmienne modułu są prywatne dla swojego pliku- nie trafiają do wspólnej,
globalnej przestrzeni, którą widzi konsola. W zajęciach 07 był jeden zwykły
skrypt, gdzie zmienne były globalne, więc dało się je zobaczyć.
Widok.js sam importuje stan, bo import działa osobno w każdym pliku: każdy plik
importuje to, czego sam używa.
