const test = require('node:test'), assert = require('node:assert'), fs = require('fs');
const L = require('./lattice.js');
const page = fs.readFileSync(__dirname + '/index.html', 'utf8'), readme = fs.readFileSync(__dirname + '/README.md', 'utf8');
const near = (a, b, e) => assert.ok(Math.abs(a - b) < e, `${a} ${b}`);

test('식이 점을 하나하나 찍어 센 값과 같다', () => {
  const W = 2 / Math.sqrt(3), N = 600;       // 무늬가 되풀이되는 네모: 가로 1, 세로 2/√3의 두 배
  for (const r of [.08, .2, .25, 1 / 3]) for (const t of [0, .1, .3, .5, .8]) {
    let open = 0;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) open += !L.covered((i + .5) / N * 2, (j + .5) / N * 2 * W, r, t);
    near(open / N / N, L.three(r, t), .006);
  }
});
test('한 점에 모이면 같은 길이의 정자살과 똑같다', () => {
  for (let r = 0; r <= 1 / 3; r += .01) near(L.three(r, 0), L.two(r), 1e-12);
});
test('정자살도 점을 찍어 세면 같다', () => {
  const r = .25, d = 2 / 3, N = 900; let open = 0;
  const off = x => Math.abs(x / d - Math.round(x / d)) * d > r / 2;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) open += off((i + .5) / N * 2) && off((j + .5) / N * 2);
  near(open / N / N, L.two(r), .006);
});
test('한 점에 모일 때 가장 어둡고, 굵기의 1.5배를 밀면 더 밝아지지 않는다', () => {
  for (const r of [.1, .2, .3]) {
    let last = L.three(r, 0);
    for (let t = .01; t <= .5; t += .01) { const v = L.three(r, t); assert.ok(v >= last - 1e-12); last = v; }
    near(L.three(r, 1.5 * r), 1 - 3 * r + 3 * r * r, 1e-12);
    assert.ok(L.three(r, 1.4 * r) < L.three(r, .5) - 1e-6);
    near(L.three(r, .5) - L.three(r, 0), .75 * r * r, 1e-12);
  }
});
test('칸의 넓이를 더하면 한 마디가 된다', () => {
  for (let t = 0; t <= 1; t += .1) near(L.holes(t).reduce((a, b) => a + b), 1, 1e-12);
  assert.deepStrictEqual(L.holes(.5), [.125, .125, .75]);
});
test('글에 적은 수', () => {
  assert.strictEqual((100 * L.three(.25, 0)).toFixed(1), '39.1');
  assert.strictEqual((100 * L.three(.25, .5)).toFixed(1), '43.8');
  assert.strictEqual(Math.round(100 * (L.three(.25, .5) / L.three(.25, 0) - 1)), 12);
  for (const s of ['39.1%', '43.8%', '12%']) { assert.ok(page.includes(s), s); assert.ok(readme.includes(s), s); }
});
