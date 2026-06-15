export class ErrorRepository {
  constructor() {
    this.errors = new Map();

    this.errors.set(404, "Not Found");
    this.errors.set(500, "Internal Server Error");
    this.errors.set(403, "Forbidden");
  }

  translate(code) {
    return this.errors.has(code) ? this.errors.get(code) : "Unknown error";
  }
}
