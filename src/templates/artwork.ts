import { circle, cropScale, drawFittedText, glow, metal, portrait, SIZE, star } from '../utils/canvasHelpers';
import type { Template } from './types';

const sans = '"Plus Jakarta Sans Variable", Arial, sans-serif';
const serif = '"Cinzel Variable", Georgia, serif';

function outline(ctx: CanvasRenderingContext2D, path: string, color: string, width: number) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke(new Path2D(path));
}

function lantern(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, top: number, template: Template) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = template.colors[1];
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 3]);
  ctx.beginPath();
  ctx.moveTo(0, top);
  ctx.lineTo(0, -51);
  ctx.stroke();
  ctx.setLineDash([]);
  glow(ctx, 0, 0, 88, '#ffb25447');
  const frame = new Path2D('M0 -56 Q6 -45 21 -38 L30 -26 L25 28 Q21 44 0 54 Q-21 44 -25 28 L-30 -26 L-21 -38 Q-6 -45 0 -56Z');
  ctx.fillStyle = metal(ctx, -55, 110, template.colors);
  ctx.fill(frame);
  ctx.strokeStyle = '#734a2e';
  ctx.stroke(frame);
  const pane = ctx.createRadialGradient(0, 2, 3, 0, 2, 38);
  pane.addColorStop(0, '#fff7cc');
  pane.addColorStop(1, '#c57a40');
  ctx.fillStyle = pane;
  ctx.fill(new Path2D('M-23 -22 H23 L18 26 H-18Z'));
  for (const offset of [-14, 0, 14]) {
    outline(ctx, `M${offset} 26 V-11 L${offset - 4} -16 L${offset} -21 L${offset + 4} -16 L${offset} -11`, '#986038', 1.5);
  }
  ctx.restore();
}

function skyline(ctx: CanvasRenderingContext2D, template: Template) {
  for (const mirror of [false, true]) {
    ctx.save();
    if (mirror) { ctx.translate(SIZE, 0); ctx.scale(-1, 1); }
    ctx.fillStyle = metal(ctx, 901, 210, template.colors);
    for (const [x, width, height] of [[28, 13, 109], [61, 19, 158], [144, 13, 106], [188, 17, 130], [237, 11, 57]]) {
      const y = SIZE - height;
      ctx.fill(new Path2D(`M${x - width / 2} 1080 V${y + 22} h-3 v-7 h3 q0 -10 ${width / 2} -17 q${width / 2} 7 ${width / 2} 17 h3 v7 h-3 V1080Z`));
    }
    ctx.fill(new Path2D('M77 1080 V1016 Q68 997 108 973 L112 963 L116 973 Q156 997 147 1016 V1080Z'));
    circle(ctx, 114, 953, 10); ctx.fill();
    ctx.fillStyle = template.background[1];
    circle(ctx, 118, 949, 9); ctx.fill();
    ctx.restore();
  }
}

function background(ctx: CanvasRenderingContext2D, template: Template) {
  const { id, colors } = template;
  const base = ctx.createRadialGradient(520, id === 'obsidian' ? 130 : 470, 45, 540, 530, 760);
  base.addColorStop(0, template.background[0]);
  base.addColorStop(1, template.background[1]);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, SIZE, SIZE);
  if (id === 'obsidian') {
    for (let i = 0; i < 7; i++) {
      ctx.save();
      ctx.translate(395 + i * 47, 0);
      ctx.rotate((i - 3) * .17);
      const beam = ctx.createLinearGradient(0, 0, 0, 620);
      beam.addColorStop(0, '#f8cd7b32');
      beam.addColorStop(1, 'transparent');
      ctx.fillStyle = beam;
      ctx.fill(new Path2D('M-14 0 H14 L120 620 H-120Z'));
      ctx.restore();
    }
  }
  for (let row = 0; row < 18; row++) {
    for (let col = 0; col < 18; col++) {
      const x = col * 65;
      const y = row * 65;
      const edge = Math.abs(x - 540) / 540;
      ctx.globalAlpha = id === 'teal' ? .065 + edge * .16 : id === 'obsidian' ? edge * .31 * Math.max(0, 1 - y / 520) : .08 + edge * .23;
      ctx.strokeStyle = colors[1];
      ctx.lineWidth = 1.5;
      star(ctx, x, y, 45, 23, 8, Math.PI / 8);
      ctx.stroke();
      star(ctx, x + 32.5, y + 32.5, 28, 17, 8);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  const arch = 'M540 16 C474 84 344 74 305 172 Q250 156 204 198 Q150 147 110 202 Q53 231 78 297 Q38 320 51 366 Q23 392 23 450 V820 Q23 872 75 904 V957 H124 Q132 1008 205 1013 L251 1060 H829 L875 1013 Q948 1008 956 957 H1005 V904 Q1057 872 1057 820 V450 Q1057 392 1029 366 Q1042 320 1002 297 Q1027 231 970 202 Q930 147 876 198 Q830 156 775 172 C736 74 606 84 540 16 Z';
  const corners = 'M22 216 V22 H216 L185 55 H55 V185Z M864 22 H1058 V216 L1025 185 V55 H895Z M1058 864 V1058 H864 L895 1025 H1025 V895Z M216 1058 H22 V864 L55 895 V1025 H185Z';
  if (id === 'teal') {
    outline(ctx, arch, '#153f4b', 19);
    outline(ctx, arch, colors[1], 3);
    ctx.save(); ctx.translate(540, 540); ctx.scale(.970, .978); ctx.translate(-540, -540);
    outline(ctx, arch, '#c78665aa', 1.6); ctx.restore();
  }
  if (id === 'terracotta') {
    outline(ctx, corners, colors[1], 2.5);
    outline(ctx, 'M65 188 V65 H188 M892 65 H1015 V188 M1015 892 V1015 H892 M188 1015 H65 V892', colors[1], 2);
  }
  for (let i = 0; i < 82; i++) {
    const x = (i * 179.63 + 73) % SIZE;
    const y = (i * 127.57 + 17) % SIZE;
    if (Math.hypot(x - 540, y - 540) < 215) continue;
    ctx.fillStyle = i % 3 ? '#f4c5845e' : '#ffe8acaf';
    circle(ctx, x, y, i % 7 === 0 ? 2 : .9); ctx.fill();
    if (i % 7 === 0) glow(ctx, x, y, 13, '#ffc06548');
  }
  if (id === 'teal') {
    lantern(ctx, 117, 255, 1.03, -250, template);
    lantern(ctx, 963, 255, 1.03, -250, template);
    lantern(ctx, 192, 165, .60, -220, template);
    lantern(ctx, 888, 165, .60, -220, template);
  }
  if (id === 'obsidian') skyline(ctx, template);
}

function medallion(ctx: CanvasRenderingContext2D, template: Template) {
  const { colors, id } = template;
  const { x, y } = portrait;
  glow(ctx, x, y, 380, id === 'terracotta' ? '#ffac4777' : '#d7934844');
  circle(ctx, x, y, 255);
  ctx.fillStyle = template.plate;
  ctx.shadowColor = '#0009';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  for (const [radius, width] of [[259, 2], [253, 7], [244, 2], [224, 3], [216, 4]]) {
    circle(ctx, x, y, radius);
    ctx.lineWidth = width;
    ctx.strokeStyle = metal(ctx, y - radius, radius * 2, colors);
    ctx.stroke();
  }
  ctx.lineWidth = 1.4;
  if (id === 'teal') {
    ctx.save();
    ctx.globalAlpha = .65;
    star(ctx, x, y, 247, 228, 16, Math.PI / 32);
    ctx.stroke();
    star(ctx, x, y, 247, 228, 16, -Math.PI / 32);
    ctx.stroke();
    ctx.restore();
  }
  for (let i = 0; i < 32; i++) {
    const a = i * Math.PI / 16;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    star(ctx, 236, 0, 17, 10, 8, a);
    ctx.stroke();
    if (id !== 'terracotta') {
      ctx.beginPath();
      ctx.moveTo(226, 0);
      ctx.quadraticCurveTo(238, -17, 246, 0);
      ctx.quadraticCurveTo(238, 17, 226, 0);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.fillStyle = colors[1];
  for (let i = 0; i < 80; i++) {
    const a = i * Math.PI / 40;
    circle(ctx, x + 220 * Math.cos(a), y + 220 * Math.sin(a), 1.45);
    ctx.fill();
  }
  for (const sign of [-1, 1]) {
    const flareX = 540 + sign * 304;
    for (const [offset, size] of [[-41, 8], [0, 23], [41, 8]]) {
      glow(ctx, flareX, y + offset, size * 2, '#ffcf7766');
      star(ctx, flareX, y + offset, size, size * .23, 4);
      ctx.fillStyle = colors[0]; ctx.fill();
    }
    if (id === 'obsidian') {
      ctx.save();
      ctx.translate(flareX, y);
      ctx.scale(sign, 1);
      outline(ctx, 'M-37 -95 Q10 -74 -12 -60 Q-28 -61 -28 -73 Q-12 -87 2 -55 Q19 -25 -4 -21 Q-23 -21 -20 -40 Q-13 -53 9 -26 Q26 -3 39 0 Q11 19 4 36 Q-11 65 -23 42 Q-32 24 -9 22 Q14 27 -4 54 Q-17 74 -28 61 Q-39 49 -23 48', colors[1], 3);
      ctx.restore();
      lantern(ctx, flareX + sign * 18, y + 106, .46, -106, template);
    }
  }
}

export type FlyerDetails = { name: string; role: string; image: HTMLImageElement | null; zoom: number; x: number; y: number };
export const initialDetails: FlyerDetails = { name: '', role: '', image: null, zoom: 1, x: 0, y: 0 };

function photo(ctx: CanvasRenderingContext2D, details: FlyerDetails) {
  const { x, y, radius } = portrait;
  ctx.save();
  circle(ctx, x, y, radius);
  ctx.clip();
  const paper = ctx.createRadialGradient(x, y - 40, 35, x, y, radius);
  paper.addColorStop(0, '#fff8e8'); paper.addColorStop(.87, '#eddfc6'); paper.addColorStop(1, '#c8ae8c');
  ctx.fillStyle = paper; ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  if (details.image) {
    const { width, height } = cropScale(details.image, details.zoom);
    ctx.drawImage(details.image, x - width / 2 + details.x, y - height / 2 + details.y, width, height);
  } else {
    ctx.fillStyle = '#c4ad8d';
    ctx.fill(new Path2D('M373 766 Q373 648 428 625 L492 600 L500 580 Q477 562 471 523 Q459 518 460 499 Q459 482 469 481 Q460 394 540 391 Q619 394 611 481 Q621 482 620 499 Q620 518 609 523 Q603 562 580 580 L588 600 L652 625 Q707 648 707 766Z'));
    ctx.strokeStyle = '#6a5541'; ctx.lineWidth = 4;
    ctx.stroke(new Path2D('M519 645 H528 L532 639 H548 L552 645 H561 V673 H519Z'));
    circle(ctx, x, 658, 8); ctx.stroke();
    ctx.fillStyle = '#615043';
    drawFittedText(ctx, 'TAP TO UPLOAD PHOTO', x, 699, 256, 16, 14, sans, 800);
  }
  ctx.restore();
}

function renderBackplate(ctx: CanvasRenderingContext2D, template: Template) {
  const { colors, id } = template;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  background(ctx, template);
  const crest = new Path2D('M540 38 Q570 63 607 64 Q634 64 639 89 L659 112 L640 133 Q633 151 608 151 Q566 149 540 173 Q514 149 472 151 Q447 151 440 133 L421 112 L441 89 Q446 64 473 64 Q510 63 540 38Z');
  ctx.fillStyle = template.plate; ctx.fill(crest);
  ctx.strokeStyle = metal(ctx, 38, 135, colors); ctx.lineWidth = 4; ctx.stroke(crest);
  ctx.save(); ctx.translate(540, 108); ctx.scale(.94, .87); ctx.translate(-540, -108);
  ctx.lineWidth = 1; ctx.stroke(crest); ctx.restore();
  ctx.fillStyle = colors[0];
  drawFittedText(ctx, 'IPGON', 540, 98, 183, 50, 38, serif, 800);
  drawFittedText(ctx, 'IVC 2026', 540, 130, 168, 22, 18);
  if (template.crestLine) drawFittedText(ctx, template.crestLine, 540, 184, 375, 12, 10, sans, 700);
  ctx.fillStyle = metal(ctx, 204, 73, colors);
  ctx.shadowColor = '#000b'; ctx.shadowBlur = 7; ctx.shadowOffsetY = 5;
  drawFittedText(ctx, 'I WILL BE THERE!', 540, 244, 820, 83, 59, serif, 800);
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  medallion(ctx, template);
}

let backplate: HTMLCanvasElement | undefined;
let backplateTemplate: Template | undefined;

export function renderFlyer(ctx: CanvasRenderingContext2D, template: Template, details: FlyerDetails) {
  if (!backplate) {
    backplate = document.createElement('canvas');
    backplate.width = backplate.height = SIZE;
  }
  if (backplateTemplate !== template) {
    const backgroundCtx = backplate.getContext('2d', { alpha: false });
    if (!backgroundCtx) return;
    renderBackplate(backgroundCtx, template);
    backplateTemplate = template;
  }
  const { colors, id } = template;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.drawImage(backplate, 0, 0);
  photo(ctx, details);
  if (id === 'teal') {
    ctx.fillStyle = template.plate;
    const tails = new Path2D('M272 833 H186 L208 869 L186 906 H335 V862Z M808 833 H894 L872 869 L894 906 H745 V862Z');
    ctx.fill(tails); ctx.strokeStyle = colors[1]; ctx.lineWidth = 4; ctx.stroke(tails);
  }
  const plate = new Path2D('M253 804 H827 Q835 829 863 847 Q835 866 827 892 H253 Q245 866 217 847 Q245 829 253 804Z');
  ctx.fillStyle = template.plate; ctx.fill(plate);
  ctx.strokeStyle = metal(ctx, 804, 88, colors); ctx.lineWidth = 5; ctx.stroke(plate);
  ctx.save(); ctx.translate(540, 848); ctx.scale(.96, .79); ctx.translate(-540, -848);
  ctx.lineWidth = 1.8; ctx.stroke(plate); ctx.restore();
  for (const x of [259, 821]) {
    star(ctx, x, 847, 12, 5, 8); ctx.stroke();
  }
  ctx.fillStyle = metal(ctx, 818, 48, colors);
  const name = details.name.trim().toUpperCase() || 'YOUR NAME HERE';
  drawFittedText(ctx, name, 540, id === 'obsidian' ? 837 : 849, 518, 47, 19);
  const role = details.role.trim().toUpperCase() || 'DELEGATE / PARTICIPANT';
  if (id === 'teal') {
    ctx.fillStyle = metal(ctx, 891, 39, colors);
    ctx.fill(new Path2D('M322 891 H758 L737 928 H343 Z'));
  }
  ctx.fillStyle = id === 'teal' ? template.plate : colors[0];
  drawFittedText(ctx, role, 540, id === 'obsidian' ? 868 : 910, id === 'teal' ? 365 : 480, 19, 13, sans, 800);
  ctx.fillStyle = metal(ctx, 947, 81, colors);
  drawFittedText(ctx, '#IPGONIVC2026', 540, 969, 570, 39, 28);
  drawFittedText(ctx, 'ANNUAL ISLAMIC VACATION COURSE' + (id === 'terracotta' ? ' • 2026' : ''), 540, 1009, 560, 16, 13, sans, 700);
}
