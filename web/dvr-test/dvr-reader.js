import {grayImage,fitAnalogGrid,readAnalogGrid,analogCandidates,readAnalogNumber,fitDigitalGrid,readDigitalGrid} from './analog-osd.js?v=grid5';
// DVR-only experimental numeric OSD reader. All video decoding/OCR happens in the browser.
export const fields={
 vbat:['Pack voltage','V',0,60,1,'v'],vbatCellVoltage:['Cell voltage','V',0,5.5,2,'v'],
 amperage:['Current','A',-30,350,2,'a'],mahDrawn:['Consumed capacity','mAh',0,50000,0,'mah'],
 gpsSpeed:['GPS speed','km/h',0,600,0,'kph'],gpsSpeedMph:['GPS speed (mph)','mph',0,400,0,'mph'],
 gpsAltitude:['Altitude','m',-500,10000,1,'m'],gpsAltitudeFt:['Altitude (feet)','ft',-2000,40000,0,'ft'],
 homeDistance:['Home distance','m',0,100000,0,'m'],tripDistance:['Distance flown','m',0,1000000,0,'m'],homeDirection:['Home direction','°',0,360,1,'degrees'],vtxPowerMw:['VTX power (mW)','mW',0,10000,0,'raw'],gpsNumSat:['GPS satellites','',0,99,0,'raw'],
 throttlePercent:['Throttle','%',0,100,0,'raw'],linkQuality:['Link quality','%',0,100,0,'raw'],
 rssiPercent:['RSSI','%',0,100,0,'raw'],rssiDbm:['RSSI dBm','dBm',-150,0,0,'raw'],
 gpsGroundCourse:['GPS course','°',0,360,0,'degrees'],gpsLat:['Latitude','°',-90,90,6,'degrees'],
 gpsLon:['Longitude','°',-180,180,6,'degrees'],dvrTimer:['OSD timer','mm:ss',0,359999,0,'raw'],
 dvrFlightMode:['Flight mode','',0,5,0,'raw'],
 djiBitrate:['DJI video bitrate','Mbps',0,200,1,'raw'],djiGogglesBattery:['DJI goggles battery','%',0,100,0,'raw'],djiAircraftVoltage:['DJI aircraft voltage','V',2.5,60,1,'v'],djiTimer:['DJI recording timer','mm:ss',0,359999,0,'raw']
};
export const canonicalKey=key=>({gpsSpeedMph:'gpsSpeed',gpsAltitudeFt:'gpsAltitude'}[key]||key);
export function parseReading(key,text,confidence=100){
 if(!fields[key]||!Number.isFinite(confidence)||confidence<55)return NaN;
 let s=String(text).trim().toUpperCase().replace(/,/g,'.').replace(/−/g,'-');
 if(key==='dvrFlightMode'){
  const modes=['ACRO','ANGLE','HORIZON','AIR','RESCUE','FAILSAFE'];
  const n=modes.indexOf(s.replace(/[^A-Z]/g,''));
  return n<0?NaN:n;
 }
 if(key==='dvrTimer'||key==='djiTimer'){
  const m=s.match(/^(\d{1,3}):([0-5]\d)$/);return m?Number(m[1])*60+Number(m[2]):NaN;
 }
 if(key==='linkQuality'&&/^\d+:\d+$/.test(s))s=s.split(':')[1];
 // Known units may be included; select only the value, not icons or multiple values.
 s=s.replace(/\s*(?:KM\/H|KPH|MPH|MAH|DBM|MBPS|[VAM%°]|FT)$/,'').trim();
 if(!/^[+-]?\d+(?:\.\d+)?$/.test(s))return NaN;
 const v=Number(s),[, ,min,max,dp]=fields[key];
 if((key==='vbat'&&v<2.5)||v<min||v>max||!Number.isFinite(v)||dp===0&&!Number.isInteger(v))return NaN;
 // Do not accept a lost decimal point for battery voltage.
 if((key==='vbat'||key==='vbatCellVoltage')&&!s.includes('.'))return NaN;
 return v;
}

// Full-frame detection is deliberately conservative: matching text regions
// must recur at the same screen position, and ambiguous types are left unassigned.
const autoNorm=s=>String(s??'').trim().toUpperCase().replace(/−/g,'-').replace(/,/g,'.');
const autoNumber=/^[+-]?\d+(?:\.\d+)?(?:[:]\d{1,3})?(?:KM\/H|KPH|MPH|MAH|DBM|MBPS|FT|[VAM%°])?$/;
export function guessOsdField(text,context=''){
 const s=autoNorm(text).replace(/\s/g,''),ctx=autoNorm(context);
 if(/^(ACRO|ANGLE|HORIZON|AIR|RESCUE|FAILSAFE)$/.test(s))return 'dvrFlightMode';
 if(/^\d+:\d{1,3}$/.test(s)){
  if(/\b(LQ|LINK)\b/.test(ctx)||Number(s.split(':')[1])>59)return Number(s.split(':')[1])<=100?'linkQuality':'';
  if(/^\d{1,3}:[0-5]\d$/.test(s))return 'dvrTimer';
  return '';
 }
 const numeric=s.match(/^[+-]?\d+(?:\.\d+)?/);
 if(!numeric)return '';
 const n=Number(numeric[0]),unit=s.slice(numeric[0].length);
 const has=(r)=>r.test(ctx);
 if(unit==='V'||has(/\b(VOLT|VOLTS|VBAT|BAT|CELL|V)\b/)){
  if(has(/\bCELL\b/)&&n<=5.5)return 'vbatCellVoltage';
  if(n>5.5&&n<=60||has(/\b(VBAT|BAT|PACK)\b/)&&n>=0&&n<=60)return 'vbat';
  return ''; // 1S pack voltage vs average cell voltage is ambiguous.
 }
 if(unit==='A'||has(/\b(AMP|AMPS|CURRENT|A)\b/))return 'amperage';
 if(unit==='MAH'||has(/\bMAH\b/))return 'mahDrawn';
 if(unit==='MPH'||has(/\bMPH\b/))return 'gpsSpeedMph';
 if(['KM/H','KPH'].includes(unit)||has(/\b(KM\/H|KPH)\b/))return 'gpsSpeed';
 if(unit==='DBM'||has(/\bDBM\b/))return 'rssiDbm';
 if(has(/\b(LQ|LINK)\b/))return 'linkQuality';
 if(has(/\bRSSI\b/))return n<0?'rssiDbm':'rssiPercent';
 if(has(/\b(THR|THROTTLE)\b/))return 'throttlePercent';
 if(has(/\b(SAT|SATS|SATELLITES)\b/))return 'gpsNumSat';
 if(has(/\b(LAT|LATITUDE)\b/))return 'gpsLat';
 if(has(/\b(LON|LONG|LONGITUDE)\b/))return 'gpsLon';
 if(has(/\b(HDG|COURSE|HEADING)\b/))return 'gpsGroundCourse';
 if(has(/\b(ALT|ALTITUDE)\b/))return unit==='FT'||has(/\bFT\b/)?'gpsAltitudeFt':'gpsAltitude';
 if(has(/\b(HOME|DIST|DISTANCE)\b/)&&unit!=='FT'&&!has(/\bFT\b/))return 'homeDistance';
 return '';
}
function wordsFromOcr(data){
 if(Array.isArray(data?.words)&&data.words.length)return data.words;
 return (data?.blocks||[]).flatMap(b=>(b.paragraphs||[]).flatMap(p=>(p.lines||[]).flatMap(l=>l.words||[])));
}
const bboxOK=b=>b&&[b.x0,b.y0,b.x1,b.y1].every(Number.isFinite)&&b.x1>b.x0&&b.y1>b.y0;
export function frameCandidates(data,width,height,digital=false){
 if(!(width>0&&height>0))return [];
 const words=wordsFromOcr(data).filter(w=>bboxOK(w.bbox)&&Number(w.confidence)>=35).map(w=>({text:autoNorm(w.text),conf:Number(w.confidence),b:w.bbox}));
 const result=[];
 for(const w of words){
  let text=w.text.replace(/\s/g,'');
  // Custom battery icons may be recognised as arbitrary leading letters.
  // Strip them only for an explicitly suffixed, plausible cell voltage.
  if(digital){
   const m=text.match(/^[^0-9]*([234]\.\d{2}V)$/);
   if(m&&parseFloat(m[1])>=2.5&&parseFloat(m[1])<=4.5)text=m[1];
  }
  if(!autoNumber.test(text)&&!/^(ACRO|ANGLE|HORIZON|AIR|RESCUE|FAILSAFE)$/.test(text))continue;
  const b=w.b,h=b.y1-b.y0;
  if(h<height*.007||h>height*.12||b.x1-b.x0>width*.30||w.conf<45)continue;
  // Context is limited to immediate labels or units in the same line. Avoid
  // applying units from separate telemetry elements in a row.
  const same=words.filter(q=>q!==w&&Math.abs((q.b.y0+q.b.y1-b.y0-b.y1)/2)<h*.55);
  const prev=same.filter(q=>q.b.x1<=b.x0+2&&b.x0-q.b.x1<h*1.15).sort((a,b)=>b.b.x1-a.b.x1)[0];
  const next=same.filter(q=>q.b.x0>=b.x1-2&&q.b.x0-b.x1<h*.9).sort((a,b)=>a.b.x0-b.b.x0)[0];
  const label=prev&&/^(ALT|ALTITUDE|HOME|DIST|DISTANCE|VBAT|BAT|PACK|CELL|VOLT|VOLTS|CURRENT|AMP|AMPS|LQ|LINK|RSSI|THR|THROTTLE|SAT|SATS|SATELLITES|HDG|COURSE|HEADING|LAT|LATITUDE|LON|LONG|LONGITUDE)$/.test(prev.text)?prev.text:'';
  const unit=next&&/^(V|A|MAH|KPH|MPH|KM\/H|DBM|M|FT|%|°)$/.test(next.text)?next.text:'';
  let key=guessOsdField(text,[label,unit].join(' '));
  // Digital Betaflight cell voltage: require explicit voltage units and plausible cell range.
  // Position-independent voltage candidate; confirm using recurring readings.
  if(digital&&!key&&( /V$/.test(text)||next?.text==='V')){
   const n=parseFloat(text);if(n>=2.5&&n<=4.5)key='vbatCellVoltage';
  }
  if(/^[\d.]+MBPS$/.test(text)||next?.text==='MBPS')key='djiBitrate';
  if(prev&&/^(GOGGLES|GOGGLE)$/.test(prev.text)&&/^[\d.]+%$/.test(text))key='djiGogglesBattery';
  // Native DJI labels are stronger evidence than screen position alone.
  if(digital&&prev&&/^(AIRCRAFT|DRONE|UAV)$/.test(prev.text)&&(/V$/.test(text)||next?.text==='V'))key='djiAircraftVoltage';
  if(digital&&prev&&/^(REC|RECORDING)$/.test(prev.text)&&/^\d{1,3}:[0-5]\d$/.test(text))key='djiTimer';
  // A fixed-width numeric OSD can grow by a glyph; pad cautiously later.
  result.push({x:b.x0/width,y:b.y0/height,w:(b.x1-b.x0)/width,h:h/height,text,key,conf:w.conf});
 }
 return result;
}
export function mergeCandidates(frames){
 const clusters=[];
 for(const [frame,items] of frames.entries())for(const item of items){
  const cx=item.x+item.w/2,cy=item.y+item.h/2;
  let best=null,score=Infinity;
  for(const c of clusters){
   if(c.frames.has(frame))continue;
   const dx=Math.abs(cx-c.cx),dy=Math.abs(cy-c.cy);
   if(dx>Math.min(.055,Math.max(.018,item.w*.6,c.w*.6))||dy>Math.max(.012,item.h*.5,c.h*.5))continue;
   const d=dx+dy;if(d<score){best=c;score=d}
  }
  if(!best){best={frames:new Set(),items:[],cx,cy,w:item.w,h:item.h};clusters.push(best)}
  best.frames.add(frame);best.items.push(item);
  best.cx=best.items.reduce((n,v)=>n+v.x+v.w/2,0)/best.items.length;
  best.cy=best.items.reduce((n,v)=>n+v.y+v.h/2,0)/best.items.length;
  best.w=Math.max(best.w,item.w);best.h=Math.max(best.h,item.h);
 }
 return clusters.filter(c=>c.frames.size>=Math.min(2,frames.length)||c.items.some(v=>v.key&&v.conf>=85)).map(c=>{
  const sorted=c.items.slice().sort((a,b)=>b.conf-a.conf),v=sorted[0];
  const keys=[...new Set(c.items.map(i=>i.key).filter(Boolean))];
  const votes=keys.map(key=>({key,n:c.items.filter(i=>i.key===key).length})).sort((a,b)=>b.n-a.n);
  const key=keys.length===1?keys[0]:votes[0]&&votes[0].n>=2&&votes[0].n>(votes[1]?.n||0)?votes[0].key:'';
  const padX=Math.min(.008,Math.max(.003,c.h*.17)),padY=Math.max(.002,c.h*.15);
  const x=Math.max(0,Math.min(...c.items.map(i=>i.x))-padX),y=Math.max(0,Math.min(...c.items.map(i=>i.y))-padY);
  const x1=Math.min(1,Math.max(...c.items.map(i=>i.x+i.w))+padX),y1=Math.min(1,Math.max(...c.items.map(i=>i.y+i.h))+padY);
  return {x,y,w:x1-x,h:y1-y,key,text:v.text,conf:Math.round(v.conf),hits:c.frames.size};
 }).sort((a,b)=>b.hits-a.hits||Number(!!b.key)-Number(!!a.key)||b.conf-a.conf).slice(0,24).sort((a,b)=>a.y-b.y||a.x-b.x);
}


// Repair short recognition dropouts without fabricating long missing sections.
export function repairTelemetry(rows,keys,maxGap=3){
 const discrete=new Set(['dvrFlightMode','gpsNumSat','vtxPowerMw','homeDirection','gpsGroundCourse','linkQuality']);
 for(let j=0;j<keys.length;j++){
  const c=j+1;let prev=-1;
  for(let i=0;i<rows.length;i++){
   if(!Number.isFinite(rows[i][c]))continue;
   if(prev>=0&&i>prev+1&&rows[i][0]-rows[prev][0]<=maxGap){
    for(let k=prev+1;k<i;k++){
     const a=rows[prev],b=rows[i],u=(rows[k][0]-a[0])/(b[0]-a[0]);
     rows[k][c]=discrete.has(keys[j])?a[c]:a[c]+(b[c]-a[c])*u;
    }
   }
   prev=i;
  }
 }
 return rows;
}


// Reject inconsistent pack readings using independently recognised cell voltage.
// Learn cell count only from repeated agreement, never from an isolated reading.
function validateBattery(values, state){
 const pack=values.get('vbat'),cell=values.get('vbatCellVoltage');
 if(!Number.isFinite(pack)||!Number.isFinite(cell)||cell<2.5||cell>4.5)return;
 const n=Math.round(pack/cell),consistent=n>=1&&n<=12&&Math.abs(pack-n*cell)<=Math.max(.35,n*.08);
 if(consistent){state.votes[n]=(state.votes[n]||0)+1;if(!state.cells&&state.votes[n]>=3)state.cells=n;}
 if(!consistent||(state.cells&&n!==state.cells))values.set('vbat',NaN);
}

export function createDvrReader(root,onLoad,onInvalidate=()=>{},isExporting=()=>false){
 const $=id=>root.querySelector('#'+id);
 root.innerHTML='<label for="dvr-file">DVR recording or OSD screenshot</label><input id="dvr-file" type="file" accept="video/*,image/*,.mp4,.mov,.avi,.mkv"><div class="small">Video stays on your device. The first OCR scan downloads its recognition engine and English model.</div><img id="dvr-still" style="display:none" alt=""><video id="dvr-video" muted playsinline preload="auto" style="display:none"></video><canvas id="dvr-frame" style="width:100%;display:block;background:#07111a;border:1px solid #48647b;border-radius:8px;touch-action:none;margin-top:10px;cursor:crosshair"></canvas><label for="dvr-seek">Select a clear OSD frame</label><input id="dvr-seek" type="range" min="0" max="1" step=".05" value="0" disabled><div class="small" id="dvr-time">0.0 s</div><label for="dvr-engine">Recognition engine</label><select id="dvr-engine"><option value="auto">Auto (analogue grid first)</option><option value="analog">Betaflight analogue grid</option><option value="ocr">Generic text OCR (digital / other)</option><option value="dji">DJI / colourful digital OSD (experimental)</option></select><button id="dvr-auto" type="button" disabled style="margin-top:10px">Auto Detect OSD</button><div class="small">Analogue mode matches the actual Betaflight glyphs and unit symbols. Generic OCR remains available for other OSDs. Review the suggested fields before adding.</div><div class="two" style="margin-top:10px"><button id="dvr-jump-preview" type="button" disabled>View overlay preview</button><button id="dvr-quick-export" type="button" disabled>Export overlay</button></div><div id="dvr-suggestions" hidden></div><label for="dvr-field">OSD value to capture</label><select id="dvr-field"></select><div class="small">Drag a tight box around the number (exclude icons and adjacent values). Choose a field, then repeat to add more.</div><div id="dvr-regions" style="margin-top:8px"></div><div class="two"><div><label for="dvr-rate">Scan rate</label><select id="dvr-rate"><option value="0.2">Fast — every 5 seconds</option><option value="0.5">Quick — every 2 seconds</option><option value="1" selected>Balanced — every second</option><option value="2">Detailed — twice per second</option><option value="4">High detail — four times per second</option></select></div><div><label for="dvr-preprocess">OSD contrast</label><select id="dvr-preprocess"><option value="light">White OSD (threshold)</option><option value="dark">Dark OSD (threshold)</option><option value="grey">Grayscale</option></select></div></div><div class="two" style="margin-top:10px"><button id="dvr-test" type="button" disabled>Preview this frame</button><button id="dvr-scan" type="button" disabled>Create animated overlay</button><button id="dvr-cancel" type="button" disabled>Cancel scan</button><button id="dvr-clear" type="button">Clear boxes</button></div><details style="margin-top:10px"><summary>OSD box profiles</summary><label for="dvr-profile">Profile name</label><input id="dvr-profile" placeholder="e.g. BoxPro 16:9"><div class="two" style="margin-top:8px"><button id="dvr-save" type="button">Save boxes</button><button id="dvr-restore" type="button">Load boxes</button></div></details><progress id="dvr-progress" max="1" value="0" style="width:100%;margin-top:12px"></progress><div id="dvr-message" class="small" role="status" aria-live="polite" style="white-space:pre-wrap">Choose a DVR to begin.</div>';
 const v=$('dvr-video'),still=$('dvr-still'),canvas=$('dvr-frame'),ctx=canvas.getContext('2d'),select=$('dvr-field'),status=$('dvr-message');
 for(const [key,[label,unit]] of Object.entries(fields))select.add(new Option(label+(unit?' ('+unit+')':''),key));
 let boxes=[],suggestions=[],drag=null,url=null,busy=false,cancelled=false,worker=null,serial=0,isStill=false,analogFonts=null,analogGrid=null,hasFullScan=false,liveTask=null;
 const batteryState={votes:{},cells:0};
 const liveHold=new Map();let lastLiveTime=NaN;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const validVideo=()=>!isStill&&v.readyState>=2&&Number.isFinite(v.duration)&&v.duration>0;
 const validFrame=()=>isStill?still.complete&&still.naturalWidth>0:validVideo();
 const source=()=>isStill?still:v;
 const videoWidth=()=>isStill?still.naturalWidth:v.videoWidth;
 const videoHeight=()=>isStill?still.naturalHeight:v.videoHeight;
 function controls(){const ready=validFrame();$('dvr-auto').disabled=busy||!ready;$('dvr-test').disabled=busy||!ready||!boxes.length;$('dvr-scan').disabled=busy||!validVideo()||!boxes.length;$('dvr-scan').style.display=isStill?'none':'';$('dvr-test').textContent=isStill?'Create static overlay':'Live preview entire DVR';$('dvr-cancel').disabled=!busy;$('dvr-seek').disabled=busy||!validVideo();for(const id of ['dvr-file','dvr-field','dvr-rate','dvr-preprocess','dvr-engine','dvr-clear','dvr-save','dvr-restore'])$(id).disabled=busy;for(const b of root.querySelectorAll('[data-remove], [data-auto-control]'))b.disabled=busy;}
 function render(){
  if(!validFrame())return;
  const w=Math.min(900,videoWidth()),h=Math.round(w*videoHeight()/videoWidth());
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  ctx.drawImage(source(),0,0,w,h);ctx.lineWidth=2;ctx.font='12px system-ui';
  for(const b of [...suggestions.map((b,i)=>({...b,suggestion:true,number:i+1})),...boxes,...(drag?.rect?[{...drag.rect,key:select.value}]:[])]){
   const x=b.x*w,y=b.y*h,colour=b.suggestion?'#f5ca78':'#65f3d8',label=b.suggestion?String(b.number)+(b.key?' · '+fields[b.key][0]:' · ?'):fields[b.key][0];ctx.strokeStyle=colour;ctx.strokeRect(x,y,b.w*w,b.h*h);ctx.fillStyle='#0b1923';ctx.fillRect(x,Math.max(0,y-16),Math.min(w-x,ctx.measureText(label).width+8),16);ctx.fillStyle=colour;ctx.fillText(label,x+4,Math.max(12,y-4));
  }
  $('dvr-time').textContent=isStill?'Screenshot · detection and test only':v.currentTime.toFixed(2)+' / '+v.duration.toFixed(2)+' s';
 }
 function list(){
  const host=$('dvr-regions');host.replaceChildren();
  boxes.forEach((b,i)=>{const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;gap:8px;margin:5px 0';const name=document.createElement('span');name.textContent=fields[b.key][0]+(b.result?' · '+b.result:'');name.style.flex='1';const del=document.createElement('button');del.type='button';del.dataset.remove=i;del.style.width='auto';del.textContent='Remove';del.onclick=()=>{boxes.splice(i,1);hasFullScan=false;onInvalidate();list();render()};row.append(name,del);host.append(row)});controls();
 }
 const point=e=>{const r=canvas.getBoundingClientRect();return {x:clamp((e.clientX-r.left)/r.width,0,1),y:clamp((e.clientY-r.top)/r.height,0,1)}};
 canvas.addEventListener('pointerdown',e=>{if(busy||!validFrame())return;e.preventDefault();drag={start:point(e)};canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;const a=drag.start,b=point(e);drag.rect={x:Math.min(a.x,b.x),y:Math.min(a.y,b.y),w:Math.abs(a.x-b.x),h:Math.abs(a.y-b.y)};render()});
 canvas.addEventListener('pointerup',()=>{if(!drag)return;const r=drag.rect;drag=null;if(r&&r.w*canvas.width>=8&&r.h*canvas.height>=6){const key=select.value;boxes=boxes.filter(b=>canonicalKey(b.key)!==canonicalKey(key));let added={...r,key};if(analogGrid&&$('dvr-engine').value!=='ocr'){const g=analogGrid,x0=g.x/g.refWidth,y0=g.y/g.refHeight,dx=g.dx/g.refWidth,dy=g.dy/g.refHeight;const row=Math.max(0,Math.min(g.rows-1,Math.floor((r.y+r.h/2-y0)/dy))),a=Math.max(0,Math.min(29,Math.floor((r.x-x0)/dx+.18))),b=Math.max(a+1,Math.min(30,Math.ceil((r.x+r.w-x0)/dx-.18)));if(r.h<dy*1.5)added={...added,analog:true,gridRow:row,gridStart:a,gridEnd:b,scanStart:a,scanEnd:b,arrow:key==='homeDirection'}}boxes.push(added);hasFullScan=false;onInvalidate();list()}render()});
 canvas.addEventListener('pointercancel',()=>{drag=null;render()});
 $('dvr-file').onchange=()=>{if(isExporting())return;onInvalidate();serial++;suggestions=[];analogGrid=null;boxes=[];hasFullScan=false;showSuggestions();list();const file=$('dvr-file').files[0];if(url)URL.revokeObjectURL(url);url=null;v.removeAttribute('src');v.load();still.removeAttribute('src');isStill=!!file&&(/^image\//i.test(file.type)||/\.(png|jpe?g|webp|bmp)$/i.test(file.name));if(file){url=URL.createObjectURL(file);if(isStill){still.src=url;status.textContent='Opening screenshot…'}else{v.src=url;status.textContent='Opening video…'}}controls()};
 still.onload=()=>{if(isStill){status.textContent='Screenshot loaded. Auto Detect OSD, then add fields to create a static PNG overlay.';render();controls()}};
 still.onerror=()=>{if(isStill){status.textContent='Unable to open screenshot.';controls()}};
 v.addEventListener('loadeddata',()=>{if(!validVideo()||v.duration>3600){status.textContent='Use a browser-playable video under one hour.';return}const s=$('dvr-seek');s.max=Math.max(0,v.duration-.02);s.value=0;status.textContent='Automatically detecting OSD and preparing live preview…';render();controls();void autoProcess()});
 v.addEventListener('error',()=>{status.textContent='This video cannot be decoded by your browser. Try converting to H.264 MP4.';controls()});
 v.addEventListener('seeked',render);$('dvr-seek').oninput=()=>{if(validVideo()&&!busy)v.currentTime=Number($('dvr-seek').value)};
 $('dvr-clear').onclick=()=>{boxes=[];suggestions=[];hasFullScan=false;onInvalidate();showSuggestions();list();render()};
 $('dvr-save').onclick=()=>{const name=$('dvr-profile').value.trim();if(!name||!boxes.length){status.textContent='Enter a profile name and draw at least one box.';return}try{localStorage.setItem('studio-dvr-profile:'+name,JSON.stringify({boxes:boxes.map(({result,...b})=>b),analogGrid,contrast:$('dvr-preprocess').value}));status.textContent='Saved '+name+' on this device.'}catch(e){status.textContent=e.message}};
 $('dvr-restore').onclick=()=>{try{const p=JSON.parse(localStorage.getItem('studio-dvr-profile:'+$('dvr-profile').value.trim()));if(!p||!Array.isArray(p.boxes))throw Error('No saved profile found.');boxes=p.boxes.filter(b=>fields[b.key]&&[b.x,b.y,b.w,b.h].every(Number.isFinite)&&b.x>=0&&b.y>=0&&b.w>0&&b.h>0&&b.x+b.w<=1.00001&&b.y+b.h<=1.00001);analogGrid=p.analogGrid&&[p.analogGrid.x,p.analogGrid.y,p.analogGrid.dx,p.analogGrid.dy,p.analogGrid.refWidth,p.analogGrid.refHeight].every(Number.isFinite)&&p.analogGrid.refWidth>0&&p.analogGrid.refHeight>0?p.analogGrid:null;
 if(!analogGrid)boxes.forEach(b=>delete b.analog);
 if(['light','dark','grey'].includes(p.contrast))$('dvr-preprocess').value=p.contrast;hasFullScan=false;onInvalidate();list();render();status.textContent='Profile loaded. Preview the overlay or create the animated DVR overlay.'}catch(e){status.textContent=e.message}};
 function seek(t){if(isStill)return Promise.resolve();return new Promise((resolve,reject)=>{t=Math.min(Math.max(0,t),Math.max(0,v.duration-.015));if(Math.abs(v.currentTime-t)<.005&&v.readyState>=2){resolve();return}let timer;const done=()=>{clearTimeout(timer);v.removeEventListener('seeked',done);resolve()};v.addEventListener('seeked',done);timer=setTimeout(()=>{v.removeEventListener('seeked',done);reject(Error('Video seek timed out.'))},10000);v.currentTime=t})}
 function crop(b,frame=source()){
  const c=document.createElement('canvas'),sx=Math.floor(b.x*videoWidth()),sy=Math.floor(b.y*videoHeight()),sw=Math.max(1,Math.round(b.w*videoWidth())),sh=Math.max(1,Math.round(b.h*videoHeight())),scale=clamp(55/sh,2,6),pad=12;
  c.width=Math.ceil(sw*scale)+pad*2;c.height=Math.ceil(sh*scale)+pad*2;const cx=c.getContext('2d',{willReadFrequently:true});cx.fillStyle='white';cx.fillRect(0,0,c.width,c.height);cx.imageSmoothingEnabled=false;cx.drawImage(frame,sx,sy,sw,sh,pad,pad,c.width-pad*2,c.height-pad*2);
  const pixels=cx.getImageData(pad,pad,c.width-pad*2,c.height-pad*2),data=pixels.data,mode=$('dvr-preprocess').value;
  for(let i=0;i<data.length;i+=4){const lum=.299*data[i]+.587*data[i+1]+.114*data[i+2];const val=(b.digital||$('dvr-engine').value==='dji'||($('dvr-engine').value==='auto'&&videoWidth()/videoHeight()>1.5))?(Math.max(data[i],data[i+1],data[i+2])>175?0:255):mode==='grey'?255-lum:mode==='dark'?(lum<70?0:255):(lum>180?0:255);data[i]=data[i+1]=data[i+2]=val}
  cx.putImageData(pixels,pad,pad);return c;
 }
 async function getWorker(){
  if(worker)return worker;
  if(!globalThis.Tesseract){
   await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';script.onload=resolve;script.onerror=()=>{script.remove();reject(Error('OCR engine could not download. Check internet access.'))};document.head.append(script)});
  }
  status.textContent='Initialising local OCR…';
  worker=await globalThis.Tesseract.createWorker('eng',1,{logger:m=>{if(m.status!=='recognizing text')status.textContent='OCR: '+m.status+' '+Math.round((m.progress||0)*100)+'%'}});
  return worker;
 }

 function showSuggestions(){
  const host=$('dvr-suggestions');host.replaceChildren();host.hidden=!suggestions.length;if(!suggestions.length)return;
  host.style.cssText='border:1px solid #795f36;padding:10px;border-radius:9px;margin-top:10px';
  const title=document.createElement('strong');title.textContent='Review detected OSD';host.append(title);
  const explanation=document.createElement('div');explanation.className='small';explanation.textContent='Yellow boxes are suggestions. Choose the field for each useful value. Unassigned regions will not be scanned.';host.append(explanation);
  const actions=document.createElement('div');actions.className='two';actions.style.marginTop='8px';host.append(actions);
  for(const [i,b] of suggestions.entries()){
   const row=document.createElement('div');row.style.cssText='display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px;align-items:center;border-top:1px solid #34465f;margin-top:7px;padding-top:7px';
   const name=document.createElement('span');name.style.cssText='font-size:12px;color:#f5ca78;overflow-wrap:anywhere';name.textContent=(i+1)+'. '+b.text+' · '+b.hits+' frame'+(b.hits===1?'':'s')+' · '+(b.analog?'glyph match ':'OCR ')+b.conf+'%'+(b.uncertain?' · check digit':'');
   const remove=document.createElement('button');remove.type='button';remove.textContent='×';remove.title='Discard suggestion';remove.setAttribute('aria-label','Discard suggestion '+(i+1));remove.style.cssText='width:auto;padding:4px 9px';remove.dataset.autoControl='1';remove.onclick=()=>{suggestions.splice(i,1);showSuggestions();render()};
   const choice=document.createElement('select');choice.dataset.autoControl='1';choice.style.gridColumn='1/-1';choice.setAttribute('aria-label','Field for detection '+(i+1));choice.add(new Option('Ignore / choose field',''));for(const [key,[label,unit]] of Object.entries(fields))choice.add(new Option(label+(unit?' ('+unit+')':''),key));choice.value=b.key;choice.onchange=()=>{b.key=choice.value;render()};
   row.append(name,remove,choice);host.append(row);
  }
  const apply=document.createElement('button');apply.type='button';apply.textContent=isStill?'Add fields & preview overlay':'Live preview entire DVR';apply.dataset.autoControl='1';apply.style.marginTop='10px';const commit=(full)=>{
   const occupied=new Set(boxes.map(b=>canonicalKey(b.key)));let n=0;const remaining=[];
   for(const b of suggestions){
    if(!b.key){remaining.push(b);continue}
    if(occupied.has(canonicalKey(b.key))){remaining.push(b);continue}
    boxes.push({key:b.key,x:b.x,y:b.y,w:b.w,h:b.h,...(b.analog?{analog:true,gridRow:b.gridRow,gridStart:b.gridStart,gridEnd:b.gridEnd,scanStart:b.scanStart,scanEnd:b.scanEnd,anchorBefore:b.anchorBefore,anchorAfter:b.anchorAfter,arrow:!!b.arrow}: {})});occupied.add(canonicalKey(b.key));n++;
   }
   suggestions=remaining;showSuggestions();list();render();
   status.textContent=n?'Added '+n+' detected fields. Building overlay preview…':'Choose a field that has not already been assigned.';if(n||boxes.length){hasFullScan=false;onInvalidate();run(!full)}
  };apply.onclick=()=>commit(false);actions.append(apply);
  if(!isStill){const scan=document.createElement('button');scan.type='button';scan.textContent='Create animated overlay';scan.dataset.autoControl='1';scan.style.marginTop='10px';scan.onclick=()=>commit(true);actions.append(scan);}
  const discard=document.createElement('button');discard.type='button';discard.textContent='Dismiss remaining suggestions';discard.dataset.autoControl='1';discard.style.marginTop='6px';discard.onclick=()=>{suggestions=[];showSuggestions();render()};host.append(discard);
  controls();
 }
 function detectionImage(){
  const c=document.createElement('canvas'),scale=Math.min(2,2400/videoWidth(),1600/videoHeight());
  c.width=Math.max(1,Math.round(videoWidth()*scale));c.height=Math.max(1,Math.round(videoHeight()*scale));
  const cx=c.getContext('2d',{willReadFrequently:true});cx.imageSmoothingEnabled=false;cx.drawImage(source(),0,0,c.width,c.height);
  const pixels=cx.getImageData(0,0,c.width,c.height),a=pixels.data,mode=$('dvr-preprocess').value;
  for(let i=0;i<a.length;i+=4){const lum=.299*a[i]+.587*a[i+1]+.114*a[i+2];const n=($('dvr-engine').value==='dji'||($('dvr-engine').value==='auto'&&videoWidth()/videoHeight()>1.5))?(Math.max(a[i],a[i+1],a[i+2])>175?0:255):mode==='grey'?255-lum:mode==='dark'?(lum<70?0:255):(lum>180?0:255);a[i]=a[i+1]=a[i+2]=n}
  cx.putImageData(pixels,0,0);return c;
 }
 async function autoProcess(){
  const session=serial;
  await autoDetect(true);
  if(session!==serial||cancelled||!suggestions.length)return;
  const seen=new Set(boxes.map(b=>canonicalKey(b.key)));
  for(const b of suggestions){
   if(!b.key||seen.has(canonicalKey(b.key)))continue;
   seen.add(canonicalKey(b.key));boxes.push({...b});
  }
  suggestions=suggestions.filter(b=>!b.key);showSuggestions();list();render();
  if(boxes.length){hasFullScan=false;onInvalidate();await run(true);}
 }
 async function autoDetect(whole=false){
  if(busy||isExporting()||!validFrame())return;
  busy=true;cancelled=false;controls();$('dvr-progress').value=0;
  const start=isStill?0:v.currentTime,session=serial;
  let gridSuggestions=[];
  const digital=$('dvr-engine').value==='dji'||($('dvr-engine').value==='auto'&&videoWidth()/videoHeight()>1.5);
  try{
   if(liveTask)await liveTask.catch(()=>{});
   if($('dvr-engine').value!=='ocr'){
    try{
     status.textContent='Matching Betaflight analogue OSD grid…';
     await new Promise(resolve=>setTimeout(resolve,0));
     if(!analogFonts)analogFonts=(await import('./analog-fonts.js?v=grid1')).fonts;
     const im=analogImage(),grid=fitAnalogGrid(im,analogFonts);
     if(grid){let found=analogCandidates(readAnalogGrid(im,grid,analogFonts[grid.fontName]),grid,im);
      if(found.filter(b=>b.key).length>=2&&grid.quality>.17){
       analogGrid={...grid,refWidth:im.width,refHeight:im.height};
       if(whole&&!isStill){
        const groups=new Map();
        const n=8;
        for(let i=0;i<n;i++){
         if(cancelled||session!==serial)return;
         await seek((v.duration-.02)*(i+.37)/n);
         const frame=analogImage(),g=scaledGrid(frame);
         for(const b of analogCandidates(readAnalogGrid(frame,g,analogFonts[grid.fontName]),g,frame)){
          if(!b.key)continue;
          const id=canonicalKey(b.key)+':'+b.gridRow+':'+(b.anchorAfter!=null?b.gridEnd:b.gridStart);
          const a=groups.get(id)||[];a.push(b);groups.set(id,a);
         }
         status.textContent='Discovering OSD across DVR · '+(i+1)+' / '+n;
        }
        const ranked=[...groups.values()].filter(a=>a.length>=2||a.some(b=>b.conf>=80)).sort((a,b)=>b.length-a.length);
        const initial=found.slice();const used=new Set();found=[];
        for(const a of ranked){const key=canonicalKey(a[0].key);if(used.has(key))continue;used.add(key);a.sort((x,y)=>y.conf-x.conf);found.push({...a[0],hits:a.length});}
        for(const b of initial){if(b.key&&!used.has(canonicalKey(b.key))&&b.conf>=65){used.add(canonicalKey(b.key));found.push(b);}}
       }
       suggestions=found;showSuggestions();$('dvr-progress').value=1;
       status.textContent='Analogue grid detected · '+grid.rows+' rows · '+grid.fontName+' font · '+found.filter(b=>b.key).length+' suggested fields. Automatically applying recognised fields.';if(!digital)return;gridSuggestions=found;
      }
     }
     if($('dvr-engine').value==='analog')throw Error('No reliable analogue grid found. Try a clear frame or generic OCR.');
    }catch(e){if($('dvr-engine').value==='analog')throw e;}
   }
   const w=await getWorker(),end=isStill?0:Math.max(0,v.duration-.02);
   // Seek away from the chosen frame to distinguish motion in the scenery
   // from an OSD that remains in a fixed position.
   const times=(isStill?[0]:digital?[.08,.38,.70].map(p=>end*p):[start,Math.min(end,start+Math.min(3,end*.3)),Math.max(0,start-Math.min(3,end*.3)),end*.6]).filter((t,i,a)=>a.slice(0,i).every(q=>Math.abs(t-q)>.12));
   const frames=[];
   let digitalGrid=null;
   if(digital&&!analogFonts)analogFonts=(await import('./analog-fonts.js?v=grid1')).fonts;
   await w.setParameters({tessedit_pageseg_mode:'11',tessedit_char_whitelist:''});
   for(const [i,t] of times.entries()){
    if(cancelled||serial!==session)throw Error('Auto detection cancelled. Existing boxes were preserved.');
    status.textContent='Detecting OSD · frame '+(i+1)+' of '+times.length+'…';
    await seek(t);const image=detectionImage();
    const {data}=await w.recognize(image,{}, {blocks:true,text:true});
    frames.push(frameCandidates(data,image.width,image.height,digital));
    if(digital){
     const c=document.createElement('canvas');c.width=videoWidth();c.height=videoHeight();const cx=c.getContext('2d');cx.drawImage(source(),0,0);const rgba=cx.getImageData(0,0,c.width,c.height).data;
     for(let k=0;k<rgba.length;k+=4)rgba[k]=rgba[k+1]=rgba[k+2]=Math.max(rgba[k],rgba[k+1],rgba[k+2]);
     const im=grayImage(rgba,c.width,c.height);
     if(!digitalGrid)digitalGrid=fitDigitalGrid(im,analogFonts);
     if(digitalGrid)for(const b of analogCandidates(readDigitalGrid(im,digitalGrid,analogFonts.default),digitalGrid,im)){
      if(b.conf<55)continue;
      frames[frames.length-1].push({...b,analog:false,digital:true});
     }
    }
    if(digital){
     // Overlapping tiles cover the entire frame, not a predefined OSD layout.
     for(let row=0;row<3;row++)for(let col=0;col<3;col++){
      if(cancelled||serial!==session)throw Error('Auto detection cancelled.');
      const x=col*.30,y=row*.30,ww=.40,hh=.40;
      const c=document.createElement('canvas');c.width=Math.round(image.width*ww*1.5);c.height=Math.round(image.height*hh*1.5);
      const cx=c.getContext('2d');cx.imageSmoothingEnabled=false;cx.drawImage(image,image.width*x,image.height*y,image.width*ww,image.height*hh,0,0,c.width,c.height);
      const out=await w.recognize(c,{}, {blocks:true,text:true});
      for(const item of frameCandidates(out.data,c.width,c.height,true)){
       const q={...item,x:x+item.x*ww,y:y+item.y*hh,w:item.w*ww,h:item.h*hh,digital:true};
       const list=frames[frames.length-1];
       if(!list.some(z=>Math.abs(z.x-q.x)<.012&&Math.abs(z.y-q.y)<.012))list.push(q);
      }
     }
    }
    $('dvr-progress').value=(i+1)/times.length;
   }
   if(cancelled)throw Error('Auto detection cancelled. Existing boxes were preserved.');
   suggestions=mergeCandidates(frames);
   if(gridSuggestions.length){const known=new Set(gridSuggestions.map(b=>canonicalKey(b.key)));suggestions=[...gridSuggestions,...suggestions.filter(b=>!b.key||!known.has(canonicalKey(b.key)))];}
   showSuggestions();
   status.textContent=suggestions.length?'Detected '+suggestions.length+' possible OSD regions. Automatically applying identified fields; unidentified regions are optional.':'No consistent OSD text found. Try a clearer flying frame, another contrast mode, or draw boxes manually.';
  }catch(e){status.textContent=e.message||String(e)}
  finally{
   try{if(validFrame())await seek(start)}catch(e){}
   busy=false;controls();
   if(validFrame()){if(!isStill)$('dvr-seek').value=Math.min(v.currentTime,Number($('dvr-seek').max));render()}
  }
 }
 $('dvr-auto').onclick=()=>autoProcess();

 function previewImage(){const c=document.createElement('canvas'),scale=Math.min(1,960/videoWidth());c.width=Math.round(videoWidth()*scale);c.height=Math.round(videoHeight()*scale);c.getContext('2d').drawImage(source(),0,0,c.width,c.height);return c.toDataURL('image/jpeg',.86)}
 function analogImage(frame=source()){const c=document.createElement('canvas');c.width=videoWidth();c.height=videoHeight();const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(frame,0,0,c.width,c.height);return grayImage(cx.getImageData(0,0,c.width,c.height).data,c.width,c.height)}
 function scaledGrid(im){return {...analogGrid,x:analogGrid.x*im.width/analogGrid.refWidth,dx:analogGrid.dx*im.width/analogGrid.refWidth,y:analogGrid.y*im.height/analogGrid.refHeight,dy:analogGrid.dy*im.height/analogGrid.refHeight};}
 async function read(w,b,im,frame){
  if(b.analog&&analogGrid&&analogFonts&&im){const result=readAnalogNumber(im,scaledGrid(im),analogFonts[analogGrid.fontName],b);return {...result,value:parseReading(b.key,result.text,result.confidence)};}
  const whitelist=b.key==='dvrFlightMode'?'ABCDEFGHIJKLMNOPQRSTUVWXYZ':(b.key==='dvrTimer'||b.key==='djiTimer')?'0123456789:':'0123456789.-+:';
  await w.setParameters({tessedit_pageseg_mode:'7',tessedit_char_whitelist:whitelist});
  const {data}=await w.recognize(crop(b,frame));const value=parseReading(b.key,data.text,data.confidence);
  return {value,text:String(data.text).trim(),confidence:Math.round(data.confidence||0)};
 }
 async function run(test){
  if(busy||isExporting()||!validFrame()||(!test&&!validVideo())||!boxes.length)return;
  if(v.duration>3600){status.textContent='Limit: one hour per scan.';return}
  const rate=Number($('dvr-rate').value),livePreview=test&&!isStill,start=test&&!isStill?v.currentTime:0,count=test?1:Math.max(1,Math.ceil(v.duration*rate)),session=serial;
  if(!test&&count*boxes.filter(b=>!b.analog||!analogGrid).length>30000){status.textContent='Too many OCR operations. Select fewer fields or a lower scan rate.';return}
  if(!test&&count*boxes.filter(b=>!b.analog||!analogGrid).length>1500&&!confirm('This scan needs '+(count*boxes.filter(b=>!b.analog||!analogGrid).length).toLocaleString()+' OCR reads and may take a while. Continue?'))return;
  busy=true;cancelled=false;controls();$('dvr-progress').value=0;
  try{
   if(liveTask)await liveTask.catch(()=>{});const useGrid=boxes.some(b=>b.analog)&&analogGrid;
   if(useGrid&&!analogFonts)analogFonts=(await import('./analog-fonts.js?v=grid1')).fonts;
   const w=boxes.some(b=>!b.analog||!useGrid)?await getWorker():null,rows=[],hits=boxes.map(()=>0),iterations=count;
   const picture=previewImage(),aspect=videoWidth()/videoHeight();
   liveHold.clear();lastLiveTime=NaN;batteryState.votes={};batteryState.cells=0;
   for(let i=0;i<iterations;i++){
    if(cancelled||serial!==session)throw Error('Cancelled. No partial scan was loaded.');
    const t=isStill?0:start+i/rate;await seek(t);const row=[test?start:i/rate],im=useGrid?analogImage():null;
    for(const [j,b] of boxes.entries()){
     if(cancelled)throw Error('Cancelled. No partial scan was loaded.');
     const r=await read(w,b,im);row.push(r.value);if(Number.isFinite(r.value))hits[j]++;
     if(test&&i===0)b.result=(Number.isFinite(r.value)?String(r.value):'unreadable')+' · '+r.confidence+'% (OCR: '+(r.text||'blank')+')';
    }
    const checked=new Map(boxes.map((b,j)=>[canonicalKey(b.key),row[j+1]]));
    validateBattery(checked,batteryState);
    for(const [j,b] of boxes.entries())row[j+1]=checked.get(canonicalKey(b.key));
    rows.push(row);$('dvr-progress').value=(i+1)/iterations;
    status.textContent=(isStill?'Reading screenshot':livePreview?'Preparing live preview':'Reading full DVR')+' '+(i+1)+' / '+iterations+' · '+Math.round((i+1)/iterations*100)+'%';
   }
   if(cancelled)throw Error('Cancelled. No partial scan was loaded.');
   const kept=boxes.map((b,i)=>({b,i})).filter(({i})=>livePreview||hits[i]>0);
   if(!kept.length)throw Error('No recognised values. Test a clear frame first.');
   const cols=kept.map(({b})=>canonicalKey(b.key)),selected=rows.map(row=>[row[0],...kept.map(({i})=>row[i+1])]);
   // Fill bounded internal gaps; leave longer gaps unknown.
   if(!test)repairTelemetry(selected,cols,Math.max(3,3/rate));
   if(test){
    list();
    if(isStill||!hasFullScan){onLoad({duration:isStill?0:v.duration,staticFrame:isStill,previewClip:livePreview,livePreview,fromScreenshot:isStill,cols,rows:selected,source:kept.map(({b})=>b.key),rate,aspect,previewImage:picture,videoUrl:isStill?null:url,sourceTime:start});status.textContent=isStill?'Static overlay ready. Choose your theme, then Export transparent PNG.':'Live preview ready for the entire DVR. Press Play or scrub anywhere. Scan full DVR to export.';}
    else status.textContent='Your full DVR overlay is still loaded. Use its Play and timeline controls.';
    return;
   }
   onLoad({duration:v.duration,staticFrame:false,cols,rows:selected,source:kept.map(({b})=>b.key),rate,aspect,previewImage:picture,videoUrl:isStill?null:url,sourceTime:start});hasFullScan=true;
   status.textContent='Animated overlay ready! '+rows.length+' timestamped samples.\n'+boxes.map((b,i)=>fields[b.key][0]+': '+Math.round(hits[i]/rows.length*100)+'% readable').join('\n')+'\nChoose Export animated overlay here or in the preview panel.';
  }catch(e){status.textContent=e.message||String(e)}
  finally{busy=false;controls();if(validFrame()){if(livePreview)try{await seek(start)}catch(_){}if(!isStill)$('dvr-seek').value=Math.min(v.currentTime,Number($('dvr-seek').max));render()}}
 }
 $('dvr-test').onclick=()=>run(true);$('dvr-scan').onclick=()=>run(false);$('dvr-cancel').onclick=()=>{cancelled=true;status.textContent='Cancelling after the current read…'};
 controls();
 // Snapshot the real decoded frame once. All fields in this sample come from
 // that frame, even when generic OCR takes longer than a video frame.
 function sampleLive(video,keys){
  if(busy||liveTask||isExporting()||!video||video.seeking||video.readyState<2)return null;
  const t=video.currentTime,session=serial,regions=boxes.slice(),grid=analogGrid;
  const frame=document.createElement('canvas');frame.width=video.videoWidth;frame.height=video.videoHeight;
  frame.getContext('2d',{willReadFrequently:true}).drawImage(video,0,0);
  liveTask=(async()=>{
   const useGrid=regions.some(b=>b.analog)&&grid;
   if(useGrid&&!analogFonts)analogFonts=(await import('./analog-fonts.js?v=grid1')).fonts;
   const w=regions.some(b=>!b.analog||!useGrid)?await getWorker():null,im=useGrid?analogImage(frame):null,values=new Map();
   for(const b of regions){if(session!==serial)return null;const r=await read(w,b,im,frame);values.set(canonicalKey(b.key),r.value)}
   if(session!==serial)return null;
   validateBattery(values,batteryState);
   if(!Number.isFinite(lastLiveTime)||t<lastLiveTime||t-lastLiveTime>3)liveHold.clear();
   lastLiveTime=t;
   return [t,...keys.map(key=>{
    const value=values.get(key);
    if(Number.isFinite(value)){liveHold.set(key,{value,t});return value;}
    const old=liveHold.get(key);
    return old&&t-old.t<=3?old.value:NaN;
   })];
  })().finally(()=>{liveTask=null});
  return liveTask;
 }
 return {isBusy:()=>busy,sampleLive,liveRate:()=>Math.max(1,Number($('dvr-rate').value)||1)};
}
