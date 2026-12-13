export const SIZE = 1080;
export const portrait = { x: 540, y: 540, radius: 215 };
export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function circle(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
}

export function drawFittedText(
  ctx: CanvasRenderingContext2D, text: string, x: number, y: number,
  maxWidth: number, initialFontSize: number, minFontSize: number,
  family = '"Cinzel Variable", Georgia, serif', weight = 700,
) {
  let size = initialFontSize;
  const setFont = () => { ctx.font = `${weight} ${size}px ${family}`; };
  setFont();
  while (size > minFontSize && ctx.measureText(text).width > maxWidth) {
    size -= 1;
    setFont();
  }
  const scale = Math.min(1, maxWidth / Math.max(1, ctx.measureText(text).width));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, 1);
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

export function star(ctx: CanvasRenderingContext2D, x: number, y: number, outer: number, inner: number, points: number, rotation = 0) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const angle = i * Math.PI / points + rotation;
    const radius = i % 2 ? inner : outer;
    ctx.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
  }
  ctx.closePath();
}

export function metal(ctx: CanvasRenderingContext2D, y: number, height: number, colors: readonly string[]) {
  const gradient = ctx.createLinearGradient(0, y, 0, y + height);
  gradient.addColorStop(0, colors[0]);
  gradient.addColorStop(.28, colors[1]);
  gradient.addColorStop(.48, colors[0]);
  gradient.addColorStop(1, colors[2]);
  return gradient;
}

export function glow(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, 'transparent');
  ctx.fillStyle = gradient;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

export function cropScale(image: HTMLImageElement, zoom: number) {
  const diameter = portrait.radius * 2;
  const scale = Math.max(diameter / image.naturalWidth, diameter / image.naturalHeight) * zoom;
  return { width: image.naturalWidth * scale, height: image.naturalHeight * scale };
}
