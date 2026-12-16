# PLACE.PINGPONG.WBSps.ca

The **PING PONG** of the Ward-Beck XTM (the footer's SPORTS drop-up): like the STAGE, a place to mix in, here a table tennis hall: the table in its court of low barriers, the crowd beyond; the listener in the umpire's chair.

| | |
|---|---|
| Where a position stands | Panned as the [ARENA](https://github.com/WardBeckSystems/PLACE.ARENA.WBSps.ca) round the listener. How far away it stands is how **late** (8 × 6 m) and how much of the small **hall** it sends. Home: the players at the ends of the table, the umpire, the coaches, the crowd. |
| How tall it stands | How loud: flat = OFF … +10 dB. |

The bucket is ten modules: the PING PONG eight wide (M456), the POSITION picked (M456B) and the MASTER (M477, 2.0 / 4.0 / 5.1).
`web/index.ts` is the place; the bucket, faces, camera and hand are the XTM's venue kit (`src/modules/venue`, the sports'
common part `sport.ts`). The Audio Tap mixes ([PLACE.STAGE.WBSps.ca](https://github.com/WardBeckSystems/PLACE.STAGE.WBSps.ca)
`rust/venues`, `/api/pingpong`) to `wbs-pingpong-mix`, with its own AES67 transmitter.

## Files

| File | Job |
|---|---|
| `web/index.ts` | The place (`PING_PONG`: its shape, home positions, speakers and floor) and its view (`PingPongView`) |
| `test/module-test.json` | The view, the models and the API keys that `tools/module-test.mjs` of the XTM checks |

Test procedure and link check: [TEST.md](TEST.md).

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
