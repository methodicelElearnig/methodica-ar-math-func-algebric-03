'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-func-algebric-03-02 - רכיב 2 מתוך 7 · תרגול סטנדרטי · שקופיות 36-45

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   ═══════════════════════════════════════════════════════════════════ */
/* next = null until component 03 is built. */
window.PART_CONFIG = { start: 24, end: 31, next: "../methodica-ar-math-func-algebric-03-03/", prev: "../methodica-ar-math-func-algebric-03-01/" };

var COMPONENT_SLUG = 'methodica-ar-math-func-algebric-03-02';
var COMPONENT_ID = 2;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-math-func-algebric-03-02';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-math-func-algebric-03-02.json?v=2026123101ar';

/* ═══════════════════ the catalogue map (metadata/methodica-ar-math-func-algebric-03-02.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never const/let.
   docs-and-tools/CATALOGUE-MAP.md. */

/* screen -> [item suffix, page within the item] */
var SCREEN_TO_SUBCONTENT = {
  24: ['001', 1],     // practice launch
  25: ['001', 2],     // scroll: 2501, 2502
  26: ['002', 1],     // statement
  27: ['003', 1],     // hangman applet
  28: ['003', 2],     // q1
  29: ['004', 1],     // statement
  30: ['004', 2],     // tip
  31: ['005', 1]     // scroll: 3101, 3102
};

/* engine question screen (QUESTIONS; embedded ones by their pseudo screen) -> [item, question key] */
var XAPI_QMAP = {
  2501: ['001', 'q1'],     // choice (dropdown)
  2502: ['001', 'q2'],     // choice (dropdown)
  26: ['002', 'q1'],     // matching (row i = source i, pill label = target)
  28: ['003', 'q1'],     // choice
  29: ['004', 'q1'],     // matching
  3101: ['005', 'q1'],     // matching (zone i = source i, token text = target)
  3102: ['005', 'q2']     // choice
};

var XAPI_EVAL_ITEMS = { '001': 1, '002': 1, '003': 1, '004': 1, '005': 1 };

/* S24: "נענה על 5 שאלות, צריך לענות נכון על 4 לפחות" - a question = an item (all its parts right).
   Below 4, the component ends with success:false on leaving S31 (Vadim 13.12.26). */
var PART_PASS = { need: 4, sets: [['001/q1', '001/q2'], ['002/q1'], ['003/q1'], ['004/q1'], ['005/q1', '005/q2']] };
