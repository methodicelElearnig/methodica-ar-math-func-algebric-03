'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-func-algebric-03-03 - רכיב 3 מתוך 7 · תרגול בסיסי · שקופיות 47-56

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   ═══════════════════════════════════════════════════════════════════ */
/* next = null until component 04 is built. */
window.PART_CONFIG = { start: 32, end: 39, next: "../methodica-ar-math-func-algebric-03-04/", prev: "../methodica-ar-math-func-algebric-03-02/" };

var COMPONENT_SLUG = 'methodica-ar-math-func-algebric-03-03';
var COMPONENT_ID = 3;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-math-func-algebric-03-03';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-math-func-algebric-03-03.json?v=2026123101ar';

/* ═══════════════════ the catalogue map (metadata/methodica-ar-math-func-algebric-03-03.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never const/let.
   docs-and-tools/CATALOGUE-MAP.md. */

/* screen -> [item suffix, page within the item] */
var SCREEN_TO_SUBCONTENT = {
  32: ['001', 1],     // practice 2 launch
  33: ['001', 2],     // q1
  34: ['002', 1],     // q1
  35: ['003', 1],     // scroll: 3501, 3502
  36: ['004', 1],     // q1 - the stop screen
  37: ['005', 1],     // "יופי של עבודה! הנה עוד 2 תרגילים"
  38: ['005', 2],     // scroll: 3801, 3802
  39: ['006', 1]     // q1
};

/* engine question screen (QUESTIONS; embedded ones by their pseudo screen) -> [item, question key] */
var XAPI_QMAP = {
  33: ['001', 'q1'],     // choice
  34: ['002', 'q1'],     // choice
  3501: ['003', 'q1'],     // matching (statement)
  3502: ['003', 'q2'],     // matching (dnd)
  36: ['004', 'q1'],     // choice (dropdown)
  3801: ['005', 'q1'],     // choice
  3802: ['005', 'q2'],     // matching (statement)
  39: ['006', 'q1']     // performance (two dropdowns)
};

var XAPI_EVAL_ITEMS = { '001': 1, '002': 1, '003': 1, '004': 1, '005': 1, '006': 1 };

/* S32: "4 שאלות ... ענו נכון על 3 שאלות ומעלה כדי להתקדם" - the promise is the first four items (S33-S36).
   Below 3, the forward click off S36 ends the component there (Kata recommendedAfterFail -> 02) and S37-S39
   are not shown. With 3 or 4 the learner goes on; success AND score are over these four items: 005 and 006, the
   harder pair, are reported each with its own result and never enter the component result - Vadim 17.12.26 (was right / 6). */
var _C03_GATE = [['001/q1'], ['002/q1'], ['003/q1', '003/q2'], ['004/q1']];
var PART_PASS = { need: 3, sets: _C03_GATE };
var XAPI_STOP = { at: 36, need: PART_PASS.need, sets: _C03_GATE };
