import os, re, urllib.request, pathlib
root = pathlib.Path('.')
base = 'https://assaultr-504fb.web.app/'
seen = set()
todo = ['']
assets = set()
htmls = []
while todo:
    rel = todo.pop()
    url = urllib.request.urljoin(base, rel)
    if rel in seen: continue
    seen.add(rel)
    print('FETCH', rel or 'index.html')
    try:
        data = urllib.request.urlopen(url).read()
    except Exception as e:
        print('FAIL', url, e)
        continue
    text = None
    try:
        text = data.decode('utf-8')
    except Exception:
        try:
            text = data.decode('utf-16')
        except Exception:
            text = data.decode('latin-1')
    if rel == '':
        out = root / 'index.html'
    else:
        out = root / rel
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(text, encoding='utf-8')
    htmls.append(out)
    for m in re.finditer(r'(?:src|href)=\"([^\"]+)\"', text):
        ref = m.group(1)
        if ref.startswith('http://') or ref.startswith('https://'):
            continue
        if ref.startswith('mailto:') or ref.startswith('javascript:'):
            continue
        if ref.lower().endswith('.html'):
            newrel = os.path.normpath(os.path.join(os.path.dirname(rel), ref)).replace('\\','/')
            todo.append(newrel)
        else:
            assets.add(os.path.normpath(os.path.join(os.path.dirname(rel), ref)).replace('\\','/'))
    for m in re.finditer(r'url\(([^\)]+)\)', text):
        ref = m.group(1).strip('"\'')
        if ref.startswith('http://') or ref.startswith('https://'): continue
        assets.add(os.path.normpath(os.path.join(os.path.dirname(rel), ref)).replace('\\','/'))
for asset in sorted(assets):
    if asset == '': continue
    print('ASSET', asset)
    url = urllib.request.urljoin(base, asset)
    target = root / asset
    target.parent.mkdir(parents=True, exist_ok=True)
    try:
        data = urllib.request.urlopen(url).read()
        with open(target, 'wb') as f:
            f.write(data)
    except Exception as e:
        print('FAIL ASSET', asset, e)
