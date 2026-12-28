"""Build index.html from template.html + data.json + built-in fonts.
Usage: python3 src/build.py [<fonts-dir> <form-url> <out.html>]"""
import base64, hashlib, json, sys, pathlib, re

here = pathlib.Path(__file__).parent
if len(sys.argv) == 1:
    fonts_dir = None
    form_url = (here/'formurl.txt').read_text(encoding='utf8').strip()
    out = here.parent/'index.html'
elif len(sys.argv) == 4:
    fonts_dir, form_url, out = pathlib.Path(sys.argv[1]), sys.argv[2], sys.argv[3]
else:
    raise SystemExit(__doc__)
if not re.fullmatch(r'https://docs\.google\.com/forms/[a-zA-Z0-9_/?.=&-]+', form_url):
    raise ValueError("Expected a Google Forms URL")

faces = [
    ('Inter', 400, 'fontsource-inter-5.1.0/files/inter-latin-400-normal.woff2'),
    ('Inter', 500, 'fontsource-inter-5.1.0/files/inter-latin-500-normal.woff2'),
    ('Inter', 600, 'fontsource-inter-5.1.0/files/inter-latin-600-normal.woff2'),
    ('Inter', 700, 'fontsource-inter-5.1.0/files/inter-latin-700-normal.woff2'),
    ('JetBrains Mono', 400, 'fontsource-jetbrains-mono-5.1.0/files/jetbrains-mono-latin-400-normal.woff2'),
    ('JetBrains Mono', 500, 'fontsource-jetbrains-mono-5.1.0/files/jetbrains-mono-latin-500-normal.woff2'),
]
if fonts_dir is None:
    old = out.read_text(encoding='utf8')
    embedded = re.findall(r"^@font-face\{[^\n]+\}\n", old, re.MULTILINE)
    if len(embedded) != len(faces):
        raise ValueError("Missing embedded fonts. Supply a Fontsource directory.")
    css = ''.join(embedded)
else:
    css = ''.join(
        f"@font-face{{font-family:'{n}';font-style:normal;font-weight:{w};font-display:swap;"
        f"src:url(data:font/woff2;base64,{base64.b64encode((fonts_dir / p).read_bytes()).decode()}) format('woff2')}}\n"
        for n, w, p in faces)

data = json.loads((here / 'data.json').read_text(encoding='utf8'))
codes = [b['code'] for b in data['benchmarks']]
assert len(codes) == len(set(codes)), 'duplicate codes'
assert len({b['slug'] for b in data['benchmarks']}) == len(codes)
# Only publish the reviewed taxonomy data.
approved = {b['code']: b['taxonomy'] for b in data['benchmarks'] if b.get('scope')}
digest = hashlib.sha256(json.dumps(approved, sort_keys=True).encode()).hexdigest()
if digest != 'e422035a16ff7ce5d0a97cd5a2266479035fa7ecb1852860e6ee34c65cddae9d':
    raise ValueError(f"Review taxonomy changes before approving this digest: {digest}")
public_keys = {'slug', 'code', 'name', 'area', 'shared', 'status', 'example', 'description',
               'paper', 'examples', 'taxonomy', 'team', 'scope'}
for b in data['benchmarks']:
    if set(b) - public_keys:
        raise ValueError(f"Unexpected domain metadata for {b['code']}")
    if b['taxonomy'] and not b.get('scope'):
        raise ValueError(f"Missing scope for {b['code']}")
    for group in b['taxonomy']:
        labels = group['categories']
        assert group['direction'] and labels and len(set(labels)) == len(labels)
assert {b['area'] for b in data['benchmarks']} <= {a['id'] for a in data['areas']}
html = (here / 'template.html').read_text(encoding='utf8')
for key,src in [('__CSS__','style.css'),('__APP__','app.js')]:
    html = html.replace(key,(here/src).read_text(encoding='utf8'))
html = html.replace('__FONTS__', css).replace("'__FORMURL__'", json.dumps(form_url).replace('"', "'"))
html = html.replace('__DATA__', json.dumps(data, ensure_ascii=False, indent=1).replace('</', '<\\/'))
html = html.replace('__DOMAIN_COUNT__', str(len(codes))).replace('__FIELD_COUNT__', str(len(data['areas'])))
pathlib.Path(out).write_bytes(html.encode('utf8'))
print(f'{out}: {len(html)//1024} KB, {len(data["benchmarks"])} domains')
