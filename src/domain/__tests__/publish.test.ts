import { createPublisher, TaskRepository } from "../publish";

describe("publikacja bez duplikatów", () => {
  let repo: TaskRepository;
  beforeEach(() => {
    repo = { saveTask: jest.fn().mockResolvedValue(undefined) };
  });

  it("trzy szybkie kliknięcia = jeden zapis", async () => {
    const publish = createPublisher(repo);
    const draft = {
      title: "Odbiór paczki",
      description: "Spod drzwi do paczkomatu",
    };
    await Promise.all([
      publish("req-1", draft),
      publish("req-1", draft),
      publish("req-1", draft),
    ]);
    expect(repo.saveTask).toHaveBeenCalledTimes(1);
    expect(repo.saveTask).toHaveBeenCalledWith(
      "req-1",
      expect.objectContaining({ title: "Odbiór paczki" }),
    );
  });
});
