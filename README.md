# Small Help, Big Matter

Aplikacja mobilna, w której seniorzy i osoby w potrzebie publikują drobne zadania (np. odebranie paczki i zaniesienie jej do paczkomatu) i znajdują osoby gotowe pomóc. Projekt edukacyjny, MVP bez płatności.

![Testy](https://github.com/kdyzma/small-help/actions/workflows/tests.yml/badge.svg)

## Status projektu

Gotowy jest moduł reguł biznesowych z kompletem testów jednostkowych (44 testy, 100% pokrycia kodu). Ekrany aplikacji i połączenie z Firebase powstaną w kolejnych etapach.

## Stack

| Obszar                | Technologia                                                              |
| --------------------- | ------------------------------------------------------------------------ |
| Aplikacja mobilna     | React Native + Expo, TypeScript, Expo Router                             |
| Backend (planowany)   | Firebase: Authentication (Google), Firestore, Security Rules, plan Spark |
| Testy jednostkowe     | Jest (preset `jest-expo`)                                                |
| Testy E2E (planowane) | Playwright na wersji web                                                 |
| CI                    | GitHub Actions                                                           |

Platformy: Android jako produkt; wersja web wyłącznie jako środowisko testów Playwright; iOS przewidziany po MVP (kod przygotowany dzięki Expo).

## Jak uruchomić testy

Wymagania: Node.js (wersja LTS) i npm.

```bash
npm install
npm test            # tryb obserwowania, wyjście klawiszem q
npm run test:ci     # jednorazowo, z raportem pokrycia
```

Raport pokrycia w HTML: `coverage/lcov-report/index.html`.

## Co jest przetestowane

Reguły biznesowe znajdują się w `src/domain/` i nie zależą od interfejsu ani bazy danych.

| Plik              | Reguła                                                                                                                                                                                                   |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `transitions.ts`  | Dozwolone przejścia statusów zadania: Opublikowane → Przyjęte → W trakcie → Zgłoszone jako wykonane → Zakończone; do tego Anulowane i Nieaktywne. Każde inne przejście kończy się błędem.                |
| `applications.ts` | „Biorę” - akceptacja zadania: pomocnik ze średnią ocen ≥ 3 dostaje zadanie od razu; ze średnią < 3 lub bez ocen czeka na akceptację zlecającego. Nie można zgłosić się do własnego zadania ani dwa razy. |
| `cancellation.ts` | Po przyjęciu zadania każda strona może poprosić o anulowanie; druga strona zatwierdza albo po 24 h anulowanie wykonuje się automatycznie.                                                                |
| `ratings.ts`      | Po zakończeniu obie strony oceniają się wzajemnie (1–5). Po anulowaniu za zgodą nikt nie ocenia; po anulowaniu automatycznym ocenia strona, która nie anulowała.                                         |
| `expiry.ts`       | Ogłoszenie z czasem dowolnym wygasa po 7 dniach, z terminem w chwili terminu. Brak reakcji zlecającego przez 3 dni po zgłoszeniu wykonania oznacza automatyczne potwierdzenie.                           |
| `publish.ts`      | Wielokrotne kliknięcie „Opublikuj” tworzy dokładnie jedno zadanie.                                                                                                                                       |

Testy (`src/domain/__tests__/`) pokazują m.in.: matchery, testowanie granic, testy parametryzowane `it.each`, TDD, matchery asymetryczne, funkcje asynchroniczne, mocki (`jest.fn`), setup i teardown oraz sztuczny zegar (`jest.useFakeTimers`).

## Struktura projektu

| Folder                  | Zawartość                                 |
| ----------------------- | ----------------------------------------- |
| `src/app/`              | ekrany (Expo Router), na razie z szablonu |
| `src/domain/`           | reguły biznesowe w czystym TypeScript     |
| `src/domain/__tests__/` | testy jednostkowe Jest                    |
| `.github/workflows/`    | GitHub Actions: testy przy każdym pushu   |

## Praca z AI

Część kodu i testów powstała z pomocą asystenta AI (Claude). Każdy test był uruchamiany i sprawdzany: reguła była celowo psuta, aby potwierdzić, że test robi się czerwony.

## Licencja

Zobacz plik [LICENSE](LICENSE).
