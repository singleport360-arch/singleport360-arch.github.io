from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

root = Path(r'E:\公众号文章\品牌建设')
out = root / 'app' / 'public' / 'images'
out.mkdir(parents=True, exist_ok=True)
for src in (root / '理论插图_源').glob('*.png'):
    image = Image.open(src).convert('RGB')
    image.thumbnail((1800, 1800), Image.Resampling.LANCZOS)
    image.save(out / f'{src.stem}.webp', 'WEBP', quality=86, method=6)
    print(src.stem, image.size, (out / f'{src.stem}.webp').stat().st_size)

width, height = 1200, 630
image = Image.new('RGB', (width, height), '#f5f6f2')
draw = ImageDraw.Draw(image)
font_path = r'C:\Windows\Fonts\msyh.ttc'
font_bold_path = r'C:\Windows\Fonts\msyhbd.ttc'
font_title = ImageFont.truetype(font_bold_path if Path(font_bold_path).exists() else font_path, 66)
font_sub = ImageFont.truetype(font_path, 31)
font_small = ImageFont.truetype(font_path, 21)
draw.text((68, 62), '郭铭川', font=font_small, fill='#174a8b')
draw.text((64, 132), '让名字归几何。', font=font_title, fill='#111111')
draw.text((68, 242), '同轴入路腹腔镜的几何认知理论体系', font=font_sub, fill='#111111')
draw.text((68, 302), 'COAXIAL-ACCESS LAPAROSCOPY · VPR · FOUR PRINCIPLES', font=font_small, fill='#55554f')
center = (930, 320)
for point in [(790, 145), (1070, 145), (770, 470), (1090, 470)]:
    draw.line([center, point], fill='#174a8b', width=3)
    draw.ellipse((point[0]-24, point[1]-24, point[0]+24, point[1]+24), outline='#111111', width=3)
draw.ellipse((center[0]-70, center[1]-70, center[0]+70, center[1]+70), outline='#174a8b', width=3)
draw.ellipse((center[0]-17, center[1]-17, center[0]+17, center[1]+17), fill='#ff5f1f')
draw.text((68, 548), 'MINGCHUAN GUO / ACADEMIC ARCHIVE', font=font_small, fill='#55554f')
image.save(root / 'app' / 'public' / 'og-cover.png', optimize=True)
print('og-cover.png', (root / 'app' / 'public' / 'og-cover.png').stat().st_size)
