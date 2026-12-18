import { Role, TaskStatus } from './types';
import { CancellationRequest } from './cancellation';

export type RatingPermission = { author: Role; target: Role };

const other = (r: Role): Role => (r === 'zlecajacy' ? 'pomocnik' : 'zlecajacy');

export function ratingPermissions(
  status: TaskStatus,
  cancellation?: CancellationRequest,
): RatingPermission[] {
  if (status === 'zakonczone') {
    return [
      { author: 'zlecajacy', target: 'pomocnik' }, //zlecający ocenia pomocnika 
      { author: 'pomocnik', target: 'zlecajacy' }, //pomocnik ocenia zlecającego
    ];
  }
  if (status === 'anulowane' && cancellation && !cancellation.confirmedByOtherSide) {
    // anulowanie automatyczne po 24 h: ocenia strona, która nie anulowała
    return [{ author: other(cancellation.requestedBy), target: cancellation.requestedBy }];
  }
  // anulowanie za zgodą obu stron albo przed przyjęciem: brak ocen
  return [];
}

export function isValidRating(value: number): boolean {
  return Number.isInteger(value) && value >= 1 && value <= 5;
}
/** Średnia ocen albo null, gdy użytkownik nie ma jeszcze żadnej oceny. */
export function averageRating(ratings: number[]): number | null {
  if (ratings.length === 0) return null;
  return ratings.reduce((sum, r) => sum + r, 0) / ratings.length;
}