import { createStore } from "zustand/vanilla";
import { subscribeWithSelector } from "zustand/middleware";
import { replay } from "./protocol.mjs";

const store = createStore(subscribeWithSelector(() => ({ title: "A" })));
const subscriptions = [];
let unsubscribe;
try {
  await replay((event) => {
    switch (event.op) {
      case "subscribe": {
        if (unsubscribe) throw new Error("Already subscribed");
        const calls = [];
        subscriptions.push(calls);
        unsubscribe = store.subscribe(
          (state) => state.title,
          (current, previous) => calls.push([previous, current]),
          { fireImmediately: event.fireImmediately === true },
        );
        break;
      }
      case "unsubscribe":
        unsubscribe();
        unsubscribe = undefined;
        break;
      case "set":
        store.setState({ title: event.title });
        break;
      default:
        throw new Error("Unknown subscription operation");
    }
    return { title: store.getState().title, subscriptions };
  });
} finally {
  unsubscribe?.();
}
