import type { DocumentHead } from "@qwik.dev/router";
import { component$, useAsync$ } from "@qwik.dev/core";

export default component$(() => {
  const color = useAsync$<string>(
    () => new Promise((resolve) => setTimeout(() => resolve("red"), 1000)),
  );
  // Logging the color's value causes the component to be rendered in red
  // console.log(color.value);
  return <div style={{ color: color.value }}>I should be red</div>;
});

export const head: DocumentHead = {
  title: "Welcome to Qwik",
  meta: [
    {
      name: "description",
      content: "Qwik site description",
    },
  ],
};
