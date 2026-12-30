// Checks the course itself: every lesson can play, every quiz has a right answer, every SQL solution runs on the practice data.
// Run: node --test datapath/tests/course.test.js   (Node 22.5+, no packages)
"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

// The course files are plain browser scripts. They only define data and functions while loading, so a stand-in page is enough.
const any = () => new Proxy(function () {}, { get: (_, k) => (k === Symbol.toPrimitive ? () => "" : k === Symbol.iterator ? function* () {} : any()), apply: () => any(), construct: () => any(), set: () => true });
const ctx = { console, URL, Intl, Math, Date, JSON, setTimeout, location: { href: "https://example.org/datapath/", hash: "" }, document: any(), localStorage: { getItem: () => null, setItem() {} }, matchMedia: () => ({ matches: false, addEventListener() {} }), navigator: { userAgent: "test" }, addEventListener() {} };
ctx.window = ctx; vm.createContext(ctx);
const FILES = [...read("index.html").matchAll(/<script src="(js\/[^"]+)"/g)].map((m) => m[1]).filter((f) => f !== "js/app.js");
vm.runInContext(FILES.map(read).join("\n;\n") + "\n;globalThis.OUT={MODULES:window.MODULES,ENG,SQL_CH,PY_CH,SHOP_TABLES,csvTable,DATASETS};", ctx, { filename: "course.js" });
const { MODULES, ENG, SQL_CH, PY_CH, SHOP_TABLES, csvTable } = ctx.OUT;

test("nine modules, numbered in order", () => assert.deepEqual([...MODULES].map((m) => m.id), [1, 2, 3, 4, 5, 6, 7, 8, 9]));

test("every lesson has text and an animation that the engine knows", () => {
  for (const m of MODULES) for (const t of m.topics) {
    const at = `module ${m.id}, "${t.t}"`;
    assert.ok(t.plain && t.theory, `${at}: text is missing`);
    assert.ok(t.remember?.length, `${at}: nothing to remember`);
    assert.ok(ENG[t.anim?.type], `${at}: unknown animation "${t.anim?.type}"`);
    assert.ok(t.anim.steps.length > 1, `${at}: needs at least two steps`);
    t.anim.steps.forEach((s, i) => assert.ok(s.say?.trim(), `${at}: step ${i + 1} has no narration`));
  }
});

test("every quiz question has one valid answer and a reason", () => {
  for (const m of MODULES) for (const q of m.quiz) {
    const at = `module ${m.id}, "${q.q.slice(0, 50)}"`;
    assert.ok(Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length, `${at}: the answer points outside the options`);
    assert.equal(new Set(q.o).size, q.o.length, `${at}: two options are the same`);
    assert.ok(q.why, `${at}: no explanation`);
  }
});

test("every daily exercise has tasks and a solution", () => {
  for (const m of MODULES) for (const e of m.ex) assert.ok(e.t && e.tasks.length && e.sol, `module ${m.id}, "${e.t}"`);
});

test("the README's numbers match the course", () => {
  const readme = read("README.md"), days = [...MODULES].reduce((n, m) => n + m.ex.length, 0);
  assert.match(readme, new RegExp(`\\*\\*${days} days of exercises\\*\\*`));
  for (const m of MODULES) assert.match(readme, new RegExp(`\\| ${m.id} \\| [^|]+ \\| ${m.topics.length} \\| ${m.ex.length} \\|`), `module ${m.id}`);
  assert.match(readme, new RegExp(`${SQL_CH.length} business challenges`));
  assert.match(readme, new RegExp(`${PY_CH.length} auto-checked challenges`));
});

test("every SQL solution runs on the practice database and returns rows", () => {
  const { DatabaseSync } = require("node:sqlite");
  const db = new DatabaseSync(":memory:");
  for (const name of SHOP_TABLES) {
    const { cols, rows } = csvTable(read(`data/shop/${name}.csv`));
    assert.ok(rows.length, `${name} is empty`);
    db.exec(`CREATE TABLE ${name} (${[...cols].join(", ")})`); db.exec("BEGIN");
    const put = db.prepare(`INSERT INTO ${name} VALUES (${[...cols].map(() => "?").join(",")})`);
    for (const r of rows) put.run(...r);
    db.exec("COMMIT");
  }
  assert.equal(new Set([...SQL_CH].map((c) => c.id)).size, SQL_CH.length, "two challenges share an id");
  for (const c of SQL_CH) {
    const rows = db.prepare(c.sol).all();
    assert.ok(rows.length, `${c.id} "${c.t}" returns nothing`);
    assert.ok(rows.some((r) => Object.values(r).some((v) => v !== null && v !== 0)), `${c.id} "${c.t}" returns only empty values`);
  }
});
