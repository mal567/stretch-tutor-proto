// Regression checks for the intentionally small speech/intro surface.
// Browser voice quality itself still needs a real-device listening check.
import fs from 'node:fs';
import vm from 'node:vm';

const app = fs.readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.error('FAIL:', msg); } };

ok(!app.includes('speakSeq'), 'multi-utterance speech sequencer is removed');
ok(!app.includes('mcGroo'), 'character pitch/rate options are removed');
ok(app.includes('u.rate = 1') && app.includes('u.pitch = 1'), 'speech uses normal rate and pitch');
ok(app.includes("speak('Hi')"), 'intro speaks only Hi at the start');
ok(app.includes("speak('Ok, you can call me Stretch McGroo.')"), 'Hmmmm has one plain spoken follow-up');
ok(!app.includes('The space below is your working out space. Jot'), 'workspace narration is not automatic');
ok(!app.includes('And remember — tap Working out'), 'second workspace narration is not automatic');
ok(app.includes('class="title-word'), 'grand title has word-level visual elements');
ok(app.includes('class="title-line title-name"'), 'McGroo name has its own prominent title line');
ok(css.includes('@keyframes titleWord'), 'title has a word pop animation');
ok(css.includes('prefers-reduced-motion: reduce'), 'title respects reduced-motion settings');
ok(css.includes('font-weight: 900'), 'intro title is extra bold');

// Execute the real viewIntro function with a tiny DOM/speech mock. This checks
// markup and event sequencing without pretending to measure audio quality.
const start = app.indexOf('function viewIntro()');
const end = app.indexOf('// ---------- welcome', start);
ok(start >= 0 && end > start, 'viewIntro can be isolated for the DOM smoke test');
if (start >= 0 && end > start) {
  const elements = {};
  const speech = [];
  const context = {
    MCGROO_SVG: '<svg></svg>', esc: String, state: null,
    render(html) {
      context.html = html;
      for (const id of ['it1', 'it2', 'it3', 'hmm', 'go']) {
        elements[id] = { style: {}, classList: { values: new Set(), add(c) { this.values.add(c); } } };
      }
    },
    el(id) { return elements[id] || null; },
    speak(text) { speech.push(text); },
    speechSynthesis: { cancel() {} },
    requestAnimationFrame(fn) { fn(); },
    setTimeout(fn) { fn(); return 1; },
    localStorage: { setItem() {} },
    viewWelcome() { context.welcomed = true; },
    viewPlacementIntro() {}, viewHome() {},
  };
  vm.runInNewContext(`${app.slice(start, end)}; this.viewIntro = viewIntro;`, context);
  context.viewIntro();
  await Promise.resolve(); await Promise.resolve(); await Promise.resolve();
  ok((context.html.match(/class="title-word/g) || []).length === 11, 'rendered grand title contains all 11 words');
  ok(speech.length === 1 && speech[0] === 'Hi', 'showing the animated title adds no speech');
  ok(elements.it2.style.display === 'block' && elements.it2.classList.values.has('play'), 'title is shown and animation is started');
  await elements.hmm.onclick();
  await Promise.resolve(); await Promise.resolve(); await Promise.resolve();
  ok(speech.length === 2 && speech[1] === 'Ok, you can call me Stretch McGroo.', 'Hmmmm speaks exactly one follow-up');
  ok(elements.it3.style.display === 'block' && typeof elements.go.onclick === 'function', 'follow-up reveals a working Let’s go button');
  elements.go.onclick();
  ok(context.welcomed === true, 'Let’s go continues to the welcome flow');
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
