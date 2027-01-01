# Contact sheet of given batches: python3 scenes/sheet.py more_c3 more_c4 -> /tmp/art.jpg
import sys, json, importlib; sys.dont_write_bytecode = True; sys.path.insert(0, 'scenes')
from PIL import Image, ImageDraw
xm = json.load(open('www/scenes/x.json')); L = []
for m in sys.argv[1:]:
    for x in importlib.import_module(m).NEW: L += [f'{x[0]}.jpg'] + [f'x/{x[0]}-{k}.jpg' for k in range(xm.get(x[0], 0))]
o = Image.new('RGB', (7 * 250, (len(L) + 6) // 7 * 210), 'white'); d = ImageDraw.Draw(o)
for i, f in enumerate(L):
    im = Image.open('www/scenes/' + f); im.thumbnail((240, 185)); x, y = i % 7 * 250, i // 7 * 210; o.paste(im, (x, y + 16)); d.text((x, y + 2), f, fill='red')
o.save('/tmp/art.jpg', quality=80); print(len(L))
