'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-func-algebric-03-07 - רכיב 7 מתוך 7 · הערכה ב (שאלת שיא) · שקופיות 85-90

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   ═══════════════════════════════════════════════════════════════════ */
/* the last component: next = null. */
window.PART_CONFIG = { start: 57, end: 59, next: null, prev: "../methodica-ar-math-func-algebric-03-06/" };

var COMPONENT_SLUG = 'methodica-ar-math-func-algebric-03-07';
var COMPONENT_ID = 7;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-math-func-algebric-03-07';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-math-func-algebric-03-07.json?v=2026122901ar';

/* ═══════════════════ the catalogue map (metadata/methodica-ar-math-func-algebric-03-07.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never const/let.
   docs-and-tools/CATALOGUE-MAP.md. */

/* screen -> [item suffix, page within the item] */
var SCREEN_TO_SUBCONTENT = {
  57: ['001', 1],     // hook
  58: ['001', 2],     // scroll: 5801-5804
  59: ['001', 3]     // closing
};

/* engine question screen (QUESTIONS; embedded ones by their pseudo screen) -> [item, question key] */
var XAPI_QMAP = {
  5801: ['001', 'q1'],     // matching (two dropdowns)
  5802: ['001', 'q2'],     // numeric
  5803: ['001', 'q3'],     // performance
  5804: ['001', 'q4']     // performance
};

var XAPI_EVAL_ITEMS = { '001': 1 };

/* No bar on screen; the 60 % rule = 06's bar: 3 of 4 parts (Vadim 13.12.26). */
var PART_PASS = { need: 3, sets: [['001/q1'], ['001/q2'], ['001/q3'], ['001/q4']] };
