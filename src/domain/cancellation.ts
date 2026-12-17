import { CANCELLATION_WINDOW } from "./time";
import { Role, TaskStatus } from "./types";

export type CancellationRequest = {
  requestedBy: Role;
  createdAt: number;
  expiresAt: number;
  confirmedByOtherSide: boolean;
};

export function canRequestCancellation(status: TaskStatus): boolean {
  return status === "przyjete" || status === "w_trakcie";
}

export function requestCancellation(
  status: TaskStatus,
  by: Role,
  now: number,
): CancellationRequest {
  if (!canRequestCancellation(status)) {
    throw new Error(`Prośba o anulowanie niemożliwa w statusie ${status}`);
  }
  return {
    requestedBy: by,
    createdAt: now,
    expiresAt: now + CANCELLATION_WINDOW,
    confirmedByOtherSide: false,
  };
}

export function confirmCancellation(
  req: CancellationRequest,
  by: Role,
): CancellationRequest {
  if (by === req.requestedBy) {
    throw new Error("Prośbę zatwierdza druga strona");
  }
  return { ...req, confirmedByOtherSide: true };
}

/** Czy anulowanie ma już skutek: zatwierdzone albo minęły 24 h. */
export function isCancellationEffective(
  req: CancellationRequest,
  now: number,
): boolean {
  return req.confirmedByOtherSide || now >= req.expiresAt;
}
