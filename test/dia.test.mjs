import assert from "node:assert/strict";
import test from "node:test";
import { createDiaClient, parseDiaTabs } from "../src/page/dia.ts";
import { defaultSettings } from "../src/settings.ts";

const snapshot = [
  "zen",
  ["one", "zen", "two"],
  ["", "Zen Tab", "Pinned"],
  ["https://example.com", "chrome-extension://test/index.html", "https://example.com"],
  [false, false, true],
];

test("Dia is opt-in and keeps distinct tab IDs even for identical URLs", () => {
  assert.equal(defaultSettings.enableDia, false);
  assert.deepEqual(parseDiaTabs(snapshot), [
    { dia: true, id: "one", title: "https://example.com", url: "https://example.com", pinned: false },
    { dia: true, id: "two", title: "Pinned", url: "https://example.com", pinned: true },
  ]);
});

test("rejects a missing helper or inconsistent tab snapshot", () => {
  assert.throws(() => parseDiaTabs(null));
  assert.throws(() => parseDiaTabs(["other", ...snapshot.slice(1)]));
  assert.throws(() => parseDiaTabs([...snapshot.slice(0, 4), []]));
});

test("an unloaded tab without a URL remains selectable by ID", () => {
  const [tab] = parseDiaTabs([
    "zen", ["zen", "empty"], ["Zen Tab", null], [null, null], [false, false],
  ]);
  assert.equal(tab.id, "empty");
  assert.equal(tab.title, "New Tab");
});
