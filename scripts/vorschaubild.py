# Erzeugt public/og.jpg (1200x630): Vorschaubild für geteilte Links (WhatsApp, Mail, Messenger).
# Titelfoto, dunkler Schleier, Symbol, Name und Claim, mittig (übersteht quadratischen Zuschnitt). Einmal ausführen, wenn sich Foto, Name oder Symbol ändern:
#   python3 scripts/vorschaubild.py <titelfoto> "<Name>" "<Claim>" [x-Anteil 0..1]
# Braucht Pillow und rsvg-convert (Homebrew librsvg) für das Symbol aus public/favicon.svg.
import subprocess, sys, io
from PIL import Image, ImageDraw, ImageFont

foto, name, claim = sys.argv[1:4]
xanteil = float(sys.argv[4]) if len(sys.argv) > 4 else 0.5
W, H = 1200, 630

im = Image.open(foto).convert('RGB')
s = max(W / im.width, H / im.height)
im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
x = round((im.width - W) * xanteil); y = (im.height - H) // 2
im = im.crop((x, y, x + W, y + H))

# Dunkler Schleier zur Mitte hin: Text bleibt lesbar, auch wenn ein Messenger das Bild quadratisch mittig beschneidet.
schleier = Image.new('L', (W, H), 0)
ImageDraw.Draw(schleier).ellipse((W / 2 - 430, H / 2 - 300, W / 2 + 430, H / 2 + 300), fill=200)
from PIL import ImageFilter
schleier = schleier.filter(ImageFilter.GaussianBlur(90))
im = Image.composite(Image.new('RGB', (W, H), (16, 40, 30)), im, schleier)

png = subprocess.run(['rsvg-convert', '-w', '128', '-h', '128', 'public/favicon.svg'], capture_output=True, check=True).stdout
symbol = Image.open(io.BytesIO(png)).convert('RGBA')
im.paste(symbol, ((W - 128) // 2, 120), symbol)

d = ImageDraw.Draw(im)
F = '/System/Library/Fonts/Supplemental/'
def mitte(y, text, font, fill):
    w = d.textlength(text, font=font)
    d.text(((W - w) / 2, y), text, font=font, fill=fill)
groesse = 72
serif = ImageFont.truetype(F + 'Georgia Bold.ttf', groesse)
while d.textlength(name, font=serif) > 440:   # passt mit Rand in das mittlere Quadrat (630 px)
    groesse -= 2; serif = ImageFont.truetype(F + 'Georgia Bold.ttf', groesse)
kursiv = ImageFont.truetype(F + "Georgia Italic.ttf", 50)
mitte(282, name, serif, (255, 255, 255))
d.line((W / 2 - 50, 392, W / 2 + 50, 392), fill=(214, 168, 76), width=4)
mitte(414, claim, kursiv, (240, 234, 218))
im.save('public/og.jpg', quality=86, optimize=True, progressive=True)
print('public/og.jpg', im.size)
