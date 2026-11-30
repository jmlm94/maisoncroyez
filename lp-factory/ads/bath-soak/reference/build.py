#!/usr/bin/env python3
"""guide.src.html + the small pictures in web/ (from make-pack.py) -> bath-soak-reference.html, one file for the artifact."""
import base64, importlib.util, os, re, sys
D = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('pack', os.path.join(D, 'make-pack.py'))
src = open(os.path.join(D, 'guide.src.html'), encoding='utf-8').read()
# the single pictures and their captions come from the list in make-pack.py, so the page and the files cannot drift apart
refs = re.findall(r"\('(\d\d-[a-z-]+)', '[^']+', '([^']+)'\)", open(os.path.join(D, 'make-pack.py'), encoding='utf-8').read())
assert len(refs) == 16, len(refs)
grid = '\n    '.join('<figure><img src="{{web:%s}}" alt="%s" width="560" height="560" loading="lazy"><figcaption><b>%s.jpg</b>%s</figcaption></figure>' % (n, c, n, c) for n, c in refs)
out = src.replace('<!--GRID-->', grid)
def web(m):
    p = os.path.join(D, 'web', m.group(1) + '.webp'); assert os.path.exists(p), p
    return 'data:image/webp;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
out = re.sub(r'\{\{web:([a-z0-9-]+)\}\}', web, out)
left = re.findall(r'\{\{[^}]+\}\}', out)
if left: sys.exit('unresolved: ' + ', '.join(sorted(set(left))))
assert '·' not in out, 'middle dot in the page'
open(os.path.join(D, 'bath-soak-reference.html'), 'w', encoding='utf-8').write(out)
print('built', len(out) // 1024, 'KB,', len(refs), 'single pictures')
