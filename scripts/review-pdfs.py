"""Local-only PDF review contact sheets. Uses existing pypdf/Pillow and Poppler."""
import json
import shutil
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'work' / 'pdf-review'
OUT.mkdir(parents=True, exist_ok=True)
sources = {
    'product': ROOT / '\u5b8b\u96e8\u66c8+\u4ea7\u54c1\u9879\u76ee\u4f5c\u54c1\u96c6.pdf',
    'ual': ROOT / '\u4f26\u827a\u4ea4\u6d41\u4f5c\u54c1\u96c6.pdf',
}
for label, source in sources.items():
    reader = PdfReader(source)
    for page in range(1, len(reader.pages) + 1):
        if label == 'product' and page not in [2, 3, 4, 5, 7]:
            continue
        if label == 'ual' and page > 22:
            continue
        output = OUT / f'{label}-{page:02}'
        if not output.with_suffix('.png').exists():
            subprocess.run([shutil.which('pdftoppm'), '-f', str(page), '-l', str(page),
                            '-singlefile', '-scale-to', '1920', '-png', str(source), str(output)], check=True)
        print(f'Review rendered: {label} P{page}', flush=True)
    images = sorted(OUT.glob(f'{label}-*.png'))
    images = [image for image in images if 'sheet' not in image.name]
    for start in range(0, len(images), 6):
        batch = images[start:start+6]
        sheet = Image.new('RGB', (1440, 435 * ((len(batch)+1)//2)), 'white')
        draw = ImageDraw.Draw(sheet)
        for index, file in enumerate(batch):
            with Image.open(file) as img:
                img.thumbnail((720, 405))
                x, y = (index % 2) * 720, (index // 2) * 435
                sheet.paste(img, (x, y+26))
                draw.text((x+12, y+6), file.stem, fill='black')
        sheet.save(OUT / f'{label}-sheet-{start//6+1}.jpg', quality=90)
