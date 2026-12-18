const test = require("node:test");
const assert = require("node:assert");
const { grade, parseClass, summarise, toCsv } = require("./calc.js");

test("grade and KKM pass mark", () => {
  assert.deepStrictEqual(grade(17, 20, 75), { score: 85, passed: true });
  assert.deepStrictEqual(grade(14, 20, 75), { score: 70, passed: false });
  assert.strictEqual(grade(5, 0, 75), null);
});

test("parse pasted class list and summarise", () => {
  const rows = parseClass("Ani, 18\nBudi 12\nCitra\t20\nbaris rusak");
  assert.strictEqual(rows.length, 3);
  const s = summarise(rows, 20, 75);
  assert.strictEqual(s.passed, 2);
  assert.strictEqual(s.highest, 100);
  assert.strictEqual(s.lowest, 60);
  assert.match(toCsv(s.graded), /"Ani",18,90,true/);
});
