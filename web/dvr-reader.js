// DVR-only experimental numeric OSD reader. All video decoding/OCR happens in the browser.
export const fields={
 vbat:['Pack voltage','V',0,60,1,'v'],vbatCellVoltage:['Cell voltage','V',0,5.5,2,'v'],
 amperage:['Current','A',-30,350,1,'a'],mahDrawn:['Consumed capacity','mAh',0,50000,0,'mah'],
 gpsSpeed:['GPS speed','km/h',0,600,0,'kph'],gpsSpeedMph:['GPS speed (mph)','mph',0,400,0,'mph'],
 gpsAltitude:['Altitude','m',-500,10000,1,'m'],gpsAltitudeFt:['Altitude (feet)','ft',-2000,40000,0,'ft'],
 homeDistance:['Home distance','m',0,100000,0,'m'],gpsNumSat:['GPS satellites','',0,99,0,'raw'],
 throttlePercent:['Throttle','%',0,100,0,'raw'],linkQuality:['Link quality','%',0,100,0,'raw'],
 rssiPercent:['RSSI','%',0,100,0,'raw'],rssiDbm:['RSSI dBm','dBm',-150,0,0,'raw'],
 gpsGroundCourse:['GPS course','°',0,360,0,'degrees'],gpsLat:['Latitude','°',-90,90,6,'degrees'],
 gpsLon:['Longitude','°',-180,180,6,'degrees'],dvrTimer:['OSD timer','mm:ss',0,359999,0,'raw'],
 dvrFlightMode:['Flight mode','',0,5,0,'raw']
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
 if(key==='dvrTimer'){
  const m=s.match(/^(\d{1,3}):([0-5]\d)$/);return m?Number(m[1])*60+Number(m[2]):NaN;
 }
 if(key==='linkQuality'&&/^\d+:\d+$/.test(s))s=s.split(':')[1];
 // Known units may be included; select only the value, not icons or multiple values.
 s=s.replace(/\s*(?:KM\/H|KPH|MPH|MAH|DBM|[VAM%°]|FT)$/,'').trim();
 if(!/^[+-]?\d+(?:\.\d+)?$/.test(s))return NaN;
 const v=Number(s),[, ,min,max,dp]=fields[key];
 if(v<min||v>max||!Number.isFinite(v)||dp===0&&!Number.isInteger(v))return NaN;
 // Do not accept a lost decimal point for battery voltage.
 if((key==='vbat'||key==='vbatCellVoltage')&&!s.includes('.'))return NaN;
 return v;
}
export function createDvrReader(root,onLoad,onInvalidate=()=>{},isExporting=()=>false){
 const $=id=>root.querySelector('#'+id);
 root.innerHTML='<label for="dvr-file">DVR recording (OSD visible)</label><input id="dvr-file" type="file" accept="video/*,.mp4,.mov,.avi,.mkv"><div class="small">Video stays on your device. The first OCR scan downloads its recognition engine and English model.</div><video id="dvr-video" muted playsinline preload="auto" style="display:none"></video><canvas id="dvr-frame" style="width:100%;display:block;background:#07111a;border:1px solid #48647b;border-radius:8px;touch-action:none;margin-top:10px;cursor:crosshair"></canvas><label for="dvr-seek">Select a clear OSD frame</label><input id="dvr-seek" type="range" min="0" max="1" step=".05" value="0" disabled><div class="small" id="dvr-time">0.0 s</div><label for="dvr-field">OSD value to capture</label><select id="dvr-field"></select><div class="small">Drag a tight box around the number (exclude icons and adjacent values). Choose a field, then repeat to add more.</div><div id="dvr-regions" style="margin-top:8px"></div><div class="two"><div><label for="dvr-rate">Scan rate</label><select id="dvr-rate"><option value="1">1 sample/s</option><option value="2" selected>2 samples/s</option><option value="4">4 samples/s</option></select></div><div><label for="dvr-preprocess">OSD contrast</label><select id="dvr-preprocess"><option value="light">White OSD (threshold)</option><option value="dark">Dark OSD (threshold)</option><option value="grey">Grayscale</option></select></div></div><div class="two" style="margin-top:10px"><button id="dvr-test" type="button" disabled>Test this frame</button><button id="dvr-scan" type="button" disabled>Scan full DVR</button><button id="dvr-cancel" type="button" disabled>Cancel scan</button><button id="dvr-clear" type="button">Clear boxes</button></div><details style="margin-top:10px"><summary>OSD box profiles</summary><label for="dvr-profile">Profile name</label><input id="dvr-profile" placeholder="e.g. BoxPro 16:9"><div class="two" style="margin-top:8px"><button id="dvr-save" type="button">Save boxes</button><button id="dvr-restore" type="button">Load boxes</button></div></details><progress id="dvr-progress" max="1" value="0" style="width:100%;margin-top:12px"></progress><div id="dvr-message" class="small" role="status" aria-live="polite" style="white-space:pre-wrap">Choose a DVR to begin.</div>';
 const v=$('dvr-video'),canvas=$('dvr-frame'),ctx=canvas.getContext('2d'),select=$('dvr-field'),status=$('dvr-message');
 for(const [key,[label,unit]] of Object.entries(fields))select.add(new Option(label+(unit?' ('+unit+')':''),key));
 let boxes=[],drag=null,url=null,busy=false,cancelled=false,worker=null,serial=0;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const validVideo=()=>v.readyState>=2&&Number.isFinite(v.duration)&&v.duration>0;
 function controls(){const ready=validVideo();$('dvr-test').disabled=$('dvr-scan').disabled=busy||!ready||!boxes.length;$('dvr-cancel').disabled=!busy;$('dvr-seek').disabled=busy||!ready;for(const id of ['dvr-file','dvr-field','dvr-rate','dvr-preprocess','dvr-clear','dvr-save','dvr-restore'])$(id).disabled=busy;for(const b of root.querySelectorAll('[data-remove]'))b.disabled=busy;}
 function render(){
  if(!validVideo())return;
  const w=Math.min(900,v.videoWidth),h=Math.round(w*v.videoHeight/v.videoWidth);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  ctx.drawImage(v,0,0,w,h);ctx.lineWidth=2;ctx.font='12px system-ui';
  for(const b of [...boxes,...(drag?.rect?[{...drag.rect,key:select.value}]:[])]){
   const x=b.x*w,y=b.y*h;ctx.strokeStyle='#65f3d8';ctx.strokeRect(x,y,b.w*w,b.h*h);ctx.fillStyle='#0b1923';ctx.fillRect(x,Math.max(0,y-16),Math.min(w-x,ctx.measureText(fields[b.key][0]).width+8),16);ctx.fillStyle='#65f3d8';ctx.fillText(fields[b.key][0],x+4,Math.max(12,y-4));
  }
  $('dvr-time').textContent=v.currentTime.toFixed(2)+' / '+v.duration.toFixed(2)+' s';
 }
 function list(){
  const host=$('dvr-regions');host.replaceChildren();
  boxes.forEach((b,i)=>{const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;gap:8px;margin:5px 0';const name=document.createElement('span');name.textContent=fields[b.key][0]+(b.result?' · '+b.result:'');name.style.flex='1';const del=document.createElement('button');del.type='button';del.dataset.remove=i;del.style.width='auto';del.textContent='Remove';del.onclick=()=>{boxes.splice(i,1);list();render()};row.append(name,del);host.append(row)});controls();
 }
 const point=e=>{const r=canvas.getBoundingClientRect();return {x:clamp((e.clientX-r.left)/r.width,0,1),y:clamp((e.clientY-r.top)/r.height,0,1)}};
 canvas.addEventListener('pointerdown',e=>{if(busy||!validVideo())return;e.preventDefault();drag={start:point(e)};canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;const a=drag.start,b=point(e);drag.rect={x:Math.min(a.x,b.x),y:Math.min(a.y,b.y),w:Math.abs(a.x-b.x),h:Math.abs(a.y-b.y)};render()});
 canvas.addEventListener('pointerup',()=>{if(!drag)return;const r=drag.rect;drag=null;if(r&&r.w*canvas.width>=8&&r.h*canvas.height>=6){const key=select.value;boxes=boxes.filter(b=>canonicalKey(b.key)!==canonicalKey(key));boxes.push({...r,key});list()}render()});
 canvas.addEventListener('pointercancel',()=>{drag=null;render()});
 $('dvr-file').onchange=()=>{if(isExporting())return;onInvalidate();serial++;const file=$('dvr-file').files[0];if(url)URL.revokeObjectURL(url);url=null;v.removeAttribute('src');v.load();if(file){url=URL.createObjectURL(file);v.src=url;status.textContent='Opening video…'}controls()};
 v.addEventListener('loadeddata',()=>{if(!validVideo()||v.duration>3600){status.textContent='Use a browser-playable video under one hour.';return}const s=$('dvr-seek');s.max=Math.max(0,v.duration-.02);s.value=0;status.textContent='Draw boxes around the OSD values, then test recognition.';render();controls()});
 v.addEventListener('error',()=>{status.textContent='This video cannot be decoded by your browser. Try converting to H.264 MP4.';controls()});
 v.addEventListener('seeked',render);$('dvr-seek').oninput=()=>{if(validVideo()&&!busy)v.currentTime=Number($('dvr-seek').value)};
 $('dvr-clear').onclick=()=>{boxes=[];list();render()};
 $('dvr-save').onclick=()=>{const name=$('dvr-profile').value.trim();if(!name||!boxes.length){status.textContent='Enter a profile name and draw at least one box.';return}try{localStorage.setItem('studio-dvr-profile:'+name,JSON.stringify({boxes:boxes.map(({key,x,y,w,h})=>({key,x,y,w,h})),contrast:$('dvr-preprocess').value}));status.textContent='Saved '+name+' on this device.'}catch(e){status.textContent=e.message}};
 $('dvr-restore').onclick=()=>{try{const p=JSON.parse(localStorage.getItem('studio-dvr-profile:'+$('dvr-profile').value.trim()));if(!p||!Array.isArray(p.boxes))throw Error('No saved profile found.');boxes=p.boxes.filter(b=>fields[b.key]&&[b.x,b.y,b.w,b.h].every(Number.isFinite)&&b.x>=0&&b.y>=0&&b.w>0&&b.h>0&&b.x+b.w<=1.00001&&b.y+b.h<=1.00001);if(['light','dark','grey'].includes(p.contrast))$('dvr-preprocess').value=p.contrast;list();render();status.textContent='Profile loaded. Test boxes against this recording.'}catch(e){status.textContent=e.message}};
 function seek(t){return new Promise((resolve,reject)=>{t=Math.min(Math.max(0,t),Math.max(0,v.duration-.015));if(Math.abs(v.currentTime-t)<.005&&v.readyState>=2){resolve();return}let timer;const done=()=>{clearTimeout(timer);v.removeEventListener('seeked',done);resolve()};v.addEventListener('seeked',done);timer=setTimeout(()=>{v.removeEventListener('seeked',done);reject(Error('Video seek timed out.'))},10000);v.currentTime=t})}
 function crop(b){
  const c=document.createElement('canvas'),sx=Math.floor(b.x*v.videoWidth),sy=Math.floor(b.y*v.videoHeight),sw=Math.max(1,Math.round(b.w*v.videoWidth)),sh=Math.max(1,Math.round(b.h*v.videoHeight)),scale=clamp(55/sh,2,6),pad=12;
  c.width=Math.ceil(sw*scale)+pad*2;c.height=Math.ceil(sh*scale)+pad*2;const cx=c.getContext('2d',{willReadFrequently:true});cx.fillStyle='white';cx.fillRect(0,0,c.width,c.height);cx.imageSmoothingEnabled=false;cx.drawImage(v,sx,sy,sw,sh,pad,pad,c.width-pad*2,c.height-pad*2);
  const pixels=cx.getImageData(pad,pad,c.width-pad*2,c.height-pad*2),data=pixels.data,mode=$('dvr-preprocess').value;
  for(let i=0;i<data.length;i+=4){const lum=.299*data[i]+.587*data[i+1]+.114*data[i+2];const val=mode==='grey'?255-lum:mode==='dark'?(lum<70?0:255):(lum>180?0:255);data[i]=data[i+1]=data[i+2]=val}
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
 async function read(w,b){
  const whitelist=b.key==='dvrFlightMode'?'ABCDEFGHIJKLMNOPQRSTUVWXYZ':b.key==='dvrTimer'?'0123456789:':'0123456789.-+:';
  await w.setParameters({tessedit_pageseg_mode:'7',tessedit_char_whitelist:whitelist});
  const {data}=await w.recognize(crop(b));const value=parseReading(b.key,data.text,data.confidence);
  return {value,text:String(data.text).trim(),confidence:Math.round(data.confidence||0)};
 }
 async function run(test){
  if(busy||isExporting()||!validVideo()||!boxes.length)return;
  if(v.duration>3600){status.textContent='Limit: one hour per scan.';return}
  const rate=Number($('dvr-rate').value),count=Math.ceil(v.duration*rate),start=v.currentTime,session=serial;
  if(!test&&count*boxes.length>30000){status.textContent='Too many OCR operations. Select fewer fields or a lower scan rate.';return}
  if(!test&&count*boxes.length>1500&&!confirm('This scan needs '+(count*boxes.length).toLocaleString()+' OCR reads and may take a while. Continue?'))return;
  busy=true;cancelled=false;controls();$('dvr-progress').value=0;
  try{
   const w=await getWorker(),rows=[],hits=boxes.map(()=>0),iterations=test?1:count;
   for(let i=0;i<iterations;i++){
    if(cancelled||serial!==session)throw Error('Cancelled. No partial scan was loaded.');
    const t=test?start:i/rate;await seek(t);const row=[t];
    for(const [j,b] of boxes.entries()){
     if(cancelled)throw Error('Cancelled. No partial scan was loaded.');
     const r=await read(w,b);row.push(r.value);if(Number.isFinite(r.value))hits[j]++;
     if(test)b.result=(Number.isFinite(r.value)?String(r.value):'unreadable')+' · '+r.confidence+'% (OCR: '+(r.text||'blank')+')';
    }
    rows.push(row);$('dvr-progress').value=(i+1)/iterations;
    status.textContent=test?'Diagnostics for selected frame.':'Reading DVR '+(i+1)+' / '+iterations+' · '+Math.round((i+1)/iterations*100)+'%';
   }
   if(test){list();status.textContent='Check the recognised values above. Adjust boxes or contrast if they are wrong.';return}
   if(cancelled)throw Error('Cancelled. No partial scan was loaded.');
   const kept=boxes.map((b,i)=>({b,i})).filter(({i})=>hits[i]>0);
   if(!kept.length)throw Error('No recognised values. Test a clear frame first.');
   const cols=kept.map(({b})=>canonicalKey(b.key)),selected=rows.map(row=>[row[0],...kept.map(({i})=>row[i+1])]);
   // Keep missing values as NaN (not zero). The renderer hides them at those timestamps.
   onLoad({duration:v.duration,cols,rows:selected,source:kept.map(({b})=>b.key),rate});
   status.textContent='Loaded '+rows.length+' timestamped samples.\n'+boxes.map((b,i)=>fields[b.key][0]+': '+Math.round(hits[i]/rows.length*100)+'% readable').join('\n')+'\nMissing readings are hidden; check the timeline before export.';
  }catch(e){status.textContent=e.message||String(e)}
  finally{busy=false;controls();if(validVideo()){$('dvr-seek').value=Math.min(v.currentTime,Number($('dvr-seek').max));render()}}
 }
 $('dvr-test').onclick=()=>run(true);$('dvr-scan').onclick=()=>run(false);$('dvr-cancel').onclick=()=>{cancelled=true;status.textContent='Cancelling after the current read…'};
 controls();
 return {isBusy:()=>busy};
}
