import { createInterface } from "node:readline";

export async function replay(step) {
  const lines = createInterface({ input: process.stdin, crlfDelay: Infinity });
  for await (const line of lines) {
    const { protocol, id, event } = JSON.parse(line);
    if (protocol !== 1 || !Number.isSafeInteger(id)) {
      throw new Error("Expected protocol 1 and an integer id");
    }
    const state = step(event);
    console.log(JSON.stringify({ protocol, id, state }));
  }
}
