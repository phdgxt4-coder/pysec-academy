import json, re, sys

FLOWS = json.load(open(sys.argv[1], encoding='utf-8'))
p = sys.argv[2] if len(sys.argv) > 2 else 'content/python.js'
s = open(p, encoding='utf-8').read()


def find_object_bounds(text, start_idx):
    depth = 0
    i = start_idx
    open_idx = None
    while i >= 0:
        ch = text[i]
        if ch == '}':
            depth += 1
        elif ch == '{':
            if depth == 0:
                open_idx = i
                break
            depth -= 1
        i -= 1
    assert open_idx is not None
    depth = 0
    in_str = None
    esc = False
    j = open_idx
    while j < len(text):
        ch = text[j]
        if in_str:
            if esc:
                esc = False
            elif ch == '\\':
                esc = True
            elif ch == in_str:
                in_str = None
        else:
            if ch in ('"', "'"):
                in_str = ch
            elif ch == '{':
                depth += 1
            elif ch == '}':
                depth -= 1
                if depth == 0:
                    return open_idx, j
        j += 1
    raise ValueError('no close')


for lid, flow in FLOWS.items():
    m = re.search(r"""id["']?\s*:\s*['"]%s['"]""" % re.escape(lid), s)
    assert m, lid
    open_idx, close_idx = find_object_bounds(s, m.start())
    if 'flow:' in s[open_idx:close_idx]:
        print(lid, 'already has flow')
        continue
    s = s[:close_idx] + ',\n  flow: ' + json.dumps(flow, ensure_ascii=False, indent=4) + s[close_idx:]
    print(lid, 'inserted')

open(p, 'w', encoding='utf-8').write(s)
