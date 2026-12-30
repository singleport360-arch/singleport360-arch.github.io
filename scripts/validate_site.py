from pathlib import Path
from bs4 import BeautifulSoup
import json

root = Path(__file__).resolve().parents[1]
dist = root / 'dist'
errors = []
report = []
for html_path in sorted(dist.glob('*.html')):
    if html_path.name.startswith('google') and html_path.name.endswith('.html'):
        verification = html_path.read_text(encoding='utf-8').strip()
        if verification != f'google-site-verification: {html_path.name}':
            errors.append(f'{html_path.name}: invalid Google site-verification content')
        report.append(f'{html_path.name}: Google site-verification file')
        continue
    soup = BeautifulSoup(html_path.read_text(encoding='utf-8'), 'html.parser')
    ids = [tag.get('id') for tag in soup.find_all(attrs={'id': True})]
    if len(ids) != len(set(ids)):
        errors.append(f'{html_path.name}: duplicate IDs')
    if not soup.find('meta', attrs={'name': 'viewport'}):
        errors.append(f'{html_path.name}: missing viewport')
    for script in soup.find_all('script', attrs={'type': 'application/ld+json'}):
        try:
            json.loads(script.string or script.get_text())
        except Exception as exc:
            errors.append(f'{html_path.name}: invalid JSON-LD: {exc}')
    for image in soup.find_all('img'):
        if not image.get('alt'):
            errors.append(f'{html_path.name}: image missing alt: {image.get("src")}')
        target = (dist / image.get('src', '').replace('./', '')).resolve()
        if not target.exists():
            errors.append(f'{html_path.name}: missing image {image.get("src")}')
    for link in soup.find_all('a', href=True):
        href = link['href']
        if href == '#':
            errors.append(f'{html_path.name}: placeholder link')
        if href.startswith(('http:', 'https:', 'mailto:', 'tel:')):
            continue
        path_part, _, anchor = href.partition('#')
        target_path = html_path if not path_part else (dist / path_part.replace('./', '')).resolve()
        if not target_path.exists():
            errors.append(f'{html_path.name}: broken internal link {href}')
        elif anchor and target_path.suffix == '.html':
            target_soup = soup if target_path == html_path else BeautifulSoup(target_path.read_text(encoding='utf-8'), 'html.parser')
            if not target_soup.find(id=anchor):
                errors.append(f'{html_path.name}: missing anchor {href}')
    report.append(f'{html_path.name}: {html_path.stat().st_size:,} bytes, {len(soup.get_text(" ", strip=True)):,} text chars')

for required in ['robots.txt', 'sitemap.xml', 'llms.txt', 'og-cover.png', '.nojekyll']:
    if not (dist / required).exists():
        errors.append(f'missing public file: {required}')

print('\n'.join(report))
if errors:
    print('\nERRORS:')
    print('\n'.join(errors))
    raise SystemExit(1)
print('\nPASS: HTML, JSON-LD, internal links, anchors, images and SEO files verified.')
