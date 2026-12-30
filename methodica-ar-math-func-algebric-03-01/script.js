'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-func-algebric-03-01 - רכיב 1 מתוך 7 · הוק והקניה · שקופיות 3-34

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   ═══════════════════════════════════════════════════════════════════ */
/* next/prev are folder paths; engine.js appends index.html. start/end = KICKOFF.md screen map.
   next = null until component 02 is built. */
window.PART_CONFIG = { start: 0, end: 23, next: "../methodica-ar-math-func-algebric-03-02/", prev: null };

var COMPONENT_SLUG = 'methodica-ar-math-func-algebric-03-01';
var COMPONENT_ID = 1;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-math-func-algebric-03-01';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-math-func-algebric-03-01.json?v=2026123001ar';

/* ═══════════════════ the catalogue map (metadata/methodica-ar-math-func-algebric-03-01.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never const/let.
   docs-and-tools/CATALOGUE-MAP.md. */

/* screen -> [item suffix, page within the item] */
var SCREEN_TO_SUBCONTENT = {
  0: ['001', 1],     // hook
  1: ['001', 2],     // the station
  2: ['001', 3],     // q1
  3: ['002', 1],     // flip cards
  4: ['002', 2],     // 
  5: ['003', 1],     // read / video choice
  6: ['004', 1],     // YouTube
  7: ['005', 1],     // reading p1 + q1
  8: ['005', 2],     // carousel
  9: ['005', 3],     // q2
  10: ['006', 1],     // graph q1
  11: ['007', 1],     // guided (reports nothing)
  12: ['007', 2],     // guided (reports nothing)
  13: ['007', 3],     // guided (reports nothing)
  14: ['007', 4],     // guided (reports nothing)
  15: ['007', 5],     // guided (reports nothing)
  16: ['007', 6],     // guided (reports nothing)
  17: ['007', 7],     // guided (reports nothing)
  18: ['007', 8],     // guided (reports nothing)
  19: ['007', 9],     // guided (reports nothing)
  20: ['007', 10],     // guided (reports nothing)
  21: ['008', 1],     // warm-up launch
  22: ['008', 2],     // q1
  23: ['009', 1]     // q1
};

/* engine question screen (QUESTIONS; embedded ones by their pseudo screen) -> [item, question key] */
var XAPI_QMAP = {
  2: ['001', 'q1'],     // choice
  7: ['005', 'q1'],     // choice (one dropdown)
  9: ['005', 'q2'],     // matching (blank i = source i)
  10: ['006', 'q1'],     // performance (blank i = step i)
  22: ['008', 'q1'],     // choice
  23: ['009', 'q1']     // choice
};

/* the items that ask a graded question (007 is the guided "נפתור יחד": nothing reported) */
var XAPI_EVAL_ITEMS = { '001': 1, '005': 1, '006': 1, '008': 1, '009': 1 };

/* No bar on any screen: success true, score = right / 6 questions (Vadim 13.12.26). */

/* S5 learning-path choice (guide §6.3a): the path -> its catalogue item and that item's mediaFormat. */
var XAPI_LEARNING_PATHS = { video: { item: '004', mediaFormat: 'video' }, read: { item: '005', mediaFormat: 'text' } };

/* S6 YouTube embed -> the item its played / paused name (§6.9.2) */
var XAPI_YT_ITEMS = { 6: '004' };
