// Analogue Betaflight MAX7456 grid recogniser. Glyph masks are derived from
// the GPL-3.0 Betaflight Configurator OSD fonts; see analog-fonts.NOTICE.
const N=216, range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const codes=[1,4,5,6,7,12,15,17,30,31,45,46,58,...range(48,57),...range(65,90),...range(0x60,0x71),0x7b,0x7d,0x7e,0x7f,0x89,...range(0x90,0x98),0x9a,0x9b,0x9c,0x9d,0x9e];
const calibrationCodes=new Set([1,6,7,45,46,58,...range(48,57),0x9a,0x9d,0x7f,0x93]);
const numCodes=new Set([45,46,58,...range(48,57)]);
function compile(font,quick=false){
 const out=[];
 for(const code of [...new Set(codes)]){
  if(quick&&!calibrationCodes.has(code))continue;
  const glyph=font[code];if(!glyph)continue;
  let white=[],black=[];for(let i=0;i<N;i++){if(glyph[i]==='w')white.push(i);else if(glyph[i]==='b')black.push(i)}
  if(white.length<3||black.length<3)continue;
  if(quick){const thin=(a,n)=>a.length<=n?a:Array.from({length:n},(_,i)=>a[Math.floor(i*a.length/n)]);white=thin(white,18);black=thin(black,24)}
  out.push({code,white,black,glyph});
 }
 return out;
}
export function grayImage(rgba,width,height){
 const gray=new Float32Array(width*height);
 for(let i=0,j=0;i<gray.length;i++,j+=4)gray[i]=(.299*rgba[j]+.587*rgba[j+1]+.114*rgba[j+2])/255;
 return {gray,width,height};
}
function sample(image,x,y){
 const {gray,width,height}=image;
 if(x<0||y<0||x>=width-1||y>=height-1)return 0.5;
 const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,i=iy*width+ix;
 return (gray[i]*(1-fx)+gray[i+1]*fx)*(1-fy)+(gray[i+width]*(1-fx)+gray[i+width+1]*fx)*fy;
}
function sampleCell(image,grid,c,r,out){
 const x=grid.x+c*grid.dx,y=grid.y+r*grid.dy;
 for(let j=0;j<18;j++)for(let i=0;i<12;i++)out[j*12+i]=sample(image,x+(i+.5)*(grid.glyphWidth||grid.dx)/12,y+(j+.5)*(grid.glyphHeight||grid.dy)/18);
}
function score(cell,g){
 let w=0,b=0,ws=0,bs=0;
 for(const i of g.white){const v=cell[i];w+=v;ws+=v*v}
 for(const i of g.black){const v=cell[i];b+=v;bs+=v*v}
 w/=g.white.length;b/=g.black.length;
 const contrast=w-b;
 if(contrast<.13)return contrast-.16;
 const wstd=Math.sqrt(Math.max(0,ws/g.white.length-w*w)),bstd=Math.sqrt(Math.max(0,bs/g.black.length-b*b));
 return contrast-.4*(wstd+bstd)-.15*(Math.max(0,.6-w)+Math.max(0,b-.35));
}
function bestGlyph(cell,masks){
 let code=32,best=-1,second=-1,top=null,alt=null;
 for(const mask of masks){const s=score(cell,mask);if(s>best){second=best;alt=top;best=s;code=mask.code;top=mask}else if(s>second){second=s;alt=mask}}
 // When two digits are nearly tied, use only the pixels where their opaque
 // masks directly disagree. This keeps 8/9 and similar glyphs from being
 // decided by the shared strokes alone.
 if(top&&alt&&top.code>=48&&top.code<=57&&alt.code>=48&&alt.code<=57&&best-second<.045){
  let white=0,black=0;for(const i of top.white)white+=cell[i];for(const i of top.black)black+=cell[i];
  const midpoint=(white/top.white.length+black/top.black.length)/2;
  let sum=0,n=0;
  for(let i=0;i<N;i++){
   if(top.glyph[i]==='w'&&alt.glyph[i]==='b'){sum+=midpoint-cell[i];n++}
   else if(top.glyph[i]==='b'&&alt.glyph[i]==='w'){sum+=cell[i]-midpoint;n++}
  }
  if(n>=2&&sum/n>.035){code=alt.code;best=second;}
 }
 return {code,score:best,margin:Math.abs(best-second),uncertain:!!(top&&alt&&[56,57].includes(top.code)&&[56,57].includes(alt.code)&&Math.abs(best-second)<.025)};
}
function fitScore(image,grid,masks){
 const cell=new Float32Array(N),scores=[];
 for(let r=0;r<grid.rows;r++){
  if(r>3&&r<grid.rows-5)continue;
  for(let c=0;c<30;c++){sampleCell(image,grid,c,r,cell);const v=bestGlyph(cell,masks).score;if(v>.13)scores.push(v)}
 }
 scores.sort((a,b)=>b-a);
 // Divide by a fixed count: a few bright scene details cannot win the fit.
 return scores.slice(0,65).reduce((a,b)=>a+b,0)/65;
}
function fitAnalogGridCore(image,fonts){
 const {width:W,height:H}=image,defaultMasks=compile(fonts.default,true);
 let best=null;
 const consider=(grid,masks=defaultMasks)=>{
  const quality=fitScore(image,grid,masks);
  if(!best||quality>best.quality)best={...grid,quality};
 };
 // Fixed 30-column analogue OSD, common NTSC/PAL row spacing and capture offsets.
 for(const rows of [13,16]){
  for(const sy of [rows,rows+1/3,rows+.7])for(const yy of [-.012,0,.012]){
   consider({x:W*.005,dx:W/30*1.006,y:H*yy,dy:H/sy,rows});
  }
 }
 if(!best)return null;
 // Coarse and fine geometry fitting in separate axes limits work on long clips.
 for(const axis of ['x','y']){
  const p={...best};
  if(axis==='x'){
   for(const x of [-.014,-.006,0,.005,.011,.018])for(const k of [.975,.99,1,1.006,1.015,1.025])consider({...p,x:W*x,dx:W/30*k});
  }else{
   for(const y of [-.018,-.009,0,.006,.012,.02])for(const k of [.985,.995,1,1.008,1.018])consider({...p,y:H*y,dy:p.dy*k});
  }
 }
 for(const step of [1,.45]){
  for(const key of ['x','y','dx','dy']){
   const p={...best},unit=(key[0]==='x'||key==='dx'?W/1536:H/1152)*step*(key.length===2?.5:2);
   for(const d of [-2,-1,1,2])consider({...p,[key]:p[key]+d*unit});
  }
 }
 const geometry={...best};let fontName='default';
 for(const name of Object.keys(fonts)){
  const quality=fitScore(image,geometry,compile(fonts[name],true));
  if(quality>best.quality+.005){best={...geometry,quality};fontName=name}
 }
 if(best.quality<.115)return null;
 return {...best,fontName};
}
export function readAnalogGrid(image,grid,font){
 const masks=compile(font),cell=new Float32Array(N),rows=[];
 for(let r=0;r<grid.rows;r++){
  const row=[];for(let c=0;c<(grid.cols||30);c++){sampleCell(image,grid,c,r,cell);const v=bestGlyph(cell,masks);row.push(v.score>=.175?v:{code:32,score:v.score,margin:v.margin})}rows.push(row);
 }
 return rows;
}
const char=v=>String.fromCharCode(v.code),numeric=v=>numCodes.has(v.code);
const keysBySuffix={6:'voltage',7:'mahDrawn',0x9a:'amperage',0x9d:'gpsSpeedMph',0x9e:'gpsSpeed'};
const keysByPrefix={0x7f:'gpsAltitude',0x89:'gpsLat',0x98:'gpsLon',0x9b:'dvrTimer',0x9c:'dvrTimer',0x7b:'linkQuality',0x11:'homeDistance',0x71:'tripDistance',0x70:'speed'};
function geometry(grid,image,start,end,row,pad=.08){
 const x=Math.max(0,(grid.x+(start-pad)*grid.dx)/image.width),y=Math.max(0,(grid.y+(row-.02)*grid.dy)/image.height);
 const x1=Math.min(1,(grid.x+(end+pad)*grid.dx)/image.width),y1=Math.min(1,(grid.y+(row+1.02)*grid.dy)/image.height);
 return {x,y,w:x1-x,h:y1-y,gridRow:row,gridStart:start,gridEnd:end};
}
export function analogCandidates(rows,grid,image){
 const out=[];
 for(const [r,row] of rows.entries()){
  for(let c=0;c<row.length;){
   if(!numeric(row[c])){c++;continue}
   const start=c;while(c<row.length&&numeric(row[c]))c++;
   let end=c,text=row.slice(start,end).map(char).join('');
   if(!/^-?\d+(?:\.\d+)?(?::\d{1,3})?$/.test(text))continue;
   const prev=row[start-1]?.code,next=row[end]?.code;
   const before=row[start-2]?.code;
   // Adjacent glyphs supply meaning, not text OCR heuristics.
   let key=keysBySuffix[next]||keysByPrefix[prev]||'';
   if(prev===0x1f&&before===0x1e)key='gpsNumSat';
   if(prev===1&&text.startsWith('-')){
    key='rssiDbm';if(text.includes(':')){end=start+text.indexOf(':');text=text.split(':')[0]}
   }
   if(prev===0x7b)key='linkQuality';
   if(key==='voltage'){
    const val=Number(text);key=val>5.5?'vbat':val>0&&val<=5.5?'vbatCellVoltage':'';
   }
   if(key==='speed')key=''; // the speed icon alone does not indicate mph/km/h
   if(key==='gpsAltitude'&&next===15)key='gpsAltitudeFt';
   if(key==='homeDistance'&&next===15)key=''; // do not guess the distance unit
   if(key==='tripDistance'&&next!==12)key='';
   if(key==='dvrTimer'&&!/^\d{1,3}:[0-5]\d$/.test(text))key='';
   if(key==='linkQuality'&&!/^\d{1,2}:\d{1,3}$/.test(text))key='';
   if(row[c]?.code===77&&row[c+1]?.code===87){key='vtxPowerMw'}
   const conf=Math.round(Math.min(99,Math.max(0,row.slice(start,end).reduce((n,v)=>n+v.score,0)/(end-start)*150)));
   if(!key&&end-start<2)continue;
   const rect=geometry(grid,image,start,end,r);
   // Include a limited amount of blank left padding for right-aligned numbers.
   let scanStart=start;while(scanStart>0&&start-scanStart<2&&row[scanStart-1].code===32)scanStart--;
   rect.scanStart=scanStart;rect.scanEnd=end;
   if(keysByPrefix[prev]===key||key==='gpsAltitudeFt'){
    rect.anchorBefore=start-1;
    let e=end;while(e<row.length&&e-end<3&&row[e].code===32)e++;
    rect.scanEnd=e;
   }else if(keysBySuffix[next]||next===12||next===15){rect.anchorAfter=end;}

   if(rect.w>0&&rect.h>0)out.push({...rect,key,text,conf,hits:1,analog:true,uncertain:row.slice(start,end).some(v=>v.uncertain||(key==='rssiDbm'&&v.margin<.025))});
  }
 }
 // A solitary 16-position arrow glyph is the Betaflight home direction indicator.
 for(const [r,row] of rows.entries())for(let c=0;c<row.length;c++){
  const g=row[c];if(g.code<0x60||g.code>0x6f||g.score<.28||row[c-1]?.code!==32||row[c+1]?.code!==32||c<6||c>23)continue;
  const value=((8-(g.code-0x60)+16)%16)*22.5;
  const rect=geometry(grid,image,c,c+1,r);out.push({...rect,key:'homeDirection',text:String(value),conf:Math.round(Math.min(99,g.score*150)),hits:1,analog:true,arrow:true});
 }
 // Voltage under 5.5 V is ambiguous if there is no distinct pack voltage.
 if(!out.some(b=>b.key==='vbat'))for(const b of out)if(b.key==='vbatCellVoltage')b.key='';
 return out;
}
export function readAnalogNumber(image,grid,font,region){
 const cell=new Float32Array(N);
 if(region.arrow){const masks=compile(font).filter(v=>v.code>=0x60&&v.code<=0x6f);sampleCell(image,grid,region.gridStart,region.gridRow,cell);const v=bestGlyph(cell,masks);return {text:String(((8-(v.code-0x60)+16)%16)*22.5),confidence:v.score>.25?80:0};}
 const allMasks=compile(font),masks=allMasks.filter(v=>numCodes.has(v.code)),digits=[],scores=[];let uncertain=false;
 if(/^gpsAltitude/.test(region.key)){
  const start=Math.max(0,region.gridStart-3),end=Math.min(grid.cols||30,region.gridEnd+3),row=[];
  for(let c=start;c<end;c++){sampleCell(image,grid,c,region.gridRow,cell);const g=bestGlyph(cell,allMasks);row.push(g.score>=.18?g:{code:32,score:0});}
  const candidates=[];
  for(let i=0;i<row.length;){
   if(!numCodes.has(row[i].code)){i++;continue;}
   const a=i;while(i<row.length&&numCodes.has(row[i].code))i++;
   const text=row.slice(a,i).map(g=>String.fromCharCode(g.code)).join('');
   if(!/^-?\d{1,5}(?:\.\d{1,2})?$/.test(text))continue;
   const prefix=row[a-1]?.code===0x7f,suffix=row[i]?.code===(region.key==='gpsAltitudeFt'?15:12);
   if(!prefix&&!suffix)continue;
   const confidence=Math.round(Math.min(95,row.slice(a,i).reduce((n,g)=>n+g.score,0)/(i-a)*165));
   candidates.push({text,confidence,rank:(prefix?2:0)+(suffix?2:0)+confidence/100-Math.abs(start+a-region.gridStart)*.1});
  }
  candidates.sort((a,b)=>b.rank-a.rank);
  if(candidates[0]?.confidence>=55)return candidates[0];
  return {text:'',confidence:0};
 }

 for(let c=region.scanStart??region.gridStart;c<(region.scanEnd??region.gridEnd);c++){
  sampleCell(image,grid,c,region.gridRow,cell);
  const v=bestGlyph(cell,masks);
  const optional=c<region.gridStart||c>=region.gridEnd;
  const actual=bestGlyph(cell,allMasks);
  if(optional&&(!numCodes.has(actual.code)||actual.score<.175)){digits.push(' ');continue;}
  if(v.score<(optional?.23:.18)){digits.push(' ');continue}
  digits.push(String.fromCharCode(v.code));scores.push(v.score);if(v.uncertain||(region.key==='rssiDbm'&&v.margin<.025))uncertain=true;
 }
 const text=digits.join('').trim();
 return {text,confidence:/\s/.test(text)||!text?0:uncertain?49:Math.round(Math.min(95,Math.max(0,(scores.reduce((a,b)=>a+b,0)/Math.max(1,scores.length))*165)))};
}

 // Experimental digital grid matching. Colour is reduced to maximum channel
 // intensity before entry; native DJI text is handled separately by OCR.
 export function fitDigitalGrid(image,fonts){
  const {width:W,height:H}=image,masks=compile(fonts.default,true).filter(g=>numCodes.has(g.code));
  let best=null;
  for(const cols of [30,50,53,60])for(const rows of [13,16,18,20,22]){
   for(const inset of [0,.125])for(const offset of [0,.5]){
    const grid={x:W*inset,dx:W*(1-2*inset)/cols,y:offset*H/rows,dy:H/rows,rows,cols};
    const cell=new Float32Array(N),hits=[];
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
     sampleCell(image,grid,c,r,cell);const g=bestGlyph(cell,masks);
     if(g.score>.30&&g.margin>.015)hits.push(g.score);
    }
    hits.sort((a,b)=>b-a);
    const quality=hits.slice(0,35).reduce((a,b)=>a+b,0)/35;
    if(!best||quality>best.quality)best={...grid,quality,fontName:'default'};
   }
  }
  return best&&best.quality>.19?best:null;
 }
 export function readDigitalGrid(image,grid,font){
  const masks=compile(font),cell=new Float32Array(N),rows=[];
  for(let r=0;r<grid.rows;r++){
   const row=[];for(let c=0;c<grid.cols;c++){sampleCell(image,grid,c,r,cell);const v=bestGlyph(cell,masks);row.push(v.score>=.25?v:{code:32,score:v.score,margin:v.margin});}rows.push(row);
  }
  return rows;
 }

export function fitAnalogGrid(image,fonts){
 const {width:W,height:H,gray}=image;
 let left=0,right=W;
 const dark=x=>{let n=0;for(let y=Math.floor(H*.08);y<H*.92;y+=Math.max(1,Math.floor(H/100)))if(gray[y*W+x]>.055)n++;return n<=2;};
 while(left<W*.25&&dark(left))left++;
 while(right>W*.75&&dark(right-1))right--;
 if(left>W*.04&&W-right>W*.04&&Math.abs(left-(W-right))<W*.04){
  const width=right-left, cropped=new Float32Array(width*H);
  for(let y=0;y<H;y++)cropped.set(gray.subarray(y*W+left,y*W+right),y*width);
  const grid=fitAnalogGridCore({gray:cropped,width,height:H},fonts);
  if(grid)return {...grid,x:grid.x+left};
 }
 return fitAnalogGridCore(image,fonts);
}

export function discoverDigitalGrid(image,fonts){
 const W=image.width,H=image.height,quick=compile(fonts.default,true),cell=new Float32Array(N),ranked=[];
 const dark=x=>{let n=0,k=0;for(let y=H*.08;y<H*.92;y+=Math.max(1,H/80)){n++;if(image.gray[Math.floor(y)*W+Math.floor(x)]<.075)k++;}return k/n>.94;};
 let left=0,right=W;const step=Math.max(1,Math.floor(W/240));
 while(left<W*.24&&dark(left))left+=step;
 while(right>W*.76&&dark(right-1))right-=step;
 const areas=[[0,W],[W*.125,W*.75]];
 if(left>W*.025&&W-right>W*.025)areas.push([left,right-left]);
 for(const [origin,width] of areas)for(const cols of [30,40,50,53,60])for(const rows of [16,18,20,22])for(const scale of [.5,.72,1]){
  const dx=width/cols,dy=H/rows;
  const grid={x:origin+(1-scale)*dx/2,y:(1-scale)*dy/2,dx,dy,glyphWidth:dx*scale,glyphHeight:dy*scale,cols,rows,fontName:'default',digital:true};
  const hits=[];
  for(let r=0;r<rows;r++){if(r>5&&r<rows-6)continue;for(let c=0;c<cols;c++){sampleCell(image,grid,c,r,cell);const g=bestGlyph(cell,quick);if(g.score>.22)hits.push(g.score);}}
  hits.sort((a,b)=>b-a);ranked.push({...grid,quality:hits.slice(0,45).reduce((a,b)=>a+b,0)/45});
 }
 let best=null;
 for(const base of ranked.sort((a,b)=>b.quality-a.quality).slice(0,14))for(const ox of [-.25,0,.25])for(const oy of [-.25,0,.25]){
  const grid={...base,x:base.x+ox*base.dx,y:base.y+oy*base.dy};
  const found=analogCandidates(readAnalogGrid(image,grid,fonts.default),grid,image).filter(b=>b.key);
  const distinct=new Set(found.map(b=>b.key)).size;
  const merit=distinct+found.reduce((n,b)=>n+b.conf,0)/1000;
  if(distinct>=3&&(!best||merit>best.merit))best={...grid,distinct,merit};
 }
 return best;
}
