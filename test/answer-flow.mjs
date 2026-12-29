// Answer-action regression checks, including a small DOM mock of the real
// draw/grade functions. Layout still needs a real-device visual check.
import fs from 'node:fs';
import vm from 'node:vm';

const app = fs.readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.error('FAIL:', msg); } };

ok(app.includes('id="action"'), 'one shared action element exists');
ok(!app.includes('id="nx"') && !app.includes('id="txtok"') && !app.includes('data-k="ok"'), 'old Check/Next controls are removed');
ok(!app.includes("el('nx').scrollIntoView"), 'Next no longer triggers automatic scrolling');
ok(app.includes('action.onclick = step'), 'the same action advances the mission');
ok(app.includes('class="view mission-view"'), 'mission has a compact layout class');
ok(css.includes('.mission-action') && css.includes('position: sticky'), 'action has a sticky position');
ok(css.includes('@media (max-height: 700px)'), 'short screens get compact rules');

const start = app.indexOf('  function drawMCQ');
const end = app.indexOf('\n  step();', start);
ok(start >= 0 && end > start, 'answer functions can be isolated for the DOM mock');
if (start >= 0 && end > start) {
  const area = {
    _html: '', buttons: [],
    set innerHTML(html) {
      this._html = html;
      this.buttons = [];
      const re = /<button[^>]*data-(k|o)="([^"]*)"[^>]*>/g;
      let match;
      while ((match = re.exec(html))) {
        const button = { dataset: {}, disabled: false, onclick: null };
        button.dataset[match[1]] = match[2];
        this.buttons.push(button);
      }
    },
    get innerHTML() { return this._html; },
    querySelectorAll() { return this.buttons; },
  };
  const action = { style: { display: 'none' }, textContent: '', onclick: null };
  const ab = { innerHTML: '', textContent: '' };
  const fb = { innerHTML: '' };
  const hear = { onclick: null };
  const context = {
    console, area, action, ab, fb, hear,
    el(id) { return ({ ansarea: area, action, ab, fb, hear })[id] || null; },
    armNudge() {}, clearTimeout() {}, pokeTimer: null,
    navigator: {}, maybe: () => null, PRAISE: [], MISS: [],
    fmt: String, esc: String, speak() {}, speakable: String,
    updateAttempt() {}, recordSpellingResult() {}, probeOutcome() {},
    step() { context.steps++; }, steps: 0,
    state: {}, results: [], mixResults: { maths: [], spelling: [], science: [], history: [] },
    correctCount: 0, opts: { subject: 'maths' }, i: 0,
    plan: [
      { item: { conceptId: 'a', explain: 'Because A.' } },
      { item: { conceptId: 'b', explain: 'Because B.' } },
    ],
  };
  vm.runInNewContext(`${app.slice(start, end)}; this.drawMCQ = drawMCQ; this.drawPad = drawPad; this.drawText = drawText; this.grade = grade;`, context);

  // Numeric: type 42, Check becomes Next on the same object, then advances.
  context.drawPad({ unit: '', answer: 42 });
  const numericAction = action;
  area.buttons.find((b) => b.dataset.k === '4').onclick();
  area.buttons.find((b) => b.dataset.k === '2').onclick();
  ok(action.style.display === 'block' && action.textContent === 'Check ✔️', 'numeric action starts as Check');
  action.onclick();
  ok(context.i === 1 && context.results.length === 1, 'numeric Check grades once');
  ok(action === numericAction && action.textContent === 'Next ➡️', 'numeric Check becomes Next on the same button');
  ok(area.buttons.every((b) => b.disabled), 'numeric answer buttons lock after grading');
  ok(fb.innerHTML.includes('Because A.'), 'numeric feedback is rendered');
  action.onclick();
  ok(context.steps === 1, 'numeric Next advances');

  // MCQ: no Check is needed; choosing an answer reveals the shared Next action.
  context.i = 0; context.results = []; context.steps = 0;
  action.style.display = 'none'; action.textContent = ''; action.onclick = null;
  context.drawMCQ({ options: ['4', '5'], answer: '4', explain: 'Because MCQ.' });
  ok(action.style.display === 'none', 'MCQ does not show a separate Check button');
  area.buttons.find((b) => b.dataset.o === '4').onclick();
  ok(action.style.display === 'block' && action.textContent === 'Next ➡️', 'MCQ answer reveals the same Next action');

  // Text: letters use the same Check -> Next action as numeric answers.
  context.i = 0; context.results = []; context.opts = { subject: 'spelling' };
  action.style.display = 'none'; action.textContent = ''; action.onclick = null;
  context.drawText({ answer: 'cat', explain: 'Because text.' });
  for (const letter of ['c', 'a', 't']) area.buttons.find((b) => b.dataset.k === letter).onclick();
  action.onclick();
  ok(context.i === 1 && action.textContent === 'Next ➡️', 'text Check becomes Next');
  ok(context.results.length === 1, 'text answer is recorded once');
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
