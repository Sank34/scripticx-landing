import assert from "node:assert/strict";
import { test } from "node:test";

const home = "https://www.scripticx.org/ro";

test("a reload resumes only an interrupted internal push, once", async t => {
  const storage = new Map();
  const visits = [];
  let documentId = 0;
  let navigationType = "navigate";
  t.mock.method(performance, "getEntriesByType", () => [{ type: navigationType }]);

  // Each document gets fresh listeners and module state, but shares the tab.
  async function load(type = "reload") {
    navigationType = type;
    globalThis.window = new EventTarget();
    globalThis.document = { readyState: "complete" };
    globalThis.location = Object.assign(new URL(home), { assign: href => visits.push(href) });
    const hooks = await import(`../instrumentation-client.ts?document=${++documentId}`);
    return hooks.onRouterTransitionStart;
  }

  Object.defineProperty(globalThis, "sessionStorage", {
    configurable: true,
    value: {
      getItem: key => storage.get(key),
      setItem: (key, value) => storage.set(key, value),
      removeItem: key => storage.delete(key),
    },
  });
  const leave = () => window.dispatchEvent(new Event("pagehide"));
  const push = await load("navigate");
  push("/ro/events", "push");
  push("/ro/education?source=nav#playground", "push");
  leave();
  await load();
  await load();
  assert.deepEqual(visits, [home + "/education?source=nav#playground"]);

  const completed = await load();
  completed("/ro/careers", "push");
  location.href = home + "/careers";
  leave();
  assert.equal(storage.size, 0);

  for (const [href, type] of [
    ["https://example.com/other", "push"], ["#team", "push"],
    ["/ro/about", "traverse"], ["/ro/about", "replace"],
  ]) {
    const start = await load();
    start(href, type);
    leave();
    assert.equal(storage.size, 0);
  }

  const other = await load();
  other("/ro/blog", "push");
  leave();
  await load("back_forward");
  await load();
  assert.equal(visits.length, 1);
});
