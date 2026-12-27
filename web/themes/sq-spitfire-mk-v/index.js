// SQ-V • Squadding Quads. The Studio owns time, units, signal validation and editing.
// Decode both layouts atomically so switching aspect or exporting can't race a PNG.
import { artwork } from './artwork.js';

// The SQ-V Workshop originals split the compass rim across two crops. Rejoin
// them once so a hidden or unavailable home bearing leaves no partial gauge.
// The coordinates below are pixels in the original SQ-V transparent artwork.
function separateCompass({ ladder, homearrow }, portrait) {
  const panel = ladder.image, dial = homearrow.image;
  const [dx,dy,cx,cy,radius] = portrait ? [422,639,43.6,77,38] : [693,443,72.8,45.56,42];
  const surface = source => {
    const c = document.createElement('canvas');
    c.width = source.width;
    c.height = source.height;
    const g = c.getContext('2d');
    g.drawImage(source,0,0);
    return g;
  };
  const compass = surface(dial);
  compass.beginPath();
  compass.arc(cx,cy,radius,0,Math.PI*2);
  compass.clip();
  compass.drawImage(panel,-dx,-dy);
  homearrow.image = compass.canvas;
  // Rebuild only the overlapping corner from the matching left bevel.
  const frame = surface(panel);
  const x = Math.floor(dx+cx-radius-2), y = Math.floor(dy+cy-radius-2);
  frame.clearRect(x,y,panel.width-x,panel.height-y);
  frame.translate(panel.width,0);
  frame.scale(-1,1);
  frame.drawImage(panel,0,y,panel.width-x,panel.height-y,0,y,panel.width-x,panel.height-y);
  ladder.image = frame.canvas;
}

export async function loadSpitfire() {
  const layouts = { landscape: {}, portrait: {} };
  await Promise.all(Object.entries(artwork).flatMap(([format, parts]) =>
    Object.entries(parts).map(async ([id, { box, png }]) => {
      const image = new Image();
      image.src = 'data:image/png;base64,' + png;
      await image.decode();
      layouts[format][id] = { image, box };
    })
  ));
  separateCompass(layouts.landscape, false);
  separateCompass(layouts.portrait, true);
  return function drawInstrument(ctx, id, x, y, bw, bh, w, h, portrait, opacity, paint) {
    const { image, box: [dx, dy, width, height] } = layouts[portrait ? 'portrait' : 'landscape'][id];
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.drawImage(image, (x + bw/2 + dx)*w, (y + bh/2 + dy)*h, width*w, height*h);
    ctx.restore();
    // The aircraft and gunsight replace just these two vector outlines. The marker
    // keeps its VEC/REF text. Tapes, bank, ladder, history and navigation stay live.
    if (id !== 'datum' && id !== 'steering') paint();
  };
}
