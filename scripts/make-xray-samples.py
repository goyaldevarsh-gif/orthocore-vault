#!/usr/bin/env python3
"""Draws the four PRACTICE films for the X-ray tool (stylised, clearly not patient films) and writes the exact landmark
taps for every demo into src/lib/xray/samples.generated.ts. Because the geometry is built from known angles, the demo
results are known in advance and a unit test checks them.  Run: python3 scripts/make-xray-samples.py"""
import json, math, random
from PIL import Image, ImageDraw, ImageFilter
random.seed(7)
S = 2  # supersample
OUT = 'public/xray-samples'
def rot(v, deg):
    a = math.radians(deg); c, s = math.cos(a), math.sin(a); return (v[0]*c - v[1]*s, v[0]*s + v[1]*c)
def unit(v): l = math.hypot(*v); return (v[0]/l, v[1]/l)
def add(a, b, k=1): return (a[0]+b[0]*k, a[1]+b[1]*k)
def sub(a, b): return (a[0]-b[0], a[1]-b[1])
def ang(a, b):
    d = (a[0]*b[0]+a[1]*b[1]) / (math.hypot(*a)*math.hypot(*b)); return math.degrees(math.acos(max(-1, min(1, d))))
def P(p): return [round(p[0], 1), round(p[1], 1)]

class Film:
    def __init__(self, w, h, bg=26):
        self.w, self.h = w, h
        self.soft = Image.new('L', (w*S, h*S), 0); self.bone = Image.new('L', (w*S, h*S), 0); self.mark = Image.new('L', (w*S, h*S), 0)
        self.ds, self.db, self.dm = ImageDraw.Draw(self.soft), ImageDraw.Draw(self.bone), ImageDraw.Draw(self.mark)
    def xy(self, p): return (p[0]*S, p[1]*S)
    def line(self, a, b, w, v=170, d=None):
        d = d or self.db; d.line([self.xy(a), self.xy(b)], fill=v, width=int(w*S))
        for q in (a, b): d.ellipse([q[0]*S-w*S/2, q[1]*S-w*S/2, q[0]*S+w*S/2, q[1]*S+w*S/2], fill=v)
    def ell(self, c, rx, ry, v=170, d=None, ang=0):
        d = d if hasattr(d, 'ellipse') else (self.dm if d is self.mark else self.db)
        if ang == 0: d.ellipse([(c[0]-rx)*S, (c[1]-ry)*S, (c[0]+rx)*S, (c[1]+ry)*S], fill=v); return
        pts = [add(c, rot((rx*math.cos(t), ry*math.sin(t)), ang)) for t in [i*math.pi/36 for i in range(72)]]
        d.polygon([self.xy(p) for p in pts], fill=v)
    def poly(self, pts, v=170, d=None): (d or self.db).polygon([self.xy(p) for p in pts], fill=v)
    def ring(self, c, r, w=4, v=235):
        self.db.ellipse([(c[0]-r)*S, (c[1]-r)*S, (c[0]+r)*S, (c[1]+r)*S], outline=v, width=int(w*S))
    def arc(self, pts, w=5, v=240): 
        for a, b in zip(pts, pts[1:]): self.line(a, b, w, v)
    def save(self, name, label):
        sb = self.soft.filter(ImageFilter.GaussianBlur(14*S/2)); b = self.bone.filter(ImageFilter.GaussianBlur(1.1*S))
        import numpy as np
        n = (np.random.RandomState(3).randn(self.h*S, self.w*S)*5)
        img = 22 + np.asarray(sb, dtype=float)*0.45 + np.asarray(b, dtype=float)*0.62 + np.asarray(self.mark.filter(ImageFilter.GaussianBlur(S*0.6)), dtype=float)*0.9 + n
        im = Image.fromarray(np.clip(img, 0, 255).astype('uint8')).resize((self.w, self.h), Image.LANCZOS).convert('RGB')
        d = ImageDraw.Draw(im); d.text((10, self.h-18), label, fill=(190, 200, 210))
        im.save(f'{OUT}/{name}.webp', quality=88); return im

def circ_pts(c, r, degs): return [P((c[0]+r*math.cos(math.radians(a)), c[1]+r*math.sin(math.radians(a)))) for a in degs]
def ball(f, c, r=25):
    f.ell(c, r, r, 255, f.dm); return {'taps': [P((c[0]-r, c[1])), P((c[0]+r, c[1]))], 'mm': 25}

demos = {}; samples = {}

# ---------------------------------------------------------------- PELVIS (hips) -------------------------------------------
W, H = 960, 780
f = Film(W, H)
f.ell((480, 330), 380, 330, 60, f.ds)  # soft tissue
f.ell((480, 330), 400, 300, 40, f.ds)
side_par = {+1: dict(cx=700, off=80, lt=96), -1: dict(cx=260, off=74, lt=72)}
R_HEAD, CE, TON, SHARP, NSA, TEAR_Y, CY = 50, 30, 6, 38, 128, 370, 330
pel = {}
for s, q in side_par.items():
    cx = q['cx']; C = (cx, CY)
    E = (cx + s*70*math.sin(math.radians(CE)), CY - 70*math.cos(math.radians(CE)))
    Tt = (E[0] - s*60*math.cos(math.radians(TON)), E[1] + 60*math.sin(math.radians(TON)))
    dy = TEAR_Y - E[1]; dx = dy/math.tan(math.radians(SHARP)); Td = (E[0] - s*dx, TEAR_Y)
    # acetabulum roof (sourcil) arc, T to E, bulging up
    mid = ((E[0]+Tt[0])/2, (E[1]+Tt[1])/2 - 12)
    roof = [((1-t)**2*Tt[0] + 2*(1-t)*t*mid[0] + t*t*E[0], (1-t)**2*Tt[1] + 2*(1-t)*t*mid[1] + t*t*E[1]) for t in [i/20 for i in range(21)]]
    f.arc(roof, 6, 250)
    # head and neck, trochanter, shaft
    f.ell(C, R_HEAD, R_HEAD, 150); f.ring(C, R_HEAD, 4, 235)
    L = q['off']/math.sin(math.radians(180-NSA)); Jn = (cx + s*q['off'], CY + L*math.cos(math.radians(180-NSA)))
    shaft_top = (Jn[0], Jn[1]-8)
    f.line(Jn, C, 46, 150)
    f.ell((Jn[0]+s*14, Jn[1]-14), 36, 40, 150)  # greater trochanter
    f.line((Jn[0], Jn[1]-4), (Jn[0], 760), 72, 150)
    LTy = TEAR_Y + q['lt']
    f.ell((Jn[0]-s*38, LTy), 15, 22, 170)  # lesser trochanter
    # teardrop (U shape) and pelvic ring bits
    f.ell((Td[0], Td[1]-16), 10, 16, 235); f.ell((Td[0], Td[1]-18), 5, 12, 20)
    f.ell((cx - s*210, CY+120), 70, 48, 20, f.ds)  # obturator foramen hint (dark)
    # demo taps for this hip
    neck_dir = unit(sub(C, Jn)); nperp = (-neck_dir[1], neck_dir[0]); a_off = math.degrees(math.asin(23/R_HEAD))
    a0 = math.degrees(math.atan2(-neck_dir[1], -neck_dir[0]))  # direction from C back toward the neck
    neck_taps = [P((C[0]+R_HEAD*math.cos(math.radians(a0+sg*a_off)), C[1]+R_HEAD*math.sin(math.radians(a0+sg*a_off)))) for sg in (1, -1)]
    pel[s] = dict(C=C, E=E, T=Tt, Td=Td, J=Jn, LT=(Jn[0]-s*38, LTy), neck=neck_taps, sh=[(Jn[0], 470), (Jn[0], 650)])
f.ell((480, 735), 25, 25, 255, f.dm)
ball_pel = {'taps': [P((455, 735)), P((505, 735))], 'mm': 25}
f.save('pelvis', 'Practice drawing (not a patient film)')
Rr, Ll = pel[+1], pel[-1]  # right-of-image, left-of-image
ring_ = lambda C: circ_pts(C, R_HEAD, [-60, 60, 180])
cup_C = (Rr['Td'][0] + 80, TEAR_Y - 28); CUP_R = 58
demos['hip-coverage'] = dict(sample='pelvis', cal=ball_pel, taps={'head': ring_(Rr['C']), 'other': ring_(Ll['C']), 'E': [P(Rr['E'])], 'T': [P(Rr['T'])], 'tear': [P(Rr['Td'])], 'tearO': [P(Ll['Td'])]})
demos['neck-shaft'] = dict(sample='pelvis', cal=ball_pel, taps={'head': ring_(Rr['C']), 'neck': Rr['neck'], 'sh1': [P(Rr['sh'][0])], 'sh2': [P(Rr['sh'][1])]})
demos['lld-offset'] = dict(sample='pelvis', cal=ball_pel, taps={'tearA': [P(Ll['Td'])], 'tearB': [P(Rr['Td'])], 'ltA': [P(Ll['LT'])], 'ltB': [P(Rr['LT'])], 'headA': ring_(Ll['C']), 'headB': ring_(Rr['C']),
    'shA1': [P(Ll['sh'][0])], 'shA2': [P(Ll['sh'][1])], 'shB1': [P(Rr['sh'][0])], 'shB2': [P(Rr['sh'][1])]})
cutc = add(Rr['C'], unit(sub(Rr['J'], Rr['C'])), 62); nd = unit(sub(Rr['J'], Rr['C'])); npd = (-nd[1], nd[0])
demos['template-tha'] = dict(sample='pelvis', cal=ball_pel, taps={'tear': [P(Rr['Td'])], 'tearO': [P(Ll['Td'])], 'head': ring_(Rr['C']),
    'cup': circ_pts(cup_C, CUP_R, [-100, 175, 60]), 'lt': [P(Rr['LT'])], 'sh1': [P(Rr['sh'][0])], 'sh2': [P(Rr['sh'][1])], 'cut': [P(add(cutc, npd, 26)), P(add(cutc, npd, -26))]})
# draw the planned cup circle? no: taps only (the demo shows the circle fit).
samples['pelvis'] = dict(src='xray-samples/pelvis.webp', w=W, h=H, what='a practice pelvis')

# ---------------------------------------------------------------- LONG LEG (right limb, AP) ----------------------------------
W, H = 560, 1600
f = Film(W, H)
Hc = (330, 170); K = (280, 860); A = (268, 1440)
f.ell((300, 800), 130, 800, 50, f.ds)
m = unit(sub(Hc, K))                                      # femoral mechanical axis, proximal
def pick(v0, deg, want_x_sign):
    for d in (deg, -deg):
        r = rot(v0, d)
        if (r[0] > 0) == (want_x_sign > 0): return unit(r)
u = pick(m, 88, -1)                                       # lateral = image LEFT for a right limb on a standard AP
Kj = (K[0], K[1]-10)
fl, fm = add(Kj, u, 105), add(Kj, u, -105)
t = unit(sub(A, K)); 
v = pick(t, 86, +1)                                       # medial direction along the tibial plateau, 86 deg from distal axis
Kt = (K[0], K[1]+6)
tl, tm = add(Kt, v, -100), add(Kt, v, 100)
ma = rot(m, 6 * (1 if rot(m, 6)[0] < m[0] else -1)); ma = unit(ma)   # anatomical axis: 6 deg lateral (image-left) of the mechanical axis
N = (K[0]+2, K[1]-12)
fs2, fs1 = add(N, ma, 200), add(N, ma, 560)
# femur
f.line(N, add(N, ma, 700), 76, 150); f.line(add(N, ma, 700), add(Hc, (-70, 0)), 60, 150)
f.line(add(N, ma, 640), Hc, 54, 150)
f.ell(Hc, 62, 62, 150); f.ring(Hc, 62, 4, 235)
f.ell(add(add(N, ma, 700), (-30, 0)), 42, 48, 150)  # greater trochanter
f.ell(add(fm, u, 52), 62, 40, 150, None, 0); f.ell(add(fl, u, -52), 62, 40, 150, None, 0)
f.ell(add(Kj, (0, -34)), 50, 34, 150)
f.ell(add(fm, u, 52+0), 62, 40, 150)
# tibia
f.line(add(Kt, (0, 0)), A, 56, 150)
f.line(tl, tm, 26, 160); f.ell(add(tm, v, -28), 58, 24, 160); f.ell(add(tl, v, 28), 58, 24, 160)
f.poly([add(Kj, u, 200), add(Kj, u, -200), add(Kt, v, 200), add(Kt, v, -200)][::1] and [add(Kj, u, 200), add(Kj, u, -200), add(Kt, v, 200), add(Kt, v, -200)], 0)
f.line(add(Kj, u, 112), add(Kj, u, -112), 6, 235)      # femoral condyle bottoms, bright
f.line(add(tl, (0, 2)), add(tm, (0, 2)), 6, 235)      # tibial plateau surface, bright
f.poly([add(Kt, v, -14), add(Kt, v, 14), add(Kt, (0, -34))], 200)  # tibial spines
f.line(add(K, (-60, 40)), add(A, (-68, -70)), 18, 120)  # fibula
f.poly([(A[0]-48, A[1]-50), (A[0]+48, A[1]-50), (A[0]+55, A[1]+30), (A[0]-55, A[1]+30)], 150)
f.line((A[0]-50, A[1]-8), (A[0]+50, A[1]-8), 6, 235)  # plafond
f.ell((A[0], A[1]+60), 62, 36, 170)  # talus
f.ell((A[0]+82, A[1]+20), 30, 50, 140); f.ell((A[0]-86, A[1]+10), 26, 44, 140)
f.ell((60, 1500), 25, 25, 255, f.dm)
im = f.save('leg', 'Practice drawing (not a patient film)')
ball_leg = {'taps': [P((35, 1500)), P((85, 1500))], 'mm': 25}
leg_taps = {'hip': circ_pts(Hc, 62, [-60, 60, 180]), 'knee': [P(K)], 'ankle': [P(A)], 'fmed': [P(fm)], 'flat': [P(fl)], 'tmed': [P(tm)], 'tlat': [P(tl)], 'fs1': [P(fs1)], 'fs2': [P(fs2)]}
demos['knee-alignment'] = dict(sample='leg', cal=ball_leg, taps=leg_taps)
dm_, dl_ = add(Kj, u, -105), add(Kj, u, 105)
demos['template-tka'] = dict(sample='leg', cal=ball_leg, params={'femCut': 9, 'tibCut': 8}, taps={**{k: leg_taps[k] for k in ('hip', 'knee', 'ankle', 'fs1', 'fs2')},
    'dmed': [P(fm)], 'dlat': [P(fl)], 'pmed': [P(tm)], 'plat': [P(tl)], 'fwidth': [P(add(fl, u, 62)), P(add(fm, u, -62))], 'twidth': [P(add(tl, v, -62)), P(add(tm, v, 62))]})
samples['leg'] = dict(src='xray-samples/leg.webp', w=W, h=H, what='a practice long-leg film')

# ---------------------------------------------------------------- LATERAL KNEE ------------------------------------------------
W, H = 760, 920
f = Film(W, H)
f.ell((430, 450), 200, 430, 45, f.ds)
SLOPE = 7
ax = (0.0, 1.0)  # tibial shaft axis, proximal to distal
ant = (300, 520); 
vd = rot((1, 0), SLOPE)   # plateau direction anterior -> posterior, posterior end lower
post = add(ant, vd, 190)
# femur: condyles + shaft going up and back
fc = (455, 410); f.ell(fc, 108, 100, 150); f.ring(fc, 108, 3, 215)
f.line((455, 380), (560, -40), 120, 150)
f.ell((420, 400), 60, 56, 175)
# patella
ptop, pbot = (232, 302), (262, 438)
f.poly([(214, 320), (240, 296), (284, 320), (292, 390), (270, 446), (230, 420)], 160); 
f.line(ptop, pbot, 3, 235)
asup, ainf = (286, 328), (272, 428)
f.line(asup, ainf, 7, 238)  # articular surface line drawn bright
# tibia (plateau tilted) + shaft + tubercle
f.poly([add(ant, (0, -6)), add(post, (0, -10)), add(post, (-16, 60)), add(ant, (-10, 70))], 160)
sh_top = add(ant, (60, 20)); 
f.line(add(ant, (85, 40)), add(add(ant, (85, 40)), ax, 520), 190, 150)
tub = (292, 565)
f.ell(tub, 26, 34, 175)
f.line(ant, post, 8, 238)   # plateau surface bright
f.line((250, 905), (330, 920), 1, 0)
ax1 = add(add(ant, (85, 40)), ax, 150); ax2 = add(add(ant, (85, 40)), ax, 230)
f.save('knee-lateral', 'Practice drawing (not a patient film)')
demos['tibial-slope'] = dict(sample='knee-lateral', cal=None, taps={'ax1': [P(ax1)], 'ax2': [P(ax2)], 'ant': [P(ant)], 'post': [P(post)]})
demos['patellar-height'] = dict(sample='knee-lateral', cal=None, taps={'ptop': [P(ptop)], 'pbot': [P(pbot)], 'asup': [P(asup)], 'ainf': [P(ainf)], 'tub': [P(tub)], 'tang': [P(ant)], 'tpl': [P(post)]})
samples['knee-lateral'] = dict(src='xray-samples/knee-lateral.webp', w=W, h=H, what='a practice lateral knee')

# ---------------------------------------------------------------- SKYLINE --------------------------------------------------------
W, H = 820, 520
f = Film(W, H); f.ell((410, 380), 300, 220, 45, f.ds)
LS, MS = (230, 300), (590, 300)   # lateral/medial anterior condyle summits, reference line horizontal
f.poly([(150, 520), (170, 400), (210, 320), LS, (300, 308), (350, 345), (410, 372), (470, 345), (520, 312), MS, (610, 312), (650, 400), (680, 520)], 150)
f.line(LS, MS, 3, 240)
TILT = 4
pl = (290, 215); pm = add(pl, rot((1, 0), -TILT), 220)
f.ell(((pl[0]+pm[0])/2, (pl[1]+pm[1])/2 + 5), 112, 40, 160, None, -TILT); f.line(pl, pm, 3, 240)
f.save('skyline', 'Practice drawing (not a patient film)')
demos['patellar-tilt'] = dict(sample='skyline', cal=None, taps={'pat': [P(pl), P(pm)], 'ref': [P(LS), P(MS)]})
samples['skyline'] = dict(src='xray-samples/skyline.webp', w=W, h=H, what='a practice skyline view')

ts = '// GENERATED by scripts/make-xray-samples.py. Do not edit by hand.\nexport interface SampleImage { src: string; w: number; h: number; what: string }\n'
ts += 'export interface Demo { sample: string; cal: { taps: [number, number][]; mm: number } | null; params?: Record<string, number>; taps: Record<string, [number, number][]> }\n'
ts += 'export const SAMPLE_IMAGES: Record<string, SampleImage> = ' + json.dumps(samples, indent=1) + ';\n'
ts += 'export const DEMOS: Record<string, Demo> = ' + json.dumps(demos, indent=1) + ';\n'
open('src/lib/xray/samples.generated.ts', 'w').write(ts)
print('ok', {k: len(v['taps']) for k, v in demos.items()})
