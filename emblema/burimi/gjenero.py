import os
import math, sys
import os
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from justitia import justitia
from fontTools.ttLib import TTFont
f=TTFont(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'fonts', 'archivo-latin-standard-normal.woff2'))
cmap=f.getBestCmap(); hm=f['hmtx']; upm=f['head'].unitsPerEm
def tw(s,size,ls=0): return sum(hm[cmap[ord(c)]][0] for c in s)/upm*size + ls*(len(s))

THEMES = {
    # gold on black, like the client's original badge (default)
    'ari':  dict(NAVY='#141210', DEEP='#050505', LIFT='#2B2418', ACC='url(#gold)', PAPER='url(#gold)', WHITE='url(#goldHi)', INK='#1C1812', BB='bb-ari.png', SUFFIX=''),
    # navy, matching the business card
    'navy': dict(NAVY='#1F3F66', DEEP='#18324F', LIFT='#2D5585', ACC='#B9D3EB', PAPER='#F2EFE8', WHITE='#FFFFFF', INK='#24497A', BB='bb-krem.png', SUFFIX='-navy'),
}
GOLD_DEFS = '''<linearGradient id="gold" gradientUnits="userSpaceOnUse" x1="150" y1="0" x2="850" y2="1000">
    <stop offset="0" stop-color="#9A7426"/><stop offset=".22" stop-color="#E7C567"/><stop offset=".42" stop-color="#F7E6A4"/>
    <stop offset=".6" stop-color="#D4AF37"/><stop offset=".8" stop-color="#A8802A"/><stop offset="1" stop-color="#E0BC5A"/></linearGradient>
  <linearGradient id="goldHi" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="1000">
    <stop offset="0" stop-color="#C9A23F"/><stop offset=".35" stop-color="#FAEBB0"/><stop offset=".55" stop-color="#E4C163"/><stop offset="1" stop-color="#B8902E"/></linearGradient>'''
C=500
def pol(r,deg): a=math.radians(deg); return C+r*math.cos(a), C+r*math.sin(a)

def laurel(side):
    # branch from bottom-centre outwards and up, mirrored for side=-1
    pts=[]; out=[]
    P0=(432,842); P1=(205,836); P2=(196,566)   # quadratic for left side
    def q(t):
        x=(1-t)**2*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0]; y=(1-t)**2*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1]; return x,y
    def dq(t):
        x=2*(1-t)*(P1[0]-P0[0])+2*t*(P2[0]-P1[0]); y=2*(1-t)*(P1[1]-P0[1])+2*t*(P2[1]-P1[1]); return x,y
    mx=lambda x: x if side<0 else 1000-x
    d="M%.1f %.1f Q%.1f %.1f %.1f %.1f"%(mx(P0[0]),P0[1],mx(P1[0]),P1[1],mx(P2[0]),P2[1])
    out.append(f'<path d="{d}" stroke="{ACC}" stroke-width="3" fill="none" stroke-linecap="round"/>')
    n=9
    for i in range(n):
        t=0.12+i*(0.86/(n-1)); x,y=q(t); dx,dy=dq(t); ang=math.degrees(math.atan2(dy,dx))
        sz=1-0.35*(i/(n-1))
        for s in (1,-1):
            a=ang+s*38
            L=34*sz; W=11*sz
            cx=x+math.cos(math.radians(a))*L*0.55; cy=y+math.sin(math.radians(a))*L*0.55
            X=mx(cx); A=a if side<0 else 180-a
            out.append(f'<ellipse cx="{X:.1f}" cy="{cy:.1f}" rx="{L/2:.1f}" ry="{W/2:.1f}" transform="rotate({A:.1f} {X:.1f} {cy:.1f})" fill="{ACC}"/>')
    # top leaf
    x,y=q(1.0); dx,dy=dq(1.0); a=math.degrees(math.atan2(dy,dx)); L=26
    cx=x+math.cos(math.radians(a))*L*0.5; cy=y+math.sin(math.radians(a))*L*0.5; X=mx(cx); A=a if side<0 else 180-a
    out.append(f'<ellipse cx="{X:.1f}" cy="{cy:.1f}" rx="{L/2:.1f}" ry="5.5" transform="rotate({A:.1f} {X:.1f} {cy:.1f})" fill="{ACC}"/>')
    return "\n".join(out)

def temple():
    o=[]; s=f'stroke="{ACC}" fill="none" stroke-width="2.4" stroke-linejoin="round"'
    o.append(f'<path d="M250 228 L500 156 L750 228 Z" {s}/>')
    o.append(f'<path d="M292 218 L500 168 L708 218 Z" stroke="{ACC}" fill="none" stroke-width="1.2" opacity=".7"/>')
    o.append(f'<rect x="244" y="230" width="512" height="18" {s}/>')
    o.append(f'<line x1="256" y1="256" x2="744" y2="256" stroke="{ACC}" stroke-width="1.2"/>')
    for cx in (282,346,654,718):
        o.append(f'<rect x="{cx-22}" y="261" width="44" height="9" {s}/>')
        o.append(f'<rect x="{cx-17}" y="270" width="34" height="229" {s}/>')
        for k in (-8,0,8): o.append(f'<line x1="{cx+k}" y1="276" x2="{cx+k}" y2="493" stroke="{ACC}" stroke-width="1.1" opacity=".75"/>')
        o.append(f'<rect x="{cx-22}" y="499" width="44" height="9" {s}/>')
    o.append(f'<rect x="236" y="510" width="528" height="12" {s}/>')
    o.append(f'<rect x="222" y="522" width="556" height="12" {s}/>')
    return f'<g opacity=".55">{"".join(o)}</g>'

PHONE="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
MAIL="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
def iconline(icon, text, y, size, color, weight, ls, isz):
    w=tw(text,size,ls); gap=16; total=isz+gap+w; x0=C-total/2
    sc=isz/24
    return (f'<path d="{icon}" fill="{ACC}" transform="translate({x0:.1f} {y-isz*0.82:.1f}) scale({sc:.3f})"/>'
            f'<text x="{x0+isz+gap:.1f}" y="{y}" font-family="Archivo" font-weight="{weight}" font-size="{size}" letter-spacing="{ls}" fill="{color}">{text}</text>')

def scales(cx,cy,w):
    s=w/200
    return (f'<g transform="translate({cx-w/2:.1f} {cy-w/2:.1f}) scale({s:.3f})" fill="none" stroke="{ACC}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">'
            f'<circle cx="100" cy="24" r="8" fill="{ACC}" stroke="none"/><path d="M100 30 V166"/><path d="M28 50 Q100 38 172 50"/>'
            f'<path d="M28 52 L10 112 M28 52 L46 112 M172 52 L154 112 M172 52 L190 112" stroke-width="3.5"/>'
            f'<path d="M4 112 H52 Q48 134 28 134 Q8 134 4 112 Z" fill="{ACC}"/><path d="M148 112 H196 Q192 134 172 134 Q152 134 148 112 Z" fill="{ACC}"/>'
            f'<path d="M82 166 H118 L128 182 H72 Z" fill="{ACC}"/><path d="M60 188 H140" stroke-width="6"/></g>')

def build(variant, theme='ari'):
    globals().update(THEMES[theme])
    bottxt = "AVOKAT  ·  ATTORNEY AT LAW" if variant=="kontakt" else "ATTORNEY AT LAW"
    rt=413; rb=449
    top=f'M{C-rt} {C} A{rt} {rt} 0 0 1 {C+rt} {C}'
    bot=f'M{C-rb} {C} A{rb} {rb} 0 0 0 {C+rb} {C}'
    g=[]
    g.append(f'''<defs>
  {GOLD_DEFS}
  <radialGradient id="bg" cx="50%" cy="30%" r="75%"><stop offset="0" stop-color="{LIFT}"/><stop offset=".55" stop-color="{NAVY}"/><stop offset="1" stop-color="{DEEP}"/></radialGradient>
  <path id="arcTop" d="{top}"/><path id="arcBot" d="{bot}"/>
  <style>
    @font-face {{ font-family: "Amagro"; src: url("../assets/fonts/amagro-bold.woff2") format("woff2"); font-weight: 700; }}
    @font-face {{ font-family: "Archivo"; src: url("../assets/fonts/archivo-latin-standard-normal.woff2") format("woff2-variations"); font-weight: 100 900; }}
    @font-face {{ font-family: "Archivo"; src: url("../assets/fonts/archivo-latin-ext-standard-normal.woff2") format("woff2-variations"); font-weight: 100 900; unicode-range: U+0100-024F, U+1E00-1EFF; }}
  </style>
</defs>''')
    g.append(f'<circle cx="{C}" cy="{C}" r="498" fill="{DEEP}"/>')
    g.append(f'<circle cx="{C}" cy="{C}" r="486" fill="none" stroke="{ACC}" stroke-width="4"/>')
    g.append(f'<circle cx="{C}" cy="{C}" r="474" fill="none" stroke="{ACC}" stroke-width="1.2" opacity=".6"/>')
    # ticks in the band edge
    for i in range(120):
        a=i*3; x1,y1=pol(398,a); x2,y2=pol(404,a)
        g.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{ACC}" stroke-width="1.2" opacity=".5"/>')
    g.append(f'<circle cx="{C}" cy="{C}" r="392" fill="url(#bg)" stroke="{ACC}" stroke-width="2.5"/>')
    g.append(f'<circle cx="{C}" cy="{C}" r="382" fill="none" stroke="{ACC}" stroke-width="1" opacity=".45"/>')
    g.append(f'<text font-family="Amagro" font-size="58" letter-spacing="5" fill="{WHITE}" text-anchor="middle"><textPath href="#arcTop" startOffset="50%">LL.M. BLERIM BALA</textPath></text>')
    g.append(f'<text font-family="Archivo" font-weight="600" font-size="29" letter-spacing="9" fill="{ACC}" text-anchor="middle"><textPath href="#arcBot" startOffset="50%">{bottxt}</textPath></text>')
    for a in (180,0):
        x,y=pol(434,a)
        g.append(f'<rect x="{x-7:.1f}" y="{y-7:.1f}" width="14" height="14" transform="rotate(45 {x:.1f} {y:.1f})" fill="{ACC}"/>')
    g.append(temple())
    g.append(f'<g transform="translate(384.4 256) scale(.8)">'+justitia(PAPER,INK)+'</g>')
    g.append(laurel(-1)); g.append(laurel(1))
    if variant=='kontakt':
        g.append(f'<line x1="330" y1="568" x2="470" y2="568" stroke="{ACC}" stroke-width="1.5"/><line x1="530" y1="568" x2="670" y2="568" stroke="{ACC}" stroke-width="1.5"/>')
        g.append(f'<rect x="494" y="562" width="12" height="12" transform="rotate(45 500 568)" fill="{ACC}"/>')
        g.append(iconline(PHONE,'+383 45 743 743',628,40,WHITE,600,1,30))
        g.append(iconline(PHONE,'+383 46 100 500',682,40,WHITE,600,1,30))
        g.append(iconline(MAIL,'avokatblerimbala@gmail.com',738,27,ACC,500,.5,26))
        Y=780; g.append(f'<image href="{BB}" x="{C-37}" y="{Y}" width="74" height="{74*1209/1226:.1f}"/>')
    else:
        g.append(f'<text x="{C}" y="640" font-family="Amagro" font-size="92" letter-spacing="6" fill="{WHITE}" text-anchor="middle">AVOKAT</text>')
        g.append(f'<line x1="350" y1="676" x2="470" y2="676" stroke="{ACC}" stroke-width="1.5"/><line x1="530" y1="676" x2="650" y2="676" stroke="{ACC}" stroke-width="1.5"/>')
        g.append(f'<rect x="494" y="670" width="12" height="12" transform="rotate(45 500 676)" fill="{ACC}"/>')
        g.append(f'<text x="{C}" y="728" font-family="Archivo" font-weight="600" font-size="26" letter-spacing="9" fill="{ACC}" text-anchor="middle">PRISHTINË · KOSOVË</text>')
        Y=774; g.append(f'<image href="{BB}" x="{C-37}" y="{Y}" width="74" height="{74*1209/1226:.1f}"/>')
    return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1000 1000" width="1000" height="1000">\n'+"\n".join(g)+'\n</svg>\n'

for theme in THEMES:
    sfx = THEMES[theme]['SUFFIX']
    open(os.path.join(HERE, '..', f'emblema-me-kontakte{sfx}.svg'), 'w').write(build('kontakt', theme))
    open(os.path.join(HERE, '..', f'emblema{sfx}.svg'), 'w').write(build('logo', theme))
