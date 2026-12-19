# Keep every Who's Who story in order: family history first, then who they were, then their life,
# and only at the end why it matters.
import re
from family import FAM
LATE = re.compile(r'^(Why |What made |What does |What the Bible does not say)', re.I)
def linear(pid, intro, outro):
    intro = [list(s) for s in intro]; outro = [list(s) for s in outro]
    early = [s for s in intro if not LATE.match(s[0])]; late = [s for s in intro if LATE.match(s[0])]
    f = FAM.get(pid)
    head = [[f[0], f[1]] + ([list(f[2])] if len(f) > 2 and f[2] else [])] if f else []
    return head + early, late + outro
