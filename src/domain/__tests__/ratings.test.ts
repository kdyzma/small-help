import { averageRating, isValidRating, ratingPermissions } from "../ratings";

describe("oceny", () => {
  it.each([
    [0, false],
    [1, true],
    [5, true],
    [6, false],
    [3.5, false],
  ])("ocena %p → %p", (v, ok) => {
    expect(isValidRating(v)).toBe(ok);
  });

  it("po zakończeniu obie strony oceniają się wzajemnie", () => {
    expect(ratingPermissions("zakonczone")).toHaveLength(2);
  });

  it.each([
    [[], null],
    [[5], 5],
    [[3, 4], 3.5],
  ])("średnia z %p → %p", (ratings, avg) => {
    expect(averageRating(ratings)).toBe(avg);
  });
});
