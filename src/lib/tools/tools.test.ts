import { test } from "node:test";
import assert from "node:assert/strict";
import { convertDate } from "./date-converter";
import { romanToNepali } from "./transliterate";

test("B.S. new year 2083 converts to 14 April 2026 A.D.", () => {
  assert.deepEqual(convertDate({ year: 2083, month: 1, day: 1 }, "bs-ad"), { year: 2026, month: 4, day: 14 });
});
test("A.D. converts back to the same B.S. date", () => {
  assert.deepEqual(convertDate({ year: 2026, month: 4, day: 14 }, "ad-bs"), { year: 2083, month: 1, day: 1 });
});
test("invalid dates and dates outside the calendar are rejected, not normalized", () => {
  for (const date of [{ year: 2083, month: 1, day: 32 }, { year: 1999, month: 1, day: 1 }, { year: 2083, month: 13, day: 1 }]) {
    assert.throws(() => convertDate(date, "bs-ad"));
  }
  assert.throws(() => convertDate({ year: 2026, month: 2, day: 30 }, "ad-bs"));
});
test("Romanized Nepali converts into Unicode words and sentences", () => {
  assert.equal(romanToNepali("namaste"), "नमस्ते");
  assert.equal(romanToNepali("mero naam suman ho."), "मेरो नाम सुमन हो।");
  assert.equal(romanToNepali("suman khaDkaa"), "सुमन खड्का");
});
test("text conversion preserves Unicode, line breaks, and punctuation", () => {
  assert.equal(romanToNepali("namaste!\nनेपाल 123"), "नमस्ते!\nनेपाल १२३");
  assert.equal(romanToNepali(""), "");
});