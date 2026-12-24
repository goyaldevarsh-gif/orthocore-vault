import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/ui';
import { dist, type Pt } from '../lib/xray/geometry';
import { PROTOCOLS, PROTOCOL_MAP, type Protocol, type Shape, type Taps } from '../lib/xray/protocols';
import { DEMOS, SAMPLE_IMAGES } from '../lib/xray/samples.generated';

/**
 * X-ray measuring tool. Everything happens on this device: the picture is drawn into a canvas (which drops EXIF),
 * never uploaded and never saved. The user taps every landmark; the app only does the geometry.
 */
type Mode = 'calib' | 'measure';
type Stage = 'pick' | 'film' | 'calib' | 'tap' | 'result';
const STAGES: { id: Stage; label: string }[] = [{ id: 'pick', label: 'Choose' }, { id: 'film', label: 'Film' }, { id: 'calib', label: 'Scale' }, { id: 'tap', label: 'Tap' }, { id: 'result', label: 'Result' }];
interface View { x: number; y: number; k: number }
interface SetState { taps: Taps; order: string[]; skipped: string[] }
const TONE: Record<string, string> = { axis: '#14b8a6', joint: '#f59e0b', ref: '#38bdf8', cut: '#f472b6' };
const MAXPX = 4096;
const fresh = (): SetState => ({ taps: {}, order: [], skipped: [] });
const stepNeed = (n?: number) => n ?? 1;

function adjustPixels(c: HTMLCanvasElement, b: number, ct: number, inv: boolean) {
  const g = c.getContext('2d')!; const d = g.getImageData(0, 0, c.width, c.height); const a = d.data;
  for (let i = 0; i < a.length; i += 4) for (let j = 0; j < 3; j++) {
    let v = (a[i + j] / 255) * b; v = (v - 0.5) * ct + 0.5; v = Math.max(0, Math.min(1, v)); a[i + j] = Math.round((inv ? 1 - v : v) * 255);
  }
  g.putImageData(d, 0, 0);
}

function drawShapes(g: CanvasRenderingContext2D, shapes: Shape[], taps: Pt[], u: number) {
  g.lineCap = 'round'; g.lineJoin = 'round';
  g.font = `600 ${13 * u}px system-ui, sans-serif`;
  for (const s of shapes) {
    if (s.k === 'line') {
      g.strokeStyle = TONE[s.tone]; g.lineWidth = 2 * u; g.setLineDash(s.dash ? [8 * u, 6 * u] : []);
      g.beginPath(); g.moveTo(s.a.x, s.a.y); g.lineTo(s.b.x, s.b.y); g.stroke(); g.setLineDash([]);
      if (s.label) { g.lineWidth = 3 * u; g.strokeStyle = 'rgba(0,0,0,.75)'; g.fillStyle = '#fff'; const m = { x: (s.a.x + s.b.x) / 2 + 6 * u, y: (s.a.y + s.b.y) / 2 - 6 * u }; g.strokeText(s.label, m.x, m.y); g.fillText(s.label, m.x, m.y); }
    } else if (s.k === 'circle') {
      g.strokeStyle = TONE[s.tone]; g.lineWidth = 2 * u; g.setLineDash([]); g.beginPath(); g.arc(s.c.x, s.c.y, s.r, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(s.c.x, s.c.y, 3 * u, 0, Math.PI * 2); g.fillStyle = TONE[s.tone]; g.fill();
    } else { g.fillStyle = '#fff'; g.beginPath(); g.arc(s.p.x, s.p.y, 4 * u, 0, Math.PI * 2); g.fill(); }
  }
  for (const p of taps) { g.strokeStyle = '#fff'; g.lineWidth = 1.5 * u; g.beginPath(); g.arc(p.x, p.y, 6 * u, 0, Math.PI * 2); g.stroke(); g.fillStyle = '#0d9488'; g.beginPath(); g.arc(p.x, p.y, 2 * u, 0, Math.PI * 2); g.fill(); }
}

const flagText = { in: 'Within the printed range', out: 'Outside the printed range', info: 'For information' } as const;

export function XrayTool() {
  const stage_ = useRef<HTMLDivElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const loupe = useRef<HTMLCanvasElement>(null);
  const pending = useRef<HTMLImageElement | null>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [view, setView] = useState<View>({ x: 0, y: 0, k: 1 });
  const viewRef = useRef(view); viewRef.current = view;
  const [bright, setBright] = useState(1); const [contrast, setContrast] = useState(1); const [invert, setInvert] = useState(false);
  const [stage, setStage] = useState<Stage>('pick');
  const [film, setFilm] = useState<{ kind: 'mine' } | { kind: 'sample'; key: string } | null>(null);
  const [demoView, setDemoView] = useState(false);
  const [ghost, setGhost] = useState(true);
  const mode: Mode = stage === 'calib' ? 'calib' : 'measure';
  const [calTaps, setCalTaps] = useState<Pt[]>([]);
  const [calMm, setCalMm] = useState('');
  const [pid, setPid] = useState(PROTOCOLS[0].id);
  const [sets, setSets] = useState<Record<string, SetState>>({});
  const [params, setParams] = useState<Record<string, string>>({});
  const [drag, setDrag] = useState<{ pt: Pt; at: { x: number; y: number } } | null>(null);
  const [note, setNote] = useState('');
  const [toast, setToast] = useState('');

  const proto = PROTOCOL_MAP[pid];
  const st = sets[pid] ?? fresh();
  const mm = useMemo(() => {
    const v = parseFloat(calMm.replace(',', '.'));
    return calTaps.length === 2 && v > 0 ? v / dist(calTaps[0], calTaps[1]) : null;
  }, [calTaps, calMm]);
  const cur = proto.steps.findIndex((s) => (st.taps[s.id]?.length ?? 0) < stepNeed(s.taps) && !st.skipped.includes(s.id));
  const numParams = useMemo(() => Object.fromEntries(Object.entries(params).map(([k, v]) => [k, parseFloat(v.replace(',', '.')) || 0])), [params]);
  const result = useMemo(() => { try { return proto.compute(st.taps, { mm, params: numParams }); } catch { return { rows: [], shapes: [] }; } }, [proto, st.taps, mm, numParams]);

  const fit = useCallback((w: number, h: number) => {
    const el = stage_.current; if (!el) return;
    const k = Math.min(el.clientWidth / w, el.clientHeight / h);
    setView({ k, x: (el.clientWidth - w * k) / 2, y: (el.clientHeight - h * k) / 2 });
  }, []);

  // draw a freshly opened picture into the canvas once it is mounted
  useLayoutEffect(() => {
    const img = pending.current; const c = cvs.current;
    if (!img || !c || !size) return;
    c.width = size.w; c.height = size.h; c.getContext('2d')!.drawImage(img, 0, 0, size.w, size.h);
    pending.current = null; fit(size.w, size.h);
  }, [size, fit]);

  const reset = () => { setSets({}); setCalTaps([]); setCalMm(''); };
  const load = (img: HTMLImageElement) => {
    const s = Math.min(1, MAXPX / Math.max(img.naturalWidth, img.naturalHeight));
    pending.current = img; reset(); setBright(1); setContrast(1); setInvert(false); setNote('');
    setSize({ w: Math.round(img.naturalWidth * s), h: Math.round(img.naturalHeight * s) });
  };
  const fromUrl = (url: string, revoke = false, after?: () => void) => {
    const img = new Image();
    img.onload = () => { load(img); if (revoke) URL.revokeObjectURL(url); after?.(); };
    img.onerror = () => { setNote('This file could not be opened. Use a JPEG or PNG picture (DICOM is not supported: export it as JPEG first).'); if (revoke) URL.revokeObjectURL(url); };
    img.src = url;
  };
  const onFile = (f?: File | null) => { if (f) fromUrl(URL.createObjectURL(f), true, () => { setFilm({ kind: 'mine' }); setDemoView(false); setStage('calib'); }); };
  const demo = DEMOS[pid];
  const sampleFilm = film?.kind === 'sample' ? film.key : null;
  const demoTaps = (d: typeof demo): Taps => Object.fromEntries(Object.entries(d.taps).map(([k, v]) => [k, v.map(([x, y]) => ({ x, y }))]));
  /** Load the practice film of the chosen set. asExample: points already placed; else a clean film to try on. */
  const openSample = (asExample: boolean) => {
    const d = DEMOS[pid]; const img = SAMPLE_IMAGES[d.sample];
    fromUrl(`./${img.src}`, false, () => {
      setFilm({ kind: 'sample', key: d.sample }); setDemoView(asExample); setGhost(true);
      setCalMm(String(d.cal?.mm ?? ''));
      if (asExample) {
        setCalTaps((d.cal?.taps ?? []).map(([x, y]) => ({ x, y })));
        setSets({ [pid]: { taps: demoTaps(d), order: [], skipped: [] } });
        if (d.params) setParams(Object.fromEntries(Object.entries(d.params).map(([k, v]) => [k, String(v)])));
        setStage('result');
      } else { setStage(d.cal ? 'calib' : 'tap'); }
    });
  };
  const tryYourself = () => { setSets({}); setCalTaps([]); setDemoView(false); setGhost(true); setStage(DEMOS[pid].cal ? 'calib' : 'tap'); };

  const turn = (kind: 'cw' | 'ccw' | 'flip') => {
    const c = cvs.current; if (!c || !size) return;
    const t = document.createElement('canvas'); t.width = c.width; t.height = c.height; t.getContext('2d')!.drawImage(c, 0, 0);
    const swap = kind !== 'flip';
    c.width = swap ? t.height : t.width; c.height = swap ? t.width : t.height;
    const g = c.getContext('2d')!;
    if (kind === 'flip') { g.translate(c.width, 0); g.scale(-1, 1); } else if (kind === 'cw') { g.translate(c.width, 0); g.rotate(Math.PI / 2); } else { g.translate(0, c.height); g.rotate(-Math.PI / 2); }
    g.drawImage(t, 0, 0);
    reset(); setSize({ w: c.width, h: c.height }); fit(c.width, c.height);
    setNote('Turning the film clears the points and the calibration. Tap them again.');
  };

  /* ------------ taps */
  const place = (p: Pt) => {
    if (mode === 'calib') { setCalTaps((t) => (t.length >= 2 ? [p] : [...t, p])); return; }
    if (cur < 0) return;
    const s = proto.steps[cur];
    setSets((all) => {
      const a = all[pid] ?? fresh();
      return { ...all, [pid]: { ...a, taps: { ...a.taps, [s.id]: [...(a.taps[s.id] ?? []), p] }, order: [...a.order, s.id] } };
    });
  };
  const undo = () => {
    if (mode === 'calib') { setCalTaps((t) => t.slice(0, -1)); return; }
    setSets((all) => {
      const a = all[pid]; if (!a || !a.order.length) return all;
      const id = a.order[a.order.length - 1];
      return { ...all, [pid]: { ...a, order: a.order.slice(0, -1), taps: { ...a.taps, [id]: (a.taps[id] ?? []).slice(0, -1) } } };
    });
  };
  const patch = (fn: (a: SetState) => SetState) => setSets((all) => ({ ...all, [pid]: fn(all[pid] ?? fresh()) }));
  const redo = (id: string) => patch((a) => ({ ...a, taps: { ...a.taps, [id]: [] }, order: a.order.filter((x) => x !== id), skipped: a.skipped.filter((x) => x !== id) }));
  const skip = (id: string) => patch((a) => ({ ...a, skipped: [...a.skipped, id] }));
  const unskip = (id: string) => patch((a) => ({ ...a, skipped: a.skipped.filter((x) => x !== id) }));

  const moveTap = (where: { id?: string; i: number; cal?: boolean }, p: Pt) => {
    if (where.cal) { setCalTaps((t) => t.map((q, j) => (j === where.i ? p : q))); return; }
    patch((a) => ({ ...a, taps: { ...a.taps, [where.id!]: a.taps[where.id!].map((q, j) => (j === where.i ? p : q)) } }));
  };

  /* ------------ pointer handling: tap to place, drag a point to adjust, drag the film to pan, pinch to zoom */
  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const g = useRef<{ kind: 'none' | 'pan' | 'pinch' | 'point'; sx: number; sy: number; moved: boolean; t: number; v0?: View; d0?: number; hit?: { id?: string; i: number; cal?: boolean } }>({ kind: 'none', sx: 0, sy: 0, moved: false, t: 0 });
  const toImg = (cx: number, cy: number): Pt => { const r = stage_.current!.getBoundingClientRect(); const v = viewRef.current; return { x: (cx - r.left - v.x) / v.k, y: (cy - r.top - v.y) / v.k }; };
  const allTaps = (): { p: Pt; id?: string; i: number; cal?: boolean }[] => [
    ...calTaps.map((p, i) => ({ p, i, cal: true })),
    ...Object.entries(st.taps).flatMap(([id, ps]) => ps.map((p, i) => ({ p, id, i })))
  ];
  const showLoupe = (p: Pt, sx: number, sy: number) => {
    const c = loupe.current, src = cvs.current; if (!c || !src) return;
    const R = 56, z = 3; c.width = R * 2; c.height = R * 2;
    const q = c.getContext('2d')!; q.imageSmoothingEnabled = false;
    q.drawImage(src, p.x - R / z, p.y - R / z, (R * 2) / z, (R * 2) / z, 0, 0, R * 2, R * 2);
    q.strokeStyle = '#14b8a6'; q.lineWidth = 1; q.beginPath(); q.moveTo(R, 0); q.lineTo(R, R * 2); q.moveTo(0, R); q.lineTo(R * 2, R); q.stroke();
    setDrag({ pt: p, at: { x: sx, y: sy } });
  };
  const down = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const gg = g.current;
    if (ptrs.current.size === 2) { const [a, b] = [...ptrs.current.values()]; gg.kind = 'pinch'; gg.d0 = Math.hypot(a.x - b.x, a.y - b.y); gg.v0 = viewRef.current; gg.sx = (a.x + b.x) / 2; gg.sy = (a.y + b.y) / 2; gg.moved = true; return; }
    const p = toImg(e.clientX, e.clientY); const k = viewRef.current.k;
    const hit = allTaps().find((t) => Math.hypot(t.p.x - p.x, t.p.y - p.y) * k < 16);
    Object.assign(gg, { sx: e.clientX, sy: e.clientY, moved: false, t: Date.now(), v0: viewRef.current, kind: hit ? 'point' : 'pan', hit: hit ? { id: hit.id, i: hit.i, cal: hit.cal } : undefined });
  };
  const move = (e: React.PointerEvent) => {
    const had = ptrs.current.has(e.pointerId); if (!had) return;
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const gg = g.current;
    if (gg.kind === 'pinch' && ptrs.current.size >= 2 && gg.v0 && gg.d0) {
      const [a, b] = [...ptrs.current.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2;
      const r = stage_.current!.getBoundingClientRect(); const k = Math.max(0.05, Math.min(16, gg.v0.k * (d / gg.d0)));
      const px = (gg.sx - r.left - gg.v0.x) / gg.v0.k, py = (gg.sy - r.top - gg.v0.y) / gg.v0.k;
      setView({ k, x: cx - r.left - px * k, y: cy - r.top - py * k }); return;
    }
    const dx = e.clientX - gg.sx, dy = e.clientY - gg.sy;
    if (!gg.moved && Math.hypot(dx, dy) > 6) gg.moved = true;
    if (gg.kind === 'point' && gg.hit && gg.moved) { const p = toImg(e.clientX, e.clientY); moveTap(gg.hit, p); showLoupe(p, e.clientX, e.clientY); }
    else if (gg.kind === 'pan' && gg.moved && gg.v0) setView({ ...gg.v0, x: gg.v0.x + dx, y: gg.v0.y + dy });
  };
  const up = (e: React.PointerEvent) => {
    const gg = g.current; ptrs.current.delete(e.pointerId);
    if (gg.kind === 'pinch') { if (ptrs.current.size < 2) { gg.kind = 'none'; } return; }
    setDrag(null);
    if ((gg.kind === 'pan' || gg.kind === 'point') && !gg.moved && Date.now() - gg.t < 600 && size) {
      const p = toImg(e.clientX, e.clientY);
      if (p.x >= 0 && p.y >= 0 && p.x <= size.w && p.y <= size.h) place(p);
    }
    gg.kind = 'none';
  };
  useEffect(() => {
    const el = stage_.current; if (!el) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault(); const r = el.getBoundingClientRect(); const v = viewRef.current; const f = Math.exp(-e.deltaY * 0.0015); const k = Math.max(0.05, Math.min(16, v.k * f));
      const px = (e.clientX - r.left - v.x) / v.k, py = (e.clientY - r.top - v.y) / v.k;
      setView({ k, x: e.clientX - r.left - px * k, y: e.clientY - r.top - py * k });
    };
    el.addEventListener('wheel', wheel, { passive: false }); return () => el.removeEventListener('wheel', wheel);
  }, [size, stage]);

  /* ------------ output */
  const filterCss = `brightness(${bright}) contrast(${contrast}) invert(${invert ? 1 : 0})`;
  const text = () => {
    const lines = [`${proto.title}`, `Measured on-device with the OrthoCore Vault X-ray tool. Every landmark was tapped by the user.`,
      mm ? `Calibrated: 1 pixel = ${mm.toFixed(4)} mm` : 'Not calibrated: lengths in mm are not given.', ''];
    result.rows.forEach((r) => lines.push(`${r.label}: ${r.value}`, `   Normal: ${r.normal}`, `   ${flagText[r.flag]}. ${r.reading}`, `   Source: ${r.src}`));
    lines.push('', 'A measuring aid, not a diagnosis. Precision depends on where the landmarks are placed (about ±1° is usual).');
    return lines.join('\n');
  };
  const say = (s: string) => { setToast(s); window.setTimeout(() => setToast(''), 2500); };
  const copy = async () => { try { await navigator.clipboard.writeText(text()); say('Copied'); } catch { say('Copy is not allowed here'); } };
  const save = async () => {
    const src = cvs.current; if (!src || !size) return;
    const out = document.createElement('canvas'); out.width = size.w; out.height = size.h;
    const o = out.getContext('2d')!; o.drawImage(src, 0, 0);
    if (bright !== 1 || contrast !== 1 || invert) adjustPixels(out, bright, contrast, invert);
    const u = Math.max(1, Math.max(size.w, size.h) / 900);
    drawShapes(o, result.shapes, [], u);
    const blob: Blob | null = await new Promise((r) => out.toBlob(r, 'image/png'));
    if (!blob) return;
    const file = new File([blob], 'xray-measurement.png', { type: 'image/png' });
    const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
    if (nav.canShare?.({ files: [file] })) { try { await nav.share({ files: [file] }); return; } catch { /* fall through to download */ } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'xray-measurement.png'; a.click(); window.setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };

  const k = view.k;
  const shapes = result.shapes;
  const done = proto.steps.every((s) => st.skipped.includes(s.id) || (st.taps[s.id]?.length ?? 0) >= stepNeed(s.taps));
  const cur0 = cur >= 0 ? proto.steps[cur] : null;
  const curTap = cur0 ? (st.taps[cur0.id]?.length ?? 0) + 1 : 0;

  const showViewer = stage !== 'pick' && stage !== 'film';
  useEffect(() => { if (showViewer && size) fit(size.w, size.h); }, [showViewer, size, fit]);
  const stageIdx = STAGES.findIndex((x) => x.id === stage);
  const needsMm = proto.id.startsWith('template') || result.rows.some((r) => r.value === 'Calibrate the film first (Step 3)');
  const demoCur = sampleFilm && demo ? demo.taps[cur0?.id ?? ''] : undefined;
  const ghostPts: Pt[] = !sampleFilm || !ghost || demoView ? [] : stage === 'tap' && demoCur ? demoCur.map(([x, y]) => ({ x, y })) : stage === 'calib' && demo?.cal && calTaps.length < 2 ? demo.cal.taps.map(([x, y]) => ({ x, y })) : [];
  const goPick = () => { setStage('pick'); };
  const choose = (id: string) => { setPid(id); if (film) { setDemoView(false); setStage(film.kind === 'sample' && DEMOS[id].sample !== film.key ? 'film' : mm || !DEMOS[id].cal ? 'tap' : 'calib'); } else setStage('film'); };

  return (
    <div className="page xr">
      <PageHead back eyebrow="Tool" title="X-ray measure and templating" sub="Measure angles and lengths on an X-ray, step by step." />
      <ol className="xr-stepper" aria-label="Steps">
        {STAGES.map((x, i) => <li key={x.id} className={i === stageIdx ? 'on' : i < stageIdx ? 'past' : ''}><span>{i < stageIdx ? '✓' : i + 1}</span>{x.label}</li>)}
      </ol>

      {stage === 'pick' && (
        <section className="xr-card">
          <h2 className="h2">1. What do you want to measure?</h2>
          <p className="muted small" style={{ marginTop: 0 }}>Pick one. Next you will see a worked example on a practice film, or you can use your own X-ray.</p>
          <div className="xr-picks">
            {(['knee', 'hip'] as const).map((a) => (
              <div key={a}><p className="drawer-label">{a === 'knee' ? 'Knee' : 'Hip'}</p>
                {PROTOCOLS.filter((p) => p.area === a).map((p) => <button key={p.id} type="button" className={`xr-pick${pid === p.id ? ' on' : ''}`} onClick={() => choose(p.id)}><b>{p.title}</b><span>{p.sub}</span></button>)}
              </div>
            ))}
          </div>
          <p className="xr-priv"><Icon name="ShieldCheck" size={16} /> Your X-ray stays on this phone. It is not uploaded or saved, and it carries no patient details. This is a measuring aid, not a diagnosis.</p>
        </section>
      )}

      {stage === 'film' && (
        <section className="xr-card">
          <h2 className="h2">2. Which film?</h2>
          <p><b>{proto.title}</b></p>
          <ProtoPanel p={proto} figure />
          <div className="xr-open">
            <button type="button" className="btn primary" onClick={() => openSample(true)}><Icon name="Lightbulb" size={18} /> See a worked example</button>
            <button type="button" className="btn" onClick={() => openSample(false)}>Practise on the example film</button>
            <label className="btn xr-file"><Icon name="ScanLine" size={18} /> Use my own X-ray
              <input type="file" accept="image/*" hidden onChange={(e) => { onFile(e.target.files?.[0]); e.target.value = ''; }} />
            </label>
            <p className="muted small">The example films are practice drawings made for this app, with the right answer built in. Your own X-ray: camera, gallery or file, JPEG or PNG (for a DICOM, export a JPEG first). Take it square-on with the whole bone in view.</p>
            {note && <p className="xr-warn">{note}</p>}
            <button type="button" className="linkbtn" onClick={goPick}>← Choose another measurement</button>
          </div>
        </section>
      )}

      {size && stage !== 'pick' && stage !== 'film' && (
        <>
          {demoView && (
            <div className="xr-demo"><b>Worked example.</b> This is a practice drawing with the points already placed. Read the result below, then try it yourself.
              <div className="xr-actions"><button type="button" className="btn primary" onClick={tryYourself}>Try it yourself on this film</button><button type="button" className="btn" onClick={() => { setFilm(null); setSize(null); setStage('film'); }}>Use my own X-ray</button></div>
            </div>
          )}

          {stage === 'calib' && (
            <section className="xr-card xr-now">
              <h2 className="h2">3. Set the scale <small>(only needed for millimetres)</small></h2>
              <p>Tap the <b>two ends</b> of an object of known size that lies at the same depth as the bone, such as a marker ball. Then type its real size.{sampleFilm && demo?.cal ? ' On this film it is the white 25 mm ball at the bottom.' : ''}</p>
              <label className="num"><span>Real size</span><span className="num-input"><input type="number" inputMode="decimal" min={0} step={0.5} value={calMm} onChange={(e) => setCalMm(e.target.value)} placeholder="e.g. 25" /><em>mm</em></span></label>
              <p className={`xr-state ${mm ? 'ok' : ''}`}>{calTaps.length < 2 ? `Tap end ${calTaps.length + 1} of 2.` : mm ? `Done. 1 pixel = ${mm.toFixed(4)} mm.` : 'Now type the real size.'}</p>
              <div className="xr-actions">
                <button type="button" className="btn primary" disabled={!mm} onClick={() => setStage('tap')}>Next: tap the points</button>
                <button type="button" className="btn ghost" onClick={() => { setCalTaps([]); setStage('tap'); }}>Skip (angles only)</button>
                {calTaps.length > 0 && <button type="button" className="btn ghost" onClick={() => { setCalTaps([]); setCalMm(sampleFilm ? calMm : ''); }}>Clear</button>}
              </div>
              <details className="small"><summary>Why scale matters</summary>
                <ul className="blist"><li>Angles and ratios need no scale. Only millimetre values do.</li><li>An object nearer the tube than the bone looks bigger and makes every length too small. Put the marker at the level of the bone (Measurements in Musculoskeletal Radiology, ch. 1.6).</li><li>Acetate templates assume a fixed magnification, about 10% for a hip film. A marker on this film is better than that guess.</li></ul></details>
            </section>
          )}

          {stage === 'tap' && (
            <section className="xr-card xr-now">
              <h2 className="h2">4. Tap the points <small>{proto.title}</small></h2>
              {proto.params && (
                <div className="xr-params">{proto.params.map((q) => (
                  <label key={q.id} className="num"><span>{q.label}<small> {q.hint}</small></span><span className="num-input"><input type="number" inputMode="decimal" min={0} step={0.5} value={params[q.id] ?? ''} onChange={(e) => setParams({ ...params, [q.id]: e.target.value })} /><em>{q.unit}</em></span></label>
                ))}</div>
              )}
              {!done && cur0 && (
                <div className="xr-next">
                  <span className="xr-big">Point {proto.steps.slice(0, cur).filter((x) => !st.skipped.includes(x.id)).length + 1} of {proto.steps.filter((x) => !st.skipped.includes(x.id)).length}{(cur0.taps ?? 1) > 1 ? ` · tap ${curTap} of ${cur0.taps}` : ''}</span>
                  <b>{cur0.label}</b>
                  <span>{cur0.hint}</span>
                </div>
              )}
              {done && <p className="xr-state ok">All points placed. Drag any point to fine-tune it, then see the result.</p>}
              <div className="xr-actions">
                {done && <button type="button" className="btn primary" onClick={() => setStage('result')}>See the result</button>}
                {!done && cur0?.optional && <button type="button" className="btn" onClick={() => skip(cur0.id)}>Skip this point</button>}
                {sampleFilm && <button type="button" className={`btn${ghost ? ' ok-soft' : ' ghost'}`} aria-pressed={ghost} onClick={() => setGhost(!ghost)}>{ghost ? 'Hide' : 'Show me where'}</button>}
                <button type="button" className="btn ghost" onClick={undo}><Icon name="Undo2" size={16} /> Undo</button>
                <button type="button" className="btn ghost" onClick={() => setSets({ ...sets, [pid]: fresh() })}>Start again</button>
              </div>
              <details className="small"><summary>All points in this set</summary>
                <ol className="xr-steps">
                  {proto.steps.map((s, i) => { const n = st.taps[s.id]?.length ?? 0; const isDone = n >= stepNeed(s.taps); const sk = st.skipped.includes(s.id);
                    return <li key={s.id} className={`${isDone ? 'done' : ''}${i === cur ? ' cur' : ''}${sk ? ' skip' : ''}`}><span className="xr-n">{isDone ? '✓' : i + 1}</span><span className="grow"><b>{s.label}</b>{s.optional ? ' (optional)' : ''}</span>
                      {isDone && <button type="button" className="linkbtn" onClick={() => redo(s.id)}>Redo</button>}{sk && <button type="button" className="linkbtn" onClick={() => unskip(s.id)}>Add</button>}</li>; })}
                </ol></details>
              {!mm && needsMm && <p className="xr-warn">Millimetre values need the scale. <button type="button" className="linkbtn" onClick={() => setStage('calib')}>Set the scale</button></p>}
            </section>
          )}

          <div className="xr-bar" role="toolbar" aria-label="Picture tools">
            <button type="button" className="chip" onClick={() => turn('ccw')} aria-label="Turn left"><Icon name="RotateCcw" size={16} /></button>
            <button type="button" className="chip" onClick={() => turn('cw')} aria-label="Turn right"><Icon name="RotateCw" size={16} /></button>
            <button type="button" className="chip" onClick={() => turn('flip')}><Icon name="ArrowLeftRight" size={16} /> Flip</button>
            <button type="button" className={`chip${invert ? ' on' : ''}`} onClick={() => setInvert(!invert)} aria-pressed={invert}>Invert</button>
            <button type="button" className="chip" onClick={() => fit(size.w, size.h)}>Fit</button>
            {stage !== 'result' && <button type="button" className="chip" onClick={undo}><Icon name="Undo2" size={16} /> Undo</button>}
          </div>
          {note && <p className="xr-warn">{note}</p>}
        </>
      )}

      {size && (
        <div style={{ display: showViewer ? 'block' : 'none' }}>
          <div className="xr-stage" ref={stage_} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
            <div className="xr-world" style={{ width: size.w, height: size.h, transform: `translate(${view.x}px, ${view.y}px) scale(${k})` }}>
              <canvas ref={cvs} style={{ filter: filterCss }} />
              <svg width={size.w} height={size.h} viewBox={`0 0 ${size.w} ${size.h}`} className="xr-svg" aria-hidden="true">
                {shapes.map((s, i) => {
                  if (s.k === 'line') return <g key={i}><line x1={s.a.x} y1={s.a.y} x2={s.b.x} y2={s.b.y} stroke={TONE[s.tone]} strokeWidth={2 / k} strokeDasharray={s.dash ? `${8 / k} ${6 / k}` : undefined} strokeLinecap="round" />{s.label && <text x={(s.a.x + s.b.x) / 2 + 6 / k} y={(s.a.y + s.b.y) / 2 - 6 / k} fontSize={Math.min(13 / k, 26)} className="xr-lbl" strokeWidth={Math.min(3 / k, 6)}>{s.label}</text>}</g>;
                  if (s.k === 'circle') return <g key={i}><circle cx={s.c.x} cy={s.c.y} r={s.r} fill="none" stroke={TONE[s.tone]} strokeWidth={2 / k} /><circle cx={s.c.x} cy={s.c.y} r={3 / k} fill={TONE[s.tone]} /></g>;
                  return <circle key={i} cx={s.p.x} cy={s.p.y} r={4 / k} fill="#fff" />;
                })}
                {calTaps.length === 2 && <line x1={calTaps[0].x} y1={calTaps[0].y} x2={calTaps[1].x} y2={calTaps[1].y} stroke="#fff" strokeWidth={2 / k} strokeDasharray={`${6 / k} ${4 / k}`} />}
                {ghostPts.map((p, i) => <g key={`g${i}`}><circle cx={p.x} cy={p.y} r={14 / k} fill="none" stroke="#fbbf24" strokeWidth={3 / k} strokeDasharray={`${5 / k} ${4 / k}`} className="xr-pulse" /><text x={p.x + 18 / k} y={p.y - 14 / k} fontSize={Math.min(13 / k, 26)} className="xr-lbl" strokeWidth={Math.min(3 / k, 6)}>tap here</text></g>)}
                {allTaps().map((t, i) => <g key={i}><circle cx={t.p.x} cy={t.p.y} r={9 / k} fill="rgba(13,148,136,.18)" stroke="#fff" strokeWidth={1.5 / k} /><circle cx={t.p.x} cy={t.p.y} r={1.8 / k} fill="#fff" /></g>)}
              </svg>
            </div>
            {drag && <div className="xr-loupe" style={{ left: Math.max(4, Math.min((stage_.current?.clientWidth ?? 300) - 116, drag.at.x - (stage_.current?.getBoundingClientRect().left ?? 0) - 56)), top: Math.max(4, drag.at.y - (stage_.current?.getBoundingClientRect().top ?? 0) - 150) }}><canvas ref={loupe} style={{ filter: filterCss }} /></div>}
            <div className="xr-hint">{stage === 'calib' ? (calTaps.length < 2 ? `Tap end ${calTaps.length + 1} of 2 of the known object` : mm ? 'Scale set' : 'Type the real size') : stage === 'tap' ? (cur0 ? `${cur0.label}${(cur0.taps ?? 1) > 1 ? ` (${curTap} of ${cur0.taps})` : ''}` : 'All points placed') : demoView ? 'Worked example' : 'Result'}</div>
            <span className="xr-zoom">{Math.round(k * 100)}%</span>
          </div>
          <div className="xr-sliders">
            <label>Brightness <input type="range" min={0.4} max={2.2} step={0.05} value={bright} onChange={(e) => setBright(+e.target.value)} /></label>
            <label>Contrast <input type="range" min={0.5} max={3} step={0.05} value={contrast} onChange={(e) => setContrast(+e.target.value)} /></label>
          </div>
          <p className="muted small" style={{ margin: '4px 2px' }}>Tap to place a point. Drag a point to move it (a magnifier opens). Drag the film to move it. Pinch or scroll to zoom.</p>
          {sampleFilm && <p className="muted small">Practice drawing made for this app (not a patient film). The right answer is built in.</p>}
        </div>
      )}

      {stage === 'result' && size && (
        <section className="xr-card" aria-live="polite">
          <h2 className="h2">5. Result</h2>
          <p className="muted small">{proto.title}. {mm ? `1 pixel = ${mm.toFixed(4)} mm.` : 'No scale set: millimetre values are not given.'}</p>
          {result.rows.length === 0 && <p className="xr-warn">Not enough points yet. <button type="button" className="linkbtn" onClick={() => setStage('tap')}>Go back to tapping</button></p>}
          <div className="xr-rows">
            {result.rows.map((r) => (
              <div key={r.label} className="xr-row">
                <b>{r.label}</b>
                <div className="xr-val">{r.value}</div>
                <div className="small"><u>{flagText[r.flag]}</u>. {r.reading}</div>
                <div className="muted small">Normal: {r.normal}</div>
                <div className="muted small">Source: {r.src}</div>
                {r.link && <Link to={r.link.to} className="small" style={{ fontWeight: 700 }}>{r.link.text}</Link>}
              </div>
            ))}
          </div>
          <div className="xr-actions">
            <button type="button" className="btn primary" onClick={copy}>Copy as text</button>
            <button type="button" className="btn" onClick={save}>Save picture with lines</button>
            {!demoView && <button type="button" className="btn ghost" onClick={() => setStage('tap')}>Adjust the points</button>}
            <button type="button" className="btn ghost" onClick={goPick}>Measure something else</button>
          </div>
          <p className="muted small">A measuring aid, not a diagnosis: you place every point, and about ±1° is usual for hand placing. The saved picture has no name, date or watermark. Remove patient details from the film itself before you share it.</p>
        </section>
      )}
      {toast && <div className="xr-toast" role="status">{toast}</div>}
    </div>
  );
}

function ProtoPanel({ p, figure }: { p: Protocol; figure?: boolean }) {
  const [big, setBig] = useState(false);
  return (
    <div className="xr-proto">
      <p className="small"><b>Film needed:</b> {p.view}</p>
      {figure && p.figure && (
        <figure className="xr-fig">
          <img src={`./${p.figure.src}`} alt={p.figure.caption} loading="lazy" onClick={() => setBig(!big)} className={big ? 'big' : ''} />
          <figcaption className="small">{p.figure.caption} <span className="muted">{p.figure.credit}</span></figcaption>
        </figure>
      )}
      {figure && !p.figure && <p className="muted small">No definition figure for this set yet. The steps below describe each point.</p>}
      <p className="small"><b>Worked example:</b> {p.example}</p>
      <p className="small">{p.links.map((l, i) => <span key={l.to}>{i ? ' · ' : ''}<Link to={l.to} style={{ fontWeight: 700 }}>{l.text}</Link></span>)}</p>
    </div>
  );
}
