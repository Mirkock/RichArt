/* RichArt — video (tanda 1): proyecto de video y prueba de exportación MP4 */
let VMB=null,AACON=false,VP=null;
async function vdLib(){if(!VMB)VMB=await import('./mediabunny.js');return VMB}
async function vdAac(){if(AACON)return true;try{const A=await import('./mediabunny-aac.js');A.registerAacEncoder();AACON=true;return true}catch(e){console.warn('Extensión AAC no disponible',e);return false}}
async function vdCaps(w,h,fps){const M=await vdLib(),r={wc:typeof VideoEncoder!='undefined'&&typeof AudioEncoder!='undefined'},cv=c=>M.canEncodeVideo(c,{width:w,height:h,frameRate:fps}).catch(()=>false),ca=c=>M.canEncodeAudio(c,{numberOfChannels:2,sampleRate:48000}).catch(()=>false);
r.avc=await cv('avc');r.vp9=await cv('vp9');r.av1=await cv('av1');r.aacN=await ca('aac');r.opus=await ca('opus');r.aacX=false;if(!r.aacN)r.aacX=(await vdAac())&&await ca('aac');return r}
/* ---- cuadro de prueba: movimiento, ruido y texto (carga parecida a un video con efectos) ---- */
function vdDraw(x,w,h,i,fps,nz){const t=i/fps,hue=(t*40)%360,g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,`hsl(${hue},70%,18%)`);g.addColorStop(1,`hsl(${(hue+90)%360},80%,40%)`);x.fillStyle=g;x.fillRect(0,0,w,h);
for(let k=0;k<7;k++){const a=t*(.6+k*.17)+k,cx=w/2+Math.cos(a)*w*.32,cy=h/2+Math.sin(a*1.3)*h*.3,r=h*(.08+.02*k);x.fillStyle=`hsla(${(hue+k*40)%360},90%,60%,.55)`;x.beginPath();x.arc(cx,cy,r,0,6.2832);x.fill()}
if(nz){x.globalAlpha=.16;x.drawImage(nz,-Math.random()*200,-Math.random()*200,w+200,h+200);x.globalAlpha=1}
x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=2;for(let k=0;k<=w;k+=w/16){x.beginPath();x.moveTo(k,0);x.lineTo(k,h);x.stroke()}
x.fillStyle='#fff';x.textAlign='center';x.font=`bold ${Math.round(h*.085)}px Anton,Impact,sans-serif`;x.fillText('RICHART · PRUEBA DE EXPORTACIÓN',w/2,h*.2);x.font=`${Math.round(h*.045)}px monospace`;x.fillText(`cuadro ${i}  ·  ${t.toFixed(2)} s  ·  ${w}×${h}  ·  ${fps} fps`,w/2,h*.93);x.fillRect((i*14)%w,h*.5-10,60,20)}
function vdNoise(){const n=document.createElement('canvas');n.width=n.height=256;const q=n.getContext('2d'),d=q.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}q.putImageData(d,0,0);return n}
async function vdAudio(secs){const sr=48000,ac=new OfflineAudioContext(2,Math.ceil(sr*secs),sr);
for(let b=0;b<secs*2;b++){const t=b*.5,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(40,t+.15);g.gain.setValueAtTime(.9,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.35)}
const nb=ac.createBuffer(1,Math.round(sr*.05),sr),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=(Math.random()*2-1)*(1-i/nd.length);
for(let b=0;b<secs*4;b++){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=nb;g.gain.value=.25;s.connect(g);g.connect(ac.destination);s.start(b*.25+.125)}
return ac.startRendering()}
/* ---- prueba de exportación a MP4 (H.264 + AAC cuando el navegador lo permite) ---- */
async function vdRun(o){const M=await vdLib(),{w,h,fps,secs,onProg,signal}=o,N=Math.max(1,Math.round(secs*fps));let vc=null;
for(const c of ['avc','vp9','av1']){if(await M.canEncodeVideo(c,{width:w,height:h,frameRate:fps}).catch(()=>false)){vc=c;break}}
if(!vc)throw new Error('Este navegador no puede codificar video. Probá con Chrome, Edge o Brave actualizado.');
let ac='aac',aacExt=false;if(!await M.canEncodeAudio('aac',{numberOfChannels:2,sampleRate:48000}).catch(()=>false)){if(await vdAac())aacExt=true;else ac=null}
if(!ac&&await M.canEncodeAudio('opus',{numberOfChannels:2,sampleRate:48000}).catch(()=>false))ac='opus';
const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d',{alpha:false}),nz=vdNoise();
const out=new M.Output({format:new M.Mp4OutputFormat({fastStart:'in-memory'}),target:new M.BufferTarget()}),vs=new M.CanvasSource(cv,{codec:vc,bitrate:fps>45?20e6:12e6});out.addVideoTrack(vs,{frameRate:fps});
let as=null;if(ac){as=new M.AudioBufferSource({codec:ac,bitrate:192e3});out.addAudioTrack(as)}
const t0=performance.now();await out.start();if(as){await as.add(await vdAudio(secs));as.close()}const t1=performance.now();
let tD=0,tE=0;for(let i=0;i<N;i++){if(signal&&signal.aborted){await out.cancel();throw new Error('cancelado')}const q0=performance.now();vdDraw(x,w,h,i,fps,nz);const q1=performance.now();await vs.add(i/fps,1/fps);tD+=q1-q0;tE+=performance.now()-q1;if(i%6==0){onProg&&onProg(i+1,N,(i+1)/((performance.now()-t1)/1000));await new Promise(r=>setTimeout(r))}}
vs.close();await out.finalize();const t2=performance.now(),buf=out.target.buffer;
let hw=null;if(vc=='avc'){try{hw=(await VideoEncoder.isConfigSupported({codec:'avc1.640032',width:w,height:h,framerate:fps,hardwareAcceleration:'prefer-hardware'})).supported}catch(e){}}
return{msDraw:tD/N,msEnc:tE/N,hw,blob:new Blob([buf],{type:'video/mp4'}),vc,ac,aacExt,N,size:buf.byteLength,tTotal:(t2-t0)/1000,tFrames:(t2-t1)/1000,fpsEnc:N/((t2-t1)/1000)}}
const vdMin=s=>s<90?Math.round(s)+' segundos':(s/60).toFixed(1).replace('.',',')+' minutos';
function vdTestOpen(o){o=o||{};const old=document.getElementById('vt');if(old)old.remove();const d=document.createElement('div');d.id='vt';const rs=[[1920,1080,'1920×1080 (YouTube)'],[1080,1920,'1080×1920 (vertical)'],[1080,1080,'1080×1080 (cuadrado)'],[1280,720,'1280×720']];
d.innerHTML=`<div id=vtb><div class=vth><b>Prueba de exportación MP4</b><button id=vtcl>Cerrar</button></div><p class=hp style="display:block;font-size:13px">Genera un video de prueba con movimiento, ruido y sonido y lo exporta a un MP4 real en tu compu. Sirve para saber si tu navegador puede exportar MP4 (H.264 + AAC, el formato de YouTube e Instagram) y cuánto tardaría un tema completo.</p><div id=vtc>Revisando tu navegador…</div>
<div class=vtg><label>Resolución<select id=vtr>${rs.map(r=>`<option value="${r[0]},${r[1]}"${r[0]==(o.w||1920)&&r[1]==(o.h||1080)?' selected':''}>${r[2]}`).join('')}</select></label><label>Cuadros por segundo<select id=vtf><option value=30${(o.fps||30)==30?' selected':''}>30 fps<option value=60${o.fps==60?' selected':''}>60 fps</select></label><label>Duración de la prueba<select id=vts><option value=5>5 segundos<option value=10>10 segundos<option value=20>20 segundos</select></label></div>
<div class=r><button id=vtg class=pri>Iniciar prueba</button><button id=vtx hidden>Cancelar</button></div><div id=vtp hidden><div id=vtbar><i></i></div><small id=vtt></small></div><div id=vtres></div></div>`;document.body.appendChild(d);
const q=s=>d.querySelector(s),row=(ok,t,h)=>`<div class=vtr>${ok?'✅':'❌'} <b>${t}</b><small>${h||''}</small></div>`;let ctl=null;
q('#vtcl').onclick=()=>{if(ctl)ctl.abort();d.remove()};
const caps=async()=>{const [w,h]=q('#vtr').value.split(',').map(Number);try{const c=await vdCaps(w,h,+q('#vtf').value);
q('#vtc').innerHTML=row(c.wc,'Codificación de video del navegador (WebCodecs)')+row(c.avc,'H.264 (MP4 universal)',c.avc?'El formato que aceptan YouTube, Instagram y casi todas las plataformas.':'Sin H.264 el MP4 saldría en otro formato que Instagram probablemente no acepta.')+row(c.vp9||c.av1,'VP9 / AV1 (alternativas)',`VP9: ${c.vp9?'sí':'no'} · AV1: ${c.av1?'sí':'no'}`)+row(c.aacN||c.aacX,'Audio AAC (YouTube e Instagram)',c.aacN?'Lo hace tu navegador, rápido.':c.aacX?'Tu navegador no lo trae, pero la app incluye una extensión que lo hace (funciona, un poco más lento).':'No disponible: el audio saldría en Opus.')+row(c.opus,'Audio Opus')}catch(e){q('#vtc').innerHTML=row(false,'No se pudo revisar el navegador',String(e.message||e))}};
q('#vtr').onchange=caps;q('#vtf').onchange=caps;caps();
q('#vtx').onclick=()=>{if(ctl)ctl.abort()};
q('#vtg').onclick=async()=>{const [w,h]=q('#vtr').value.split(',').map(Number),fps=+q('#vtf').value,secs=+q('#vts').value;ctl=new AbortController();q('#vtg').disabled=true;q('#vtx').hidden=false;q('#vtp').hidden=false;q('#vtres').innerHTML='';q('#vtt').textContent='Preparando…';
try{const r=await vdRun({w,h,fps,secs,signal:ctl.signal,onProg:(i,N,f)=>{q('#vtbar i').style.width=(i/N*100)+'%';q('#vtt').textContent=`Cuadro ${i} de ${N} · ${f.toFixed(1)} cuadros por segundo`}});
q('#vtbar i').style.width='100%';q('#vtt').textContent='Listo.';const url=URL.createObjectURL(r.blob),est=180*fps/r.fpsEnc,ok=r.vc=='avc'&&r.ac=='aac';
q('#vtres').innerHTML=`<h3 style="margin-top:14px">Resultado</h3><div class=vtr><b class=${ok?'vtok':'vtw'}>${ok?'✅ MP4 en el formato de YouTube e Instagram':'⚠️ MP4 generado, pero no en el formato más compatible'}</b><small>Video: ${({avc:'H.264',vp9:'VP9',av1:'AV1'})[r.vc]} · Audio: ${r.ac=='aac'?'AAC'+(r.aacExt?' (con la extensión incluida)':''):r.ac=='opus'?'Opus':'sin audio'} · ${w}×${h} · ${fps} fps</small></div><div class=vtr><b>Velocidad</b><small>${r.fpsEnc.toFixed(1)} cuadros por segundo de exportación (${(r.fpsEnc/fps).toFixed(1)}× el tiempo real). La prueba de ${secs} s tardó ${r.tTotal.toFixed(1)} s en total. Tamaño: ${(r.size/1048576).toFixed(1)} MB.</small></div><div class=vtr><b>Dónde se va el tiempo</b><small>Dibujar cada cuadro: ${r.msDraw.toFixed(0)} ms · Codificar cada cuadro: ${r.msEnc.toFixed(0)} ms · Codificador por hardware (placa de video): ${r.hw===true?'sí':r.hw===false?'no, usa el procesador':'no se pudo saber'}. ${r.msDraw>r.msEnc*1.3?'El cuello de botella es el dibujado de los cuadros.':r.msEnc>r.msDraw*1.3?'El cuello de botella es la codificación del video.':'El tiempo se reparte parejo entre dibujar y codificar.'}</small></div><div class=vtr><b>Estimación para un tema de 3 minutos</b><small>≈ ${vdMin(est)} de exportación, como mínimo. Los efectos reales suman tiempo: este número es un piso, no un techo.</small></div><video src="${url}" controls></video><a class=btn download="richart-prueba-${w}x${h}-${fps}fps.mp4" href="${url}">Descargar el MP4 de prueba</a><p class=hp style="display:block;margin-top:10px">Descargalo y abrilo, o subilo a YouTube como “no listado”, para confirmar que se ve y se escucha bien. Si algo falla, contame qué pasó.</p>`}
catch(e){q('#vtt').textContent=e&&e.message=='cancelado'?'Prueba cancelada.':'Falló la prueba: '+((e&&e.message)||e)}
q('#vtg').disabled=false;q('#vtx').hidden=true}}
/* ---- proyecto de video (esqueleto) ---- */
let vdRaf=0;
async function openVideo(p){VP=p;$('#home').hidden=1;$('#ed').hidden=1;$('#vd').hidden=0;$('#vdn').textContent=p.name;$('#vdi').textContent=p.w+'×'+p.h;$('#vdf').value=String(p.fps||30);await put(p);vdStage()}
function vdStage(){cancelAnimationFrame(vdRaf);const c=$('#vdc');if(!VP)return;const k=Math.min(1,960/Math.max(VP.w,VP.h));c.width=Math.round(VP.w*k);c.height=Math.round(VP.h*k);const x=c.getContext('2d'),nz=vdNoise();let i=0;
const tick=()=>{if($('#vd').hidden)return;vdDraw(x,c.width,c.height,i++,30,nz);vdRaf=setTimeout(()=>requestAnimationFrame(tick),33)};tick()}
$('#vdh').onclick=()=>{clearTimeout(vdRaf);home()};
$('#vdf').onchange=async e=>{if(!VP)return;VP.fps=+e.target.value;VP.t=Date.now();await put(VP)};
$('#vdx').onclick=()=>vdTestOpen({w:VP&&VP.w,h:VP&&VP.h,fps:VP&&VP.fps});
$('#bvt').onclick=()=>vdTestOpen({});
