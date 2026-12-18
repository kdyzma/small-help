import { isListingExpired, listingExpiresAt, shouldAutoConfirm } from "../expiry";
import { DAY } from "../time";

describe("wygasanie z fake timers", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-12-17T10:00:00Z"));
  });
  afterEach(() => jest.useRealTimers());

  it("ogłoszenie z czasem dowolnym znika po 7 dniach", () => {
    const listing = {
      status: "opublikowane" as const,
      deadlineType: "dowolny" as const,
      publishedAt: Date.now(),
    };
    jest.advanceTimersByTime(7 * DAY - 1);
    expect(isListingExpired(listing)).toBe(false);
    jest.advanceTimersByTime(1);
    expect(isListingExpired(listing)).toBe(true);
  });

  it("auto-potwierdzenie po 3 dniach od zgłoszenia wykonania", () => {
    const reportedAt = Date.now();
    jest.advanceTimersByTime(3 * DAY);
    expect(shouldAutoConfirm(reportedAt)).toBe(true);
  });
});

describe("ogłoszenia z konkretnym terminem", () => {
  const deadline = Date.UTC(2026, 11, 20, 15, 0);

  it("wygasa dokładnie w chwili terminu", () => {
    const listing = {
      status: "opublikowane" as const,
      deadlineType: "okno_odbioru" as const,
      publishedAt: 0,
      deadline,
    };
    expect(isListingExpired(listing, deadline - 1)).toBe(false);
    expect(isListingExpired(listing, deadline)).toBe(true);
  });

  it("bez podanego terminu rzuca błąd", () => {
    const listing = {
      status: "opublikowane" as const,
      deadlineType: "termin_koncowy" as const,
      publishedAt: 0,
    };
    expect(() => listingExpiresAt(listing)).toThrow("Brak terminu");
  });
});
