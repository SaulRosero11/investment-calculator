import { randomUUID } from "crypto";

export class PolizaId {
  readonly value: string;
  constructor(value: string) {
    this.value = value;
  }
  static random(): PolizaId {
    return new PolizaId(randomUUID());
  }
}
