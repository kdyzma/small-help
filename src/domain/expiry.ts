import { AUTO_CONFIRM_AFTER, OPEN_LISTING_LIFETIME } from "./time";
import { DeadlineType, TaskStatus } from "./types";

export type Listing = {
  status: TaskStatus;
  deadlineType: DeadlineType;
  publishedAt: number;
  deadline?: number; // wymagany dla okna odbioru i terminu końcowego
};

export function listingExpiresAt(l: Listing): number {
  if (l.deadlineType === "dowolny")
    return l.publishedAt + OPEN_LISTING_LIFETIME;
  if (l.deadline === undefined) throw new Error("Brak terminu");
  return l.deadline;
}

export function isListingExpired(
  l: Listing,
  now: number = Date.now(),
): boolean {
  return l.status === "opublikowane" && now >= listingExpiresAt(l);
}

export function shouldAutoConfirm(
  reportedDoneAt: number,
  now: number = Date.now(),
): boolean {
  return now >= reportedDoneAt + AUTO_CONFIRM_AFTER;
}
