import assert from "node:assert/strict";
import test from "node:test";
import { translations } from "../src/lib/translations.ts";

function messages(group, prefix = "") {
  return Object.entries(group).flatMap(([key, value]) => {
    const path = prefix ? prefix + "." + key : key;
    return value && typeof value === "object"
      ? messages(value, path)
      : [[path, value]];
  });
}

const en = new Map(messages(translations.en));
const bn = new Map(messages(translations.bn));

test("English and Bangla have the same message keys", () => {
  assert.ok(en.size > 0);
  for (const key of en.keys()) assert.ok(bn.has(key), "Missing bn." + key);
  for (const key of bn.keys()) assert.ok(en.has(key), "Missing en." + key);
});

for (const [locale, entries] of Object.entries({ en, bn })) {
  test(locale + " messages contain visible text", () => {
    for (const [key, value] of entries) {
      assert.equal(typeof value, "string", locale + "." + key);
      assert.ok(value.trim(), "Empty " + locale + "." + key);
    }
  });
}
