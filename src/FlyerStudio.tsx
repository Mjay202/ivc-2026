import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ChangeEvent, PointerEvent as ReactPointerEvent } from 'react';
import { Check, Download, ImagePlus, LockKeyhole, Monitor, ScanLine, Share2, Upload, X } from 'lucide-react';
import { initialDetails, renderFlyer } from './templates/artwork';
import type { FlyerDetails } from './templates/artwork';
import { tealRoseGold } from './templates/tealRoseGold';
import { terracottaSand } from './templates/terracottaSand';
import { obsidianGold } from './templates/obsidianGold';
import { clamp, portrait, SIZE } from './utils/canvasHelpers';
import { flyerCaption, event } from './data/event';

const templates = [tealRoseGold, terracottaSand, obsidianGold];
const shareTitle = event.shortName;
const shareText = flyerCaption;
const ranges = [
  { key: 'zoom', label: 'Zoom', min: .8, max: 2.5, step: .01 },
  { key: 'x', label: 'Horizontal position', min: -215, max: 215, step: 1 },
  { key: 'y', label: 'Vertical position', min: -215, max: 215, step: 1 },
] as const;

type Point = { x: number; y: number };
type FlyerFile = { file: File; details: FlyerDetails; templateId: string };

function getGesture(points: Map<number, Point>) {
  const [a, b] = points.values();
  if (!a) return null;
  return b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.hypot(a.x - b.x, a.y - b.y) }
    : { ...a, distance: 0 };
}

function fileName(name: string) {
  const slug = name.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 80).replace(/-$/, '');
  return `IPGON-IVC-2026-${slug || 'delegate'}.png`;
}

function canvasBlob(canvas: HTMLCanvasElement) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG encoding failed')), 'image/png', 1.0);
  });
}

export default function FlyerStudio({ onExport }: { onExport: () => void }) {
  const [selected, setSelected] = useState(templates[0].id);
  const [details, setDetails] = useState(initialDetails);
  const [fontsReady, setFontsReady] = useState(false);
  const [thumbs, setThumbs] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [sharedFile, setSharedFile] = useState<FlyerFile | null>(null);
  const [photoName, setPhotoName] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const points = useRef(new Map<number, Point>());
  const uploadId = useRef(0);
  const template = templates.find(item => item.id === selected) ?? templates[0];
  const canShare = typeof navigator.share === 'function' && typeof navigator.canShare === 'function'
    && navigator.canShare({ files: [new File([], 'flyer.png', { type: 'image/png' })] });
  const readyToShare = sharedFile?.details === details && sharedFile.templateId === selected;

  useEffect(() => {
    let active = true;
    void Promise.allSettled([
      document.fonts.load('800 83px "Cinzel Variable"'),
      document.fonts.load('800 19px "Plus Jakarta Sans Variable"'),
      document.fonts.load('700 48px "Cormorant Garamond"'),
    ]).then(() => document.fonts.ready).then(() => { if (active) setFontsReady(true); });
    return () => { active = false; uploadId.current += 1; };
  }, []);

  useEffect(() => {
    if (!fontsReady) return;
    const thumbnail = document.createElement('canvas');
    thumbnail.width = thumbnail.height = 256;
    const ctx = thumbnail.getContext('2d');
    if (!ctx) return;
    ctx.scale(256 / SIZE, 256 / SIZE);
    setThumbs(templates.map(item => {
      renderFlyer(ctx, item, initialDetails);
      return thumbnail.toDataURL('image/webp', .9);
    }));
  }, [fontsReady]);

  useLayoutEffect(() => {
    if (!fontsReady || !canvas.current) return;
    const ctx = canvas.current.getContext('2d', { alpha: false });
    if (!ctx) return;
    renderFlyer(ctx, template, details);
  }, [details, fontsReady, template]);

  useEffect(() => {
    if (!canShare || !fontsReady || !canvas.current) return;
    const current = canvas.current;
    let active = true;
    const timer = window.setTimeout(() => {
      void canvasBlob(current).then(blob => {
        if (active) setSharedFile({ file: new File([blob], fileName(details.name), { type: blob.type }),
          details, templateId: selected });
      }).catch(() => { if (active) setError('The share image could not be prepared. You can still try downloading it.'); });
    }, 130);
    return () => { active = false; window.clearTimeout(timer); };
  }, [canShare, details, fontsReady, selected]);

  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const id = ++uploadId.current;
    setError(''); setNotice(''); setLoading(true);
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      if (!image.naturalWidth || !image.naturalHeight) throw new Error('Empty image');
      if (uploadId.current !== id) return;
      setDetails(previous => ({ ...previous, image, x: 0, y: 0, zoom: 1 }));
      setPhotoName(file.name);
    } catch {
      if (uploadId.current === id) setError('This photo could not be opened. Try a JPG, PNG, or WebP image.');
    } finally {
      URL.revokeObjectURL(url);
      if (uploadId.current === id) setLoading(false);
    }
  }

  function removePhoto() {
    uploadId.current += 1;
    points.current.clear();
    setLoading(false); setPhotoName(''); setError('');
    setDetails(previous => ({ ...previous, image: null, x: 0, y: 0, zoom: 1 }));
    picker.current?.focus();
  }

  function canvasPoint(event: ReactPointerEvent<HTMLDivElement>) {
    const rect = art.current!.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * SIZE / rect.width, y: (event.clientY - rect.top) * SIZE / rect.height };
  }

  function pointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (!details.image || event.button !== 0 || points.current.size >= 2) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    points.current.set(event.pointerId, canvasPoint(event));
  }

  function pointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!points.current.has(event.pointerId)) return;
    const before = getGesture(points.current)!;
    points.current.set(event.pointerId, canvasPoint(event));
    const after = getGesture(points.current)!;
    setDetails(previous => {
      const zoom = before.distance > 1 ? clamp(previous.zoom * after.distance / before.distance, .8, 2.5) : previous.zoom;
      const factor = zoom / previous.zoom;
      return { ...previous, zoom,
        x: clamp(after.x - portrait.x + (portrait.x + previous.x - before.x) * factor, -215, 215),
        y: clamp(after.y - portrait.y + (portrait.y + previous.y - before.y) * factor, -215, 215),
      };
    });
  }

  async function download() {
    if (!canvas.current || exporting) return;
    setExporting(true); setError(''); setNotice('');
    try {
      const blob = readyToShare ? sharedFile.file : await canvasBlob(canvas.current);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName(details.name);
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
      setNotice('Your flyer is ready.');
      onExport();
    } catch {
      setError('The flyer could not be downloaded. Please try again.');
    } finally {
      setExporting(false);
    }
  }

  async function share() {
    if (!readyToShare) return;
    setError(''); setNotice('');
    try {
      await navigator.share({ files: [sharedFile.file], title: shareTitle, text: shareText });
      onExport();
    } catch (reason) {
      if (!(reason instanceof DOMException && reason.name === 'AbortError')) {
        setError('Sharing could not open. You can download the PNG and share it from your device.');
      }
    }
  }

  return (
        <div className="editor">
          <section className="preview panel" aria-labelledby="preview-heading">
            <div className="preview-header flex items-center justify-between">
              <h3 id="preview-heading"><Monitor size={17} aria-hidden="true" /> Live preview</h3>
              <span className="preview-size">1080 × 1080</span>
            </div>
            <div className="stage">
              <div className="art" ref={art} aria-busy={!fontsReady}>
                <canvas width={SIZE} height={SIZE} ref={canvas} aria-label={`Flyer preview with the ${template.name} template`} />
                {!fontsReady && <span className="preview-loading">Preparing preview…</span>}
                {fontsReady && (details.image
                  ? <div className="portrait-target pan" onPointerDown={pointerDown} onPointerMove={pointerMove}
                    onLostPointerCapture={event => points.current.delete(event.pointerId)}
                    onPointerUp={event => points.current.delete(event.pointerId)}
                    onPointerCancel={event => points.current.delete(event.pointerId)} />
                  : <button type="button" className="portrait-target" aria-label="Upload a photo"
                    onClick={() => picker.current?.click()} />)}
              </div>
            </div>
            <div className="preview-hint"><ScanLine size={14} aria-hidden="true" />
              {details.image ? 'Drag or pinch the portrait to adjust it.' : 'Tap the portrait to add your photo.'}
            </div>
          </section>

          <section className="controls panel" aria-labelledby="editor-heading">
            <div className="controls-header"><h3 id="editor-heading">Customise your flyer</h3></div>
            <fieldset className="section">
              <legend>Choose a template</legend>
              <div className="templates">
                {templates.map((item, index) => (
                  <label key={item.id} className="template">
                    <input className="sr-only" type="radio" name="template" value={item.id} checked={item.id === selected}
                      onChange={() => setSelected(item.id)} />
                    <div className="template-picture" style={{ background: item.background[0] }}>
                      {thumbs[index] && <img src={thumbs[index]} alt="" />}
                      {item.id === selected && <span className="checked"><Check size={13} strokeWidth={3} aria-hidden="true" /></span>}
                    </div>
                    <span>{item.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className="section">
              <legend>Your photo</legend>
              <input ref={picker} type="file" accept="image/*" onChange={upload} className="sr-only" id="portrait-upload" />
              <div className="upload-row">
                <label htmlFor="portrait-upload" className="upload-box">
                  <span className="upload-icon"><ImagePlus size={21} aria-hidden="true" /></span>
                  <span className="upload-text"><strong>{loading ? 'Opening photo…' : photoName || 'Upload a photo'}</strong>
                    <small>{details.image ? 'Tap to replace your photo' : 'Choose an image from your device'}</small></span>
                  <Upload className="upload-arrow" size={17} aria-hidden="true" />
                </label>
                {details.image && <button type="button" className="remove" aria-label="Remove photo" onClick={removePhoto}><X size={18} /></button>}
              </div>
              {details.image && <div className="sliders">
                {ranges.map(({ key, label, min, max, step }) => (
                  <label key={key} htmlFor={`crop-${key}`}>
                    <span>{label}<output aria-hidden="true">{key === 'zoom' ? `${details.zoom.toFixed(2)}×` : Math.round(details[key])}</output></span>
                    <input id={`crop-${key}`} type="range" min={min} max={max} step={step} value={details[key]}
                      onChange={event => {
                        const value = event.currentTarget.valueAsNumber;
                        setDetails(previous => ({ ...previous, [key]: value }));
                      }} />
                  </label>
                ))}
              </div>}
            </fieldset>
            <fieldset className="section details">
              <legend>Your details</legend>
              <label>Full name & title
                <input type="text" placeholder="e.g. Alhaji (Dr.) Kehinde Kewuyemi" autoComplete="name"
                  maxLength={180} value={details.name} onChange={event => {
                    const name = event.currentTarget.value;
                    setDetails(previous => ({ ...previous, name }));
                  }} />
              </label>
              <label>Chapter or role <span className="optional">Optional</span>
                <input type="text" placeholder="Delegate / Participant" maxLength={140} value={details.role}
                  onChange={event => {
                    const role = event.currentTarget.value;
                    setDetails(previous => ({ ...previous, role }));
                  }} />
              </label>
            </fieldset>
            <div className="actions">
              <button type="button" className="download" disabled={!fontsReady || exporting} onClick={download}>
                <Download size={18} aria-hidden="true" /> {exporting ? 'Preparing PNG…' : 'Download My Flyer'}
              </button>
              {canShare && <button type="button" className="share" disabled={!readyToShare} onClick={share}>
                <Share2 size={17} aria-hidden="true" /> Share My Flyer
              </button>}
              {error && <p className="error" role="alert">{error}</p>}
              <p className="export-notice" role="status">{notice}</p>
              <div className="privacy"><LockKeyhole size={13} aria-hidden="true" /> Your photo stays on your device.</div>
            </div>
          </section>
        </div>
  );
}
