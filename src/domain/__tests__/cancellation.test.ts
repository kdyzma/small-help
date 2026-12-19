import {
    confirmCancellation,
    isCancellationEffective,
    requestCancellation,
} from "../cancellation";
import { ratingPermissions } from "../ratings";
import { HOUR } from "../time";

const T0 = Date.UTC(2026, 11, 17, 10, 0);

describe("anulowanie po przyjęciu", () => {
  it("nie działa przed przyjęciem", () => {
    expect(() => requestCancellation("opublikowane", "pomocnik", T0)).toThrow();
  });

  it("nie działa po zgłoszeniu wykonania", () => {
    expect(() =>
      requestCancellation("zgloszone_wykonanie", "zlecajacy", T0),
    ).toThrow();
  });

  it("granica 24 h: sekundę przed nie działa, równo 24 h działa", () => {
    const req = requestCancellation("w_trakcie", "pomocnik", T0);
    expect(isCancellationEffective(req, T0 + 24 * HOUR - 1000)).toBe(false);
    expect(isCancellationEffective(req, T0 + 24 * HOUR)).toBe(true);
  });

  it("za zgodą obu stron: skutek od razu, brak ocen", () => {
    const req = confirmCancellation(
      requestCancellation("w_trakcie", "zlecajacy", T0),
      "pomocnik",
    );
    expect(isCancellationEffective(req, T0)).toBe(true);
    expect(ratingPermissions("anulowane", req)).toEqual([]);
  });

  it("automatycznie po 24 h: ocenia strona, która nie anulowała", () => {
    const req = requestCancellation("w_trakcie", "pomocnik", T0);
    expect(ratingPermissions("anulowane", req)).toEqual([
      expect.objectContaining({ author: "zlecajacy", target: "pomocnik" }),
    ]);
  });

  it("nie można zatwierdzić własnej prośby", () => {
    const req = requestCancellation("w_trakcie", "zlecajacy", T0);
    expect(() => confirmCancellation(req, "zlecajacy")).toThrow("druga strona");
  });

  it("automatycznie po 24 h, gdy anulował zlecający: ocenia pomocnik", () => {
    const req = requestCancellation("w_trakcie", "zlecajacy", T0);
    expect(ratingPermissions("anulowane", req)).toEqual([
      { author: "pomocnik", target: "zlecajacy" },
    ]);
  });
});
