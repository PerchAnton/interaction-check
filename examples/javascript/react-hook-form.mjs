import { createFormControl } from "react-hook-form";
import { replay } from "./protocol.mjs";

const form = createFormControl({ defaultValues: { title: "Original" } });
form.register("title");
const unsubscribe = form.subscribe({
  formState: { values: true, dirtyFields: true, touchedFields: true },
  callback: () => {},
});

try {
  await replay((event) => {
    switch (event.op) {
      case "read":
        break;
      case "edit":
        form.setValue("title", event.title, { shouldDirty: true, shouldTouch: true });
        break;
      case "load":
        form.reset({ title: event.title });
        break;
      case "reset":
        form.reset();
        break;
      default:
        throw new Error("Unknown form operation");
    }
    const field = form.getFieldState("title");
    return { title: form.getValues("title"), dirty: field.isDirty, touched: field.isTouched };
  });
} finally {
  unsubscribe();
}
