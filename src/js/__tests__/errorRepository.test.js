import { ErrorRepository } from "../errorRepository";

describe("Класс ErrorRepository", () => {
  let errorRepo;

  beforeEach(() => {
    errorRepo = new ErrorRepository();
  });

  describe("Метод translate", () => {
    it("должен возвращать описание для известного кода ошибки", () => {
      expect(errorRepo.translate(404)).toBe("Not Found");
      expect(errorRepo.translate(500)).toBe("Internal Server Error");
      expect(errorRepo.translate(403)).toBe("Forbidden");
    });

    it('должен возвращать "Unknown error" для неизвестного кода ошибки', () => {
      expect(errorRepo.translate(200)).toBe("Unknown error");
      expect(errorRepo.translate(999)).toBe("Unknown error");

      expect(typeof errorRepo.translate(999)).toBe("string");
    });
  });
});
