import assert from "node:assert/strict";
import test from "node:test";
import { slotSection } from "../src/ui/bits.js";

const items = [
  { id: "open-1", title: "Stretch", done: false, time: "", why: "Wake up" },
  { id: "done-1", title: "Read ten pages", done: true, time: "08:00", why: "" },
];

function morning(collapsingId) {
  return slotSection({
    slot: "morning",
    items,
    nowSlot: "morning",
    date: "2026-12-10",
    collapsingId,
    canToggle: true,
    movable: true,
  });
}

test("a quest that was just checked stays in the list until it finishes leaving", () => {
  const html = morning("done-1");
  assert.match(html, /Read ten pages/);
  assert.match(html, /data-row-id="done-1"/);
  assert.match(html, /is-arriving/);
  assert.match(html, /Done \(1\)/);
  assert.doesNotMatch(html, /done-list/);
  const questAt = html.indexOf("Read ten pages");
  const addAt = html.indexOf("Add a quest");
  const doneAt = html.indexOf("Done (1)");
  assert.ok(questAt < doneAt && doneAt < addAt);
});

test("a finished quest is hidden in the done drawer once the exit is over", () => {
  const html = morning(null);
  assert.doesNotMatch(html, /Read ten pages/);
  assert.match(html, /Done \(1\)/);
  assert.match(html, /Stretch/);
});
