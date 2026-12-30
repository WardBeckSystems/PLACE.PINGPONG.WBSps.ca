/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * PING PONG (SPORTS ▸ PING PONG): a table tennis hall. The table is in its court of low barriers, and the crowd is
 * behind them. The listener is in the chair of the umpire at the side of the table.
 *
 *   where a position stands   Panned as in the ARENA, around the listener. The distance is how LATE (8 × 6 m to the
 *                             barriers, a few milliseconds) and how much of the hall (a small hall, more at the barriers) it is
 *                             heard.
 *   how tall it stands        How loud (flat = OFF … +10 decibels).
 *
 * Home positions: the two players at the ends of the table, the umpire, the coaches, then the crowd around the
 * barriers. The TAP mixes (SUB MODULE - ENGINE.PLACE.WBSps.ca/rust/venues, /api/pingpong) to wbs-pingpong-mix. The rack, the faces
 * and the hand are the venue kit (src/modules/venue, with sport.ts, the common part of the sports). This file is the
 * place.
 *
 * Why: the user asked for it (user, 2026-12-08: "I would like ping pong").
 *
 * Why a separate file: each place is its own module repository. Used by: src/app.ts (PingPongView).
 */

import { PlaceView } from '../../../../src/modules/venue/view';
import type { Draw, V3 } from '../../../../src/modules/venue/set';
import { sport, rectangle, line, listener, boxStands, type Size } from '../../../../src/modules/venue/sport';

/** The size of the place: drawing half sizes, centre and real metres. */
const SIZE: Size = { halfAcross: 8, halfAhead: 6, centreAhead: 8, real: [8, 6] };
/** The home positions, in pan coordinates. */
const HOME: [number, number][] = [
  [-0.3, 0.17], [0.3, 0.17], [0, -0.15], [-0.55, 0.45], [0.55, 0.45], [-0.85, 0.2], [0.85, 0.2], [-0.85, -0.3],
  [0.85, -0.3], [-0.5, 0.82], [-0.17, 0.92], [0.17, 0.92], [0.5, 0.82], [-0.5, -0.82], [0, -0.9], [0.5, -0.82],
];
/** The table: 2.74 × 1.525 m, 0.76 m high, its middle a little in front of the umpire. */
const TABLE_HALF_LENGTH = 1.37, TABLE_HALF_WIDTH = 0.7625, TABLE_HEIGHT = 0.76, TABLE_DEPTH = SIZE.centreAhead + 1.0;

/** The PING PONG place. Why: the venue kit draws and pans from it. */
export const PING_PONG = sport(SIZE, {
  key: 'pingpong', name: 'PING PONG', cameraHeight: 9, cameraDepth: 9, hmax: 2.4, radius: 0.32,
  fit: [[-SIZE.halfAcross * 1.2, 0, SIZE.centreAhead], [SIZE.halfAcross * 1.2, 0, SIZE.centreAhead], [0, 3, SIZE.centreAhead + SIZE.halfAhead * 1.2], [0, 0, SIZE.centreAhead - SIZE.halfAhead * 1.1]],
  home: (positionIndex) => HOME[positionIndex % 16],
  drawFloor: (draw: Draw) => {
    const { polygon: polygon, colours: colours } = draw;
    // The seats of the crowd, the floor of the hall, the red floor of the court.
    boxStands(draw, SIZE, 1.06, 1.3, 4, 0.45);
    polygon(rectangle(0, SIZE.centreAhead, 2 * SIZE.halfAcross * 1.04, 2 * SIZE.halfAhead * 1.04), colours.floor);
    const courtWidth = 12, courtDepth = 7;
    polygon(rectangle(0, SIZE.centreAhead, courtWidth, courtDepth), '#7a2c2c');
    // The barriers, low boards: the far one first, then the sides, then the near one.
    const wall = (wallStart: V3, wallEnd: V3) => polygon([wallStart, wallEnd, [wallEnd[0], 0.7, wallEnd[2]], [wallStart[0], 0.7, wallStart[2]]], colours.board, colours.edge);
    const leftEdge = -courtWidth / 2, rightEdge = courtWidth / 2, nearEdge = SIZE.centreAhead - courtDepth / 2, farEdge = SIZE.centreAhead + courtDepth / 2;
    wall([leftEdge, 0, farEdge], [rightEdge, 0, farEdge]);
    wall([leftEdge, 0, nearEdge], [leftEdge, 0, farEdge]);
    wall([rightEdge, 0, nearEdge], [rightEdge, 0, farEdge]);
    wall([leftEdge, 0, nearEdge], [rightEdge, 0, nearEdge]);
    // The table: legs, the end panels, the blue top, its white edges and centre line, the net.
    for (const legAcross of [-TABLE_HALF_LENGTH + 0.2, TABLE_HALF_LENGTH - 0.2]) for (const legDepth of [-TABLE_HALF_WIDTH + 0.15, TABLE_HALF_WIDTH - 0.15]) line(draw, [[legAcross, 0, TABLE_DEPTH + legDepth], [legAcross, TABLE_HEIGHT, TABLE_DEPTH + legDepth]], '#222', 2);
    polygon([[-TABLE_HALF_LENGTH, TABLE_HEIGHT - 0.08, TABLE_DEPTH - TABLE_HALF_WIDTH], [TABLE_HALF_LENGTH, TABLE_HEIGHT - 0.08, TABLE_DEPTH - TABLE_HALF_WIDTH], [TABLE_HALF_LENGTH, TABLE_HEIGHT, TABLE_DEPTH - TABLE_HALF_WIDTH], [-TABLE_HALF_LENGTH, TABLE_HEIGHT, TABLE_DEPTH - TABLE_HALF_WIDTH]], '#14365f');
    polygon(rectangle(0, TABLE_DEPTH, 2 * TABLE_HALF_LENGTH, 2 * TABLE_HALF_WIDTH, TABLE_HEIGHT), '#1d4f8f');
    const white = 'rgba(255,255,255,0.9)';
    line(draw, rectangle(0, TABLE_DEPTH, 2 * TABLE_HALF_LENGTH, 2 * TABLE_HALF_WIDTH, TABLE_HEIGHT + 0.002), white, 1.2, true);
    line(draw, [[-TABLE_HALF_LENGTH, TABLE_HEIGHT + 0.002, TABLE_DEPTH], [TABLE_HALF_LENGTH, TABLE_HEIGHT + 0.002, TABLE_DEPTH]], white, 0.8);
    polygon([[0, TABLE_HEIGHT, TABLE_DEPTH - TABLE_HALF_WIDTH - 0.15], [0, TABLE_HEIGHT, TABLE_DEPTH + TABLE_HALF_WIDTH + 0.15], [0, TABLE_HEIGHT + 0.1525, TABLE_DEPTH + TABLE_HALF_WIDTH + 0.15], [0, TABLE_HEIGHT + 0.1525, TABLE_DEPTH - TABLE_HALF_WIDTH - 0.15]], 'rgba(20,20,20,0.6)', '#f4f4f4');
    // The table of the umpire, and the listener in its chair.
    polygon(rectangle(0, SIZE.centreAhead - 0.2, 1.2, 0.5, 0.72), colours.board, colours.edge);
    listener(draw, 0, SIZE.centreAhead, SIZE.centreAhead + SIZE.halfAhead * 1.06);
  },
});

/** The PING PONG view: the venue kit with this place. Why: src/app.ts builds it. */
export class PingPongView extends PlaceView {
  constructor(element: HTMLElement) {
    super(element, PING_PONG, 'M456 PING PONG: the table in its court, the listener in the umpire\'s chair. The angle round the listener is where it is heard from, how far away how much of the hall, how tall how loud. Drag a column to move it, drag its top (or the wheel) for its level');
  }
}
