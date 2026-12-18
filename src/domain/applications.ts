export const TRUST_THRESHOLD = 3;

export type TakeMode = "natychmiast" | "wymaga_akceptacji";

/** Średnia ≥ 3: „Biorę” przypisuje od razu. Średnia < 3 albo brak ocen: decyduje zlecający. */
export function takeMode(averageRating: number | null): TakeMode {
  return averageRating !== null && averageRating >= TRUST_THRESHOLD
    ? "natychmiast"
    : "wymaga_akceptacji";
}

export type ApplicationStatus =
  | "oczekuje"
  | "zaakceptowane"
  | "odrzucone"
  | "wycofane";
export type Application = {
  taskId: string;
  helperId: string;
  status: ApplicationStatus;
};

export function canApply(
  task: { id: string; creatorId: string; status: string },
  userId: string,
  existing: Application[],
): boolean {
  if (task.status !== "opublikowane") return false;
  if (task.creatorId === userId) return false;
  return !existing.some((a) => a.taskId === task.id && a.helperId === userId);
}

/** Po przypisaniu zadania wszystkie oczekujące zgłoszenia do niego zostają odrzucone. */
export function rejectPending(
  applications: Application[],
  taskId: string,
): Application[] {
  return applications.map((a) =>
    a.taskId === taskId && a.status === "oczekuje"
      ? { ...a, status: "odrzucone" }
      : a,
  );
}
