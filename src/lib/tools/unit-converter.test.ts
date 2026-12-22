import { test } from "node:test";
import assert from "node:assert/strict";
import { convertEngineeringUnit, convertUnit, ENGINEERING_CATEGORIES, formatUnit, landArea, LAND_UNITS } from "./unit-converter";

const land = (id: string) => LAND_UNITS.find((u) => u.id === id)!;
function near(actual: number, expected: number) { assert.ok(Math.abs(actual - expected) < Math.max(1, Math.abs(expected)) * 1e-10, `${actual} != ${expected}`); }
test("Nepali hill land units: 1 Ropani = 16 Aana = 64 Paisa = 256 Daam = 5476 ft²", () => {
  for (const [id, expected] of [["aana", 16], ["paisa", 64], ["daam", 256], ["ft2", 5476]] as const) near(convertUnit(1, land("ropani"), land(id)), expected);
});
test("Nepali Terai land units: 1 Bigha = 20 Kattha = 400 Dhur = 72900 ft²", () => {
  for (const [id, expected] of [["kattha", 20], ["dhur", 400], ["ft2", 72900]] as const) near(convertUnit(1, land("bigha"), land(id)), expected);
});
test("Mixed land fields add together and convert to metric units", () => {
  near(landArea([0, 4, 2, 0], ["ropani", "aana", "paisa", "daam"]) / land("ft2").factor, 1540.125);
  near(landArea([1, 2, 3], ["bigha", "kattha", "dhur"]) / land("ft2").factor, 80736.75);
  near(convertUnit(1, land("ropani"), land("m2")), 508.73704704);
  near(convertUnit(1, land("acre"), land("ft2")), 43560);
  near(convertUnit(1, land("hectare"), land("m2")), 10000);
});
const examples: [string, string, string, number, number][] = [
  ["length", "m", "ft", 1, 1 / .3048], ["area", "m2", "ft2", 1, 1 / .09290304],
  ["volume", "m3", "l", 1, 1000], ["mass", "kg", "lb", 1, 1 / .45359237],
  ["force", "kgf", "n", 1, 9.80665], ["pressure", "mpa", "kpa", 1, 1000],
  ["temperature", "c", "f", 0, 32], ["temperature", "f", "c", 212, 100],
  ["temperature", "c", "k", -273.15, 0], ["speed", "kmh", "ms", 36, 10],
  ["energy", "kwh", "j", 1, 3600000], ["power", "kw", "w", 1, 1000],
];
for (const [categoryId, fromId, toId, input, expected] of examples) test(`${categoryId}: ${input} ${fromId} converts to ${expected} ${toId}`, () => {
  const category = ENGINEERING_CATEGORIES.find((c) => c.id === categoryId)!;
  const from = category.units.find((u) => u.id === fromId)!; const to = category.units.find((u) => u.id === toId)!;
  near(convertEngineeringUnit(input, from, to, categoryId), expected);
  near(convertEngineeringUnit(expected, to, from, categoryId), input);
});
test("Invalid land values and non-finite engineering values are rejected", () => {
  for (const value of [-1, NaN, Infinity]) assert.throws(() => landArea([value], ["ropani"]));
  assert.throws(() => landArea([1], ["missing"]));
  for (const value of [NaN, Infinity]) assert.throws(() => convertUnit(value, land("m2"), land("ft2")));
});
test("Temperature cannot be below absolute zero", () => {
  const units = ENGINEERING_CATEGORIES.find((c) => c.id === "temperature")!.units;
  for (const [id, value] of [["c", -274], ["f", -460], ["k", -1]] as const) assert.throws(() => convertEngineeringUnit(value, units.find((u) => u.id === id)!, units[0], "temperature"));
});
test("Small engineering measurements retain precision rather than becoming zero", () => {
  assert.equal(convertUnit(1e-14, land("m2"), land("m2")), 1e-14);
  assert.equal(formatUnit(1e-14), "1.000000e-14");
});