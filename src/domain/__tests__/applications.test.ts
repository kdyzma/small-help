import {
    Application,
    canApply,
    rejectPending,
    takeMode,
} from "../applications";

describe("„Biorę”: tryb przyjęcia zależny od średniej", () => {
  it.each([
    [5, "natychmiast"],
    [3, "natychmiast"],
    [2.99, "wymaga_akceptacji"],
    [1, "wymaga_akceptacji"],
    [null, "wymaga_akceptacji"],
  ])("średnia %p → %s", (avg, mode) => {
    expect(takeMode(avg)).toBe(mode);
  });
});

describe("zgłoszenia", () => {
  const task = { id: "t1", creatorId: "anna", status: "opublikowane" };
  it("nie do własnego zadania", () =>
    expect(canApply(task, "anna", [])).toBe(false));
  it("nie dwa razy", () =>
    expect(
      canApply(task, "ola", [
        { taskId: "t1", helperId: "ola", status: "oczekuje" },
      ]),
    ).toBe(false));
  it("nie do zadania już przyjętego", () =>
    expect(canApply({ ...task, status: "w_trakcie" }, "ola", [])).toBe(false));
  it("pierwsze zgłoszenie przechodzi", () =>
    expect(canApply(task, "ola", [])).toBe(true));

  it("przypisanie zadania odrzuca oczekujące zgłoszenia tylko do tego zadania", () => {
    const apps: Application[] = [
      { taskId: "t1", helperId: "ola", status: "oczekuje" },
      { taskId: "t1", helperId: "ewa", status: "wycofane" },
      { taskId: "t2", helperId: "ola", status: "oczekuje" },
    ];
    expect(rejectPending(apps, "t1")).toEqual([
      expect.objectContaining({
        helperId: "ola",
        taskId: "t1",
        status: "odrzucone",
      }),
      expect.objectContaining({ helperId: "ewa", status: "wycofane" }),
      expect.objectContaining({ taskId: "t2", status: "oczekuje" }),
    ]);
  });
});
