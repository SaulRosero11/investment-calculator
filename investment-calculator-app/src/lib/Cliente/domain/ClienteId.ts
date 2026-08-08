import { randomUUID } from "crypto";

export class ClienteId {
  readonly value: string;

  constructor(value: string) {
    this.value = value;
  }

  static random(): ClienteId {
    return new ClienteId(randomUUID());
  }
}
