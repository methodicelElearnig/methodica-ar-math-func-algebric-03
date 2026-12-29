'use strict';
/* ═══════════════════════════════════════════════════════════════════
   methodica-ar-math-func-algebric-03-04 - רכיב 4 מתוך 7 · משימת כיתה · שקופיות 58-60

   CONFIGURATION ONLY. Every behaviour is shared in ../unit-js/.
   ═══════════════════════════════════════════════════════════════════ */
/* next = null until component 05 is built. */
window.PART_CONFIG = { start: 40, end: 42, next: "../methodica-ar-math-func-algebric-03-05/", prev: "../methodica-ar-math-func-algebric-03-03/" };

var COMPONENT_SLUG = 'methodica-ar-math-func-algebric-03-04';
var COMPONENT_ID = 4;

/* ═══════════════════ xAPI (720) - this component's configuration ═══════════════════ */

var XAPI_COMP_SLUG     = 'methodica-ar-math-func-algebric-03-04';
var XAPI_COMP_ID       = XAPI_ID_PREFIX + XAPI_COMP_SLUG + '/';     // must equal metadata `id`
var XAPI_METADATA_FILE = '../metadata/methodica-ar-math-func-algebric-03-04.json?v=2026122901ar';

/* ═══════════════════ the catalogue map (metadata/methodica-ar-math-func-algebric-03-04.json) ═══════════════════
   Read by the platform layer (../unit-js/20-xapi.js, 70-platform.js) at CALL time. `var`, never const/let.
   docs-and-tools/CATALOGUE-MAP.md. */

/* screen -> [item suffix, page within the item] */
var SCREEN_TO_SUBCONTENT = {
  40: ['001', 1],     // class-task launch
  41: ['001', 2],     // instructions
  42: ['001', 3]     // the notebook questions
};

/* engine question screen (QUESTIONS; embedded ones by their pseudo screen) -> [item, question key] */
var XAPI_QMAP = {};

/* class task, no question: success:true, no score (§6.4) */
var XAPI_EVAL_ITEMS = {};
