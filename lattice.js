// 길이는 모두 살 사이의 간격(가운데에서 가운데까지)을 1로 잰다. r은 살의 굵기, t는 세로 살을 옆으로 민 거리.
const DIR = [[1, 0], [-.5, Math.sqrt(3) / 2], [-.5, -Math.sqrt(3) / 2]];   // 세로, 30도, 150도 살에 수직인 방향

// 두 살이 겹친 자리에 셋째 살까지 겹치는 넓이. 두 띠의 위치를 더한 값은 세모꼴로 퍼져 있다
function triple(r, t) {
  const F = x => x <= -r ? 0 : x >= r ? r * r : x < 0 ? (r + x) ** 2 / 2 : r * r - (r - x) ** 2 / 2;
  let s = 0;
  for (let k = -2; k <= 2; k++) s += F(t + k + r / 2) - F(t + k - r / 2);
  return s;
}
const three = (r, t) => 1 - 3 * r + 3 * r * r - triple(r, t);     // 솟을빗살: 빛이 드는 넓이의 비율
const two = r => (1 - 1.5 * r) ** 2;                               // 나무 길이가 같은 정자살(간격이 2/3)

// 가는 선으로 볼 때 세모 두 개와 나머지 한 칸의 넓이(무늬 한 마디 = 1)
const holes = t => [t * t / 2, (1 - t) ** 2 / 2, .5 + t - t * t];

// (x, y)가 살에 가려지는가
function covered(x, y, r, t) {
  return DIR.some(([a, b], i) => { const u = a * x + b * y - (i ? 0 : t); return Math.abs(u - Math.round(u)) <= r / 2; });
}
if (typeof module !== 'undefined') module.exports = { DIR, triple, three, two, holes, covered };
