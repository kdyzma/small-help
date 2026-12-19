import { nextStatus } from "../transitions";

describe("przejścia statusów", () => {
  it.each([
    ["opublikowane", "przyjmij_zadanie", "pomocnik", "w_trakcie"],
    ["opublikowane", "akceptuj_kandydata", "zlecajacy", "w_trakcie"],
    ["w_trakcie", "zglos_wykonanie", "pomocnik", "zgloszone_wykonanie"],
    ["zgloszone_wykonanie", "potwierdz_wykonanie", "zlecajacy", "zakonczone"],
    ["zgloszone_wykonanie", "zwroc_do_realizacji", "zlecajacy", "w_trakcie"],
    ["zgloszone_wykonanie", "auto_potwierdz", "system", "zakonczone"],
    ["opublikowane", "wygas_ogloszenie", "system", "nieaktywne"],
  ] as const)("%s + %s (%s) → %s", (from, action, by, to) => {
    expect(nextStatus(from, action, by)).toBe(to);
  });

  it.each([
    ["opublikowane", "zglos_wykonanie", "pomocnik"],
    ["w_trakcie", "przyjmij_zadanie", "pomocnik"],
    ["opublikowane", "akceptuj_kandydata", "pomocnik"],
    ["zakonczone", "zwroc_do_realizacji", "zlecajacy"],
    ["w_trakcie", "zglos_wykonanie", "zlecajacy"],
  ] as const)("odrzuca: %s + %s (%s)", (from, action, by) => {
    expect(() => nextStatus(from, action, by)).toThrow(
      /Niedozwolone przejście/,
    );
  });
});
