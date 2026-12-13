import { createEntityAdapter } from "@reduxjs/toolkit";
import { replay } from "./protocol.mjs";

const adapter = createEntityAdapter();
let value = adapter.getInitialState();
const keepStaleEntry = process.argv.includes("--keep-stale-entry");

await replay((event) => {
  switch (event.op) {
    case "add":
      value = adapter.addOne(value, { id: event.id });
      break;
    case "remove": {
      const previous = value;
      value = adapter.removeOne(value, event.id);
      // Negative control: simulate a reducer that removes the ID only.
      if (keepStaleEntry) value = { ...value, entities: previous.entities };
      break;
    }
    default:
      throw new Error("Unknown entity operation");
  }
  return { ids: value.ids, entityKeys: Object.keys(value.entities) };
});
