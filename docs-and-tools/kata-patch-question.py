"""kata-patch-question.py — change ONE question's correctAnswers in Kata, the way approved item changes go (one item PATCH
carrying the item's full question list as Kata has it, only the target changed). Written 2026-12-13 for
methodica-math-func-algebric-03 05-002 q1 on QA/2026-11-12_ratio-05-kata-performance/tools/kata_send.py.

    python -I docs-and-tools/kata-patch-question.py <componentSlug> <itemSuffix> <qKey> '<json correctAnswers>' [--dry]

Reads the key from $KATA_API_KEY. GETs the component (status) and the item fresh, PATCHes
/api/v1/component/item with {"questions": [...]} (QuestionIn fields only), reads back the pattern and the status, and stops
if the status changed. Never shipped (docs-and-tools/ is outside the package).
"""
import json, os, sys, urllib.request, urllib.parse
sys.stdout.reconfigure(encoding='utf-8')
args = [a for a in sys.argv[1:] if a != '--dry']; dry = '--dry' in sys.argv
comp_slug, item_suffix, qkey, new_ca = args[0], args[1], args[2], json.loads(args[3])
KEY = os.environ['KATA_API_KEY'].strip(); BASE = 'https://kata.cet.ac.il/api/v1'
PREFIX = 'https://lomdot.education.gov.il/metodica/720active/math/func-algebric/03/'
ck = PREFIX + comp_slug + '/'; ik = PREFIX + comp_slug + '/' + comp_slug + '-' + item_suffix + '/'
F = ['questionId', 'questionType', 'questionText', 'answers', 'correctAnswers']

def call(m, path, q, body=None):
    url = BASE + path + '?' + urllib.parse.urlencode(q)
    data = json.dumps(body, ensure_ascii=False).encode() if body is not None else None
    r = urllib.request.Request(url, data=data, method=m, headers={'User-Agent': 'curl/8.9.1', 'Accept': 'application/json', 'X-API-Key': KEY, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(r) as resp: return resp.status, json.loads(resp.read() or b'null')
    except urllib.error.HTTPError as e: return e.code, e.read().decode('utf-8', 'replace')[:500]

st, comp = call('GET', '/component', {'componentKey': ck}); s0 = comp.get('status') if st == 200 else None
st, item = call('GET', '/component/item', {'componentKey': ck, 'itemKey': ik})
if st != 200: sys.exit('STOP GET item %s %s' % (st, item))
qs = [{f: q.get(f) for f in F} for q in item['questions']]
hit = [q for q in qs if q['questionId'].rstrip('/').rsplit('/', 1)[-1] == qkey]
if len(hit) != 1: sys.exit('STOP: %s not found once' % qkey)
print('component', comp_slug, 'status', s0, '| item', item_suffix, '|', len(qs), 'questions')
print('before', qkey, hit[0]['questionType'], hit[0]['correctAnswers'], '| pattern', [q.get('correctXapiResponsesPattern') for q in item['questions'] if q['questionId'] == hit[0]['questionId']][0])
hit[0]['correctAnswers'] = new_ca
print('after ', qkey, new_ca)
if dry: print('DRY RUN - nothing sent'); sys.exit(0)
st, res = call('PATCH', '/component/item', {'componentKey': ck, 'itemKey': ik}, {'questions': qs})
print('PATCH', st)
if st not in (200, 204): sys.exit('STOP %s' % res)
st, item2 = call('GET', '/component/item', {'componentKey': ck, 'itemKey': ik})
for q in item2['questions']:
    k = q['questionId'].rstrip('/').rsplit('/', 1)[-1]
    print('  ', k, q['questionType'], 'correctAnswers', q.get('correctAnswers'), 'pattern', q.get('correctXapiResponsesPattern'))
others_same = all({f: a.get(f) for f in F} == {f: b.get(f) for f in F} for a, b in zip(item['questions'], item2['questions']) if a['questionId'] != hit[0]['questionId'])
print('  other questions unchanged:', others_same)
st, comp = call('GET', '/component', {'componentKey': ck}); s1 = comp.get('status') if st == 200 else None
print('  component status', s0, '->', s1)
if s0 != s1 or not others_same: sys.exit(2)
