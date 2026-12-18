export type TaskDraft = { title: string; description: string };

export interface TaskRepository {
  saveTask(id: string, draft: TaskDraft): Promise<void>;
}

/**
 * Publikuje zadanie pod identyfikatorem nadanym raz, przy otwarciu formularza.
 * Kolejne kliknięcia z tym samym requestId zapisują ten sam dokument,
 * więc nie powstaje duplikat. Równoległe kliknięcia czekają na ten sam zapis.
 */
export function createPublisher(repo: TaskRepository) {
  const inFlight = new Map<string, Promise<void>>();
  return function publish(requestId: string, draft: TaskDraft): Promise<void> {
    const pending = inFlight.get(requestId);
    if (pending) return pending;
    const p = repo.saveTask(requestId, draft);
    inFlight.set(requestId, p);
    return p;
  };
}
