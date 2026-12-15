# real-cart test: python3 cart.py '<json items>' ; prints lines and total. One fresh cookie jar per run.
import json, subprocess, sys, os, tempfile, time
jar = tempfile.mktemp(dir=os.path.dirname(os.path.abspath(__file__)), suffix='.jar')
def call(args):
    r = subprocess.run(['curl', '-s', '-m', '40', '-b', jar, '-c', jar, '-H', 'Accept: application/json'] + args + ['-w', '\n%{http_code}'], capture_output=True, text=True)
    body, code = r.stdout.rsplit('\n', 1); return code, body
for label, items in json.loads(sys.argv[1]).items():
    if os.path.exists(jar): os.remove(jar)
    code, body = call(['-H', 'Content-Type: application/json', '-X', 'POST', 'https://maisoncroyez.com/cart/add.js', '-d', json.dumps({'items': items})])
    if code != '200': print(label, '| ADD', code, body[:160]); time.sleep(3); continue
    time.sleep(1.5)
    code, body = call(['https://maisoncroyez.com/cart.js'])
    if code != '200': print(label, '| CART', code, body[:120]); continue
    c = json.loads(body)
    print(label, '| total', c['total_price'] / 100, '| discount', c['total_discount'] / 100)
    for i in c['items']:
        sp = (i.get('selling_plan_allocation') or {}).get('selling_plan', {}).get('name')
        print('    %-44s x%d  %7.2f  %s %s' % (i['title'][:44], i['quantity'], i['final_line_price'] / 100, sp or 'one-time', [d['title'] for d in i.get('discounts', [])] + [a['discount_application']['title'] for a in i.get('line_level_discount_allocations', [])]))
    time.sleep(3)
if os.path.exists(jar): os.remove(jar)
