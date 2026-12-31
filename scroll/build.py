import sys
import json, sys, re, glob, importlib.util
BOOKS = None
def study_data():
    D = json.load(open('scroll/study.json')); M = {}
    for f in sorted(glob.glob('scroll/study_more_*.py')):
        spec = importlib.util.spec_from_file_location('sm', f); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); M.update(m.MORE)
    for ai, A in enumerate(D):
        for wi, W in enumerate(A['weeks']):
            x = M.get(f"{ai+1}-{wi+1}")
            assert x, ('missing deeper study text', ai+1, wi+1)
            W['mean'] = [W['mean']] + x['mean']; W['life'] = [W['life']] + x['life']; W['pray'] = x['pray']
    return D
def pick_q():
    Q = {}
    for f in ('scroll/pick_q1.py', 'scroll/pick_q2.py') + tuple(sorted(glob.glob('scenes/more_[bc]*.py'))):
        spec = importlib.util.spec_from_file_location('pq', f); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); Q.update(m.Q)
    ids = re.findall(r'\{"id": "([a-z0-9-]+)", "title"', open('www/index.html', encoding='utf-8').read().split('const SCENES = ')[1].split('\n')[0])
    miss = [i for i in ids if i not in Q or len(Q[i]) != 3 or len(Q[i][1]) != 3 or len(Q[i][2]) != 3]; extra = []; Q = {k: v for k, v in Q.items() if k in ids}
    assert not miss and not extra, (miss, extra)
    return {k: {'t': v[0], 'me': v[1], 'us': v[2]} for k, v in Q.items()}
def day_data():
    spec = importlib.util.spec_from_file_location('dc', 'scroll/daily/check.py'); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); D = m.load()
    ids = re.findall(r'\{"id": "([a-z0-9-]+)", "title"', open('www/index.html', encoding='utf-8').read().split('const SCENES = ')[1].split('\n')[0])
    assert not [i for i in ids if i not in D], [i for i in ids if i not in D]
    def vs(t):
        o = []
        for x in filter(None, t.split(',')):
            a, _, b = x.partition('-'); o += list(range(int(a), int(b or a) + 1))
        return o
    first = [x['id'] for x in json.load(open('cartoon/stories.json'))]
    order = [i for i in first if i in ids]; rest = [i for i in ids if i not in order]
    fixed = json.load(open('scroll/daily/order.json')) if __import__('os').path.exists('scroll/daily/order.json') else []   # days already given out never move
    order = [i for i in fixed if i in ids] or order; order += [i for i in rest if i not in order]
    json.dump(order, open('scroll/daily/order.json', 'w'), indent=0)
    return 'const DAYX = ' + json.dumps({i: [vs(D[i][0])] + D[i][1:] for i in ids}, ensure_ascii=False, separators=(',', ':')) + ';\nconst DAY_ORDER = ' + json.dumps(order, separators=(',', ':')) + ';\n'
def map_data():
    sys.path.insert(0, 'scenes'); import places, scenes as sc
    at = dict(places.OLD); at.update(sc.PLACE)
    for k, v in at.items(): assert v in places.PL, (k, v)
    V = json.load(open('scenes/map_views.json'))
    return {'places': {k: list(v) for k, v in places.PL.items()}, 'at': at, 'stops': {k: list(v) for k, v in places.STOPS.items()},
            'nations': places.NATIONS, 'jesus': places.JESUS, 'paul': places.PAUL, 'water': places.WATER, 'views': V}
p = 'www/index.html'; s = open(p, encoding='utf-8').read()
# merged chapter notes
N = {}
for f in sorted(glob.glob('scroll/notes/n*.py')):
    spec = importlib.util.spec_from_file_location('m', f); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    for b, arr in m.N.items(): N[b] = arr
js = (open('scroll/scroll.js').read() + '\n' + open('scroll/community.js').read() + '\nconst STUDY = ' + json.dumps(study_data(), ensure_ascii=False, separators=(',', ':')) + ';\n' + open('scroll/study.js').read() + '\n' + open('scroll/together.js').read() + '\n' + open('scroll/howto.js').read() + '\n' + open('scroll/bridget.js').read() + '\nconst PICK_Q = ' + json.dumps(pick_q(), ensure_ascii=False, separators=(',', ':')) + ';\n' + open('scroll/pick.js').read() + '\n' + open('scroll/explore.js').read() + '\n' + open('scroll/home.js').read() + '\n' + day_data() + open('scroll/day.js').read() + '\nconst MAPD = ' + json.dumps(map_data(), ensure_ascii=False, separators=(',', ':')) + ';\n' + open('scroll/map.js').read()).replace('__CHN__', json.dumps(N, ensure_ascii=False))
css = open('scroll/scroll.css').read()
s = re.sub(re.escape('/* scroll-css:start */') + '.*?' + re.escape('/* scroll-css:end */\n'), '', s, flags=re.S)
s = re.sub(re.escape('/* scroll-js:start */') + '.*?' + re.escape('/* scroll-js:end */\n'), '', s, flags=re.S)
i = s.index('</style>'); s = s[:i] + '/* scroll-css:start */\n' + css + '\n/* scroll-css:end */\n' + s[i:]
anchor = '/* people-js:start */'; assert anchor in s
s = s.replace(anchor, '/* scroll-js:start */\n' + js + '\n/* scroll-js:end */\n' + anchor, 1)
if 'function sevenCardHTML_old' not in s:
    s = s.replace('function sevenCardHTML(){', 'function sevenCardHTML_old(){', 1).replace('function bindSeven(){', 'function bindSeven_old(){', 1)
if 'data-tab="pray"' not in s:
    s = s.replace('<button class="tab" data-tab="play">', '<button class="tab" data-tab="pray"><svg class="ico" viewBox="0 0 24 24"><use href="#i-hands"/></svg>Pray</button>\n      <button class="tab" data-tab="play">', 1)
s = s.replace('.tabbar{flex:none; display:grid; grid-template-columns:repeat(3,1fr)', '.tabbar{flex:none; display:grid; grid-template-columns:repeat(4,1fr)', 1)
if 'renderPray();' not in s.split('/* scroll-js:start */')[0]:
    s = s.replace('  else if(tab === "saved") renderSaved();', '  else if(tab === "pray") renderPray();\n  else if(tab === "saved") renderSaved();', 1)
    s = s.replace('  view.scrollTop = 0;\n  if(tab === "today"){ renderToday();', '  view.scrollTop = 0;\n  if(tab !== "pray") prStop();\n  if(tab === "today"){ renderToday();', 1)
open(p, 'w', encoding='utf-8').write(s)
print('notes books', len(N), 'chapters', sum(len(v) for v in N.values()))
# sanity: note count must equal chapter count for every book
_i = s.index('const BIBLE = ') + len('const BIBLE = ')
_B, _ = json.JSONDecoder().raw_decode(s[_i:])
_bad = [(k, len(N.get(k, [])), len(v)) for k, v in _B.items() if len(N.get(k, [])) != len(v)]
assert not _bad, _bad
print('note counts match BIBLE for all', len(_B), 'books')
