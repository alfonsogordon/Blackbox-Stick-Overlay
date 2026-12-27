// Repack a full Workshop export into a native asset module. No ZIP reader at runtime.
// node tools/pack-sq-spitfire.mjs <extracted-folder>
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const input = process.argv[2];
if (!input) throw Error('Supply an extracted SQ Spitfire Workshop directory');
const manifest = JSON.parse(await readFile(join(input, 'theme.json'), 'utf8'));
if (manifest.format !== 'fpv-overlay-workshop' || manifest.template !== 'f16' || manifest.version !== 1)
  throw Error('Expected an F16 Workshop v1 project');
const names = ('heading steering bank ladder datum fpm speed gpsspeed airspeed alt vertical verticaltrend ' +
  'throttle g peak aoa mach radar radarstatus lq vtx sats mode waypoint home trip homearrow cell amps powergraph route').split(' ');
const live = new Set('heading bank ladder speed alt verticaltrend homearrow powergraph route'.split(' '));
let out = '// SQ Spitfire Mk V by Squadding Quads. Rebuild with tools/pack-sq-spitfire.mjs.\nexport const artwork = {\n';
for (const [format, W, H] of [['landscape', 1920, 1080], ['portrait', 1080, 1920]]) {
  const elements = manifest.elements[format];
  if (Object.keys(elements).length !== names.length) throw Error('Expected a complete ' + format + ' set');
  out += '  ' + format + ': {\n';
  for (const id of names) {
    const { rect: r, bounds: b, mode } = elements[id];
    const png = await readFile(join(input, format, id + '.png'));
    if (png.toString('hex', 0, 8) !== '89504e470d0a1a0a' || png.readUInt32BE(16) !== r.w ||
        png.readUInt32BE(20) !== r.h || r.w > W || r.h > H || ![r,b].every(box =>
        [box.x,box.y,box.w,box.h].every(Number.isFinite) && box.w > 0 && box.h > 0))
      throw Error('Check PNG dimensions and bounds for ' + format + '/' + id);
    if (mode !== (live.has(id) ? 'overlay' : 'replace')) throw Error('Check live artwork mode for ' + format + '/' + id);
    // Store offsets relative to the live instrument centre, including moving cues.
    const box = [(r.x-b.x-b.w/2)/W, (r.y-b.y-b.h/2)/H, r.w/W, r.h/H].map(v => +v.toFixed(9));
    out += '    ' + id + ': { box: ' + JSON.stringify(box) + ', png: "' + png.toString('base64') + '" },\n';
  }
  out += '  },\n';
}
await writeFile(new URL('../web/themes/sq-spitfire-mk-v/artwork.js', import.meta.url), out + '};\n');
