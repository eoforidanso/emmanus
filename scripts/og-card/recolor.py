# Recolours the linocut in brand colours (option A: forest + gold, picked 2026-12-13).
# python3 scripts/og-card/recolor.py <original linocut.png> <out folder>  -> A_forest_gold.png

import sys
from PIL import Image, ImageOps
src = Image.open(sys.argv[1]).convert("L")
src = ImageOps.autocontrast(src, cutoff=1)
def ramp(stops):
    lut=[]
    for i in range(256):
        t=i/255
        for (a,ca),(b,cb) in zip(stops,stops[1:]):
            if a<=t<=b:
                u=(t-a)/(b-a) if b>a else 0
                lut.append(tuple(round(ca[k]+(cb[k]-ca[k])*u) for k in range(3))); break
    return lut
def hx(h): return tuple(int(h[i:i+2],16) for i in (1,3,5))
opts = {
 "A_forest_gold": [(0,hx("#0f2f2a")),(0.5,hx("#4f6b52")),(0.8,hx("#c9a875")),(1,hx("#f6f2ea"))],
 "B_gold_cream":  [(0,hx("#0f2f2a")),(0.45,hx("#8a6a35")),(0.75,hx("#c9a875")),(1,hx("#f6f2ea"))],
 "C_forest_sage": [(0,hx("#0b2420")),(0.45,hx("#2f5a4f")),(0.75,hx("#9fb8a6")),(1,hx("#eef0e6"))],
}
for name,stops in opts.items():
    lut=ramp(stops)
    out=Image.new("RGB",src.size)
    out.putdata([lut[p] for p in src.getdata()])
    out.save(f"{sys.argv[2]}/{name}.png")
