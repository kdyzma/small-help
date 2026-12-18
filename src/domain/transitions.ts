import { Action, Actor, TaskStatus } from "./types";

type Rule = { from: TaskStatus; action: Action; by: Actor; to: TaskStatus };

export const RULES: Rule[] = [
  {
    from: "opublikowane",
    action: "przyjmij_zadanie",
    by: "pomocnik",
    to: "przyjete",
  },
  {
    from: "opublikowane",
    action: "akceptuj_kandydata",
    by: "zlecajacy",
    to: "przyjete",
  },
  {
    from: "opublikowane",
    action: "anuluj_przed_przyjeciem",
    by: "zlecajacy",
    to: "anulowane",
  },
  {
    from: "opublikowane",
    action: "wygas_ogloszenie",
    by: "system",
    to: "nieaktywne",
  },
  { from: "przyjete", action: "rozpocznij", by: "pomocnik", to: "w_trakcie" },
  {
    from: "przyjete",
    action: "anuluj_po_przyjeciu",
    by: "system",
    to: "anulowane",
  },
  {
    from: "w_trakcie",
    action: "zglos_wykonanie",
    by: "pomocnik",
    to: "zgloszone_wykonanie",
  },
  {
    from: "w_trakcie",
    action: "anuluj_po_przyjeciu",
    by: "system",
    to: "anulowane",
  },
  {
    from: "zgloszone_wykonanie",
    action: "potwierdz_wykonanie",
    by: "zlecajacy",
    to: "zakonczone",
  },
  {
    from: "zgloszone_wykonanie",
    action: "zwroc_do_realizacji",
    by: "zlecajacy",
    to: "w_trakcie",
  },
  {
    from: "zgloszone_wykonanie",
    action: "auto_potwierdz",
    by: "system",
    to: "zakonczone",
  },
];

export function nextStatus(
  from: TaskStatus,
  action: Action,
  by: Actor,
): TaskStatus {
  const rule = RULES.find(
    (r) => r.from === from && r.action === action && r.by === by,
  );
  if (!rule) {
    throw new Error(`Niedozwolone przejście: ${from} --${action}--> (${by})`);
  }
  return rule.to;
}
