"""Reproducible, local-only extraction of approved portfolio pages.

Run with Python containing Pillow/pypdf and pdftoppm on PATH.
Only explicit source pages are rendered. Original files are read-only.
Public PDFs are rebuilt from rendered pages to exclude hidden source objects.
"""
import hashlib
import json
import logging
import re
import shutil
import subprocess
from pathlib import Path
from PIL import Image
from pypdf import PdfReader, PdfWriter

logging.getLogger('pypdf').setLevel(logging.ERROR)
ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT / 'work' / 'pdf-review'
PUBLIC = ROOT / 'public' / 'projects'
SOURCES = {
    'product': ROOT / '\u5b8b\u96e8\u66c8+\u4ea7\u54c1\u9879\u76ee\u4f5c\u54c1\u96c6.pdf',
    'ual': ROOT / '\u4f26\u827a\u4ea4\u6d41\u4f5c\u54c1\u96c6.pdf',
}
SELECTIONS = {
    'repose': [('product', 5)],
    'moonlit-mall': [('ual', n) for n in range(1, 11)],
    'emocube': [('ual', n) for n in range(11, 19)],
    'fitparty': [('product', n) for n in range(2, 5)] + [('ual', n) for n in range(19, 23)],
    'music-blind-box': [('product', 7)],
}
# Coordinates are fractions of the complete original page, never redrawn.
CROPS = {
    'repose': [
        ('cover', 'product', 5, [0.35, 0.305, 0.955, 0.71], '情绪形态总览与编辑界面'),
        ('outcome-01', 'product', 5, [0.357, 0.312, 0.75, 0.70], '情绪形态陈列界面'),
        ('outcome-02', 'product', 5, [0.76, 0.312, 0.952, 0.704], '情绪记录与形态编辑界面'),
        ('motif-reference', 'product', 5, [0.411, 0.378, 0.431, 0.433], '情绪形态截图参考，非独立 SVG'),
    ],
    'moonlit-mall': [
        ('cover', 'ual', 1, [0, 0, 1, 1], 'Moonlit Mall 原项目封面'),
        ('outcome-01', 'ual', 8, [0, 0, 1, 1], '商城页面与睡眠币兑换流程'),
        ('outcome-02', 'ual', 9, [0, 0, 1, 1], '消费小票与海报'),
        ('outcome-03', 'ual', 10, [0, 0, 1, 1], '虚构商品渲染成果'),
        ('motif-reference', 'ual', 5, [0.852, 0.684, 0.94, 0.855], '睡眠币原版画面裁切，保留背景'),
    ],
    'emocube': [
        ('cover', 'ual', 11, [0, 0, 1, 1], 'EmoCube 原项目封面'),
        ('outcome-01', 'ual', 16, [0, 0, 1, 1], '九个情绪角色及其分类'),
        ('outcome-02', 'ual', 17, [0, 0, 1, 1], '情绪日记与情绪轮界面'),
        ('outcome-03', 'ual', 18, [0, 0, 1, 1], '情绪签卡与 AR 应用情境'),
        ('motif-reference', 'ual', 16, [0.234, 0.39, 0.365, 0.624], '情绪角色卡裁切，保留底板'),
    ],
    'fitparty': [
        ('cover', 'product', 2, [0, 0, 1, 0.165], 'FitParty 中文原项目封面'),
        ('outcome-01', 'ual', 21, [0, 0, 1, 1], '美食抽奖机与饮食灵感'),
        ('outcome-02', 'ual', 22, [0, 0, 1, 1], '健康任务、进度和打卡界面'),
        ('outcome-03', 'product', 4, [0.43, 0.29, 0.94, 0.401], '抽奖机与转盘交互说明'),
        ('motif-reference', 'ual', 21, [0.303, 0.254, 0.482, 0.774], '美食抽奖机界面裁切，保留 UI 背景'),
    ],
    'music-blind-box': [
        ('cover', 'product', 7, [0, 0.008, 1, 0.214], '音乐盲盒原项目封面'),
        ('outcome-01', 'product', 7, [0, 0.69, 1, 0.795], '复古播放器与盲盒抽取'),
        ('outcome-02', 'product', 7, [0, 0.797, 1, 0.894], '盲盒制作与卡片式抽取'),
        ('outcome-03', 'product', 7, [0, 0.895, 1, 1], '盲盒收藏架与播放器细节'),
        ('motif-reference', 'product', 7, [0.68, 0.448, 0.87, 0.514], '蓝色音乐盲盒截图参考，非独立模型'),
    ],
}

def digest(file):
    return hashlib.sha256(file.read_bytes()).hexdigest()

def export():
    WORK.mkdir(parents=True, exist_ok=True)
    before = {key: digest(file) for key, file in SOURCES.items()}
    readers = {key: PdfReader(file) for key, file in SOURCES.items()}
    assets = {}
    privacy_findings = []
    for slug, selections in SELECTIONS.items():
        folder = PUBLIC / slug
        (folder / 'pages').mkdir(parents=True, exist_ok=True)
        rendered = {}
        page_assets = []
        writer = PdfWriter()
        for number, (source, original_page) in enumerate(selections, 1):
            page = readers[source].pages[original_page-1]
            width = 2560 if float(page.mediabox.height) > float(page.mediabox.width) else 3840
            stem = f'{source}-{original_page:02}-{width}'
            png = WORK / f'{stem}.png'
            if not png.exists():
                subprocess.run([shutil.which('pdftoppm'), '-f', str(original_page), '-l', str(original_page),
                                '-singlefile', '-scale-to-x', str(width), '-scale-to-y', '-1',
                                '-png', str(SOURCES[source]), str(WORK / stem)], check=True)
            with Image.open(png) as img:
                img = img.convert('RGB')
                relative = f'projects/{slug}/pages/{number:02}-{source}-p{original_page:02}.webp'
                img.save(ROOT / 'public' / relative, 'WEBP', quality=93, method=6)
                page_assets.append({'src': relative, 'width': img.width, 'height': img.height,
                                    'source': source, 'sourcePage': original_page,
                                    'supplemental': slug == 'fitparty' and source == 'ual'})
                # A new image-only document carries no source text layers, links, metadata or attachments.
                intermediate = WORK / f'{slug}-{number:02}-public-page.pdf'
                img.save(intermediate, 'PDF', resolution=144, quality=95, subsampling=0)
                writer.add_page(PdfReader(intermediate).pages[0])
            rendered[(source, original_page)] = png
            text = page.extract_text() or ''
            hits = re.findall(r'(?<!\d)1[3-9]\d{9}(?!\d)|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}', text)
            if hits:
                privacy_findings.append({'project': slug, 'source': source, 'page': original_page, 'count': len(hits)})
            print(f'Exported {slug}: {source} P{original_page}', flush=True)
        writer.add_metadata({'/Title': slug, '/Author': '', '/Subject': 'Selected project pages', '/Creator': 'Portfolio asset preparation'})
        pdf_relative = f'projects/{slug}/{slug}.pdf'
        with (ROOT / 'public' / pdf_relative).open('wb') as stream:
            writer.write(stream)
        crops = {}
        for name, source, page, bounds, alt in CROPS[slug]:
            with Image.open(rendered[(source, page)]) as img:
                w, h = img.size
                crop = img.crop(tuple(round(v * (w if i % 2 == 0 else h)) for i, v in enumerate(bounds))).convert('RGB')
                # Never enlarge a crop to pretend it contains more detail.
                if name == 'cover': crop.thumbnail((1920, 1920))
                elif name.startswith('outcome'): crop.thumbnail((2560, 2560))
                relative = f'projects/{slug}/{name}.webp'
                crop.save(ROOT / 'public' / relative, 'WEBP', quality=95, method=6)
                crops[name] = {'src': relative, 'width': crop.width, 'height': crop.height,
                               'source': source, 'sourcePage': page, 'crop': bounds, 'alt': alt}
        assets[slug] = {'cover': crops['cover'], 'outcomes': [v for k, v in crops.items() if k.startswith('outcome')],
                        'motif': {'status': 'reference-only', 'finalAsset': None, 'reference': crops['motif-reference']},
                        'pages': page_assets, 'pdf': {'src': pdf_relative, 'pageCount': len(selections), 'type': 'rasterized-selected-pages'}}
        (folder / 'manifest.json').write_text(json.dumps(assets[slug], ensure_ascii=False, indent=2), encoding='utf-8')
    assert before == {key: digest(file) for key, file in SOURCES.items()}, 'Original PDF changed'
    report = {'originalsUnchanged': True, 'sourceHashes': before, 'selectedPages': sum(map(len, SELECTIONS.values())),
              'privacyTextFindings': privacy_findings, 'visualReviewRequired': True,
              'publicPdfFormat': 'Image-only, 144 dpi placement; source hidden content not copied'}
    (WORK / 'export-report.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
    (ROOT / 'src' / 'data' / 'project-assets.json').write_text(json.dumps(assets, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps({'projects': len(assets), 'pages': report['selectedPages'], 'originalsUnchanged': True, 'privacyTextFindings': privacy_findings}), flush=True)

if __name__ == '__main__':
    export()
