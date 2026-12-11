"""Install the reviewed image set and record real image dimensions; never upscale."""
from pathlib import Path
from PIL import Image
import json
import shutil

ROOT = Path(__file__).resolve().parent.parent
IMAGES = ROOT / 'public/assets/images'
BACKUP = ROOT / 'design-assets/legacy-image-originals'
REPORTS = ROOT.parent / 'reports'
REPLACEMENTS = {
    'hero-fusion': 'hvac-plant-room',
    'residential-scene': 'hvac-wall-split',
    'commercial-scene': 'hvac-cassette',
    'industrial-scene': 'hvac-plant-room',
    'residential-system': 'hvac-split-service',
    'commercial-system': 'hvac-cassette',
    'industrial-system': 'hvac-plant-room',
    'advice-01': 'hvac-wall-split',
    'advice-02': 'hvac-condensate',
    'advice-03': 'hvac-cassette',
    'advice-04': 'hvac-vrf',
    'advice-05': 'hvac-ducted-zoning',
    'advice-06': 'hvac-chiller',
    'advice-07': 'hvac-pumps',
    'advice-08': 'hvac-hydronic-detail',
    'advice-09': 'hvac-bms',
    'advice-10': 'hvac-ducted',
    'home-guide-room': 'hvac-wall-split',
    'home-guide-dripping': 'hvac-condensate',
    'home-guide-cassette-leak': 'hvac-cassette',
    'home-guide-chilled-water': 'hvac-hydronic-detail',
    'home-guide-bms': 'hvac-bms',
    'home-guide-maintenance': 'hvac-plant-room',
    'home-guide-pumps': 'hvac-pumps',
    'home-guide-replacement': 'hvac-split-service',
    'home-guide-zoning': 'hvac-ducted-zoning',
    'home-cover-residential': 'hvac-wall-split',
    'home-cover-commercial': 'hvac-cassette',
    'home-cover-industrial': 'hvac-rooftop-chiller',
}

BACKUP.mkdir(parents=True, exist_ok=True)
manifest = []
for old, new in REPLACEMENTS.items():
    target, source = IMAGES / f'{old}.webp', IMAGES / f'{new}.webp'
    if not source.is_file():
        raise FileNotFoundError(source)
    saved = BACKUP / target.name
    if not saved.exists():
        shutil.copy2(target, saved)
    before = Image.open(saved)
    shutil.copy2(source, target)
    after = Image.open(target)
    manifest.append({
        'asset': old, 'replacement': new,
        'before': {'width': before.width, 'height': before.height, 'bytes': saved.stat().st_size},
        'after': {'width': after.width, 'height': after.height, 'bytes': target.stat().st_size},
    })

generated = []
for source in sorted((ROOT / 'design-assets/image-originals').glob('hvac-*.png')):
    image = Image.open(source).convert('RGB')
    full = IMAGES / f'{source.stem}.webp'
    if not full.exists():
        raise FileNotFoundError(full)
    for width in (640, 960):
        if width >= image.width:
            continue
        delivery = image.resize((width, round(image.height * width / image.width)), Image.Resampling.LANCZOS)
        delivery.save(IMAGES / f'{source.stem}-{width}.webp', 'WEBP', quality=89, method=6)
    generated.append({'asset': source.stem, 'width': image.width, 'height': image.height, 'bytes': full.stat().st_size})

dimensions = {}
for path in sorted(IMAGES.glob('*.webp')):
    with Image.open(path) as image:
        dimensions[path.stem] = [image.width, image.height]
typescript = '// Generated from the actual delivered raster files by refresh-image-assets.py.\n'
typescript += 'export const imageDimensions: Record<string, readonly [number, number]> = '
typescript += json.dumps(dimensions, ensure_ascii=False, indent=2) + ';\n'
(ROOT / 'src/image-dimensions.ts').write_text(typescript, encoding='utf-8')
(REPORTS / 'image-replacement-manifest.json').write_text(json.dumps({
    'generated': generated,
    'replaced': manifest,
    'mode': 'Built-in image_gen; native masters; WebP conversion and downsampling only',
    'preserved': 'Existing clear home scenes, skyline, current About/Insights/FAQ hero images and brand marks',
}, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps({'generated': len(generated), 'replaced': len(manifest), 'dimensionRecords': len(dimensions)}))
