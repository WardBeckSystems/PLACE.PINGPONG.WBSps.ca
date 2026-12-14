/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * PING PONG (SPORTS ▸ PING PONG): a table tennis hall. The table is in its court of low barriers, and the crowd is
 * behind them. The listener is in the chair of the umpire at the side of the table.
 *
 *   where a position stands   Panned as in the ARENA, around the listener. The distance is how LATE (8 × 6 m to the
 *                             barriers, a few ms) and how much of the hall (a small hall, more at the barriers) it is
 *                             heard.
 *   how tall it stands        How loud (flat = OFF … +10 dB).
 *
 * Home positions: the two players at the ends of the table, the umpire, the coaches, then the crowd around the
 * barriers. The TAP mixes (PLACE.STAGE.WBSps.ca/rust/venues, /api/pingpong) to wbs-pingpong-mix. The rack, the faces
 * and the hand are the venue kit (src/modules/venue, with sport.ts, the common part of the sports). This file is the
 * place.
 *
 * Why: the user asked for it (user, 2026-12-08: "I would like ping pong").
 *
 * Why a separate file: each place is its own module repo. Used by: src/app.ts (PingPongView).
 */

import { PlaceView } from '../../../../src/modules/venue/view';
import type { Draw, V3 } from '../../../../src/modules/venue/set';
import { sport, rect, line, listener, boxStands, type Size } from '../../../../src/modules/venue/sport';

/** The size of the place: drawing half sizes, centre and real metres. */
const S: Size = { A: 8, B: 6, ZC: 8, real: [8, 6] };
/** The home positions, in pan coordinates. */
const HOME: [number, number][] = [
  [-0.3, 0.17], [0.3, 0.17], [0, -0.15], [-0.55, 0.45], [0.55, 0.45], [-0.85, 0.2], [0.85, 0.2], [-0.85, -0.3],
  [0.85, -0.3], [-0.5, 0.82], [-0.17, 0.92], [0.17, 0.92], [0.5, 0.82], [-0.5, -0.82], [0, -0.9], [0.5, -0.82],
];
/** The table: 2.74 × 1.525 m, 0.76 m high, its middle a little in front of the umpire. */
const TX = 1.37, TZ = 0.7625, TY = 0.76, TC = S.ZC + 1.0;

/** The PING PONG place. Why: the venue kit draws and pans from it. */
export const PING_PONG = sport(S, {
  key: 'pingpong', name: 'PING PONG', camY: 9, z0: 9, hmax: 2.4, r: 0.32,
  fit: [[-S.A * 1.2, 0, S.ZC], [S.A * 1.2, 0, S.ZC], [0, 3, S.ZC + S.B * 1.2], [0, 0, S.ZC - S.B * 1.1]],
  home: (k) => HOME[k % 16],
  drawFloor: (d: Draw) => {
    const { poly, c } = d;
    // The seats of the crowd, the floor of the hall, the red floor of the court.
    boxStands(d, S, 1.06, 1.3, 4, 0.45);
    poly(rect(0, S.ZC, 2 * S.A * 1.04, 2 * S.B * 1.04), c.floor);
    const bw = 12, bd = 7;
    poly(rect(0, S.ZC, bw, bd), '#7a2c2c');
    // The barriers, low boards: the far one first, then the sides, then the near one.
    const wall = (a: V3, b: V3) => poly([a, b, [b[0], 0.7, b[2]], [a[0], 0.7, a[2]]], c.board, c.edge);
    const x0 = -bw / 2, x1 = bw / 2, z0 = S.ZC - bd / 2, z1 = S.ZC + bd / 2;
    wall([x0, 0, z1], [x1, 0, z1]);
    wall([x0, 0, z0], [x0, 0, z1]);
    wall([x1, 0, z0], [x1, 0, z1]);
    wall([x0, 0, z0], [x1, 0, z0]);
    // The table: legs, the end panels, the blue top, its white edges and centre line, the net.
    for (const x of [-TX + 0.2, TX - 0.2]) for (const z of [-TZ + 0.15, TZ - 0.15]) line(d, [[x, 0, TC + z], [x, TY, TC + z]], '#222', 2);
    poly([[-TX, TY - 0.08, TC - TZ], [TX, TY - 0.08, TC - TZ], [TX, TY, TC - TZ], [-TX, TY, TC - TZ]], '#14365f');
    poly(rect(0, TC, 2 * TX, 2 * TZ, TY), '#1d4f8f');
    const w = 'rgba(255,255,255,0.9)';
    line(d, rect(0, TC, 2 * TX, 2 * TZ, TY + 0.002), w, 1.2, true);
    line(d, [[-TX, TY + 0.002, TC], [TX, TY + 0.002, TC]], w, 0.8);
    poly([[0, TY, TC - TZ - 0.15], [0, TY, TC + TZ + 0.15], [0, TY + 0.1525, TC + TZ + 0.15], [0, TY + 0.1525, TC - TZ - 0.15]], 'rgba(20,20,20,0.6)', '#f4f4f4');
    // The table of the umpire, and the listener in its chair.
    poly(rect(0, S.ZC - 0.2, 1.2, 0.5, 0.72), c.board, c.edge);
    listener(d, 0, S.ZC, S.ZC + S.B * 1.06);
  },
});

/** The PING PONG view: the venue kit with this place. Why: src/app.ts builds it. */
export class PingPongView extends PlaceView {
  constructor(el: HTMLElement) {
    super(el, PING_PONG, 'M456 PING PONG: the table in its court, the listener in the umpire\'s chair. The angle round the listener is where it is heard from, how far away how much of the hall, how tall how loud. Drag a column to move it, drag its top (or the wheel) for its level');
  }
}
