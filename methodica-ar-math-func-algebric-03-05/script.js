'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-func-algebric-03-05 - רכיב 5 מתוך 7 · תרגול מתקדם · שקופיות 62-77

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   ═══════════════════════════════════════════════════════════════════ */

window.PART_CONFIG = { start: 43, end: 51, next: "../methodica-ar-math-func-algebric-03-06/", prev: "../methodica-ar-math-func-algebric-03-04/" };

var COMPONENT_SLUG = 'methodica-ar-math-func-algebric-03-05';
var COMPONENT_ID = 5;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-math-func-algebric-03-05';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-math-func-algebric-03-05.json?v=2026123101ar';

/* ═══════════════════ the catalogue map (metadata/methodica-ar-math-func-algebric-03-05.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never const/let.
   docs-and-tools/CATALOGUE-MAP.md. */

/* screen -> [item suffix, page within the item] */
var SCREEN_TO_SUBCONTENT = {
  43: ['001', 1],     // advanced launch
  44: ['001', 2],     // scroll: 4401, 4402
  45: ['002', 1],     // interest applet: 4501-4503
  46: ['003', 1],     // scroll: 4602, 4603
  47: ['004', 1],     // q1
  48: ['004', 2],     // q2
  49: ['004', 3],     // q3
  50: ['004', 4],     // interim
  51: ['004', 5]     // q4
};

/* engine question screen (QUESTIONS; embedded ones by their pseudo screen) -> [item, question key] */
var XAPI_QMAP = {
  4401: ['001', 'q1'],     // matching (statement)
  4402: ['001', 'q2'],     // choice
  4501: ['002', 'q1'],     // numeric
  4502: ['002', 'q2'],     // choice
  4503: ['002', 'q3'],     // choice
  4602: ['003', 'q1'],     // choice
  4603: ['003', 'q2'],     // performance (six dropdowns)
  47: ['004', 'q1'],     // matching (blank i = source i)
  48: ['004', 'q2'],     // matching
  49: ['004', 'q3'],     // matching
  51: ['004', 'q4']     // performance
};

var XAPI_EVAL_ITEMS = { '001': 1, '002': 1, '003': 1, '004': 1 };

/* S43: "זמן ל-4 שאלות מתקדמות", no bar on screen -> the 60 % rule: 3 of 4 items (Vadim 13.12.26). */
var PART_PASS = { need: 3, sets: [['001/q1', '001/q2'], ['002/q1', '002/q2', '002/q3'], ['003/q1', '003/q2'], ['004/q1', '004/q2', '004/q3', '004/q4']] };
