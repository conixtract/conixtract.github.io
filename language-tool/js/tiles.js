/* Level tiles, modelled on Spanish azulejos. Each tile repeats one motif 2×2.
   A level that is still locked shows the bare line drawing without glaze. */
import { svg } from './dom.js';

const quarterTurns = (make) => [0, 90, 180, 270].map((a) => svg('g', { transform: `rotate(${a} 50 50)` }, make()));
const shape = (d, fill) => svg('path', { d, class: `t-${fill}` });
const dot = (r, fill) => svg('circle', { cx: 50, cy: 50, r, class: `t-${fill}` });

const MOTIFS = [
  // eight-pointed star with quarter circles in the corners
  () => [
    quarterTurns(() => shape('M0 0H34A34 34 0 0 1 0 34Z', 'blue')),
    quarterTurns(() => shape('M0 0H17A17 17 0 0 1 0 17Z', 'ochre')),
    shape('M50 18 59 41 82 50 59 59 50 82 41 59 18 50 41 41Z', 'blue'),
    dot(8, 'ochre'),
  ],
  // four leaves around a flower
  () => [
    quarterTurns(() => shape('M50 50C50 24 26 2 2 2 2 26 24 50 50 50Z', 'blue')),
    quarterTurns(() => shape('M50 0 62 14 50 28 38 14Z', 'green')),
    dot(16, 'ochre'), dot(7, 'white'),
  ],
  // interlocking diamonds
  () => [
    shape('M50 4 96 50 50 96 4 50Z', 'blue'),
    shape('M50 22 78 50 50 78 22 50Z', 'white'),
    shape('M50 34 66 50 50 66 34 50Z', 'ochre'),
    quarterTurns(() => shape('M0 0H30L0 30Z', 'green')),
  ],
];

export function levelTile(level, unlocked) {
  const motif = MOTIFS[(level - 1) % MOTIFS.length];
  const copies = [[0, 0], [100, 0], [0, 100], [100, 100]].map(([x, y]) =>
    svg('g', { transform: `translate(${x} ${y})` }, motif()));
  return svg('svg', { viewBox: '0 0 200 200', class: `tile ${unlocked ? 'glazed' : 'unglazed'}`, 'aria-hidden': 'true' },
    svg('rect', { width: 200, height: 200, class: 't-white' }), copies);
}
