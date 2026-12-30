Imię i nazwisko: Laura Cichoń
Oddane ćwiczenia: 1

Dlaczego kliknięcie zmienia tylko stan i woła render()?

Gdybym po kliknięciu od razu wpisywała liczbę do "wartosc", w tym samym miejscu
musiałabym pamiętać jeszcze o dwóch rzeczach zależnych od tej liczby: szarym kolorze przycisku, gdy jest nieaktywny
i klasie "max" przy 50. To samo trzeba by powtórzyć
w obsłudze "+", "−" i "zeruj", czyli w trzech miejscach, i łatwo byłoby gdzieś o czymś
zapomnieć, przez co strona rozjechałaby się z danymi. Dlatego kliknięcie zmienia
tylko "stan.licznik", a całą stronę przerysowuje jedna funkcja "render()", która zawsze
ustawia liczbę, "disabled" i klasę "max" na podstawie aktualnego stanu.
