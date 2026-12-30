export async function pobierzDane(adres) {
  const odpowiedz = await fetch(adres);
  if (!odpowiedz.ok) {
    throw new Error('Nie udało się wczytać danych.');
  }
  return await odpowiedz.json();
}
