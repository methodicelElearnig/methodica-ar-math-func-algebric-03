'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-func-algebric-03-06 - רכיב 6 מתוך 7 · הערכה א (שאלת שיא) · שקופיות 79-83

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   ═══════════════════════════════════════════════════════════════════ */
/* next = component 07. */
window.PART_CONFIG = { start: 52, end: 56, next: "../methodica-ar-math-func-algebric-03-07/", prev: "../methodica-ar-math-func-algebric-03-05/" };

var COMPONENT_SLUG = 'methodica-ar-math-func-algebric-03-06';
var COMPONENT_ID = 6;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-math-func-algebric-03-06';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-math-func-algebric-03-06.json?v=2026123001ar';

/* ═══════════════════ the catalogue map (metadata/methodica-ar-math-func-algebric-03-06.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never const/let.
   docs-and-tools/CATALOGUE-MAP.md. */

/* screen -> [item suffix, page within the item] */
var SCREEN_TO_SUBCONTENT = {
  52: ['001', 1],     // peak launch
  53: ['001', 2],     // א
  54: ['001', 3],     // ב
  55: ['001', 4],     // ג
  56: ['001', 5]     // ד
};

/* engine question screen (QUESTIONS; embedded ones by their pseudo screen) -> [item, question key] */
var XAPI_QMAP = {
  53: ['001', 'q1'],     // choice
  54: ['001', 'q2'],     // matching (two dropdowns)
  55: ['001', 'q3'],     // performance
  56: ['001', 'q4']     // choice (dropdown)
};

var XAPI_EVAL_ITEMS = { '001': 1 };

/* S52: "יש בה 4 סעיפים. עליכם להצליח ב-3 לפחות" - a set is one part (Vadim 13.12.26). */
var PART_PASS = { need: 3, sets: [['001/q1'], ['001/q2'], ['001/q3'], ['001/q4']] };
