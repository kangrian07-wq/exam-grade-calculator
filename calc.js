// Exam grade calculator logic — shared by index.html and the Node tests.
(function (root) {
  function grade(correct, total, kkm) {
    if (!total || total <= 0) return null;
    const score = Math.round((correct / total) * 10000) / 100;
    return { score, passed: score >= kkm };
  }

  // Parse pasted lines: "Name, correct" or "Name correct" per line.
  function parseClass(text) {
    return text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
      .map((line) => {
        const m = line.match(/^(.*?)[,\t ]+(\d+(?:[.,]\d+)?)\s*$/);
        return m ? { name: m[1].trim(), correct: Number(m[2].replace(",", ".")) }
                 : null;
      }).filter(Boolean);
  }

  function summarise(rows, total, kkm) {
    const graded = rows.map((r) => ({ ...r, ...grade(r.correct, total, kkm) }));
    const scores = graded.map((r) => r.score);
    const passed = graded.filter((r) => r.passed).length;
    return {
      graded,
      count: graded.length,
      average: scores.length
        ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100) / 100
        : 0,
      highest: scores.length ? Math.max(...scores) : 0,
      lowest: scores.length ? Math.min(...scores) : 0,
      passed,
      failed: graded.length - passed,
    };
  }

  function toCsv(graded) {
    const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
    return ["name,correct,score,passed",
      ...graded.map((r) => [esc(r.name), r.correct, r.score, r.passed].join(",")),
    ].join("\n");
  }

  const api = { grade, parseClass, summarise, toCsv };
  if (typeof module !== "undefined") module.exports = api;
  root.ExamGrade = api;
})(typeof window !== "undefined" ? window : globalThis);
