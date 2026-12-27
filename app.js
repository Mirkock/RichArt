
const $=s=>document.querySelector(s);
if(!window.fabric)alert('No cargó Fabric.js (¿sin internet?). Reabrí con conexión.');
const FONTS=['Anton','Bebas Neue','Syne','Bungee','Monoton','Rubik Glitch','UnifrakturCook','Press Start 2P','Arial','Georgia','Courier New'];
const FM=[['Portada cuadrada',3000,3000],['Miniatura YouTube',1280,720],['Portada vertical',1080,1350],['Historia Instagram',1080,1920]];
const PR=['pl','pr','af','lid','pf','rvid','cv','w0','eo','po','pq','fd','hc','hw','inv','iid','win','bd','bdv','shp','thru','bgo','_k','name','col','sc','sw','fx','fxv','_f','_s','lockMovementX','lockMovementY','lockRotation','lockScalingX','lockScalingY','hasControls'];
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
/* ---------- IndexedDB ---------- */
const db=new Promise((r,j)=>{const q=indexedDB.open('portlab',1);q.onupgradeneeded=()=>q.result.createObjectStore('p',{keyPath:'id'});q.onsuccess=()=>r(q.result);q.onerror=j});
const tx=async(m,f)=>{const d=await db;return new Promise((r,j)=>{const q=f(d.transaction('p',m).objectStore('p'));q.onsuccess=()=>r(q.result);q.onerror=j})};
const put=p=>tx('readwrite',s=>s.put(p)),all=()=>tx('readonly',s=>s.getAll()),del=id=>tx('readwrite',s=>s.delete(id));const getp=id=>tx('readonly',s=>s.get(id));
/* ---------- modal ---------- */
const M=h=>{const d=$('#dl');d.innerHTML='<div>'+h+'</div>';d.hidden=0;d.onclick=e=>{if(e.target==d)d.hidden=1}};
/* ---------- inicio ---------- */
let SORT='t',FID=null,MVID=null;try{SORT=localStorage.pl_sort||'t'}catch(e){}
const cr=p=>p.c||parseInt(String(p.id).slice(0,8),36)||0;
let Q='';
let SEC='img';try{SEC=localStorage.pl_sec||'img'}catch(e){}
const kd=p=>p.kind=='vid'?'vid':'img';
async function home(){$('#ed').hidden=1;{const v=$('#vd');if(v)v.hidden=1}$('#home').hidden=0;$('#st').textContent='';$('#so').value=SORT;
document.querySelectorAll('#tabs [data-sec]').forEach(b=>b.classList.toggle('on',b.dataset.sec==SEC));{const b=$('#bvt');if(b)b.hidden=SEC!='vid'}
const A=await all(),inSec=A.filter(p=>p.w&&kd(p)==SEC),fs=A.filter(p=>p.folder&&(p.kind||'img')==SEC).sort((a,b)=>a.name.localeCompare(b.name,'es')),cur=fs.find(f=>f.id==FID);if(FID&&!cur)FID=null;const qq=Q.trim().toLowerCase();
const ps=inSec.filter(p=>qq?p.name.toLowerCase().includes(qq):(p.fid||null)==FID).sort(SORT=='n'?(a,b)=>a.name.localeCompare(b.name,'es',{numeric:true}):SORT=='c'?(a,b)=>cr(b)-cr(a):(a,b)=>b.t-a.t),inF=id=>inSec.filter(p=>p.fid==id).sort((a,b)=>b.t-a.t);
const cover=f=>{const L=inF(f.id),n=L.length;if(!n)return '<div class="fm fo">📁</div>';const tile=p=>p.kind=='vid'&&!p.thumb?'<div class="tl vid"><span>🎞</span></div>':`<div class=tl><img src="${p.thumb||''}" alt=""></div>`,ex=n-3;
return `<div class="fm fc n${Math.min(n,4)}">${L.slice(0,3).map(tile).join('')}${ex>0?`<div class="tl ex"><b>+${ex}</b></div>`:''}</div>`};
const fh=qq?'':(FID?`<div class=cd data-id=back><span class=tag>📁 ${esc(cur.name)}</span><div class="fm fo">📁</div><small>Estás dentro de esta carpeta</small><div class=ac><button data-a=bk class=pri>← Volver al inicio</button></div></div>`:fs.map(f=>`<div class=cd data-id=${f.id}><span class=tag>📁 ${esc(f.name)}</span>${cover(f)}<small>${inF(f.id).length} proyecto(s)</small><div class=ac><button data-a=fo class=pri>Abrir carpeta</button><button data-a=fr>Renombrar</button><button data-a=fx class=dg>Eliminar carpeta</button></div></div>`).join(''));
const ph=ps.map((p,i)=>`<div class=cd data-id=${p.id}><span class=tag>${i+1}. ${esc(p.name)}</span><div class="fm${p.kind=='vid'?' vid':''}" title="Abrir">${p.kind=='vid'&&!p.thumb?'<span>🎞</span>':`<img src="${p.thumb||''}" alt="">`}</div><small>${p.kind=='vid'?'🎞 VIDEO · ':''}${p.w}×${p.h}${p.kind=='vid'?' · '+p.fps+' fps':''} · modificado ${new Date(p.t).toLocaleDateString()}</small><div class=ac><button data-a=o class=pri>Abrir</button><button data-a=d>Duplicar</button><button data-a=r>Renombrar</button><button data-a=m>Mover a carpeta</button><button data-a=vs>Versiones anteriores</button><button data-a=x class=dg>Eliminar</button></div></div>`).join('');
$('#grid').innerHTML=fh+ph||`<p>${qq?'No hay proyectos con ese nombre.':SEC=='vid'?'No hay proyectos de video. Creá el primero con “＋ Nuevo proyecto” y elegí el tipo Video.':'No hay proyectos de imagen. Creá el primero con “＋ Nuevo proyecto”.'}</p>`}
$('#tabs').onclick=e=>{const b=e.target.closest('[data-sec]');if(!b)return;SEC=b.dataset.sec;try{localStorage.pl_sec=SEC}catch(x){}FID=null;Q='';$('#q').value='';home()};
$('#q').oninput=e=>{Q=e.target.value;home()};
$('#grid').onclick=async e=>{const c=e.target.closest('.cd'),bt=e.target.closest('button[data-a]')||(e.target.closest('.fm')&&{dataset:{a:c&&String(c.dataset.id).startsWith('folder:')?'fo':'o'}});if(!bt||!c)return;const a=bt.dataset.a;
if(a=='bk'){FID=null;return home()}
const A=await all(),p=A.find(x=>x.id==c.dataset.id);if(!p)return;
if(a=='fo'){FID=p.id;return home()}
if(a=='fr'){const n=prompt('Nombre de la carpeta',p.name);if(n){p.name=n;await put(p);home()}return}
if(a=='fx'){if(confirm('¿Eliminar la carpeta "'+p.name+'"? Sus proyectos pasan al inicio.')){for(const q of A.filter(x=>x.fid==p.id)){q.fid=null;await put(q)}await del(p.id);home()}return}
if(a=='o')open(p);
if(a=='d'){await put({...p,id:uid(),name:p.name+' (copia)',t:Date.now(),c:Date.now()});home()}
if(a=='vs'){versM(p.id);return}
if(a=='m'){MVID=p.id;M('<h3>Mover a carpeta</h3><button data-mv="">Inicio (sin carpeta)</button>'+A.filter(x=>x.folder&&(x.kind||'img')==kd(p)).map(f=>`<button data-mv="${f.id}">📁 ${esc(f.name)}</button>`).join('')+'<button>Cancelar</button>')}
if(a=='r'){const n=prompt('Nuevo nombre',p.name);if(n){p.name=n;await put(p);home()}}
if(a=='x'&&confirm('¿Eliminar "'+p.name+'"? No se puede deshacer.')){await del(p.id);for(const k of [1,2,3])await del('bak:'+p.id+':'+k);await del('draft:'+p.id);home()}};
$('#so').onchange=e=>{SORT=e.target.value;try{localStorage.pl_sort=SORT}catch(x){}home()};
$('#bf').onclick=async()=>{const n=prompt('Nombre de la carpeta');if(n){await put({id:'folder:'+uid(),folder:1,name:n,kind:SEC,t:Date.now()});FID=null;home()}};
$('#bn').onclick=()=>{M(`<h3>Nuevo proyecto</h3><label>Nombre</label><input id=nn value="Sin título"><label>Tipo de proyecto</label><select id=nk><option value=img>Imagen (portada, miniatura…)<option value=vid>Video (videoclip, adelanto…)</select><label>Formato</label><select id=nf></select><div class=r id=cu hidden><input id=cw type=number value=1000><input id=ch type=number value=1000></div><div id=fpsw hidden><label>Cuadros por segundo</label><select id=nfps><option value=30>30 fps<option value=60>60 fps</select></div><button id=nok>Crear</button>`);
const FV=[['YouTube horizontal',1920,1080],['Vertical (Reels, Shorts, TikTok)',1080,1920],['Cuadrado (Instagram)',1080,1080]];
const fill=()=>{const v=$('#nk').value=='vid',L=v?FV:FM;$('#nf').innerHTML=L.map(f=>`<option value="${f[1]},${f[2]}">${f[0]} ${f[1]}×${f[2]}`).join('')+'<option value=c>Personalizado</option>';$('#fpsw').hidden=!v;$('#cu').hidden=true};$('#nk').value=SEC;fill();
$('#nk').onchange=fill;$('#nf').onchange=e=>$('#cu').hidden=e.target.value!='c';
$('#nok').onclick=()=>{const vid=$('#nk').value=='vid';let v=$('#nf').value,w,h;if(v=='c'){w=+$('#cw').value;h=+$('#ch').value}else[w,h]=v.split(',').map(Number);
const k=x=>{x=Math.max(100,Math.min(vid?3840:4000,x||1000));return vid?x&~1:x};$('#dl').hidden=1;const pr={id:uid(),name:$('#nn').value||'Sin título',w:k(w),h:k(h),json:null,thumb:'',t:Date.now(),c:Date.now(),fid:FID};if(vid){pr.kind='vid';pr.fps=+$('#nfps').value}open(pr)}};
$('#be').onclick=async()=>{const b=new Blob([await bk()],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='richart-respaldo.json';a.click()};
$('#bi').onclick=()=>$('#fb').click();
$('#fb').onchange=async e=>{try{const ps=JSON.parse(await e.target.files[0].text());for(const p of ps){if(p.font&&p.b64){p.data=b2ab(p.b64);delete p.b64;await put(p);await loadF(p.name,p.data).catch(()=>0)}else if(p.id&&(p.w||p.folder))await put(p)}home()}catch(x){alert('Archivo de respaldo inválido')}e.target.value=''};
/* ---------- editor ---------- */
let C,PJ,z=1,H=[],HS=[],hi=-1,busy=0,tm,DT=0,JQ=Promise.resolve();
async function open(p){if(p.kind=='vid'&&window.openVideo)return openVideo(p);if(C&&ER.on)erOff();if(PS){PS=null;psDraw()}PJ=p;$('#home').hidden=1;$('#ed').hidden=0;
if(!C){C=new fabric.Canvas('c',{preserveObjectStacking:true,selection:true});
fabric.Object.prototype.set({cornerSize:20,touchCornerSize:44,transparentCorners:false,cornerColor:'#d4ff00',borderColor:'#d4ff00',cornerStyle:'circle',padding:4});
['object:added','object:removed','object:modified','text:editing:exited'].forEach(n=>C.on(n,snap));
['selection:created','selection:updated','selection:cleared'].forEach(n=>C.on(n,()=>{{const a=C.getActiveObject();if(ER.on&&a)ER.last=a;if(a!==LASTSEL){LASTSEL=a;OPEN.clear()}}pp();L()}));
C.on('text:changed',e=>{refx(e.target)});touch();snapInit()}
await Promise.all(FONTS.map(f=>document.fonts.load('24px "'+f+'"').catch(()=>0)));fabric.charWidthsCache={};
busy=1;C.clear();C.backgroundColor='#0d0d12';
if(p.json&&p.json.objects)p.json.objects.forEach(q=>['eo','po'].forEach(k=>{if(q[k+'src']){IMG[q[k]]=q[k+'src'];delete q[k+'src']}}));
if(p.json)await new Promise(r=>C.loadFromJSON(p.json,r));bgc();busy=0;rewin();
H=[];HS=[];hi=-1;snap();fit();pp();L();DT=0;$('#st').textContent='guardado ✓';$('#ed').classList.remove('focus');sheet('peek');if(!p.json)await flush();checkDraft(p)}
function zoom(n){setTimeout(()=>{if(PS)psDraw()},0);z=Math.max(.02,Math.min(4,n));C.setZoom(z);C.setDimensions({width:PJ.w*z,height:PJ.h*z});C.requestRenderAll()}
function fit(){const m=$('#main');zoom(Math.min((m.clientWidth-24)/PJ.w,(m.clientHeight-24)/PJ.h))}
addEventListener('resize',()=>{if(C&&!$('#ed').hidden)fit()});
const IMG={};
function ser(h){const j=C.toJSON(PR),os=C.getObjects();j.pw=PJ.w;j.ph=PJ.h;j.objects.forEach((q,i)=>{const o=os[i];if(!o)return;
if(o.type=='image'){if(!o.iid||!IMG[o.iid]){o.iid=o.iid||uid();IMG[o.iid]=o.getSrc()}q.iid=o.iid;if(h)q.src='@'+o.iid}
if(!h)['eo','po'].forEach(k=>{if(o[k]&&IMG[o[k]])q[k+'src']=IMGS(o[k])});
['_f','_s','_k','win','fd','cv'].forEach(k=>{if(o[k])q[k]=JSON.parse(JSON.stringify(o[k]))});if(o.win)q.fill=o.col||'#ffffff'});return j}
const IMGS=id=>{const v=IMG[id];return typeof v=='string'?v:(v&&v.toDataURL?v.toDataURL('image/png'):undefined)};
function gcImg(){const u=new Set(),add=q=>{['iid','eo','po'].forEach(k=>q[k]&&u.add(q[k]));if(q.win&&q.win.i)u.add(q.win.i)};H.forEach(j=>j.objects.forEach(add));C.getObjects().forEach(add);Object.keys(IMG).forEach(k=>{if(!u.has(k))delete IMG[k]});Object.keys(ELS).forEach(k=>{if(!u.has(k))delete ELS[k]})}
function imgTrim(){const cnt=()=>{let b=0;Object.values(IMG).forEach(v=>{b+=typeof v=='string'?v.length*2:(v&&v.width?v.width*v.height*4:0)});return b};let b=cnt();while(b>6e8&&H.length>4){H.shift();HS.shift();hi=Math.max(0,hi-1);gcImg();b=cnt()}}
function snap(){if(busy||!PJ)return;try{const j=ser(1),s=JSON.stringify(j);if(hi>=0&&HS[hi]===s)return;H=H.slice(0,hi+1);HS=HS.slice(0,hi+1);H.push(j);HS.push(s);if(H.length>40){H.shift();HS.shift()}hi=H.length-1;gcImg();imgTrim();L();save()}catch(e){console.error('snap',e)}}
function undo(){JQ=JQ.then(()=>jump1(hi-1)).catch(e=>console.error(e))}
function redo(){JQ=JQ.then(()=>jump1(hi+1)).catch(e=>console.error(e))}
function jump(i){JQ=JQ.then(()=>jump1(i)).catch(e=>console.error(e));return JQ}
async function jump1(i){if(i<0||i>=H.length)return;hi=i;busy=1;const os0=C.getObjects(),iLast=ER.last?os0.indexOf(ER.last):-1,iSet=[...ER.set].map(o=>os0.indexOf(o)).filter(k=>k>=0);
C.discardActiveObject();const j=JSON.parse(HS[i]),ch=j.pw!=PJ.w||j.ph!=PJ.h;
j.objects.forEach(q=>{if(q.type=='image'&&/^@/.test(q.src))q.src=IMGS(q.src.slice(1))});PJ.w=j.pw||PJ.w;PJ.h=j.ph||PJ.h;
await new Promise(r=>C.loadFromJSON(j,r));busy=0;rewin();bgc();ch?fit():zoom(z);
const os=C.getObjects();ER.last=iLast>=0?(os[iLast]||null):null;ER.set=new Set(iSet.map(k=>os[k]).filter(Boolean));pp();L();save()}
function rewin(){C.getObjects().forEach(o=>{if(o.cv&&o.cv.m)o.editable=false;if(o.win||o.bd||o.rvid)refx(o)});syncPf()}
function save(){DT=1;$('#st').textContent='● sin guardar'}
async function flush(){clearTimeout(tm);if(!PJ||!C)return;$('#st').textContent='guardando…';PJ.json=ser(0);PJ.thumb=C.toDataURL({format:'jpeg',quality:.6,multiplier:240/(PJ.w*z)});PJ.t=Date.now();
const old=await getp(PJ.id);if(old&&old.json)await rotBak(old);await put(PJ);await del('draft:'+PJ.id);DT=0;$('#st').textContent='guardado ✓'}
async function rotBak(old){const id=old.id,s1=await getp('bak:'+id+':1'),s2=await getp('bak:'+id+':2');if(s2)await put({...s2,id:'bak:'+id+':3'});if(s1)await put({...s1,id:'bak:'+id+':2'});await put({id:'bak:'+id+':1',bak:1,pid:id,t:old.t||Date.now(),thumb:old.thumb||'',p:{...old}})}
async function saveDraft(){if(!PJ||!C||!DT||$('#ed').hidden)return;try{await put({id:'draft:'+PJ.id,draft:1,pid:PJ.id,t:Date.now(),p:{...PJ,json:ser(0)}})}catch(e){}}
async function checkDraft(p){const d=await getp('draft:'+p.id);if(!d)return;if(d.t<=(p.t||0)){await del(d.id);return}
M(`<h3>Cambios sin guardar</h3><p>Encontré cambios de tu última sesión (${new Date(d.t).toLocaleString()}) que no llegaste a guardar. ¿Querés recuperarlos?</p><button id=dr>Recuperar los cambios</button><button id=dd>Descartarlos</button>`);
$('#dr').onclick=async()=>{await del(d.id);await open({...d.p});DT=1;$('#st').textContent='● sin guardar'};$('#dd').onclick=()=>del(d.id)}
async function versM(id){const L1=[];for(let k=1;k<=3;k++){const b=await getp('bak:'+id+':'+k);if(b)L1.push(b)}
M('<h3>Versiones anteriores</h3><small class=hp>Cada vez que guardás, la versión anterior se conserva (hasta 3). Restaurar no borra nada: la versión actual pasa a ser una de las anteriores.</small>'+(L1.length?L1.map(b=>`<div class=ly><span>${new Date(b.t).toLocaleString()}<small>${b.p.w}×${b.p.h}</small></span><img src="${b.thumb||''}" alt="" style="width:64px;height:64px;object-fit:contain;background:#000"><button data-keep=1 data-vr="${b.id}"><i>↺</i><em>Restaurar</em></button><button data-keep=1 data-vc="${b.id}"><i>⎘</i><em>Abrir como copia</em></button></div>`).join(''):'<p>Todavía no hay versiones anteriores. Se crean cada vez que guardás.</p>')+'<button>Cerrar</button>')}
/* ---------- gestos de dos dedos ---------- */
function touch(){let g;const dd=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY),
aa=e=>Math.atan2(e.touches[1].clientY-e.touches[0].clientY,e.touches[1].clientX-e.touches[0].clientX)*180/Math.PI,w=C.wrapperEl;
w.addEventListener('touchstart',e=>{if(e.touches.length==2){ER.cancel=1;const o=C.getActiveObject();g={o:o&&!o.lockMovementX&&!ER.on?o:null,d:dd(e),a:aa(e),z,s:o&&o.scaleX,r:o&&o.angle};e.stopPropagation()}},{capture:true,passive:false});
w.addEventListener('touchmove',e=>{if(g&&e.touches.length==2){e.preventDefault();e.stopPropagation();if(g.o){g.o.scale(g.s*dd(e)/g.d);g.o.rotate(sa(g.r+aa(e)-g.a));g.o.setCoords();C.requestRenderAll()}else zoom(g.z*dd(e)/g.d)}},{capture:true,passive:false});
w.addEventListener('touchend',e=>{if(g&&e.touches.length<2){if(g.o)snap();g=null}},true)}
/* ---------- acciones ---------- */
$('#tools').onclick=async e=>{const t=e.target.closest('button')?.dataset.t;if(!t)return;
if(t=='home'){if(!DT){home();return}M('<h3>¿Salir del proyecto?</h3><p>Tenés cambios sin guardar.</p><button id=hs>Guardar y salir</button><button id=hn>Salir sin guardar</button><button>Seguir editando</button>');$('#hs').onclick=async()=>{await flush();home()};$('#hn').onclick=async()=>{await del('draft:'+PJ.id);DT=0;home()}}
if(t=='vs')versM(PJ.id);
if(t=='img')$('#fi').click();
if(t=='txt')addText();
if(t=='un')undo();if(t=='re')redo();
if(t=='zo')zoom(z*.8);if(t=='zi')zoom(z*1.25);if(t=='fit')fit();
if(t=='grid'){$('#gr').hidden=!$('#gr').hidden;e.target.closest("button").classList.toggle('on',!$('#gr').hidden)}
if(t=='sv'){if(DT)await flush();else $('#st').textContent='guardado ✓'}
if(t=='var'){await flush();const n={...PJ,id:uid(),name:PJ.name+' · var',t:Date.now(),c:Date.now()};await put(n);open(n)}
if(t=='tx')txm();
if(t=='er'||t=='pa'){const m=t=='pa'?'p':'e';if(ER.on&&((m=='p')==(ER.mode=='p')))erOff();else if(ER.on)erMode(m);else erOn(m)}
if(t=='rs')rsM();
if(t=='fc')toggleFocus();
if(t=='sn'){SN=!SN;snapRot();e.target.closest('button').classList.toggle('on',SN);gd()}
if(t=='hp'){HP=!HP;try{localStorage.pl_help=HP?1:0}catch(x){}hp()}
if(t=='xp')xp();
if(t=='pn')sheet(SHS=='peek'?'half':'peek');};
document.addEventListener('keydown',e=>{if($('#ed').hidden||$('#cre')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const o=C.getActiveObject();
if((e.key=='Delete'||e.key=='Backspace')&&o&&!o.isEditing){C.remove(o);C.discardActiveObject()}
if(e.ctrlKey&&e.key=='z'){e.preventDefault();undo()}if(e.ctrlKey&&e.key=='y'){e.preventDefault();redo()}});
$('#fi').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const im=new Image();im.onload=()=>{
const k=Math.min(1,2048/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);
const u=c.toDataURL(f.type=='image/png'?'image/png':'image/jpeg',.9);URL.revokeObjectURL(im.src);
fabric.Image.fromURL(u,o=>{o.scaleToWidth(PJ.w*.7);o.set({left:PJ.w/2,top:PJ.h/2,originX:'center',originY:'center',name:'Imagen',_f:{},_s:{}});try{C.add(o)}catch(x){console.error(x)}try{C.setActiveObject(o)}catch(x){console.error(x)}C.requestRenderAll();setTimeout(()=>C.requestRenderAll(),60)})};
im.onerror=()=>alert('No se pudo leer la imagen');im.src=URL.createObjectURL(f)};
function addText(){const t=new fabric.Textbox('TEXTO',{left:PJ.w/2,top:PJ.h/2,originX:'center',originY:'center',width:PJ.w*.6,fontSize:PJ.w*.08,fontFamily:'Anton',textAlign:'center',col:'#ffffff',fx:'normal',fxv:50,name:'Texto'});t.af=true;fitBox(t);fx(t,'normal');C.add(t);C.setActiveObject(t)}
/* ---------- efectos de texto ---------- */
function font(t,f){document.fonts.load('24px "'+f+'"').then(()=>{fabric.charWidthsCache={};t.set('fontFamily',f);t.initDimensions();fx(t,t.fx);C.requestRenderAll();snap()})}
function fitBox(t){if(!t||t.type!='textbox')return;t.set('width',1e5);t.initDimensions();const w=t.calcTextWidth();t.set('width',Math.max(10,Math.ceil(w)+4));t.initDimensions();t.setCoords()}
function refx(o){if(o&&o.type=='textbox'){if(o.af&&!(o.cv&&o.cv.m))fitBox(o);fx(o,o.fx||'normal')}}
function fx(t,n,v){t.fx=n;if(v!=null)t.fxv=+v;v=t.fxv||50;const k=v/50,s=t.fontSize,c=t.col||'#ffffff',
g=(...st)=>new fabric.Gradient({type:'linear',coords:{x1:0,y1:0,x2:0,y2:t.height},colorStops:st.map((x,i)=>({offset:i/(st.length-1),color:x}))}),
sh=(co,b,x=0,y=0)=>t.shadow=new fabric.Shadow({color:co,blur:b,offsetX:x,offsetY:y});
t.set({fill:c,stroke:t.sc||null,strokeWidth:t.sw||0,shadow:null});
if(n=='chrome'){t.set({fill:g('#ffffff','#9aa4b8','#161a24','#c3cbe0','#ffffff'),stroke:'#0a0c12',strokeWidth:s*.012*k});sh('rgba(160,190,255,.55)',12*k)}
if(n=='blood'){t.set({fill:g('#ff4d3d','#c00000','#3a0000'),stroke:'#1a0000',strokeWidth:s*.01*k});sh('#7a0000',14*k,0,5*k)}
if(n=='glow')sh(c,35*k);
if(n=='outline')t.set({fill:'rgba(0,0,0,0)',stroke:c,strokeWidth:Math.max(1,s*.025*k)});
if(n=='glitch'){sh('#00f0ff',0,8*k,0);t.set({stroke:'#ff0044',strokeWidth:s*.008*k})}
if(n=='3d')sh('#8a8f9c',0,5*k,5*k);
if(t.hw&&!t.shadow)sh(t.hc||'#000000',t.hw);
if(t.fd&&t.fd.on&&n!='outline'&&!(t.cv&&t.cv.m)){const F=t.fd,hr=h=>{h=hex6(h);return[1,3,5].map(i=>parseInt(h.substr(i,2),16))},A=F.a*Math.PI/180,rc=(h,a)=>`rgba(${hr(h).join(',')},${a})`,c2=F.c||c;
let x0=1e9,x1=-1e9;const nl=(t._textLines||[]).length;for(let i=0;i<nl;i++){const lw=t.getLineWidth(i),lo=t._getLineLeftOffset(i);x0=Math.min(x0,lo);x1=Math.max(x1,lo+lw)}if(!(x1>x0)){x0=0;x1=t.width}
const cx=(x0+x1)/2,cy=t.height/2,L=(x1-x0)/2*Math.abs(Math.cos(A))+cy*Math.abs(Math.sin(A)),dx=Math.cos(A)*L,dy=Math.sin(A)*L,st=Math.min(.99,(F.s||0)/100),en=Math.max(st+.01,Math.min(1,F.l/100));
t.set('fill',new fabric.Gradient({type:'linear',gradientUnits:'pixels',coords:{x1:cx-dx,y1:cy-dy,x2:cx+dx,y2:cy+dy},colorStops:[{offset:0,color:rc(c,1)},{offset:st,color:rc(c,1)},{offset:en,color:rc(c2,F.o/100)},{offset:1,color:rc(c2,F.o/100)}]}))}
winfx(t);t.dirty=true;if(t.lid)syncPf()}
/* ---------- panel de propiedades ---------- */
const BM=[['source-over','Normal'],['multiply','Multiplicar (oscurece)'],['screen','Trama (aclara)'],['overlay','Superponer (más contraste)'],['soft-light','Luz suave'],['hard-light','Luz intensa'],['difference','Diferencia (invierte colores)'],['exclusion','Exclusión'],['color-dodge','Sobreexponer'],['darken','Solo lo más oscuro'],['lighten','Solo lo más claro']];
const HELP={op:'Qué tan visible es la capa: 100 = sólida, 0 = invisible.',an:'Gira la capa. También podés girarla con la manija del lienzo o con dos dedos.',bm:'Cómo se mezcla esta capa con lo que tiene detrás (fotos, texturas, fondo). Probá Superponer o Multiplicar para integrar un texto o una textura a la foto.',
sz:'Tamaño de las letras, en píxeles del lienzo.',col:'Color principal del texto.',sp:'Separación entre letras. Negativo = más juntas.',lh:'Separación entre renglones (altura de línea).',al:'Cómo se alinea el texto dentro de su caja.',sc:'Color del borde de las letras.',sw:'Grosor del borde de las letras. 0 = sin borde.',
fx:'Efecto especial. CHROME: metal cromado. BLOOD: rojo oscuro. GLITCH: copia desplazada. GLOW: brillo. OUTLINE: solo contorno. 3D: sombra dura que da volumen. PIXEL y GOTHIC cambian la fuente.',fv:'Qué tan fuerte se ve el efecto elegido.',
br:'Más claro (+) o más oscuro (−).',co:'Diferencia entre claros y oscuros. + = más marcado.',sa:'Intensidad de los colores. −100 = sin color.',te:'+ = más cálido (naranja), − = más frío (azul).',bl:'Desenfoca la imagen.',gr:'Convierte la imagen a blanco y negro.',
sb:'Sombra detrás del elemento. 0 = sin sombra.',sc2:'Color de la sombra.',bw:'Grosor del borde alrededor de la imagen. 0 = sin borde.',bc:'Color del borde.',
kc:'Color que se va a borrar (por ejemplo verde de pantalla verde o blanco). “Tomar de la esquina” lo detecta solo.',kt:'Qué tan parecidos al color elegido se borran. Muy alto puede borrar partes de la persona u objeto.',kf:'Suaviza el borde del recorte (solo en modo “todo el color”).',km:'“Solo el fondo”: borra lo conectado a los bordes, ideal para fondo blanco. “Todo el color”: borra ese color en toda la imagen.',bg:'Color de fondo del lienzo, detrás de todas las capas.'};
const ct=(l,k,i,d)=>`<div class=ct><label>${l}<button class=rs data-rs="${k}" data-d="${d}" title="Volver al valor predeterminado">↺</button></label>${i}${HELP[k]?`<small class=hp>${HELP[k]}</small>`:''}</div>`;
const rg=(l,k,a,b,s,v,d=a)=>ct(l,k,`<input type=range data-k=${k} min=${a} max=${b} step=${s} value=${v}>`,d);
const col=(l,k,v,d)=>ct(l,k,`<input type=color data-k=${k} value="${v}">`,d);
const sl=(l,k,o,v,d)=>ct(l,k,`<select data-k=${k}>${o.map(x=>`<option value="${x[0]}"${x[0]==v?' selected':''}>${x[1]}`).join('')}</select>`,d);
const OPEN=new Set();let LASTSEL=null;
const sec=(t,b)=>`<details data-t="${t}"${OPEN.has(t)?' open':''}><summary>${t}</summary>${b}</details>`;
const hx=(r,g,b)=>'#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join(''),rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
function pp(){const o=C.getActiveObject(),s=$('#pp');{const sn=$('#shn');if(sn)sn.textContent=PS?'Perspectiva':ER.on?'Borrador':o?(o.name||o.type):'Sin selección'}if(PS){s.innerHTML=psPanel();return}if(ER.on){s.innerHTML=erPanel();return}
if(!o){bgc();s.innerHTML='<h3>Lienzo</h3>'+sl('Fondo','bgm',[['c','Con color'],['t','Transparente (se ve con cuadritos)']],C.backgroundColor?'c':'t','c')+col('Color de fondo','bg',C.backgroundColor||PJ.bgc||'#0d0d12','#0d0d12')+'<small class=hp>Tocá un elemento para editarlo, o agregá uno con Imagen, Texto o Textura en la barra de herramientas.</small>';return}
const f=o._f||{},sh=o._s||{},k=o._k=o._k||{c:'#ffffff',t:25,f:10,m:'edge'},T=o.type=='textbox',I=o.type=='image';
let h=`<h3>${o.name||o.type}</h3>`+(o.type=='rect'?sec('Relleno',col('Color de relleno','rf',o.fill||'#000000','#000000'),1):'')+sec('Posición y forma',coords(o)+rg('Opacidad','op',0,100,1,Math.round(o.opacity*100),100)+rg('Rotación (grados)','an',0,360,1,Math.round(((o.angle%360)+360)%360),0)
+'<div class=r><button data-a=ctr>Centrar en el lienzo</button><button data-a=fh>Voltear horizontal</button><button data-a=fv>Voltear vertical</button><button data-a=dup>Duplicar</button><button data-a=del>Eliminar</button></div>'
+(I?'<div class=r><button data-a=psp>Perspectiva (4 esquinas)</button><button data-a=crop>Recortar imagen</button><button data-a=rz>Restablecer tamaño y posición</button><button data-a=fl>Ajustar al lienzo (entra completa)</button><button data-a=cv>Cubrir lienzo (sin bordes vacíos)</button></div>':''),1)
+sec('Fusión con lo de atrás',sl('Modo de fusión','bm',BM,o.globalCompositeOperation||'source-over','source-over'));
if(T)h+=sec('Texto',`<div class=ct><label>Contenido</label><textarea data-k=tx rows=2>${o.text.replace(/</g,'&lt;')}</textarea></div>`+sl('Tipografía','ft',FONTS.map(x=>[x,(MYF.includes(x)?'★ ':'')+x]),o.fontFamily,'Anton')+'<div class=r><button data-a=ff>Importar fuente (.ttf .otf .woff2)</button><button data-a=mf>Mis fuentes</button><button data-a=fitb>Ajustar caja al texto</button><button data-a=rast>Convertir en imagen</button></div><small class=hp>“Ajustar caja al texto” hace que el recuadro de selección mida lo mismo que las letras, así el desvanecido y la alineación se calculan sobre las letras y no sobre un recuadro más grande. “Convertir en imagen” transforma el texto en una imagen para poder borrarlo con el borrador o deformarlo con la perspectiva (después ya no se puede editar como texto).</small>'
+rg('Tamaño','sz',10,Math.round(PJ.w/2),1,Math.round(o.fontSize),Math.round(PJ.w*.08))+col('Color','col',o.col||'#ffffff','#ffffff')+fdBlock(o)+rg('Espaciado entre letras','sp',-100,800,10,o.charSpacing||0,0)+rg('Altura de línea','lh',.6,2.5,.05,o.lineHeight,1.16)
+sl('Alineación','al',[['left','Izquierda'],['center','Centro'],['right','Derecha']],o.textAlign,'center')+cvBlock(o),1)
+sec('Contorno y efectos',col('Color de contorno','sc',o.sc||'#000000','#000000')+rg('Grosor de contorno','sw',0,Math.round(PJ.w/50),1,o.sw||0,0)+sl('Posición del contorno','so',[['c','Centrado sobre la letra'],['out','Exterior (no tapa la letra)']],o.paintFirst=='stroke'?'out':'c','c')+col('Color del halo','hc',o.hc||'#000000','#000000')+rg('Halo de contraste','hw',0,100,1,o.hw||0,0)
+sl('Efecto','fx',[['normal','Ninguno'],['chrome','CHROME'],['blood','BLOOD'],['glitch','GLITCH'],['glow','GLOW'],['outline','OUTLINE'],['3d','3D'],['pixel','PIXEL (cambia la fuente)'],['gothic','GOTHIC (cambia la fuente)']],o.fx||'normal','normal')+rg('Intensidad del efecto','fv',5,100,1,o.fxv||50,50),1)+winSec(o)+winSec2(o);
if(I)h+=sec('Color y ajustes',rg('Brillo','br',-100,100,1,f.br||0,0)+rg('Contraste','co',-100,100,1,f.co||0,0)+rg('Saturación','sa',-100,100,1,f.sa||0,0)+rg('Temperatura','te',-100,100,1,f.te||0,0)+rg('Desenfoque','bl',0,100,1,f.bl||0,0)
+sl('Escala de grises','gr',[['0','No'],['1','Sí']],f.gr?'1':'0','0')+'<div class=r><button data-a=rsf>Restablecer ajustes y filtros</button></div>',1)
+sec('Filtros',filtSec(o))+sec('Sombra y borde',rg('Sombra','sb',0,100,1,sh.b||0,0)+col('Color de sombra','sc2',sh.c||'#000000','#000000')+rg('Borde','bw',0,Math.round(PJ.w/20),1,o.strokeWidth||0,0)+col('Color de borde','bc',o.stroke||'#ffffff','#ffffff'))
+sec('Quitar o recortar con IA','<small class=hp>Escribí qué querés quitar o dejar y la IA lo busca en la foto. Ejemplos: “eliminar fondo”, “eliminar persona”, “quitar el cielo”, “dejar solo el perro”. Entiende en español las palabras más comunes; si una no la reconoce, probá en inglés. Se procesa en tu dispositivo; la primera vez descarga el modelo (decenas de MB).</small><label>¿Qué querés quitar o dejar?</label><input id=aitx placeholder="eliminar persona" value="'+esc(AITX)+'"><div class=r><button data-a=aitx class=pri>Aplicar</button></div>'+rg('Sensibilidad (más alto = más estricto)','ais',10,90,1,AIS,35)+'<small id=aist class=hp style="color:var(--a)"></small><label>Con un solo toque</label><div class=r><button data-a=ai>Quitar el fondo (IA, la figura principal)</button></div>'+sl('Calidad de esa IA','aim',[['isnet_quint8','Rápida (~40 MB, puede dejar algún defecto)'],['isnet_fp16','Mejor calidad (~80 MB)']],AIM,'isnet_fp16')+'<div class=r><button data-a=keyrs>Restaurar imagen original</button></div><label>Por color (fondo liso)</label>'+col('Color a borrar','kc',k.c,'#ffffff')+'<div class=r><button data-a=pick>Tomar color de la esquina</button></div>'+rg('Tolerancia','kt',0,100,1,k.t,25)+rg('Suavizado del borde','kf',0,100,1,k.f,10)
+sl('Qué borrar','km',[['edge','Solo el fondo (conectado a los bordes)'],['all','Todo ese color en la imagen']],k.m,'edge')+'<div class=r><button data-a=keyap>Quitar fondo</button><button data-a=keyrs>Restaurar imagen original</button></div>');
{const st=s.scrollTop;s.innerHTML=h;s.scrollTop=st}}
function filt(o){const f=o._f||(o._f={}),F=fabric.Image.filters,a=[];
if(f.br)a.push(new F.Brightness({brightness:f.br/100}));if(f.co)a.push(new F.Contrast({contrast:f.co/100}));if(f.sa)a.push(new F.Saturation({saturation:f.sa/100}));
if(f.te){const t=f.te/100*.25;a.push(new F.ColorMatrix({matrix:[1,0,0,0,t,0,1,0,0,0,0,0,1,0,-t,0,0,0,1,0]}))}
if(f.gr)a.push(new F.Grayscale());if(f.bl)a.push(new F.Blur({blur:f.bl/100*.2}));
const c01=h=>{h=hex6(h);return[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255)};
if(f.gam&&f.gam!=100){const g=f.gam/100;a.push(new F.Gamma({gamma:[g,g,g]}))}
if(f.hue)a.push(new F.HueRotation({rotation:f.hue/180}));if(f.vib)a.push(new F.Vibrance({vibrance:f.vib/100}));
[['sep','Sepia'],['vin','Vintage'],['pol','Polaroid'],['kod','Kodachrome'],['tec','Technicolor'],['bro','Brownie'],['bwk','BlackWhite']].forEach(q=>{if(f[q[0]])a.push(new F[q[1]]())});
if(f.duo){const A=c01(f.duc1||'#240046'),B=c01(f.duc2||'#ff9e00');a.push(new F.Grayscale());a.push(new F.ColorMatrix({matrix:[B[0]-A[0],0,0,0,A[0],0,B[1]-A[1],0,0,A[1],0,0,B[2]-A[2],0,A[2],0,0,0,1,0]}))}
if(f.thr){const K=80,t=f.thr/255;a.push(new F.Grayscale());a.push(new F.ColorMatrix({matrix:[K,0,0,0,-K*t,0,K,0,0,-K*t,0,0,K,0,-K*t,0,0,0,1,0]}))}
if(f.tia)a.push(new F.BlendColor({color:hex6(f.tinc||'#ff2bd6'),mode:'tint',alpha:f.tia/100}));
if(f.pix)a.push(new F.Pixelate({blocksize:Math.max(1,Math.round(f.pix))}));if(f.noi)a.push(new F.Noise({noise:f.noi}));
if(f.shp){const k=f.shp/100;a.push(new F.Convolute({matrix:[0,-k,0,-k,1+4*k,-k,0,-k,0]}))}
if(f.emb)a.push(new F.Convolute({matrix:[1,1,1,1,.7,-1,-1,-1,-1]}));if(f.edg)a.push(new F.Convolute({matrix:[-1,-1,-1,-1,8,-1,-1,-1,-1]}));
if(f.inv)a.push(new F.Invert());
o.filters=a;o.applyFilters()}
function setp(el){const k=el.dataset.k,v=el.value;if(!k||(el.type=='number'&&v===''))return;
if(k=='bg'){C.backgroundColor=v;PJ.bgc=v;bgc();C.requestRenderAll();return}
if(k=='bgm'){C.backgroundColor=v=='t'?'':(PJ.bgc||'#0d0d12');bgc();C.requestRenderAll();return}
if(ER.on&&['ers','ersz','erh','ero','erc','erl','erp'].includes(k)){if(k=='ers'){ER.scope=v;if(ER.mode=='p')ER.pscope=v;else ER.escope=v;pp();L()}else if(k=='ersz')ER.size=+v;else if(k=='erh')ER.hard=+v;else if(k=='ero')ER.op=+v;else if(k=='erc')ER.col=v;else if(k=='erl')ER.lupa=v=='1';else ER.lock=v=='1';return}
const o=C.getActiveObject();if(!o)return;o._f=o._f||{};o._s=o._s||{};o._k=o._k||{c:'#ffffff',t:25,f:10,m:'edge'};
const ff=()=>{o._f[k]=+v;filt(o)};
const cvf=key=>()=>{o.cv[key]=+v;o.initDimensions();o.setCoords();syncPf()};
const m={rf:()=>o.set('fill',v),rvc:()=>{const c=C.getObjects().find(q=>q.lid==o.rvid);if(c)c.set('fill',v)},pfa:()=>{if(!v)return;const t=C.getObjects().find(q=>q.lid==v);if(!t)return;if(t.shp&&!t.pf){toast('Esa capa ya tiene un recorte con forma. Quitá el recorte primero.');return}t.pf=LID(o);syncPf();pp()},
cvm:()=>{if(v=='0'){if(o.cv&&o.cv.m)o.width=o.w0||o.width;o.cv=null;o.editable=true}else{if(!o.cv||!o.cv.m)o.w0=o.width;o.cv={m:v,k:(o.cv&&o.cv.k)||60,s:0,a:60,l:100,g:1.2,r:100};o.editable=false}o.initDimensions();o.setCoords();refx(o);pp()},cvr:cvf('r'),cvk:cvf('k'),cvs:cvf('s'),cva:cvf('a'),cvl:cvf('l'),cvg:cvf('g'),
op:()=>o.set('opacity',v/100),an:()=>{let a=+v;if(SN){const n=Math.round(a/90)*90;if(Math.abs(a-n)<5){a=n;el.value=n}}o.rotate(a%360);o.setCoords()},bm:()=>o.set('globalCompositeOperation',v),tx:()=>{o.set('text',v);refx(o)},ft:()=>font(o,v),sz:()=>{o.set('fontSize',+v);refx(o)},col:()=>{o.col=v;refx(o)},
sp:()=>o.set('charSpacing',+v),lh:()=>o.set('lineHeight',+v),al:()=>o.set('textAlign',v),sc:()=>{o.sc=v;refx(o)},sw:()=>{o.sw=+v;refx(o)},
fx:()=>{if(v=='pixel'||v=='gothic'){font(o,v=='pixel'?'Press Start 2P':'UnifrakturCook');fx(o,'normal')}else fx(o,v)},fv:()=>fx(o,o.fx||'normal',v),so:()=>{o.paintFirst=v=='out'?'stroke':'fill'},hc:()=>{o.hc=v;fx(o,o.fx||'normal')},hw:()=>{o.hw=+v;fx(o,o.fx||'normal')},
fd:()=>{o.fd=o.fd||{on:0,c:null,o:0,a:90,l:100};o.fd.on=v=='1';fx(o,o.fx||'normal');pp()},fc:()=>{FD(o).c=v;fx(o,o.fx||'normal')},fo:()=>{FD(o).o=+v;fx(o,o.fx||'normal')},fa:()=>{FD(o).a=+v;fx(o,o.fx||'normal');document.querySelectorAll('#pp [data-a=fdir]').forEach(b=>b.classList.toggle('on',+b.dataset.v==Math.round(+v)))},fl:()=>{FD(o).l=+v;fx(o,o.fx||'normal')},fs:()=>{FD(o).s=+v;fx(o,o.fx||'normal')},wi:()=>{o.win=v?{...(o.win||{s:100,x:0,y:0}),i:v}:null;fx(o,o.fx||'normal')},ws:()=>{if(o.win){o.win.s=+v;fx(o,o.fx||'normal')}},wx:()=>{if(o.win){o.win.x=+v;fx(o,o.fx||'normal')}},wy:()=>{if(o.win){o.win.y=+v;fx(o,o.fx||'normal')}},bd:()=>{o.bd=v=='0'?null:v;o.bdv=o.bdv||50;fx(o,o.fx||'normal')},bdv:()=>{o.bdv=+v},
br:ff,co:ff,sa:ff,te:ff,bl:ff,hue:ff,gam:ff,vib:ff,pix:ff,noi:ff,shp:ff,thr:ff,tia:ff,duo:()=>{o._f.duo=v=='1';filt(o);pp()},duc1:()=>{o._f.duc1=v;filt(o)},duc2:()=>{o._f.duc2=v;filt(o)},tinc:()=>{o._f.tinc=v;filt(o)},ais:()=>{AIS=+v},gr:()=>{o._f.gr=v=='1';filt(o)},
sb:()=>{o._s.b=+v;shi(o)},sc2:()=>{o._s.c=v;shi(o)},bw:()=>o.set('strokeWidth',+v),bc:()=>o.set('stroke',v),
px:()=>{const q=o.getPointByOrigin('left','top');o.setPositionByOrigin(new fabric.Point(+v,q.y),'left','top');o.setCoords()},py:()=>{const q=o.getPointByOrigin('left','top');o.setPositionByOrigin(new fabric.Point(q.x,+v),'left','top');o.setCoords()},pw:()=>sz(o,+v,0),ph:()=>sz(o,0,+v),aim:()=>{AIM=v},kc:()=>o._k.c=v,kt:()=>o._k.t=+v,kf:()=>o._k.f=+v,km:()=>o._k.m=v};
m[k]&&m[k]();C.requestRenderAll()}
function shi(o){const s=o._s;o.shadow=s.b?new fabric.Shadow({color:s.c||'#000',blur:s.b*2,offsetX:s.b/2,offsetY:s.b/2}):null}
$('#side').addEventListener('input',e=>setp(e.target));
$('#side').addEventListener('change',()=>{if(!ER.on)snap()});
$('#pp').addEventListener('click',e=>{const rs=e.target.closest('[data-rs]');
if(rs){const i=rs.closest('.ct').querySelector('[data-k]');i.value=rs.dataset.d;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));return}
const a=e.target.dataset.a,o=C.getActiveObject();if(a=='psmg'){PS.mag=!PS.mag;pp();return}
if(a=='psal'){const v=e.target.dataset.v,q=PS.q.map(p=>p.slice());if(v=='t'){const y=(q[0][1]+q[1][1])/2;q[0][1]=y;q[1][1]=y}else if(v=='b'){const y=(q[2][1]+q[3][1])/2;q[2][1]=y;q[3][1]=y}else if(v=='l'){const x=(q[0][0]+q[3][0])/2;q[0][0]=x;q[3][0]=x}else{const x=(q[1][0]+q[2][0])/2;q[1][0]=x;q[2][0]=x}
if(convex(q)){PS.q=q;psPos();psApplyNow(true)}else toast('No se puede alinear: las esquinas se cruzarían.');return}
if(a=='psok'){psOff(1);return}if(a=='psno'){psOff(0);return}if(a=='psrs'){PS.q=PS.q0.map(p=>p.slice());psPos();psApplyNow(true);return}if(a=='erm'){erMode(e.target.dataset.v);return}if(a=='erx'){erOff();return}if(!a||!o)return;
if(a=='fh')o.set('flipX',!o.flipX);if(a=='fv')o.set('flipY',!o.flipY);
if(a=='ctr'){o.set({originX:'center',originY:'center',left:PJ.w/2,top:PJ.h/2});o.setCoords()}
if(a=='rz')fitI(o,'r');if(a=='fl')fitI(o,'f');if(a=='cv')fitI(o,'c');
if(a=='ftg'){const kk=e.target.dataset.v;o._f=o._f||{};o._f[kk]=o._f[kk]?0:1;filt(o);pp();C.requestRenderAll();snap();return}if(a=='aitx'){aiText(o);return}if(a=='rsf'){o._f={};filt(o);pp()}
if(a=='pick'){pickC(o);return}if(a=='keyap'){keyBg(o);return}if(a=='keyrs'){keyRs(o);return}
if(a=='fdir'){FD(o).a=+e.target.dataset.v;fx(o,o.fx||'normal');pp();C.requestRenderAll();snap();return}if(a=='psp'){psOn(o);return}if(a=='ai'){aiCut(o);return}if(a=='ff'){$('#ff').click();return}if(a=='rev'){o.rvid?revealOff(o):revealOn(o);pp()}if(a=='pfx'){const t=C.getObjects().find(q=>q.lid==e.target.dataset.v);if(t){t.clipPath=null;t.pf=null}pp()}if(a=='fitb'){o.af=true;fitBox(o);refx(o);pp()}if(a=='rast'){if(o.rvid||(o.lid&&C.getObjects().some(q=>q.pf==o.lid))){toast('Quitá primero “Revelar lo de abajo” o las perforaciones de este texto.');return}rast([o]);return}if(a=='mf'){fontsM();return}
if(a=='crop'){cropUI(o);return}if(a=='lkp'){LK=!LK;C.uniformScaling=LK;pp();return}
if(a=='eq'){const q=C.getObjects().map((x,i)=>[x,i]).filter(t=>t[0]!==o).reverse();M('<h3>Igualar a otra capa</h3><small class=hp>Esta capa copia la posición, el tamaño y la rotación de la capa que elijas.</small>'+q.map(t=>`<button data-eq="${t[1]}">${esc(t[0].name||t[0].type)}</button>`).join('')+'<button>Cancelar</button>');return}
if(a=='dup')dupo(o);if(a=='del'){C.remove(o);C.discardActiveObject()}C.requestRenderAll();snap()});
function dupo(o){o.clone(c=>{c.set({left:o.left+30,top:o.top+30,name:(o.name||'')+' copia'});c.lid=uid();if(c.rvid)c.rvid=null;if(c.pf){c.pf=null;c.clipPath=null}C.add(c);C.setActiveObject(c);if(c.type=='textbox')refx(c)},PR)}
/* ---------- capas ---------- */
function L(){if(!C)return;const a=C.getActiveObject(),B=(c,t,i,l)=>`<button data-a=${c} title="${t}"><i>${i}</i><em>${l}</em></button>`;
$('#ly').innerHTML=C.getObjects().map((o,i)=>{const q=o.getPointByOrigin('left','top');return `<div class="ly${o==a?' sel':''}" data-i=${i}><span data-a=sel>${esc(o.name||o.type)}<small>X ${Math.round(q.x)} · Y ${Math.round(q.y)} · ${Math.round(o.getScaledWidth())}×${Math.round(o.getScaledHeight())}</small></span>`+(ER.on&&ER.scope=='chk'?(o.type=='image'?`<label class=erk><input type=checkbox data-a=erk ${ER.set.has(o)?'checked':''}> afectar con el pincel</label>`:'<small>texto: el pincel no lo afecta</small>'):'')
+B('edit','Seleccionar esta capa y abrir sus propiedades','◎','Editar')+B('thru','Atravesar: los toques en el lienzo pasan de largo y no seleccionan esta capa','⇩'+(o.thru?'✓':''),'Atravesar')+B('vis','Mostrar u ocultar esta capa',o.visible?'◉':'○','Ver')+B('lk','Bloquear o desbloquear',o.lockMovementX?'🔒':'🔓','Bloquear')+B('up','Subir una posición','▲','Subir')+B('dn','Bajar una posición','▼','Bajar')+B('ren','Cambiar el nombre','✎','Nombre')+B('dup','Duplicar','⎘','Duplicar')+B('del','Eliminar','✕','Borrar')+'</div>'}).reverse().join('')}
$('#ly').onclick=e=>{const bt=e.target.closest('[data-a]'),a=bt&&bt.dataset.a,r=e.target.closest('.ly');if(!a||!r)return;const o=C.item(+r.dataset.i);if(!o)return;const top0=r.getBoundingClientRect().top,sd=$('#side');
if(a=='erk'){ER.set.has(o)?ER.set.delete(o):ER.set.add(o)}
if(a=='sel'&&o.visible)C.setActiveObject(o);
if(a=='edit'){C.setActiveObject(o);$('#side').dataset.tab='p';stabs()}
if(a=='thru'){o.thru=!o.thru;o.evented=!o.thru}
if(a=='vis'){o.visible=!o.visible;if(!o.visible&&C.getActiveObject()==o)C.discardActiveObject()}
if(a=='lk'){const b=!o.lockMovementX;o.set({lockMovementX:b,lockMovementY:b,lockRotation:b,lockScalingX:b,lockScalingY:b,hasControls:!b})}
if(a=='up')C.bringForward(o);if(a=='dn')C.sendBackwards(o);
if(a=='ren'){const n=prompt('Nombre de la capa',o.name||'');if(n)o.name=n}
if(a=='dup')dupo(o);if(a=='del'){C.remove(o);C.discardActiveObject()}
C.requestRenderAll();if(a!='sel'&&a!='edit'&&a!='erk'){snap()}pp();L();if(a!='del'){const r2=document.querySelector('#ly .ly[data-i="'+C.getObjects().indexOf(o)+'"]');if(r2)sd.scrollTop+=r2.getBoundingClientRect().top-top0}};
/* ---------- exportar ---------- */
function xp(){const{w,h}=PJ,act=C.getActiveObject(),sel=act?(act.type=='activeSelection'?act.getObjects().slice():[act]):[];
const pad=o=>{const sh=o.shadow;return 4+(sh?(sh.blur||0)+Math.max(Math.abs(sh.offsetX||0),Math.abs(sh.offsetY||0)):0)};
function plan(what){const os=C.getObjects();if(what=='all'||!sel.length)return null;const idx=sel.map(o=>os.indexOf(o)).filter(i=>i>=0),mn=Math.min(...idx),inc=new Set(what=='solo'?sel:os.filter((o,i)=>i>=mn&&(o.visible||sel.includes(o))));sel.forEach(o=>inc.add(o));
let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;inc.forEach(o=>{const b=o.getBoundingRect(true,true),pd=pad(o);x0=Math.min(x0,b.left-pd);y0=Math.min(y0,b.top-pd);x1=Math.max(x1,b.left+b.width+pd);y1=Math.max(y1,b.top+b.height+pd)});return{inc,box:{left:x0,top:y0,width:x1-x0,height:y1-y0}}}
M(`<h3>Exportar</h3><label>Qué exportar</label><select id=xw><option value=all>Todo el proyecto</option>${sel.length?'<option value=solo>Solo la capa seleccionada</option><option value=up>La capa seleccionada con todo lo que tiene encima</option>':''}</select><small class=hp id=xwh></small>
<div id=xcw hidden><label style="display:flex;gap:8px;align-items:center"><input type=checkbox id=xc checked style="width:auto;min-height:0"> Recortar al contorno de la capa</label></div>
<label>Formato</label><select id=xf><option>png<option>jpg</select><label>Calidad (JPG)</label><input id=xq type=range min=50 max=100 value=92><label>Tamaño</label><select id=xs></select>
<label style="display:flex;gap:8px;align-items:center"><input type=checkbox id=xt style="width:auto;min-height:0"> Fondo transparente (solo PNG)</label><small class=hp>Con fondo transparente, los modos de fusión (Multiplicar, Superponer…) pueden verse distintos que sobre el fondo del lienzo. El JPG no admite transparencia.</small><button id=xg>Descargar</button><small style="color:#8e96aa;display:block;margin-top:8px">Si el celular falla con tamaños grandes, elegí un tamaño menor.</small>`);
const xd=()=>{const pl=plan($('#xw').value),crop=pl&&$('#xc').checked,W=crop?pl.box.width:w,H=crop?pl.box.height:h,cur=$('#xs').value||'1';$('#xs').innerHTML=[1,.75,.5,.25].map(f=>`<option value=${f}${cur==String(f)?' selected':''}>${Math.round(f*100)}% · ${Math.round(W*f)}×${Math.round(H*f)}`).join('')};
xd();
$('#xw').onchange=()=>{const v=$('#xw').value;$('#xcw').hidden=v=='all';$('#xwh').textContent=v=='solo'?'Se exporta solo esa capa, sin las demás.':v=='up'?'Se exporta esa capa y todo lo que está por encima de ella.':'';if(v!='all')$('#xt').checked=true;xd()};
$('#xc').onchange=xd;$('#xf').onchange=()=>{$('#xt').disabled=$('#xf').value=='jpg'};
$('#xg').onclick=()=>{C.discardActiveObject();C.requestRenderAll();const what=$('#xw').value,m=+$('#xs').value,j=$('#xf').value=='jpg',pl=plan(what),crop=pl&&$('#xc').checked,os=C.getObjects(),vis=os.map(o=>o.visible),bg0=C.backgroundColor,back=()=>{os.forEach((o,i)=>{o.visible=vis[i]});C.backgroundColor=bg0};
try{if(pl)os.forEach(o=>{o.visible=pl.inc.has(o)});if($('#xt').checked&&!j)C.backgroundColor='';
const el=crop?C.toCanvasElement(m/z,{left:pl.box.left*z,top:pl.box.top*z,width:pl.box.width*z,height:pl.box.height*z}):C.toCanvasElement(m/z);back();if(sel.length==1)C.setActiveObject(sel[0]);else if(sel.length>1)C.setActiveObject(new fabric.ActiveSelection(sel,{canvas:C}));
el.toBlob(b=>{if(!b)return alert('No se pudo exportar. Probá un tamaño menor.');const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=PJ.name+(pl&&sel[0]?' - '+(sel[0].name||'capa'):'')+(j?'.jpg':'.png');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000);$('#dl').hidden=1},j?'image/jpeg':'image/png',$('#xq').value/100)}catch(x){back();alert('Error al exportar: '+x.message+'. Probá un tamaño menor.')}}}
/* ---------- ayudas ---------- */
let HP=1,SN=true;try{HP=localStorage.pl_help!='0'}catch(e){}
function hp(){document.body.classList.toggle('nohelp',!HP)}hp();
/* ---------- imán y guías ---------- */
function gd(x,y){const a=$('#gvx'),b=$('#gvy');a.hidden=x==null;b.hidden=y==null;if(x!=null)a.style.left=x*z+'px';if(y!=null)b.style.top=y*z+'px'}
function snapInit(){snapRot();['object:moving','object:scaling','object:rotating','object:modified','text:changed'].forEach(n=>C.on(n,syncPf));C.on('object:removed',e=>{if(busy)return;const q=e.target;if(!q.lid)return;if(q.rvid){const cv=C.getObjects().find(x=>x.lid==q.rvid);if(cv)C.remove(cv)}C.getObjects().forEach(t=>{if(t.pf==q.lid){t.clipPath=null;t.pf=null}if(t.rvid&&t.rvid==q.lid){t.rvid=null;refx(t)}})});erInit();C.on('object:modified',e=>{const o=e.target,c=e.transform&&e.transform.corner;if(o&&o.type=='textbox'&&/^m[lr]$/.test(c||''))o.af=false});C.on('after:render',e=>bdr(e.ctx));['object:moving','object:scaling','object:modified'].forEach(n=>C.on(n,()=>C.getObjects().forEach(o=>{if(o.win)refx(o)})));pickInit();['object:moving','object:scaling','object:rotating','object:modified'].forEach(n=>C.on(n,upd));C.on('object:added',e=>{e.target.evented=!e.target.thru});C.wrapperEl.addEventListener('contextmenu',e=>e.preventDefault());
C.on('object:moving',e=>{if(!SN)return;const o=e.target,t=(innerWidth<800?16:10)/z,b=o.getBoundingRect(true,true);let gx=null,gy=null,bx=t,by=t,dx=0,dy=0;
for(const v of[b.left,b.left+b.width/2,b.left+b.width])for(const T of[0,PJ.w/2,PJ.w]){const d=T-v;if(Math.abs(d)<bx){bx=Math.abs(d);dx=d;gx=T}}
for(const v of[b.top,b.top+b.height/2,b.top+b.height])for(const T of[0,PJ.h/2,PJ.h]){const d=T-v;if(Math.abs(d)<by){by=Math.abs(d);dy=d;gy=T}}
o.left+=dx;o.top+=dy;o.setCoords();gd(gx,gy)});
C.on('object:scaling',e=>{const o=e.target,c=(e.transform||{}).corner||'';if(!SN||o.angle%90||(o.type=='textbox'&&/^m[lr]$/.test(c)))return;const t=(innerWidth<800?16:10)/z,cor=c[0]!='m'&&C.uniformScaling;let done=0,gx=null,gy=null;
for(const ax of[0,1]){const lo=ax?'top':'left',sz=ax?'height':'width',lw=ax?'t':'l',hi=ax?'b':'r',T=ax?[0,PJ.h/2,PJ.h]:[0,PJ.w/2,PJ.w];
if(done||!(c.includes(lw)||c.includes(hi)))continue;const b=o.getBoundingRect(true,true),isL=c.includes(lw),edge=isL?b[lo]:b[lo]+b[sz],tg=T.find(v=>Math.abs(v-edge)<t);if(tg==null)continue;
const nw=isL?b[lo]+b[sz]-tg:tg-b[lo];if(nw<=1)continue;const f=nw/b[sz];
if(cor){o.scaleX*=f;o.scaleY*=f;done=1}else o.set(ax?'scaleY':'scaleX',(ax?o.scaleY:o.scaleX)*f);
o.setCoords();const b2=o.getBoundingRect(true,true);o[lo]+=isL?(b[lo]+b[sz])-(b2[lo]+b2[sz]):b[lo]-b2[lo];o.setCoords();if(ax)gy=tg;else gx=tg}
gd(gx,gy)});
C.on('mouse:up',()=>gd())}
/* ---------- restablecer imagen ---------- */
function fitI(o,m){const W=PJ.w,H2=PJ.h;o.set({angle:0,flipX:false,flipY:false,originX:'center',originY:'center',left:W/2,top:H2/2});
o.scale(m=='c'?Math.max(W/o.width,H2/o.height):m=='f'?Math.min(W/o.width,H2/o.height):W*.7/o.width);o.setCoords()}
/* ---------- quitar fondo ---------- */
function pickC(o){const c=document.createElement('canvas');c.width=c.height=1;const x=c.getContext('2d');x.drawImage(o._originalElement,0,0,1,1,0,0,1,1);const p=x.getImageData(0,0,1,1).data;o._k.c=hx(p[0],p[1],p[2]);pp()}
function keyBg(o){const kk=o._k;o.bgo=o.bgo||o.getSrc();const im=new Image();im.onload=()=>{const w=im.width,h=im.height,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0);
const d=x.getImageData(0,0,w,h),D=d.data,k=rgb(kk.c),thr=kk.t/100*441,sf=kk.f/100*220+1,dist=i=>Math.hypot(D[i]-k[0],D[i+1]-k[1],D[i+2]-k[2]);
if(kk.m=='all'){for(let i=0;i<D.length;i+=4)D[i+3]*=Math.min(1,Math.max(0,(dist(i)-thr)/sf))}
else{const m=new Uint8Array(w*h),st=[],lim=thr+sf/2,p=q=>{if(!m[q]&&dist(q*4)<=lim){m[q]=1;st.push(q)}};
for(let i=0;i<w;i++){p(i);p((h-1)*w+i)}for(let j=0;j<h;j++){p(j*w);p(j*w+w-1)}
while(st.length){const q=st.pop(),px=q%w;if(px>0)p(q-1);if(px<w-1)p(q+1);if(q>=w)p(q-w);if(q<w*(h-1))p(q+w)}
for(let i=0;i<m.length;i++)if(m[i])D[i*4+3]=0}
x.putImageData(d,0,0);o.setElement(c,{width:o.width,height:o.height});o.iid=uid();IMG[o.iid]=c.toDataURL();if(o.filters&&o.filters.length)o.applyFilters();o.dirty=true;C.requestRenderAll();snap()};im.src=o.bgo}
function keyRs(o){if(!o.bgo)return;const im=new Image();im.onload=()=>{o.setElement(im,{width:o.width,height:o.height});o.iid=uid();IMG[o.iid]=o.bgo;if(o.filters&&o.filters.length)o.applyFilters();o.dirty=true;C.requestRenderAll();snap()};im.src=o.bgo}
/* ---------- fuentes importadas ---------- */
const MYF=[];async function loadF(n,d){const f=new FontFace(n,d);await f.load();document.fonts.add(f);if(!FONTS.includes(n))FONTS.push(n);if(!MYF.includes(n))MYF.push(n)}
all().then(a=>a.filter(p=>p.font).forEach(p=>loadF(p.name,p.data).catch(()=>0)));
$('#ff').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const n=f.name.replace(/\.\w+$/,'').replace(/[^\w ]/g,' ').trim()||'Fuente';
try{const d=await f.arrayBuffer();await loadF(n,d);await put({id:'font:'+n,font:1,name:n,data:d});const o=C.getActiveObject();if(o&&o.type=='textbox')font(o,n);pp()}catch(x){alert('No se pudo cargar esa fuente')}};
/* ---------- texturas generadas por código ---------- */
const rnd=Math.random;
const noise=(x,s,c)=>{const d=x.createImageData(s,s),D=d.data;for(let i=0;i<D.length;i+=4){const v=rnd()*255;D[i]=c?rnd()*255:v;D[i+1]=c?rnd()*255:v;D[i+2]=c?rnd()*255:v;D[i+3]=255}x.putImageData(d,0,0)};
const cloud=(x,s,n,a)=>{const t=document.createElement('canvas');t.width=t.height=n;noise(t.getContext('2d'),n,0);x.globalAlpha=a;x.imageSmoothingEnabled=true;x.drawImage(t,0,0,s,s);x.globalAlpha=1};
const TX={
'Grano':[(x,s)=>noise(x,s,0),'overlay',.5],'Ruido de color':[(x,s)=>noise(x,s,1),'overlay',.45],
'Concreto':[(x,s)=>{x.fillStyle='#888';x.fillRect(0,0,s,s);cloud(x,s,16,.6);cloud(x,s,64,.4);cloud(x,s,256,.3)},'overlay',.8],
'Grunge':[(x,s)=>{x.fillStyle='#fff';x.fillRect(0,0,s,s);for(let i=0;i<120;i++){const px=rnd()*s,py=rnd()*s,r=20+rnd()*140,g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,'rgba(0,0,0,'+rnd()*.4+')');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r)}cloud(x,s,256,.25)},'multiply',.75],
'Papel':[(x,s)=>{x.fillStyle='#efe6d2';x.fillRect(0,0,s,s);cloud(x,s,512,.2);x.strokeStyle='rgba(120,100,70,.18)';for(let i=0;i<500;i++){const px=rnd()*s,py=rnd()*s,a=rnd()*6.28;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*30,py+Math.sin(a)*30);x.stroke()}},'multiply',.8],
'Metal cepillado':[(x,s)=>{for(let y=0;y<s;y++){const v=110+rnd()*90|0;x.fillStyle=`rgb(${v},${v},${v+8})`;x.fillRect(0,y,s,1)}x.strokeStyle='rgba(255,255,255,.2)';for(let i=0;i<300;i++){const py=rnd()*s,px=rnd()*s;x.beginPath();x.moveTo(px,py);x.lineTo(px+rnd()*300,py);x.stroke()}},'overlay',.7],
'Chrome':[(x,s)=>{const g=x.createLinearGradient(0,0,s,s);[['#fff',0],['#8a93a6',.2],['#1a1d27',.35],['#e8edf8',.5],['#4a5164',.65],['#cfd6e6',.8],['#fff',1]].forEach(a=>g.addColorStop(a[1],a[0]));x.fillStyle=g;x.fillRect(0,0,s,s)},'overlay',.8],
'Rayones':[(x,s)=>{x.strokeStyle='rgba(255,255,255,.55)';for(let i=0;i<110;i++){const px=rnd()*s,py=rnd()*s;x.lineWidth=.4+rnd()*1.4;x.beginPath();x.moveTo(px,py);x.lineTo(px+(rnd()-.5)*320,py+(rnd()-.5)*60);x.stroke()}},'screen',.9],
'Glitch':[(x,s)=>{const c=['#0ff','#f0f','#fff','#f00'];for(let i=0;i<70;i++){x.globalAlpha=.3+rnd()*.5;x.fillStyle=c[i%4];x.fillRect(rnd()*s,rnd()*s,40+rnd()*500,2+rnd()*14)}x.globalAlpha=1},'screen',.8],
'VHS':[(x,s)=>{x.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<s;y+=4)x.fillRect(0,y,s,1);for(let i=0;i<8;i++){x.fillStyle='rgba(255,255,255,.12)';x.fillRect(0,rnd()*s,s,4+rnd()*30)}x.fillStyle='rgba(255,0,80,.07)';x.fillRect(6,0,s,s)},'normal',.8],
'Viñeta':[(x,s)=>{const g=x.createRadialGradient(s/2,s/2,s*.22,s/2,s/2,s*.72);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.9)');x.fillStyle=g;x.fillRect(0,0,s,s)},'multiply',.9],
'Distorsión':[(x,s)=>{x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=3;for(let y=0;y<s;y+=14){x.beginPath();x.moveTo(0,y);for(let q=0;q<=s;q+=8)x.lineTo(q,y+Math.sin(q/40+y/20)*12*(1+Math.sin(y/90)));x.stroke()}},'screen',.6]};
function txm(){M('<h3>Texturas</h3><small class=hp>Se agregan como una capa nueva que cubre el lienzo. Después podés moverla, escalarla, rotarla, cambiar su opacidad y su modo de fusión.</small>'+Object.keys(TX).map(n=>`<button data-tx="${n}">${n}</button>`).join('')+'<button>Cerrar</button>')}
$('#dl').addEventListener('click',e=>{const d=(e.target.closest('[data-keep],[data-tx],[data-ls],[data-eq],[data-mv],[data-fu],[data-fx2],[data-vr],[data-vc]')||e.target).dataset,o=C&&C.getActiveObject();
if(d.vr)(async()=>{const b=await getp(d.vr),cur=await getp(b.pid);if(cur&&cur.json)await rotBak(cur);await put({...b.p,t:Date.now()});$('#dl').hidden=1;if(PJ&&PJ.id==b.pid&&!$('#ed').hidden)await open(await getp(b.pid));else home()})();
if(d.vc)(async()=>{const b=await getp(d.vc);await put({...b.p,id:uid(),name:b.p.name+' (versión del '+new Date(b.t).toLocaleDateString()+')',t:Date.now(),c:Date.now()});$('#dl').hidden=1;home()})();
if(d.fu&&o&&o.type=='textbox')font(o,d.fu);
if(d.fx2&&confirm('¿Borrar la fuente "'+d.fx2+'"?'))del('font:'+d.fx2).then(()=>{[FONTS,MYF].forEach(a=>{const i=a.indexOf(d.fx2);if(i>=0)a.splice(i,1)});fontsM();if(C&&C.getActiveObject())pp()});
if(d.tx)addTx(d.tx);
if(d.mv!=null&&MVID){const id=MVID;MVID=null;all().then(async A=>{const q=A.find(x=>x.id==id);if(q){q.fid=d.mv||null;await put(q);home()}})}
if(d.ls!=null)C.setActiveObject(C.item(+d.ls));
if(d.eq!=null&&o){const t=C.item(+d.eq),q=t.getPointByOrigin('left','top');o.set({angle:t.angle});
if(o.type=='textbox')o.set('width',t.getScaledWidth());else o.set({scaleX:o.scaleX*t.getScaledWidth()/o.getScaledWidth(),scaleY:o.scaleY*t.getScaledHeight()/o.getScaledHeight()});
o.setPositionByOrigin(q,'left','top');o.setCoords();C.requestRenderAll();snap();pp()}
if(e.target.tagName=='BUTTON'&&!d.keep)$('#dl').hidden=1});
function addTx(n){const[f,bm,op]=TX[n],c=document.createElement('canvas');c.width=c.height=1024;f(c.getContext('2d'),1024);
fabric.Image.fromURL(c.toDataURL('image/png'),o=>{o.set({originX:'center',originY:'center',left:PJ.w/2,top:PJ.h/2,name:'Textura '+n,globalCompositeOperation:bm,opacity:op,thru:true,evented:false,_f:{},_s:{}});o.scale(Math.max(PJ.w,PJ.h)/1024);C.add(o);C.setActiveObject(o)})}

/* ---------- selección de capas, rotación, coordenadas, recorte ---------- */
let LK=true;const esc=t=>String(t).replace(/</g,'&lt;');
function snapRot(){const P=fabric.Object.prototype;P.snapAngle=SN?90:0;P.snapThreshold=7}
function sa(a){if(!SN)return a;const n=Math.round(a/90)*90;return Math.abs(a-n)<6?n:a}
const num=(l,k,v,d)=>`<div class=ct><label>${l}</label><input type=number data-k=${k} value="${Math.round(v*10)/10}"${d?' disabled':''}></div>`;
function coords(o){const q=o.getPointByOrigin('left','top'),T=o.type=='textbox';return `<div class=r>${num('X (px)','px',q.x)}${num('Y (px)','py',q.y)}</div><div class=r>${num('Ancho (px)','pw',o.getScaledWidth())}${num('Alto (px)','ph',o.getScaledHeight(),T)}</div><div class=r><button data-a=lkp>Proporción: ${LK?'bloqueada':'libre'}</button><button data-a=eq>Igualar a otra capa</button></div><small class=hp>Posición y tamaño en píxeles del lienzo (${PJ.w}×${PJ.h}), desde la esquina superior izquierda. Escribí un número para mover o cambiar el tamaño. Con proporción libre, las esquinas también estiran el ancho y el alto por separado.${o.thru?' Esta capa está en “Atravesar”: se mueve con las manijas, con X e Y, o desde el panel de capas.':''}</small>`}
function sz(o,w,h){if(!(w>=1||h>=1))return;const q=o.getPointByOrigin('left','top');
if(o.type=='textbox'){if(w)o.set('width',Math.max(10,w))}else{let fx=w?w/o.getScaledWidth():0,fy=h?h/o.getScaledHeight():0;if(LK){fx=fx||fy;fy=fy||fx}if(fx)o.scaleX*=fx;if(fy)o.scaleY*=fy}
o.setPositionByOrigin(q,'left','top');o.setCoords()}
function upd(){const o=C.getActiveObject();if(!o||!$('#pp [data-k=px]'))return;const q=o.getPointByOrigin('left','top'),S=(k,v)=>{const i=$('#pp [data-k='+k+']');if(i&&document.activeElement!==i)i.value=Math.round(v*10)/10};
S('px',q.x);S('py',q.y);S('pw',o.getScaledWidth());S('ph',o.getScaledHeight());S('an',((o.angle%360)+360)%360)}
function pickInit(){let dn=null,lp=0,last=null,cyc=null;const clr=()=>clearTimeout(lp),stack=p=>C.getObjects().filter(o=>o.visible&&o.containsPoint(p,null,true)).reverse();
C.on('mouse:down',e=>{if(ER.on)return;clr();const p=e.absolutePointer;dn={x:p.x,y:p.y,a:C.getActiveObject()};
lp=setTimeout(()=>{const s=stack(p);if(s.length>1&&dn&&!dn.moved){dn=null;M('<h3>Capas en este punto</h3><small class=hp>Elegí cuál querés editar.</small>'+s.map(o=>`<button data-ls="${C.getObjects().indexOf(o)}">${esc(o.name||o.type)}</button>`).join('')+'<button>Cancelar</button>')}},600)});
C.on('mouse:move',e=>{if(!ER.on&&dn&&Math.hypot(e.absolutePointer.x-dn.x,e.absolutePointer.y-dn.y)>6/z){clr();dn.moved=1}});
C.on('mouse:up',e=>{if(ER.on)return;clr();if(!dn||dn.moved){dn=null;return}const p=e.absolutePointer,a=dn.a;dn=null;
const near=last&&Date.now()-last.t<800&&Math.hypot(p.x-last.x,p.y-last.y)<12/z,s=stack(p);
if(near&&s.length>1&&(cyc||(a&&a.type!='textbox'&&s.includes(a)))){const i=((cyc?cyc.i:s.indexOf(a))+1)%s.length;cyc={i};C.setActiveObject(s[i]);C.requestRenderAll()}else cyc=null;
last={x:p.x,y:p.y,t:Date.now()}})}
function setCrop(o,cx,cy,cw,ch,ex){cx=Math.round(cx);cy=Math.round(cy);cw=Math.round(cw);ch=Math.round(ch);const tl=o.getPointByOrigin('left','top'),v=fabric.util.rotateVector({x:(cx-o.cropX)*o.scaleX,y:(cy-o.cropY)*o.scaleY},fabric.util.degreesToRadians(o.angle));
o.set({cropX:cx,cropY:cy,width:cw,height:ch});o.setPositionByOrigin(new fabric.Point(tl.x+v.x,tl.y+v.y),'left','top');ex&&ex();o.dirty=true;o.setCoords();C.requestRenderAll();snap();pp()}
const _p=(n,a0=-90)=>Array.from({length:n},(_,i)=>[.5+.5*Math.cos((a0+360*i/n)*Math.PI/180),.5+.5*Math.sin((a0+360*i/n)*Math.PI/180)]);
const _s=(n,ri)=>Array.from({length:2*n},(_,i)=>{const a=(-90+180*i/n)*Math.PI/180,q=i%2?ri*.5:.5;return[.5+q*Math.cos(a),.5+q*Math.sin(a)]});
const SH={'Elipse (toda la imagen)':()=>_p(72),'Círculo':()=>_p(72),'Cuadrado':()=>[[0,0],[1,0],[1,1],[0,1]],'Triángulo':()=>_p(3),'Rombo':()=>_p(4),'Pentágono':()=>_p(5),'Hexágono':()=>_p(6,0),'Octágono':()=>_p(8,-22.5),'Estrella':()=>_s(5,.4),'Estrella de 4 puntas':()=>_s(4,.3),
'Cruz':()=>[[.35,0],[.65,0],[.65,.35],[1,.35],[1,.65],[.65,.65],[.65,1],[.35,1],[.35,.65],[0,.65],[0,.35],[.35,.35]],'Flecha':()=>[[0,.35],[.55,.35],[.55,.05],[1,.5],[.55,.95],[.55,.65],[0,.65]],
'Corazón':()=>Array.from({length:72},(_,i)=>{const t=i/72*6.2832;return[(16*Math.sin(t)**3+16)/32,(-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))+12)/29]})};
const segX=(a,b,c,d)=>{const o=(p,q,w)=>(q[0]-p[0])*(w[1]-p[1])-(q[1]-p[1])*(w[0]-p[0]);return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0};
function polyBad(P,cl){const n=P.length,m=cl?n:n-1;for(let i=0;i<m;i++)for(let j=i+2;j<m;j++){if(cl&&i==0&&j==m-1)continue;if(segX(P[i],P[(i+1)%n],P[j],P[(j+1)%n]))return true}return false}
const shSvg=n=>`<svg viewBox="-.06 -.06 1.12 1.12" width=34 height=34><polygon points="${SH[n]().map(a=>a.map(v=>v.toFixed(3)).join(',')).join(' ')}" fill="rgba(212,255,0,.25)" stroke="currentColor" stroke-width=".07"/></svg>`;
function cropUI(o){if(o.flipX||o.flipY)return alert('Desactivá el volteo antes de recortar (tocá Voltear otra vez).');
document.querySelectorAll('.crl,#cre').forEach(x=>x.remove());
const el=o._originalElement,EW=el.naturalWidth||el.width,EH=el.naturalHeight||el.height,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),AC=getComputedStyle(document.documentElement).getPropertyValue('--a').trim()||'#d4ff00';
let mode='p',R=null,del=0,inv=!!o.inv,PROP=true,MAG=true,GD={},r={x:o.cropX,y:o.cropY,w:o.width,h:o.height},pts=o.shp?o.shp.map(a=>a.slice()):[],closed=!!o.shp,act=null,vw=1,vh=1,s=1,s0=1,px=0,py=0;const pr=new Map();
const root=document.createElement('div');root.id='cre';
root.innerHTML=`<div id=crt><b>Recortar imagen</b><div id=crz2><button data-k2=zo title="Alejar">−</button><button data-k2=zf title="Ver toda la imagen">Ajustar</button><button data-k2=zi title="Acercar">＋</button></div><button data-k2=ap class=pri>Aplicar recorte</button><button data-k2=qt>Quitar recorte y forma</button><button data-k2=cn>Cancelar</button></div>
<div id=crv><canvas id=crc></canvas><svg id=crs></svg><div id=crm></div></div>
<div id=crp2><small class=hp>Zoom: rueda del mouse o pellizco con dos dedos. Mover la vista: arrastrá en un lugar vacío. Forma con puntos: elegí una forma o tocá la imagen para poner puntos uno tras otro; para cerrar, tocá el primer punto (verde). El punto del centro mueve toda la forma y las manijas la agrandan o achican. Los bordes no pueden cruzarse. En rectángulos y cuadrados, el imán pega el recorte al centro y a los bordes de la imagen (línea rosa) y avisa cuando queda 1:1; se puede apagar.</small>
<div class=r><button data-k2=m1 id=cm1>Rectángulo</button><button data-k2=m2 id=cm2>Forma con puntos</button></div><div class=r><button data-k2=ki id=ki>Mantener lo de adentro</button><button data-k2=ko id=ko>Mantener lo de afuera</button></div><div class=r><button data-k2=mg id=cmg></button></div>
<div id=cr1><select id=crr><option value=0>Proporción libre<option value=1>1:1 (cuadrada)<option value=.8>4:5 (vertical)<option value=1.7778>16:9 (horizontal)<option value=.5625>9:16 (historia)</select></div>
<div id=cr2><div id=crg>${Object.keys(SH).map(n=>`<button data-sh="${n}" title="${n}">${shSvg(n)}<span>${n.split(' (')[0]}</span></button>`).join('')}</div><div class=r><button data-k2=cl>Cerrar forma</button><button data-k2=dl id=cdl></button><button data-k2=cc>Vaciar y dibujar libre</button><button data-k2=pp id=cpp></button></div></div></div>`;
document.body.appendChild(root);
const v=$('#crv'),cv=$('#crc'),sv2=$('#crs'),msg=t=>{const m=$('#crm');m.textContent=t;m.style.display='block';clearTimeout(msg.t);msg.t=setTimeout(()=>{m.style.display='none'},2600)};
const lg=document.createElement('canvas');lg.width=lg.height=96;lg.className='crl';lg.style.cssText='position:fixed;z-index:40;border:2px solid '+AC+';border-radius:50%;pointer-events:none;display:none;background:#000';document.body.appendChild(lg);
const lp=e=>{const q=v.getBoundingClientRect(),x=e.clientX-q.left,y=e.clientY-q.top,c=lg.getContext('2d');c.clearRect(0,0,96,96);c.imageSmoothingEnabled=false;c.drawImage(cv,x-16,y-16,32,32,0,0,96,96);c.strokeStyle='#fff';c.beginPath();c.moveTo(48,38);c.lineTo(48,58);c.moveTo(38,48);c.lineTo(58,48);c.stroke();
lg.style.left=cl(e.clientX-48,4,innerWidth-100)+'px';lg.style.top=(e.clientY<170?e.clientY+50:e.clientY-140)+'px';lg.style.display='block'},lpH=()=>{lg.style.display='none'};
const toEl=e=>{const q=v.getBoundingClientRect();return[(e.clientX-q.left-px)/s,(e.clientY-q.top-py)/s]};
const box=()=>{if(mode=='r')return{...r};if(closed&&pts.length>=3){const xs=pts.map(a=>a[0]),ys=pts.map(a=>a[1]),x=Math.min(...xs),y=Math.min(...ys);return{x,y,w:Math.max(...xs)-x,h:Math.max(...ys)-y}}return null};
const ov=()=>{const sx=u=>px+u*s,sy=u=>py+u*s,B=box(),pad=mode=='p'?12:0;let h='';
const shape=mode=='r'?[[r.x,r.y],[r.x+r.w,r.y],[r.x+r.w,r.y+r.h],[r.x,r.y+r.h]]:(closed?pts:null);
if(shape){const d=shape.map((a,i)=>(i?'L':'M')+sx(a[0]).toFixed(1)+' '+sy(a[1]).toFixed(1)).join('')+'Z';h+=`<path d="${inv?d:`M0 0H${vw}V${vh}H0Z${d}`}" fill="#000" fill-opacity=".5" fill-rule="evenodd"/><path d="${d}" fill="none" stroke="${polyBad(shape,true)?'#ff1744':AC}" stroke-width="1.5"/>`}
else if(pts.length>1){const L=pts.map(a=>sx(a[0]).toFixed(1)+','+sy(a[1]).toFixed(1)).join(' ');h+=`<polyline points="${L}" fill="none" stroke="${AC}" stroke-width="1.5"/>`;
if(pts.length>2){const a=pts[pts.length-1],b=pts[0];h+=`<line x1="${sx(a[0])}" y1="${sy(a[1])}" x2="${sx(b[0])}" y2="${sy(b[1])}" stroke="${AC}" stroke-opacity=".5" stroke-dasharray="4 4"/>`}}
if(B){const x0=sx(B.x)-pad,y0=sy(B.y)-pad,x1=sx(B.x+B.w)+pad,y1=sy(B.y+B.h)+pad,mx=(x0+x1)/2,my=(y0+y1)/2;
h+=`<rect ${mode=='r'?'data-h=m':''} x=${x0} y=${y0} width=${x1-x0} height=${y1-y0} fill="${mode=='r'?'rgba(255,255,255,.01)':'none'}" stroke="#fff" stroke-opacity=".65" stroke-dasharray="5 4"/>`;
h+=[['nw',x0,y0],['n',mx,y0],['ne',x1,y0],['e',x1,my],['se',x1,y1],['s',mx,y1],['sw',x0,y1],['w',x0,my]].map(q=>`<rect x=${q[1]-5} y=${q[2]-5} width=10 height=10 fill="#fff" stroke="#000" pointer-events="none"/><circle data-h=${q[0]} cx=${q[1]} cy=${q[2]} r=15 fill="transparent" style="touch-action:none"/>`).join('');
h+=`<circle data-h=m cx=${mx} cy=${my} r=15 fill="transparent" style="touch-action:none"/><circle cx=${mx} cy=${my} r=8 fill="${AC}" stroke="#000" stroke-width="1.5" pointer-events="none"/><path d="M${mx-5} ${my}H${mx+5}M${mx} ${my-5}V${my+5}" stroke="#000" stroke-width="1.6" pointer-events="none"/>`}
if(mode=='p')h+=pts.map((a,i)=>{const x=sx(a[0]).toFixed(1),y=sy(a[1]).toFixed(1),c=i==0&&!closed?'#00ffa3':del?'#ff1744':'#fff',q=`M${x-6} ${y}H${+x+6}M${x} ${y-6}V${+y+6}`;return `<g data-i=${i}><circle data-i=${i} cx=${x} cy=${y} r=14 fill="transparent" style="touch-action:none"/><path d="${q}" stroke="#000" stroke-width="3.2" fill="none" pointer-events="none"/><path d="${q}" stroke="${c}" stroke-width="1.3" fill="none" pointer-events="none"/><circle cx=${x} cy=${y} r=1.4 fill="${c}" pointer-events="none"/></g>`}).join('');
if(isRP()){const cx=sx(EW/2),cy=sy(EH/2);h+=`<path d="M${cx-8} ${cy}H${cx+8}M${cx} ${cy-8}V${cy+8}" stroke="#fff" stroke-opacity=".35" stroke-width="1" fill="none" pointer-events="none"/>`;
if(GD.x)h+=`<line x1="${cx}" y1="${sy(0)}" x2="${cx}" y2="${sy(EH)}" stroke="#ff2bd6" stroke-width="1.5" stroke-dasharray="6 4" pointer-events="none"/>`;
if(GD.y)h+=`<line x1="${sx(0)}" y1="${cy}" x2="${sx(EW)}" y2="${cy}" stroke="#ff2bd6" stroke-width="1.5" stroke-dasharray="6 4" pointer-events="none"/>`;
if(GD.sq&&B)h+=`<text x="${sx(B.x)+6}" y="${sy(B.y)+18}" fill="#ff2bd6" font-size="14" font-weight="bold" pointer-events="none">1:1 cuadrado</text>`}
sv2.innerHTML=h};
const draw=()=>{const c=cv.getContext('2d');c.clearRect(0,0,vw,vh);c.imageSmoothingQuality='high';c.drawImage(el,px,py,EW*s,EH*s)},lay=()=>{draw();ov()};
const fitV=()=>{vw=v.clientWidth;vh=v.clientHeight;cv.width=vw;cv.height=vh;sv2.setAttribute('width',vw);sv2.setAttribute('height',vh);s0=Math.min(vw/EW,vh/EH)*.92;s=s0;px=(vw-EW*s)/2;py=(vh-EH*s)/2;lay()};
const ui=()=>{$('#cm1').classList.toggle('on',mode=='r');$('#cm2').classList.toggle('on',mode=='p');$('#ki').classList.toggle('on',!inv);$('#ko').classList.toggle('on',inv);$('#cr1').hidden=mode!='r';$('#cr2').hidden=mode!='p';$('#cdl').textContent='Borrar puntos: '+(del?'SÍ (tocá un punto)':'no');$('#cpp').textContent='Esquinas: '+(PROP?'proporcionales':'libres');$('#cmg').textContent='Imán al centro y a los bordes: '+(MAG?'sí':'no');$('#cmg').classList.toggle('on',MAG);ov()};
const zoomAt=(cx,cy,f)=>{const q=v.getBoundingClientRect(),lx=cx-q.left,ly=cy-q.top,ix=(lx-px)/s,iy=(ly-py)/s;s=cl(s*f,s0*.4,s0*80);px=lx-ix*s;py=ly-iy*s;lay()};
const ro=new ResizeObserver(()=>fitV());ro.observe(v);
const done=()=>{root.remove();lg.remove();ro.disconnect();document.removeEventListener('keydown',kd)},kd=e=>{if(e.key=='Escape')done()};document.addEventListener('keydown',kd);
const close=()=>{if(pts.length<3)return msg('Necesitás al menos 3 puntos.');if(polyBad(pts,true))return msg('Al cerrar, el último borde cruzaría otro. Movelo antes.');closed=true;ui()};
const add=(p,e)=>{if(closed||pts.length<1&&false){}
if(!closed){p=[cl(p[0],0,EW),cl(p[1],0,EH)];const t=pts.concat([p]);if(polyBad(t,false))return msg('Ese borde cruzaría otro. Elegí otro lugar.');pts=t;ov();return}
let bi=0,bd=1e12;pts.forEach((a,i)=>{const c=pts[(i+1)%pts.length],dx=c[0]-a[0],dy=c[1]-a[1],l=dx*dx+dy*dy||1,t=cl(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l,0,1),qx=a[0]+t*dx-p[0],qy=a[1]+t*dy-p[1],dd=qx*qx+qy*qy;if(dd<bd){bd=dd;bi=i}});
if(Math.sqrt(bd)*s>28)return msg('Para agregar un punto a una forma cerrada, tocá sobre un borde.');
const t=pts.slice();t.splice(bi+1,0,[cl(p[0],0,EW),cl(p[1],0,EH)]);if(polyBad(t,true))return msg('Ese punto haría que los bordes se crucen.');pts=t;ov()};
const isRP=()=>mode=='r'||(closed&&pts.length==4&&new Set(pts.map(a=>Math.round(a[0]*100))).size==2&&new Set(pts.map(a=>Math.round(a[1]*100))).size==2);
const boxDrag=(dx,dy)=>{const b=act.b0,hd=act.hd,TH=10/s,sn=MAG&&isRP();let nx=b.x,ny=b.y,nw=b.w,nh=b.h;GD={};
if(hd=='m'){nx=cl(b.x+dx,0,EW-b.w);ny=cl(b.y+dy,0,EH-b.h);
if(sn){if(Math.abs(nx+nw/2-EW/2)<TH){nx=EW/2-nw/2;GD.x=1}else if(Math.abs(nx)<TH)nx=0;else if(Math.abs(nx+nw-EW)<TH)nx=EW-nw;
if(Math.abs(ny+nh/2-EH/2)<TH){ny=EH/2-nh/2;GD.y=1}else if(Math.abs(ny)<TH)ny=0;else if(Math.abs(ny+nh-EH)<TH)ny=EH-nh}}
else{if(hd.includes('w')){nx=b.x+dx;nw=b.w-dx}if(hd.includes('e'))nw=b.w+dx;if(hd.includes('n')){ny=b.y+dy;nh=b.h-dy}if(hd.includes('s'))nh=b.h+dy;
const keep=hd.length==2&&((mode=='p'&&PROP)||(mode=='r'&&R));if(R&&mode=='r'&&hd.length==1)return;
if(keep){const ra=(mode=='r'&&R)?R:b.w/b.h;if(Math.abs(nw/b.w-1)>=Math.abs(nh/b.h-1))nh=nw/ra;else nw=nh*ra;if(hd.includes('w'))nx=b.x+b.w-nw;if(hd.includes('n'))ny=b.y+b.h-nh}
else if(sn){if(hd.includes('e')&&!hd.includes('w')){const m=EW-nx;if(Math.abs(nx+nw-m)<TH){nw=m-nx;GD.x=1}}
if(hd.includes('w')&&!hd.includes('e')){const x1=nx+nw,m=EW-x1;if(Math.abs(nx-m)<TH){nx=m;nw=x1-nx;GD.x=1}}
if(hd.includes('s')&&!hd.includes('n')){const m=EH-ny;if(Math.abs(ny+nh-m)<TH){nh=m-ny;GD.y=1}}
if(hd.includes('n')&&!hd.includes('s')){const y1=ny+nh,m=EH-y1;if(Math.abs(ny-m)<TH){ny=m;nh=y1-ny;GD.y=1}}
if(hd.length==2&&Math.abs(nw-nh)<TH){nh=nw;if(hd.includes('n'))ny=b.y+b.h-nh;GD.sq=1}}
if(nw<8||nh<8||nx<-.5||ny<-.5||nx+nw>EW+.5||ny+nh>EH+.5)return}
if(mode=='r')r={x:nx,y:ny,w:nw,h:nh};else pts=act.p0.map(a=>[nx+(a[0]-b.x)/b.w*nw,ny+(a[1]-b.y)/b.h*nh]);ov()};
v.onwheel=e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*.0015))};
v.onpointerdown=e=>{if(e.target.closest('#crz2'))return;v.setPointerCapture(e.pointerId);pr.set(e.pointerId,{x:e.clientX,y:e.clientY});
if(pr.size>=2){const[a,b]=[...pr.values()],q=v.getBoundingClientRect(),cx=(a.x+b.x)/2-q.left,cy=(a.y+b.y)/2-q.top;act={t:'pz',d:Math.hypot(a.x-b.x,a.y-b.y)||1,s,ix:(cx-px)/s,iy:(cy-py)/s};lpH();return}
const g=e.target.closest('[data-i]'),hd=e.target.closest('[data-h]');act={x:e.clientX,y:e.clientY,mv:0,t:'pan',px,py};
if(g){const i=+g.dataset.i;if(del){const t=pts.filter((_,k)=>k!=i);if(pts.length<=(closed?3:0))msg('Una forma cerrada necesita al menos 3 puntos.');else if(polyBad(t,closed))msg('Si borrás ese punto, los bordes se cruzan.');else{pts=t;if(t.length<3)closed=false;ov()}act=null;return}act.t='pt';act.i=i;lp(e)}
else if(hd){act.t='h';act.hd=hd.dataset.h;act.b0=box();act.p0=pts.map(a=>a.slice())}};
v.onpointermove=e=>{if(!pr.has(e.pointerId))return;pr.set(e.pointerId,{x:e.clientX,y:e.clientY});if(!act)return;
if(act.t=='pz'){if(pr.size<2)return;const[a,b]=[...pr.values()],q=v.getBoundingClientRect(),cx=(a.x+b.x)/2-q.left,cy=(a.y+b.y)/2-q.top;s=cl(act.s*(Math.hypot(a.x-b.x,a.y-b.y)||1)/act.d,s0*.4,s0*80);px=cx-act.ix*s;py=cy-act.iy*s;lay();return}
const dx=e.clientX-act.x,dy=e.clientY-act.y;if(Math.hypot(dx,dy)>5)act.mv=1;
if(act.t=='pan'){if(act.mv){px=act.px+dx;py=act.py+dy;lay()}}
else if(act.t=='pt'){if(!act.mv)return;const p=toEl(e),t=pts.slice();t[act.i]=[cl(p[0],0,EW),cl(p[1],0,EH)];lp(e);if(polyBad(t,closed))return msg('Ese punto cruzaría otro borde.');pts=t;ov()}
else if(act.t=='h'&&act.mv)boxDrag(dx/s,dy/s)};
v.onpointerup=e=>{pr.delete(e.pointerId);lpH();if(GD.x||GD.y||GD.sq){GD={};ov()}if(!act)return;if(act.t=='pz'){if(pr.size<2)act=null;return}const a=act;act=null;
if(a.t=='pt'&&!a.mv&&a.i==0&&!closed&&pts.length>=3)return close();if(a.t=='pan'&&!a.mv&&mode=='p')add(toEl(e))};
v.onpointercancel=e=>{pr.delete(e.pointerId);lpH();act=null};
$('#crr').onchange=e=>{R=+e.target.value||null;if(R){const w=Math.min(EW,EH*R),h=w/R;r={x:(EW-w)/2,y:(EH-h)/2,w,h};ov()}};
root.addEventListener('click',e=>{const sh=e.target.closest('[data-sh]');if(sh){const n=sh.dataset.sh,sq=Math.min(EW,EH),full=n.startsWith('Elipse'),bw=full?EW:sq,bh=full?EH:sq,bx=(EW-bw)/2,by=(EH-bh)/2;pts=SH[n]().map(a=>[bx+a[0]*bw,by+a[1]*bh]);closed=true;mode='p';ui();return}
const k=e.target.closest('[data-k2]');if(!k)return;const c=k.dataset.k2,vc=[v.getBoundingClientRect()][0];
if(c=='cn')done();else if(c=='m1'){mode='r';ui()}else if(c=='m2'){mode='p';ui()}else if(c=='ki'){inv=false;ui()}else if(c=='ko'){inv=true;ui()}
else if(c=='zi')zoomAt(vc.left+vc.width/2,vc.top+vc.height/2,1.5);else if(c=='zo')zoomAt(vc.left+vc.width/2,vc.top+vc.height/2,1/1.5);else if(c=='zf')fitV();
else if(c=='cl')close();else if(c=='dl'){del=!del;ui()}else if(c=='cc'){pts=[];closed=false;ui()}else if(c=='pp'){PROP=!PROP;ui()}else if(c=='mg'){MAG=!MAG;ui()}
else if(c=='qt'){done();setCrop(o,0,0,EW,EH,()=>{o.clipPath=null;o.shp=null;o.inv=false})}
else if(c=='ap'){let P=pts;
if(mode=='r'){if(!inv){done();return setCrop(o,r.x,r.y,r.w,r.h,()=>{o.clipPath=null;o.shp=null;o.inv=false})}P=[[r.x,r.y],[r.x+r.w,r.y],[r.x+r.w,r.y+r.h],[r.x,r.y+r.h]]}
else if(!closed&&P.length>=3&&polyBad(P,true))return msg('El borde de cierre cruzaría otro. Movelo o cerrá la forma.');
if(P.length<3)return msg('Poné al menos 3 puntos.');if(polyBad(P,true))return msg('La forma tiene bordes que se cruzan.');
const xs=P.map(a=>a[0]),ys=P.map(a=>a[1]),x0=inv?0:Math.min(...xs),y0=inv?0:Math.min(...ys),x1=inv?EW:Math.max(...xs),y1=inv?EH:Math.max(...ys),iv=inv;done();
setCrop(o,x0,y0,x1-x0,y1-y0,()=>{const cw=o.width,ch=o.height;o.shp=P.map(a=>a.slice());o.inv=iv;o.clipPath=new fabric.Polygon(P.map(a=>({x:a[0]-x0-cw/2,y:a[1]-y0-ch/2})),{left:Math.min(...xs)-x0-cw/2,top:Math.min(...ys)-y0-ch/2,originX:'left',originY:'top',objectCaching:false,inverted:iv})})}});
fitV();ui()}

/* ---------- texto: relleno con imagen y efecto vidrio ---------- */
const ELS={};
function imgEl(i){if(IMG[i]&&typeof IMG[i]!='string')return IMG[i];if(ELS[i]&&ELS[i].complete)return ELS[i];if(!ELS[i]){const e=new Image();e.onload=()=>{C.getObjects().forEach(o=>{if(o.win&&o.win.i==i)refx(o)});C.requestRenderAll()};e.src=IMG[i];ELS[i]=e}return null}
function winfx(t){t.objectCaching=!t.bd;
if(t.win&&t.win.i&&IMG[t.win.i]&&t.fx!='outline'){const e=imgEl(t.win.i),src=C.getObjects().find(o=>o.iid==t.win.i);
if(e&&src){const w=t.win,sc=src.scaleX*w.s/100,tl=src.getPointByOrigin('left','top'),tt=t.getPointByOrigin('left','top'),q=t.scaleX||1;
t.set('fill',new fabric.Pattern({source:e,repeat:'no-repeat',patternTransform:[sc/q,0,0,sc/q,(tl.x-tt.x+w.x/100*src.getScaledWidth())/q,(tl.y-tt.y+w.y/100*src.getScaledHeight())/q]}))}}
if(t.bd)t.set({fill:'rgba(0,0,0,0)',shadow:null});if(t.rvid)t.set({fill:'rgba(0,0,0,0)'})}
function bdr(ctx){const os=C.getObjects().filter(o=>o.bd&&o.visible);if(!os.length||!ctx)return;const cw=ctx.canvas.width,chh=ctx.canvas.height,k=cw/C.width,vz=C.viewportTransform[0];
os.forEach(o=>{const b=o.getBoundingRect(false,true),pd=4,rx=Math.max(0,Math.floor((b.left-pd)*k)),ry=Math.max(0,Math.floor((b.top-pd)*k)),rw=Math.min(cw-rx,Math.ceil((b.width+2*pd)*k)),rh=Math.min(chh-ry,Math.ceil((b.height+2*pd)*k));if(rw<2||rh<2)return;
const mk=()=>{const c=document.createElement('canvas');c.width=rw;c.height=rh;return c},t=mk(),e=mk(),m=mk(),x=t.getContext('2d'),y=e.getContext('2d'),g=m.getContext('2d');
x.drawImage(ctx.canvas,rx,ry,rw,rh,0,0,rw,rh);const v=(o.bdv||50)/100,px=Math.max(1,v*PJ.w*.02*vz*k);
if(o.bd=='blur'){y.filter=`blur(${px}px)`;y.drawImage(t,0,0)}
else if(o.bd=='invert'){y.filter='invert(1)';y.drawImage(t,0,0)}
else if(o.bd=='gray'){y.filter='grayscale(1)';y.drawImage(t,0,0)}
else if(o.bd=='pixel'){const z2=Math.max(2,px*1.5),sw=Math.max(1,Math.round(rw/z2)),sh=Math.max(1,Math.round(rh/z2)),a=document.createElement('canvas');a.width=sw;a.height=sh;a.getContext('2d').drawImage(t,0,0,sw,sh);y.imageSmoothingEnabled=false;y.drawImage(a,0,0,sw,sh,0,0,rw,rh)}
else if(o.bd=='aberr'){const sh=px*.6,ch=(col,dx)=>{const c=mk(),q=c.getContext('2d');q.drawImage(t,dx,0);q.globalCompositeOperation='multiply';q.fillStyle=col;q.fillRect(0,0,rw,rh);return c};y.drawImage(ch('#f00',-sh),0,0);y.globalCompositeOperation='lighter';y.drawImage(ch('#0f0',0),0,0);y.drawImage(ch('#00f',sh),0,0)}
else if(o.bd=='zoom'){const sc=1+v*1.2;y.drawImage(t,(rw-rw*sc)/2,(rh-rh*sc)/2,rw*sc,rh*sc)}
g.setTransform(k,0,0,k,-rx,-ry);g.transform.apply(g,C.viewportTransform);const f=o.fill,sd=o.shadow;o.fill='#000';o.shadow=null;o.render(g);o.fill=f;o.shadow=sd;
y.filter='none';y.globalCompositeOperation='destination-in';y.drawImage(m,0,0);ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(e,rx,ry);ctx.restore()})}
function winSec(o){const W=o.win||{s:100,x:0,y:0},im=C.getObjects().filter(q=>q.type=='image');im.forEach(q=>{if(!q.iid){q.iid=uid();IMG[q.iid]=q.getSrc()}});
return sec('Relleno con imagen (ventana)',sl('Imagen dentro de las letras','wi',[['','Ninguna (desactivado)']].concat(im.map(q=>[q.iid,q.name||'Imagen'])),W.i||'','')+rg('Escala de la imagen','ws',20,400,1,W.s,100)+rg('Mover horizontal','wx',-100,100,1,W.x,0)+rg('Mover vertical','wy',-100,100,1,W.y,0))
+sec('Efecto sobre lo de atrás (vidrio)',sl('Efecto','bd',[['0','Ninguno'],['blur','Vidrio esmerilado'],['invert','Invertir colores'],['gray','Blanco y negro'],['pixel','Pixelar'],['aberr','Aberración cromática'],['zoom','Lupa']],o.bd||'0','0')+rg('Intensidad','bdv',5,100,1,o.bdv||50,50))}
Object.assign(HELP,{wi:'Las letras muestran esta foto, tal como está ubicada detrás. Ocultá la capa de la foto (ojo) para que solo se vea dentro de las letras.',ws:'Agranda o achica la imagen dentro de las letras.',wx:'Desplaza la imagen horizontalmente dentro de las letras.',wy:'Desplaza la imagen verticalmente dentro de las letras.',bd:'Las letras funcionan como un vidrio: lo que se ve a través de ellas cambia. Afecta a todo lo que está dibujado en esa zona.',bdv:'Qué tan fuerte es el efecto de vidrio.'});

/* ---------- tamaño del lienzo y guardado ---------- */
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveDraft()});addEventListener('pagehide',()=>{saveDraft()});
function rsM(){M(`<h3>Tamaño del lienzo</h3><small class=hp>Tamaño actual: ${PJ.w}×${PJ.h} px</small><label>Formato</label><select id=rf>${FM.map(f=>`<option value="${f[1]},${f[2]}">${f[0]} ${f[1]}×${f[2]}`).join('')}<option value=c selected>Personalizado</option></select><div class=r><input id=rw type=number value=${PJ.w}><input id=rh type=number value=${PJ.h}></div><label>Qué hacer con lo que ya hay</label><select id=rm><option value=s>Escalar y centrar (todo entra proporcionalmente)</option><option value=k>Mantener tamaños y centrar (puede sobrar o faltar espacio)</option><option value=x>Mantener posiciones exactas</option></select><button id=rok>Aplicar</button><small class=hp>Se puede deshacer.</small>`);
$('#rf').onchange=e=>{if(e.target.value!='c'){const q=e.target.value.split(',');$('#rw').value=q[0];$('#rh').value=q[1]}};
$('#rok').onclick=()=>{const k=x=>Math.max(100,Math.min(8000,Math.round(+x)||1000)),w=k($('#rw').value),h=k($('#rh').value),m=$('#rm').value,ow=PJ.w,oh=PJ.h,f=m=='s'?Math.min(w/ow,h/oh):1;
C.discardActiveObject();C.getObjects().forEach(o=>{const c=o.getCenterPoint();let nx=c.x,ny=c.y;if(m!='x'){nx=(c.x-ow/2)*f+w/2;ny=(c.y-oh/2)*f+h/2}if(f!=1){o.scaleX*=f;o.scaleY*=f}o.setPositionByOrigin(new fabric.Point(nx,ny),'center','center');o.setCoords()});
C.getObjects().forEach(o=>{if(o.type=='rect'&&o.pf&&o.thru){o.set({left:0,top:0,originX:'left',originY:'top',width:w,height:h,scaleX:1,scaleY:1,angle:0});o.setCoords()}});PJ.w=w;PJ.h=h;fit();snap();pp();syncPf()}}

/* ---------- desvanecido, fuentes guardadas ---------- */
const FD=o=>o.fd||(o.fd={on:0,c:null,o:0,a:90,l:100});
function fdBlock(o){const F=o.fd||{on:0,c:null,o:0,a:90,l:100},A=Math.round(((F.a%360)+360)%360),dirs=[['270','⬆ Arriba'],['90','⬇ Abajo'],['180','⬅ Izquierda'],['0','➡ Derecha']];
return sl('Desvanecer el color','fd',[['0','No'],['1','Sí, hacia otro color u opacidad']],F.on?'1':'0','0')+(F.on?col('Color final','fc',F.c||o.col||'#ffffff',o.col||'#ffffff')+rg('Opacidad del color final','fo',0,100,1,F.o,0)
+`<div class=ct><label>Se desvanece hacia</label><div class=r>${dirs.map(d=>`<button data-a=fdir data-v=${d[0]} class="${A==+d[0]?'on':''}">${d[1]}</button>`).join('')}</div></div>`+rg('Ángulo manual (grados)','fa',0,360,1,A,90)+rg('El desvanecido empieza en (%)','fs',0,95,1,F.s||0,0)+rg('El desvanecido termina en (%)','fl',10,100,1,F.l,100):'')}

function fdSec(o){const F=o.fd||{on:0,c:null,o:0,a:90,l:100};return sec('Desvanecer color',sl('Desvanecer el color','fd',[['0','No'],['1','Sí']],F.on?'1':'0','0')+col('Color final','fc',F.c||o.col||'#ffffff',o.col||'#ffffff')+rg('Opacidad del color final','fo',0,100,1,F.o,0)+rg('Dirección (grados)','fa',0,360,1,F.a,90)+rg('Largo del desvanecido (%)','fl',10,100,1,F.l,100))}
Object.assign(HELP,{so:'Centrado: el borde se reparte a ambos lados. Exterior: el borde queda solo por fuera y no achica la letra.',hc:'Color del halo que rodea las letras para que resalten.',hw:'Tamaño del halo. 0 = sin halo. No se usa si el efecto elegido ya tiene su propia sombra.',
fd:'El color del texto se va desvaneciendo hacia otro color u opacidad. Con BLOOD, sirve para cambiar sus colores y su dirección.',fc:'Color al que llega el desvanecido. Por defecto, el mismo del texto.',fo:'0 = termina transparente, 100 = termina sólido.',fa:'Para una dirección exacta usá los botones de arriba. Esta barra sirve para ángulos intermedios: 0 = derecha, 90 = abajo, 180 = izquierda, 270 = arriba.',fl:'Hasta qué punto del texto (de izquierda a derecha, o de arriba a abajo) llega el cambio. Después queda en el color final.',fs:'Hasta este punto el texto conserva su color sólido; recién ahí empieza a cambiar. La opacidad final solo afecta a la parte donde cambia.'});
const ab2b=a=>{let s='';const u=new Uint8Array(a);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)},b2ab=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer;
async function bk(){return JSON.stringify((await all()).filter(p=>p.w||p.folder||p.font).map(p=>p.font?{...p,data:undefined,b64:ab2b(p.data)}:p))}
async function fontsM(){const A=(await all()).filter(p=>p.font);M('<h3>Mis fuentes</h3><small class=hp>Las fuentes que importás quedan guardadas en este navegador y entran en el respaldo. Si borrás una, los textos que la usen se verán con otra.</small>'+(A.length?A.map(p=>`<div class=ly><span style="font-family:'${p.name}';font-size:20px">${esc(p.name)}<small>Abc 123 — vista previa</small></span><button data-keep=1 data-fu="${esc(p.name)}"><i>✓</i><em>Usar en el texto</em></button><button data-keep=1 data-fx2="${esc(p.name)}"><i>✕</i><em>Borrar</em></button></div>`).join(''):'<p>Todavía no importaste fuentes.</p>')+'<button>Cerrar</button>')}

/* ---------- panel deslizable, modo enfoque ---------- */
const MOB=()=>matchMedia('(max-width:800px)').matches;let SHS='peek';
function sheet(st){SHS=st;if(!MOB())return;const hs={peek:'38px',half:'calc(var(--h,100dvh)*.4)',full:'calc(var(--h,100dvh)*.74)'};$('#side').style.setProperty('--sheet',hs[st]);$('#tp').classList.toggle('on',st!='peek');setTimeout(()=>{if(C&&!$('#ed').hidden)fit()},230)}
function toggleFocus(){$('#ed').classList.toggle('focus');setTimeout(()=>{if(C)fit()},60)}
$('#fxb').onclick=toggleFocus;$('#mtop').onclick=$('#tools').onclick;
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('#ed').hidden&&$('#ed').classList.contains('focus')&&!$('#cre'))toggleFocus()});
(()=>{const h=$('#shh'),sd=$('#side');let y0=null,h0=0,mvd=0;
h.onpointerdown=e=>{h.setPointerCapture(e.pointerId);y0=e.clientY;h0=sd.offsetHeight;mvd=0;sd.style.transition='none'};
h.onpointermove=e=>{if(y0==null)return;const d=y0-e.clientY;if(Math.abs(d)>4)mvd=1;if(mvd)sd.style.setProperty('--sheet',Math.max(38,Math.min(innerHeight*.8,h0+d))+'px')};
h.onpointerup=()=>{if(y0==null)return;sd.style.transition='';const H=innerHeight,c=sd.offsetHeight;y0=null;sheet(!mvd?(SHS=='peek'?'half':'peek'):c<H*.2?'peek':c<H*.56?'half':'full')}})();
/* ---------- tema y personalización ---------- */
const lum=h=>{const q=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);return .2126*q[0]+.7152*q[1]+.0722*q[2]};
const hexA=(h,a)=>`rgba(${[1,3,5].map(i=>parseInt(h.substr(i,2),16)).join(',')},${a})`;
const TH0={ink1:'#2b45b5',ink2:'#f3d31a',paper:'#efe8d4',bg:'plain',grain:1,print:1,frame:'double',tf:'Anton'};
const PRE={'Riso azul y amarillo':{ink1:'#2b45b5',ink2:'#f3d31a',paper:'#efe8d4'},'Ácido oscuro':{ink1:'#d4ff00',ink2:'#8a93a6',paper:'#07070a'},'Y2K cromo':{ink1:'#ff2bd6',ink2:'#00e5ff',paper:'#0b0b18'},'Sangre':{ink1:'#e10600',ink2:'#ff9a1f',paper:'#120707'},'Papel rosa':{ink1:'#ff4f81',ink2:'#2a2a72',paper:'#f7e3e6'}};
let TH={...TH0},THIMG=null;try{TH={...TH0,...JSON.parse(localStorage.pl_theme||'{}')}}catch(e){}
const thSave=()=>{try{localStorage.pl_theme=JSON.stringify(TH)}catch(e){}};
const grainURL=l=>`url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${l?0:1} 0 0 0 0 ${l?0:1} 0 0 0 0 ${l?0:1} 0 0 0 .22 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`)}") 0 0/220px 220px`;
function splatURL(){let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;let c='';for(let i=0;i<45;i++){const x=rn()*600|0,y=rn()*600|0,q=1+rn()*rn()*9;c+=`<circle cx='${x}' cy='${y}' r='${q.toFixed(1)}' fill='${rn()>.5?TH.ink1:TH.ink2}' fill-opacity='.35'/>`}return `url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'>${c}</svg>`)}") 0 0/600px 600px`}
function applyTheme(){const d=document.documentElement.style,light=lum(TH.paper)>.5,acc=lum(TH.ink1)>=lum(TH.ink2)?TH.ink1:TH.ink2;
d.setProperty('--ink1',TH.ink1);d.setProperty('--ink2',TH.ink2);d.setProperty('--paper',TH.paper);d.setProperty('--tx',light?'#15151c':'#e6eaf4');d.setProperty('--ink1t',lum(TH.ink1)>.5?'#000':'#fff');
d.setProperty('--a',acc);d.setProperty('--act',lum(acc)>.5?'#000':'#fff');{const ot=acc==TH.ink1?TH.ink2:TH.ink1;d.setProperty('--b',lum(ot)>.35?ot:'#e6eaf4')}d.setProperty('--tf',"'"+TH.tf+"'");
const L=[];if(TH.grain)L.push(grainURL(light));if(TH.bg=='dots')L.push(`radial-gradient(${hexA(TH.ink1,.22)} 1.2px,transparent 1.6px) 0 0/9px 9px`);if(TH.bg=='splat')L.push(splatURL());if(TH.bg=='img'&&THIMG)L.push(`url("${THIMG}") center/cover fixed`);
const hm=$('#home');hm.style.background=L.concat([TH.paper]).join(',');hm.className='fr-'+TH.frame+(TH.print?' pr':'')}
all().then(a=>{const q=a.find(x=>x.tbg);if(q){THIMG=q.data;applyTheme()}});
function thM(){const O=(v,t,c)=>`<option value="${v}"${c==v?' selected':''}>${t}`;
M(`<h3>Personalizar</h3><label>Temas listos</label><div class=r id=thp>${Object.keys(PRE).map(n=>`<button data-keep=1 data-pre="${n}" style="background:${PRE[n].paper};color:${PRE[n].ink1};border:2px solid ${PRE[n].ink1}">${n}</button>`).join('')}</div>
<div class=r><div class=ct><label>Tinta A</label><input type=color id=t1 value="${TH.ink1}"></div><div class=ct><label>Tinta B</label><input type=color id=t2 value="${TH.ink2}"></div><div class=ct><label>Papel</label><input type=color id=t3 value="${TH.paper}"></div></div>
<label>Fondo</label><select id=tb>${O('plain','Liso',TH.bg)}${O('dots','Semitonos (puntos)',TH.bg)}${O('splat','Salpicaduras',TH.bg)}${O('img','Imagen propia',TH.bg)}</select><div class=r><button data-keep=1 id=tbi>Elegir imagen de fondo…</button></div>
<label style="display:flex;gap:8px;align-items:center"><input type=checkbox id=tg style="width:auto;min-height:0" ${TH.grain?'checked':''}> Grano de papel</label><label style="display:flex;gap:8px;align-items:center"><input type=checkbox id=tpr style="width:auto;min-height:0" ${TH.print?'checked':''}> Efecto de impresión en las miniaturas</label>
<label>Marco de las láminas</label><select id=tfr>${O('double','Doble línea',TH.frame)}${O('dash','Punteado',TH.frame)}${O('none','Sin marco',TH.frame)}</select>
<label>Fuente del título</label><select id=tt>${['Anton','Bebas Neue','Rubik Glitch','Monoton','Bungee','UnifrakturCook'].map(f=>O(f,f,TH.tf)).join('')}</select>
<small class=hp>Los colores de las tintas también se usan en el editor (botones activos, selección y títulos de sección).</small><button data-keep=1 id=trs>Restablecer</button><button>Cerrar</button>`);
const up=()=>{TH.ink1=$('#t1').value;TH.ink2=$('#t2').value;TH.paper=$('#t3').value;TH.bg=$('#tb').value;TH.grain=$('#tg').checked?1:0;TH.print=$('#tpr').checked?1:0;TH.frame=$('#tfr').value;TH.tf=$('#tt').value;thSave();applyTheme()};
['t1','t2','t3','tb','tg','tpr','tfr','tt'].forEach(i=>{$('#'+i).oninput=up});
$('#thp').onclick=e=>{const n=e.target.closest('[data-pre]');if(!n)return;Object.assign(TH,PRE[n.dataset.pre]);thSave();applyTheme();thM()};
$('#trs').onclick=()=>{TH={...TH0};thSave();applyTheme();thM()};$('#tbi').onclick=()=>$('#tbf').click()}
$('#bth').onclick=thM;
$('#tbf').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const im=new Image();im.onload=async()=>{const k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);
THIMG=c.toDataURL('image/jpeg',.8);await put({id:'theme:bg',tbg:1,data:THIMG});TH.bg='img';thSave();applyTheme();if(!$('#dl').hidden)thM()};im.src=URL.createObjectURL(f)};

/* ---------- borrador ---------- */
const ER={on:0,mode:'e',scope:'sel',pscope:'top',escope:'sel',size:60,hard:80,op:100,col:'#ff2bd6',lupa:matchMedia('(pointer:coarse)').matches,lock:true,last:null,set:new Set(),drag:null,cancel:0,warned:0};
function bgc(){const w=$('#wrap');if(w&&C)w.classList.toggle('tr',!C.backgroundColor)}
function toast(t,act,fn){let e=$('#toast');if(!e){e=document.createElement('div');e.id='toast';document.body.appendChild(e)}e.innerHTML='';const sp=document.createElement('span');sp.textContent=t;e.appendChild(sp);if(act){const b=document.createElement('button');b.textContent=act;b.onclick=()=>{e.style.display='none';fn()};e.appendChild(b)}e.style.display='flex';clearTimeout(toast.t);toast.t=setTimeout(()=>{e.style.display='none'},4500)}
const erOkImg=o=>o.type=='image'&&o.visible&&!o.lockMovementX;
function paintLayer(create){const os=C.getObjects();if(ER.scope=='top'){const l=os[os.length-1];if(l&&l.pl)return l;return create?mkPaint(os.length):null}
const a=C.getActiveObject()||ER.last;if(!a||!os.includes(a)){if(create)toast('Elegí primero una capa desde el panel de capas (botón “Editar”).');return null}if(a.pl)return a;const i=os.indexOf(a)+1,n=os[i];if(n&&n.pl)return n;return create?mkPaint(i):null}
function mkPaint(idx){const sc=Math.min(1,2048/Math.max(PJ.w,PJ.h)),el=document.createElement('canvas');el.width=Math.max(2,Math.round(PJ.w*sc));el.height=Math.max(2,Math.round(PJ.h*sc));
const im=new fabric.Image(el,{left:0,top:0,originX:'left',originY:'top',scaleX:PJ.w/el.width,scaleY:PJ.h/el.height,name:'Pintura',pl:1,thru:true,evented:false,_f:{},_s:{}});C.insertAt(im,idx);return im}
function ERT(create){const all=C.getObjects();if(ER.mode=='p'&&(ER.scope=='top'||ER.scope=='above')){const l=paintLayer(create);return l?[l]:[]}if(ER.scope=='all')return all.filter(erOkImg);if(ER.scope=='chk')return all.filter(o=>ER.set.has(o)&&erOkImg(o));const a=C.getActiveObject()||ER.last;return a&&a.type=='image'&&C.getObjects().includes(a)&&erOkImg(a)?[a]:[]}
function ERX(){const all=C.getObjects().filter(o=>o.type=='textbox'&&o.visible&&!o.lockMovementX);if(ER.scope=='all')return all;if(ER.scope=='chk')return all.filter(o=>ER.set.has(o));const a=C.getActiveObject()||ER.last;return a&&a.type=='textbox'&&C.getObjects().includes(a)?[a]:[]}
const snapCv=c=>{const n=document.createElement('canvas');n.width=c.width;n.height=c.height;n.getContext('2d').drawImage(c,0,0);return n};
function erPrep(o){if(o._ew&&o._originalElement===o._ew)return;if(o._ew)o.eo=null;const el=o._originalElement,w=el.naturalWidth||el.width,h=el.naturalHeight||el.height,wk=document.createElement('canvas');wk.width=w;wk.height=h;wk.getContext('2d').drawImage(el,0,0);
if(o.pl){}else if(!o.eo){o.eo=uid();o._eoC=snapCv(wk);IMG[o.eo]=o._eoC}else{const v=IMG[o.eo];if(typeof v=='string'){const im=new Image();im.onload=()=>{o._eoC=im};im.src=v}else o._eoC=v}
o._ew=wk;o.setElement(wk,{width:o.width,height:o.height})}
function erStamp(o,p,rad){const m=fabric.util.invertTransform(o.calcTransformMatrix()),q=fabric.util.transformPoint(p,m),x=q.x+o.width/2+o.cropX,y=q.y+o.height/2+o.cropY,sc=(Math.abs(o.scaleX)+Math.abs(o.scaleY))/2,r=Math.max(.5,rad/sc),c=o._ew.getContext('2d'),h=Math.min(.97,ER.hard/100),a=ER.op/100;
if(ER.mode=='e'){c.save();c.globalCompositeOperation='destination-out';const g=c.createRadialGradient(x,y,r*h,x,y,r);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
else if(ER.mode=='p'){const cc=cvRGB(ER.col);c.save();c.globalCompositeOperation=(ER.lock&&!o.pl)?'source-atop':'source-over';const g=c.createRadialGradient(x,y,r*h,x,y,r);g.addColorStop(0,`rgba(${cc.join(',')},${a})`);g.addColorStop(1,`rgba(${cc.join(',')},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
else if(o._eoC){const sz=Math.max(2,Math.ceil(r*2)),t=document.createElement('canvas');t.width=t.height=sz;const u=t.getContext('2d');u.drawImage(o._eoC,x-r,y-r,sz,sz,0,0,sz,sz);u.globalCompositeOperation='destination-in';const g=u.createRadialGradient(r,r,r*h,r,r,r);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');u.fillStyle=g;u.fillRect(0,0,sz,sz);c.drawImage(t,x-r,y-r)}
o.dirty=true}
function erSeg(a,b){const rad=ER.size/2,st=Math.max(1,rad*.3),d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.max(1,Math.ceil(d/st));for(let i=1;i<=n;i++){const p={x:a.x+(b.x-a.x)*i/n,y:a.y+(b.y-a.y)*i/n};ER.drag.t.forEach(o=>erStamp(o,p,rad))}C.requestRenderAll()}
function rast(list){list.forEach(o=>{const b=o.getBoundingRect(true,true),idx=C.getObjects().indexOf(o),m=Math.min(2,2048/Math.max(b.width,b.height));o.cloneAsImage(im=>{im.set({originX:'left',originY:'top',left:b.left,top:b.top,scaleX:b.width/im.width,scaleY:b.height/im.height,name:o.name||'Texto',globalCompositeOperation:o.globalCompositeOperation,opacity:o.opacity,_f:{},_s:{}});C.remove(o);C.insertAt(im,idx);C.setActiveObject(im);C.requestRenderAll();pp();L()},{multiplier:m,enableRetinaScaling:false})})}
function erWarn(p){ERX().forEach(o=>{if(!o._erw&&o.containsPoint(p,null,true)){o._erw=1;toast('Este texto no se borra con el pincel: es texto, no una imagen.','Convertir en imagen',()=>rast([o]))}})}
function erInit(){
C.on('mouse:down',e=>{if(!ER.on||ER.cancel)return;erWarn(e.absolutePointer);const t=ERT(true);if(!t.length){if(!ERX().length)toast('Elegí una capa de imagen (o cambiá a “capas marcadas” o “todas”).');return}t.forEach(erPrep);ER.drag={last:e.absolutePointer,moved:0,t}});
C.on('mouse:move',e=>{if(!ER.on)return;const c=$('#ercur'),sz=ER.size*z,pt=e.pointer;c.style.display='block';c.style.width=c.style.height=sz+'px';c.style.left=(pt.x-sz/2)+'px';c.style.top=(pt.y-sz/2)+'px';
if(!ER.drag||ER.cancel)return;const p=e.absolutePointer;erWarn(p);if(!ER.drag.moved){if(Math.hypot(p.x-ER.drag.last.x,p.y-ER.drag.last.y)*z<3)return;ER.drag.moved=1;ER.drag.t.forEach(o=>erStamp(o,ER.drag.last,ER.size/2))}erSeg(ER.drag.last,p);ER.drag.last=p;if(ER.lupa){const rc=$('#wrap').getBoundingClientRect();psLoupe({clientX:rc.left+pt.x,clientY:rc.top+pt.y})}});
C.on('mouse:up',e=>{psLoupeOff();const d=ER.drag;ER.drag=null;const was=ER.cancel;ER.cancel=0;if(!ER.on||!d||was)return;if(!d.moved){d.t.forEach(o=>erStamp(o,d.last,ER.size/2));C.requestRenderAll()}
d.t.forEach(o=>{o.iid=uid();IMG[o.iid]=snapCv(o._ew);if(o.filters&&o.filters.length)o.applyFilters();o.dirty=true});snap()})}
function erOn(m){if(m)ER.mode=m;ER.scope=ER.mode=='p'?ER.pscope:ER.escope;C.getObjects().forEach(o=>{o._erw=0});const a=C.getActiveObject();if(a)ER.last=a;ER.on=1;C.discardActiveObject();C.skipTargetFind=true;C.selection=false;C.defaultCursor='crosshair';erBtns();if(MOB())sheet('half');pp();L()}
function erBtns(){document.querySelectorAll('[data-t=pa]').forEach(b=>b.classList.toggle('on',!!ER.on&&ER.mode=='p'));document.querySelectorAll('[data-t=er]').forEach(b=>b.classList.toggle('on',!!ER.on&&ER.mode!='p'))}
function erMode(m){ER.mode=m;ER.scope=m=='p'?ER.pscope:ER.escope;erBtns();pp();L()}
function erOff(){ER.on=0;ER.drag=null;C.skipTargetFind=false;C.selection=true;C.defaultCursor='default';$('#ercur').style.display='none';psLoupeOff();erBtns();pp();L()}
function erPanel(){const t=ERT(),P=ER.mode=='p',opts=P?[['top','Encima de todo (capa de pintura nueva)'],['above','Encima de la capa seleccionada (capa de pintura nueva)'],['sel','Directo sobre la capa seleccionada'],['chk','Directo sobre las capas que marque'],['all','Directo sobre todas las capas visibles']]:[['sel','Solo la capa seleccionada'],['chk','Las capas que marque'],['all','Todas las capas visibles']],sc=ER.scope,direct=P&&['sel','chk','all'].includes(sc);
const verb=P?'pintar':'borrar';
return `<h3>Pincel</h3><div class=r><button data-a=erm data-v=p class="${ER.mode=='p'?'on':''}">Pintar</button><button data-a=erm data-v=e class="${ER.mode=='e'?'on':''}">Borrar</button><button data-a=erm data-v=r class="${ER.mode=='r'?'on':''}">Restaurar</button></div>`
+sl('Dónde '+verb,'ers',opts,sc,P?'top':'sel')+(P?col('Color','erc',ER.col,'#ff2bd6')+(direct?sl('Proteger la transparencia','erp',[['1','Sí: solo pinta donde la capa tiene imagen'],['0','No: pinta también en lo transparente']],ER.lock?'1':'0','1'):''):'')
+rg('Tamaño del pincel','ersz',2,600,1,ER.size,60)+rg('Dureza del borde','erh',0,100,1,ER.hard,80)+rg('Opacidad del pincel','ero',5,100,1,ER.op,100)+sl('Lupa (zoom) mientras '+(P?'pintás':'borrás'),'erl',[['1','Activada'],['0','Desactivada']],ER.lupa?'1':'0',ER.lupa?'1':'0')
+`<small class=hp>${sc=='top'?'Pinta sobre una capa transparente nueva que queda encima de todo. Se puede mover, ocultar o borrar como cualquier capa.':sc=='above'?(t[0]?'Pintando en: '+esc(t[0].name||'pintura')+'.':'Elegí una capa desde el panel de capas (botón “Editar”): se crea una capa de pintura justo encima de ella.'):sc=='sel'?(t[0]?(P?'Pintando':'Borrando')+' en: '+esc(t[0].name||'imagen')+'.':'Elegí una capa desde el panel de capas (botón “Editar”).'):sc=='chk'?'Marcá la casilla “afectar con el pincel” en las capas de la lista.':'Un trazo actúa en todas las capas de imagen visibles y desbloqueadas.'} Los textos no se pintan ni se borran por píxeles: usá “Convertir en imagen” en el texto. “Restaurar” devuelve lo que borraste. Dos dedos o la rueda para el zoom.</small><div class=r><button data-a=erx>Terminar y volver a editar</button></div>`}
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&ER.on&&!$('#cre'))erOff()});
Object.assign(HELP,{erc:'Color con el que se pinta.',erp:'Con “Sí”, el color solo se aplica donde la capa ya tiene imagen y no se sale de su contorno.',erl:'Muestra una lupa con zoom cerca del dedo o del mouse mientras trazás, para ver con precisión.',ers:'Elegí en qué capas actúa el pincel.',ersz:'Tamaño del pincel en píxeles del lienzo.',erh:'Qué tan suave es el borde del pincel. 100 = borde duro.',ero:'Cuánto borra cada pasada. Bajo = borra de a poco.'});

/* ---------- texto en curva ---------- */
const hex6=h=>{h=String(h||'#ffffff');return h.length==4?'#'+[1,2,3].map(i=>h[i]+h[i]).join(''):h};
const cvRGB=h=>{h=hex6(h);return[1,3,5].map(i=>parseInt(h.substr(i,2),16))};
(function(){const P=fabric.Textbox.prototype,mc=fabric.util.createCanvasElement().getContext('2d'),oi=P.initDimensions,oc=P._renderTextCommon;
P.initDimensions=function(){oi.call(this);if(this.cv&&this.cv.m)this._cvLayout()};
P._cvLayout=function(){const c=this.cv,fs=this.fontSize,txt=String(this.text).replace(/\n/g,' ');mc.font=`${this.fontStyle||'normal'} ${this.fontWeight||'normal'} ${fs}px "${this.fontFamily}"`;
const sp=(this.charSpacing||0)/1000*fs,ch=[...txt],ws=ch.map(x=>mc.measureText(x).width+sp),len=ws.reduce((a,b)=>a+b,0)||1,k=c.k||0;let fn,rsw=1;
if(c.m=='arc'&&Math.abs(k)>=1){const th=Math.min(100,Math.abs(k))/100*2*Math.PI,sg=k>0?1:-1,gp=Math.abs(k)>=99?fs*.6:0,R=(len+gp)/th+(sg<0?fs*.75:0);fn=u=>{const a=(sg>0?-Math.PI/2:Math.PI/2)+sg*u/R;return{x:R*Math.cos(a),y:R*Math.sin(a)+(sg>0?R:-R)}}}
else if(c.m=='wave'){const A=(c.a==null?60:c.a)/100*fs,Lw=Math.max(fs,len*(c.l||100)/100),hh=Math.max(1,fs/40),Xm=len*1.3,xs=[-Xm],ss=[0];let S=0,py=A*Math.sin(2*Math.PI*(-Xm)/Lw);for(let x=-Xm+hh;x<=Xm;x+=hh){const y=A*Math.sin(2*Math.PI*x/Lw);S+=Math.hypot(hh,y-py);py=y;xs.push(x);ss.push(S)}
const S0=ss[Math.max(0,xs.findIndex(x=>x>=0))];fn=u=>{const q=u+S0;let lo=0,hi=ss.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(ss[m]<=q)lo=m;else hi=m}const f=(q-ss[lo])/((ss[hi]-ss[lo])||1),x=xs[lo]+(xs[hi]-xs[lo])*f;return{x,y:A*Math.sin(2*Math.PI*x/Lw)}};rsw=Math.min(1,1/((A*Math.pow(2*Math.PI/Lw,2)*fs*1.6)||1e-9))}
else if(c.m=='spiral'){const gap=(c.g||1.2)*fs,r0=fs*.9,ds=fs*.25,pts=[],rot=(c.s||0)/100*2*Math.PI;let th=0,u=0;while(u<len+fs*2){const q=r0+gap*th/(2*Math.PI);pts.push([q*Math.cos(th-Math.PI/2+rot),q*Math.sin(th-Math.PI/2+rot)]);th+=ds/q;u+=ds}
fn=v=>{const t=Math.max(0,v)/ds,i=Math.min(pts.length-2,Math.floor(t)),f=Math.min(1,t-i),a=pts[i],b=pts[i+1];return{x:a[0]+(b[0]-a[0])*f,y:a[1]+(b[1]-a[1])*f}}}
else fn=u=>({x:u,y:0});
let u=c.m=='spiral'?0:(-len/2+(c.s||0)/100*len);this._cvP=ch.map((x,i)=>{const w=ws[i],m=u+w/2,p=fn(m),a=fn(m-1),b=fn(m+1);u+=w;return{ch:x,x:p.x,y:p.y,a:Math.atan2(b.y-a.y,b.x-a.x)*(c.m=='wave'?(c.r==null?1:c.r/100)*rsw:1),w}});
const pad=fs*.9;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;this._cvP.forEach(q=>{x0=Math.min(x0,q.x-pad);x1=Math.max(x1,q.x+pad);y0=Math.min(y0,q.y-pad);y1=Math.max(y1,q.y+pad)});
this._cvOx=-(x0+x1)/2;this._cvOy=-(y0+y1)/2;this.width=Math.ceil(x1-x0);this.height=Math.ceil(y1-y0)};
P._renderTextCommon=function(ctx,method){if(!(this.cv&&this.cv.m&&this._cvP))return oc.call(this,ctx,method);ctx.save();ctx.translate(this._cvOx,this._cvOy);
const F=this.fd&&this.fd.on?this.fd:null,of=this.fill;let pr=null,p0=0,p1=1;if(F){const A=F.a*Math.PI/180,ca=Math.cos(A),sa=Math.sin(A);pr=this._cvP.map(q=>q.x*ca+q.y*sa);p0=Math.min(...pr);p1=Math.max(...pr)}
this._cvP.forEach((q,i)=>{if(F){const f=p1>p0?(pr[i]-p0)/(p1-p0):0,st=Math.min(.99,(F.s||0)/100),en=Math.max(st+.01,Math.min(1,F.l/100)),m=Math.max(0,Math.min(1,(f-st)/(en-st))),h1=cvRGB(this.col||'#ffffff'),h2=cvRGB(F.c||this.col||'#ffffff');this.fill=`rgba(${h1.map((v,k)=>Math.round(v+(h2[k]-v)*m)).join(',')},${(1+(F.o/100-1)*m).toFixed(3)})`}
ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.a);this._renderChar(method,ctx,0,i,q.ch,-q.w/2,0);ctx.restore()});this.fill=of;ctx.restore()}})();
function cvBlock(o){const c=o.cv||{m:''};return sl('Texto en curva','cvm',[['0','Recto (sin curva)'],['arc','Arco / círculo'],['wave','Ola'],['spiral','Espiral']],c.m||'0','0')
+(c.m=='arc'?rg('Curvatura (100 = círculo completo, negativo = hacia abajo)','cvk',-100,100,1,c.k==null?60:c.k,60)+rg('Girar el texto sobre la curva (%)','cvs',-50,50,1,c.s||0,0):'')
+(c.m=='wave'?rg('Altura de la ola','cva',0,200,1,c.a==null?60:c.a,60)+rg('Largo de la ola (%)','cvl',25,300,1,c.l||100,100)+rg('Mover el texto (%)','cvs',-50,50,1,c.s||0,0)+rg('Inclinación de las letras (100 = siguen la ola, 0 = rectas)','cvr',0,100,1,c.r==null?100:c.r,100):'')
+(c.m=='spiral'?rg('Separación entre vueltas','cvg',.5,3,.05,c.g||1.2,1.2)+rg('Girar el texto (%)','cvs',-50,50,1,c.s||0,0):'')}
Object.assign(HELP,{cvr:'Cuánto giran las letras siguiendo la ola. 100 = siguen la curva; 0 = quedan rectas y solo suben y bajan. Si la ola es tan cerrada que las letras se pisarían, giran menos automáticamente.',cvm:'Hace que las letras sigan una curva. En texto curvo el desvanecido y los degradados se aplican letra por letra, y el texto se edita desde la caja “Contenido” del panel.',cvk:'Cuánto se curva. 100 = círculo completo. Valores negativos curvan hacia abajo o dejan las letras por dentro del círculo.',cvs:'Corre el texto a lo largo de la curva.',cva:'Qué tan alta es la ola.',cvl:'Qué tan larga es cada ola.',cvg:'Distancia entre una vuelta y la siguiente.'});
/* ---------- texto como ventana: revelar y perforar ---------- */
const LID=o=>o.lid||(o.lid=uid());
function mkClip(tx){return new fabric.Textbox(tx.text,{left:tx.left,top:tx.top,originX:tx.originX,originY:tx.originY,width:tx.width,scaleX:tx.scaleX,scaleY:tx.scaleY,angle:tx.angle,flipX:tx.flipX,flipY:tx.flipY,fontFamily:tx.fontFamily,fontSize:tx.fontSize,fontWeight:tx.fontWeight,fontStyle:tx.fontStyle,charSpacing:tx.charSpacing,lineHeight:tx.lineHeight,textAlign:tx.textAlign,fill:'#000',stroke:null,strokeWidth:0,absolutePositioned:true,inverted:true,objectCaching:false,cv:tx.cv?{...tx.cv}:null})}
function syncPf(){if(!C)return;const os=C.getObjects();os.forEach(t=>{if(!t.pf)return;const tx=os.find(q=>q.lid==t.pf);if(!tx){t.clipPath=null;t.pf=null;return}t.clipPath=mkClip(tx);t.dirty=true});C.requestRenderAll()}
function revealOn(t,c){if(t.rvid&&C.getObjects().find(q=>q.lid==t.rvid))return;const id=LID(t),cov=new fabric.Rect({left:0,top:0,width:PJ.w,height:PJ.h,fill:c||'#000000',name:'Cubierta de '+(t.name||'texto'),thru:true,evented:false,lid:uid(),pf:id,_f:{},_s:{}});t.rvid=cov.lid;C.insertAt(cov,C.getObjects().indexOf(t));syncPf();refx(t)}
function revealOff(t){const cov=t.rvid&&C.getObjects().find(q=>q.lid==t.rvid);if(cov)C.remove(cov);t.rvid=null;refx(t)}
function winSec2(o){const others=C.getObjects().filter(q=>q!==o&&!(o.rvid&&q.lid==o.rvid)),lk=o.lid?C.getObjects().filter(q=>q.pf==o.lid&&!(o.rvid&&q.lid==o.rvid)):[],cov=o.rvid&&C.getObjects().find(q=>q.lid==o.rvid);
return sec('Texto como ventana (ver lo de abajo)',`<small class=hp>“Revelar lo de abajo” pone una cubierta sobre todo lo que está detrás del texto y hace que las letras sean agujeros en ella: se ve lo de atrás solo dentro de las letras, sin tener que alinear nada. Podés usar el contorno para que resalten.</small><div class=r><button data-a=rev>${o.rvid?'Quitar “Revelar lo de abajo”':'Revelar lo de abajo'}</button></div>`
+(o.rvid&&cov?col('Color de la cubierta','rvc',cov.fill||'#000000','#000000'):'')+sl('Perforar otra capa con este texto','pfa',[['','Elegí una capa…']].concat(others.map(q=>[LID(q),q.name||q.type])),'','')
+lk.map(q=>`<div class=r><button data-a=pfx data-v="${q.lid}">Quitar perforación de «${esc(q.name||q.type)}»</button></div>`).join(''))}
Object.assign(HELP,{pfa:'La capa elegida queda con las letras de este texto como agujeros (se ve lo que hay debajo de esa capa). Sirve, por ejemplo, para una textura o un color que cubre todo.',rvc:'Color de la cubierta que tapa lo de atrás. También podés elegir otra capa en “Perforar otra capa”.',rf:'Color del relleno de esta capa.'});

/* ---------- perspectiva de 4 esquinas ---------- */
let PS=null;
function homog(S,D){const A=[],b=[];for(let i=0;i<4;i++){const[x,y]=S[i],[u,v]=D[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v)}
const n=8;for(let i=0;i<n;i++){let m=i;for(let j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[m][i]))m=j;[A[i],A[m]]=[A[m],A[i]];[b[i],b[m]]=[b[m],b[i]];const d=A[i][i]||1e-12;for(let j=i+1;j<n;j++){const f=A[j][i]/d;for(let k=i;k<n;k++)A[j][k]-=f*A[i][k];b[j]-=f*b[i]}}
const h=Array(8);for(let i=n-1;i>=0;i--){let t=b[i];for(let k=i+1;k<n;k++)t-=A[i][k]*h[k];h[i]=t/(A[i][i]||1e-12)}return[...h,1]}
const hap=(H,x,y)=>{const w=H[6]*x+H[7]*y+1;return[(H[0]*x+H[1]*y+H[2])/w,(H[3]*x+H[4]*y+H[5])/w]};
function tri(x,im,s0,s1,s2,d0,d1,d2){const cx=(d0[0]+d1[0]+d2[0])/3,cy=(d0[1]+d1[1]+d2[1])/3,ex=q=>{const dx=q[0]-cx,dy=q[1]-cy,l=Math.hypot(dx,dy)||1;return[q[0]+dx/l*.7,q[1]+dy/l*.7]},e0=ex(d0),e1=ex(d1),e2=ex(d2);
x.save();x.beginPath();x.moveTo(e0[0],e0[1]);x.lineTo(e1[0],e1[1]);x.lineTo(e2[0],e2[1]);x.closePath();x.clip();
const den=s0[0]*(s1[1]-s2[1])+s1[0]*(s2[1]-s0[1])+s2[0]*(s0[1]-s1[1]);if(Math.abs(den)<1e-9){x.restore();return}
const a=(d0[0]*(s1[1]-s2[1])+d1[0]*(s2[1]-s0[1])+d2[0]*(s0[1]-s1[1]))/den,c=(d0[0]*(s2[0]-s1[0])+d1[0]*(s0[0]-s2[0])+d2[0]*(s1[0]-s0[0]))/den,e=(d0[0]*(s1[0]*s2[1]-s2[0]*s1[1])+d1[0]*(s2[0]*s0[1]-s0[0]*s2[1])+d2[0]*(s0[0]*s1[1]-s1[0]*s0[1]))/den,
b=(d0[1]*(s1[1]-s2[1])+d1[1]*(s2[1]-s0[1])+d2[1]*(s0[1]-s1[1]))/den,d=(d0[1]*(s2[0]-s1[0])+d1[1]*(s0[0]-s2[0])+d2[1]*(s1[0]-s0[0]))/den,f=(d0[1]*(s1[0]*s2[1]-s2[0]*s1[1])+d1[1]*(s2[0]*s0[1]-s0[0]*s2[1])+d2[1]*(s0[0]*s1[1]-s1[0]*s0[1]))/den;
const sx=Math.max(0,Math.floor(Math.min(s0[0],s1[0],s2[0])-1)),sy=Math.max(0,Math.floor(Math.min(s0[1],s1[1],s2[1])-1)),sw=Math.min(im.width-sx,Math.ceil(Math.max(s0[0],s1[0],s2[0])-sx+2)),sh=Math.min(im.height-sy,Math.ceil(Math.max(s0[1],s1[1],s2[1])-sy+2));
x.transform(a,b,c,d,e,f);if(sw>0&&sh>0)x.drawImage(im,sx,sy,sw,sh,sx,sy,sw,sh);x.restore()}
function psBake(src,q,res,n){const xs=q.map(a=>a[0]),ys=q.map(a=>a[1]),x0=Math.min(...xs),y0=Math.min(...ys),bw=Math.max(...xs)-x0,bh=Math.max(...ys)-y0,k=Math.min(1,res/Math.max(bw,bh)),W=Math.max(2,Math.ceil(bw*k)),H2=Math.max(2,Math.ceil(bh*k)),c=document.createElement('canvas');c.width=W;c.height=H2;const x=c.getContext('2d');
const D=q.map(a=>[(a[0]-x0)*k,(a[1]-y0)*k]),w=src.width,h=src.height,Hm=homog([[0,0],[w,0],[w,h],[0,h]],D);
for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=[w*i/n,h*j/n],b=[w*(i+1)/n,h*j/n],cc=[w*(i+1)/n,h*(j+1)/n],d=[w*i/n,h*(j+1)/n],A=hap(Hm,...a),B=hap(Hm,...b),Cc=hap(Hm,...cc),Dd=hap(Hm,...d);tri(x,src,a,b,d,A,B,Dd);tri(x,src,b,cc,d,B,Cc,Dd)}
return{c,x0,y0,k,D:D.map(a=>a.slice()),W,H:H2}}
const convex=P=>{let sg=0;for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],c=P[(i+2)%4],cr=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(cr)<1e-6)return false;const t=cr>0?1:-1;if(sg&&t!=sg)return false;sg=t}return true};
async function psOn(o){if(!o||o.type!='image')return;if(ER.on)erOff();let src,q,q0=null;const el=o._originalElement,EW=el.naturalWidth||el.width,reuse=o.po&&!o.eo&&o.cropX==0&&o.cropY==0&&o.width==EW&&IMG[o.po];
if(reuse){const v=IMG[o.po];let im=v;if(typeof v=='string')im=await new Promise(rs=>{const i=new Image();i.onload=()=>rs(i);i.src=v});src=document.createElement('canvas');src.width=im.width;src.height=im.height;src.getContext('2d').drawImage(im,0,0);const M=o.calcTransformMatrix();const cv2=a=>a.map(p=>{const t=fabric.util.transformPoint({x:p[0]-o.width/2,y:p[1]-o.height/2},M);return[t.x,t.y]});q=cv2(o.pq);if(o.pr)q0=cv2(o.pr)}
else{if(o.eo)toast('Esta imagen tiene borrados: se mantienen, pero ya no se podrán restaurar.');src=document.createElement('canvas');src.width=o.width;src.height=o.height;const x=src.getContext('2d');if(o.flipX){x.translate(src.width,0);x.scale(-1,1)}if(o.flipY){x.translate(0,src.height);x.scale(1,-1)}x.drawImage(el,o.cropX,o.cropY,o.width,o.height,0,0,o.width,o.height);const c0=o.getCenterPoint(),M0=fabric.util.composeMatrix({angle:o.angle,translateX:c0.x,translateY:c0.y,scaleX:o.scaleX,scaleY:o.scaleY});q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(u=>{const t=fabric.util.transformPoint({x:u[0]*o.width/2,y:u[1]*o.height/2},M0);return[t.x,t.y]})}
const sm=document.createElement('canvas'),f=Math.min(1,700/Math.max(src.width,src.height));sm.width=Math.max(2,Math.round(src.width*f));sm.height=Math.max(2,Math.round(src.height*f));sm.getContext('2d').drawImage(src,0,0,sm.width,sm.height);
PS={o,src,sm,q,q0:(q0||q).map(a=>a.slice()),po:reuse?o.po:uid(),drag:null,raf:0,D:null,D0:null,mag:true};C.discardActiveObject();C.skipTargetFind=true;C.selection=false;if(MOB())sheet('half');pp();psDraw()}
function psApplyNow(final){const o=PS.o,r=psBake(final?PS.src:PS.sm,PS.q,final?2048:700,final?20:8);PS.D=r.D;PS.D0=PS.q0.map(a=>[(a[0]-r.x0)*r.k,(a[1]-r.y0)*r.k]);o.setElement(r.c,{width:r.W,height:r.H});o.set({cropX:0,cropY:0,scaleX:1/r.k,scaleY:1/r.k,angle:0,flipX:false,flipY:false,originX:'left',originY:'top',left:r.x0,top:r.y0});o.clipPath=null;o.shp=null;o.inv=false;if(final&&o.filters&&o.filters.length)o.applyFilters();o.dirty=true;o.setCoords();C.requestRenderAll()}
function psDraw(){let v=$('#psv');if(!PS){if(v)v.remove();return}const AC=getComputedStyle(document.documentElement).getPropertyValue('--a').trim()||'#d4ff00';
if(!v){v=document.createElementNS('http://www.w3.org/2000/svg','svg');v.id='psv';$('#wrap').appendChild(v);
v.onpointerdown=e=>{const g=e.target.closest('[data-pi]');if(!g||!PS)return;PS.drag=+g.dataset.pi;g.setPointerCapture(e.pointerId);e.preventDefault()};
v.onpointermove=e=>{if(!PS||PS.drag==null)return;const r=$('#wrap').getBoundingClientRect(),t=PS.q.map(a=>a.slice());let pt=[(e.clientX-r.left)/z,(e.clientY-r.top)/z],gx=null,gy=null;
if(PS.mag){const th=12/z,xs=[0,PJ.w/2,PJ.w],ys=[0,PJ.h/2,PJ.h];PS.q.forEach((a,j)=>{if(j!=PS.drag){xs.push(a[0]);ys.push(a[1])}});let bx=th,by=th;xs.forEach(x=>{if(Math.abs(pt[0]-x)<bx){bx=Math.abs(pt[0]-x);gx=x}});ys.forEach(y=>{if(Math.abs(pt[1]-y)<by){by=Math.abs(pt[1]-y);gy=y}});if(gx!=null)pt[0]=gx;if(gy!=null)pt[1]=gy}
t[PS.drag]=pt;if(!convex(t)){gd();return}PS.q=t;gd(gx,gy);psLoupe(e);psPos();if(!PS.raf)PS.raf=requestAnimationFrame(()=>{PS.raf=0;if(PS)psApplyNow(false)})};
v.onpointerup=()=>{gd();psLoupeOff();if(PS&&PS.drag!=null){PS.drag=null;psApplyNow(true)}}}
v.setAttribute('width',PJ.w*z);v.setAttribute('height',PJ.h*z);
v.innerHTML='<polygon fill="rgba(212,255,0,.08)" stroke="'+AC+'" stroke-width="1.5"/>'+[0,1,2,3].map(i=>`<g data-pi=${i} style="touch-action:none;cursor:move"><circle r=18 fill="transparent"/><path d="M-9 0H9M0 -9V9" stroke="#000" stroke-width="3.6"/><path d="M-9 0H9M0 -9V9" stroke="#fff" stroke-width="1.4"/><circle r=2 fill="${AC}"/></g>`).join('');psPos()}
function psPos(){const v=$('#psv');if(!v||!PS)return;v.querySelector('polygon').setAttribute('points',PS.q.map(a=>(a[0]*z)+','+(a[1]*z)).join(' '));v.querySelectorAll('[data-pi]').forEach(g=>{const a=PS.q[+g.dataset.pi];g.setAttribute('transform',`translate(${a[0]*z},${a[1]*z})`)})}
function psOff(ok){const P=PS;if(!P)return;PS=null;psDraw();psLoupeOff(true);gd();C.skipTargetFind=false;C.selection=true;
if(!ok){jump(hi);return}
PS=P;psApplyNow(true);PS=null;const o=P.o;o.po=P.po;IMG[o.po]=P.src;o.pq=P.D;o.pr=P.D0;o.iid=uid();IMG[o.iid]=snapCv(o._originalElement);o.eo=null;o._ew=null;snap();C.setActiveObject(o);pp();L()}
function psPanel(){return `<h3>Perspectiva</h3><small class=hp>Arrastrá las 4 esquinas para acomodar la imagen sobre la superficie que quieras, por ejemplo una pared vista en ángulo. Las esquinas no pueden cruzarse. Con el modo de fusión “Multiplicar” puede quedar como pintada en la pared. Rueda del mouse o pellizco para hacer zoom.</small><div class=r><button data-a=psok class=pri>Listo</button><button data-a=psrs>Volver al cuadro original</button><button data-a=psno>Cancelar</button></div><div class=r><button data-a=psmg class="${PS.mag?'on':''}">Imán: ${PS.mag?'activado':'desactivado'}</button></div><small class=hp>El imán pega las esquinas a los bordes y al centro del lienzo y las alinea con las otras esquinas (aparece una línea rosa). Podés apagarlo.</small><label>Enderezar</label><div class=r><button data-a=psal data-v=t>Lado superior</button><button data-a=psal data-v=b>Lado inferior</button><button data-a=psal data-v=l>Lado izquierdo</button><button data-a=psal data-v=r>Lado derecho</button></div>`}
function psLoupe(e){let l=$('#psl');if(!l){l=document.createElement('canvas');l.id='psl';l.width=l.height=96;l.style.cssText='position:fixed;z-index:40;border:2px solid #d4ff00;border-radius:50%;pointer-events:none;background:#000';document.body.appendChild(l)}
const q=$('#wrap').getBoundingClientRect(),k=C.lowerCanvasEl.width/C.width,x=(e.clientX-q.left)*k,y=(e.clientY-q.top)*k,c=l.getContext('2d');c.clearRect(0,0,96,96);c.imageSmoothingEnabled=false;c.drawImage(C.lowerCanvasEl,x-16*k,y-16*k,32*k,32*k,0,0,96,96);c.strokeStyle='#fff';c.beginPath();c.moveTo(48,38);c.lineTo(48,58);c.moveTo(38,48);c.lineTo(58,48);c.stroke();
l.style.display='block';l.style.left=Math.max(4,Math.min(innerWidth-100,e.clientX-48))+'px';l.style.top=(e.clientY<170?e.clientY+50:e.clientY-140)+'px'}
function psLoupeOff(rm){const l=$('#psl');if(l){if(rm)l.remove();else l.style.display='none'}}
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&PS)psOff(0)});

/* ---------- paneles: secciones recordadas y pestañas en celular ---------- */
$('#pp').addEventListener('toggle',e=>{const d=e.target;if(d.tagName!='DETAILS')return;d.open?OPEN.add(d.dataset.t):OPEN.delete(d.dataset.t)},true);
function stabs(){document.querySelectorAll('#stabs button').forEach(b=>b.classList.toggle('on',b.dataset.st==$('#side').dataset.tab))}
$('#stabs').onclick=e=>{const b=e.target.closest('[data-st]');if(!b)return;$('#side').dataset.tab=b.dataset.st;stabs();if(SHS=='peek')sheet('half')};
function zoomAtMain(cx,cy,f){const m=$('#main'),w=$('#wrap').getBoundingClientRect(),dx=(cx-w.left)/z,dy=(cy-w.top)/z;zoom(z*f);const w2=$('#wrap').getBoundingClientRect();m.scrollLeft+=(w2.left+dx*z)-cx;m.scrollTop+=(w2.top+dy*z)-cy}
$('#main').addEventListener('wheel',e=>{if(!C||$('#ed').hidden)return;e.preventDefault();zoomAtMain(e.clientX,e.clientY,Math.exp(-e.deltaY*.0015))},{passive:false});

/* ---------- recorte automático con IA (tanda D) ---------- */
let AIM='isnet_fp16',AIF=null,AIBUSY=0;
async function aiLib(){if(AIF)return AIF;const us=['https://esm.sh/@imgly/background-removal@1.7.0?deps=onnxruntime-web@1.21.0-dev.20250206-d981b153d3','https://esm.sh/@imgly/background-removal@1.7.0','https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm'];let err;
for(const u of us){try{const m=await import(u),f=m.default||m.removeBackground||m.imglyRemoveBackground;if(typeof f=='function'){AIF=f;return f}}catch(e){err=e;console.warn('IA: no cargó',u,e)}}throw err||new Error('no se pudo cargar la librería')}
async function aiCut(o,opt){if(AIBUSY)return toast('La IA ya está trabajando…');AIBUSY=1;const say=t=>{const e=$('#aist');if(e)e.textContent=t};
try{say('Cargando la librería de IA…');const rb=await aiLib(),el=o._originalElement,w=el.naturalWidth||el.width,h=el.naturalHeight||el.height,inC=document.createElement('canvas');inC.width=w;inC.height=h;inC.getContext('2d').drawImage(el,0,0);
const blob=await new Promise(rs=>inC.toBlob(rs,'image/png'));say('Preparando…');
const res=await rb(blob,{model:AIM,output:{format:'image/png'},progress:(k,c,t)=>say(String(k).startsWith('compute')?'Procesando la imagen… puede tardar unos segundos':'Descargando el modelo… '+(t?Math.round(c/t*100):0)+'%')});
const im=await new Promise((rs,rj)=>{const i=new Image();i.onload=()=>rs(i);i.onerror=rj;i.src=URL.createObjectURL(res)});let rc=document.createElement('canvas');rc.width=im.width;rc.height=im.height;rc.getContext('2d').drawImage(im,0,0);URL.revokeObjectURL(im.src);
if(opt&&opt.invert&&rc.width==w&&rc.height==h){const od=inC.getContext('2d').getImageData(0,0,w,h),rd=rc.getContext('2d').getImageData(0,0,w,h);for(let i=3;i<od.data.length;i+=4)od.data[i]=Math.round(od.data[i]*(255-rd.data[i])/255);const nc=document.createElement('canvas');nc.width=w;nc.height=h;nc.getContext('2d').putImageData(od,0,0);rc=nc}
aiSet(o,inC,rc);toast(opt&&opt.invert?'Listo. Quité la figura principal y quedó el fondo. Podés retocar con el Pincel (Borrar / Restaurar).':'Listo. Retocá con el Pincel: “Borrar” saca restos del fondo y “Restaurar” devuelve partes de la figura.')}
catch(e){console.error(e);toast('No se pudo usar la IA: '+((e&&e.message)||e)+'. Hace falta internet la primera vez.')}
finally{AIBUSY=0}}
Object.assign(HELP,{aim:'La rápida descarga menos datos pero puede dejar algún defecto en los bordes. La de mejor calidad pesa el doble.'});

/* ---------- filtros de imagen ---------- */
function filtSec(o){const f=o._f||{},T=(k,l,h)=>`<button data-a=ftg data-v=${k} class="${f[k]?'on':''}" title="${h}">${l}</button>`;
return '<small class=hp>Tocá un filtro para activarlo o desactivarlo. Se pueden combinar entre sí y con los ajustes de color. Todo se puede deshacer.</small><div class=r>'
+[T('inv','Invertir colores','Invierte todos los colores, como un negativo'),T('sep','Sepia','Tono marrón antiguo'),T('vin','Vintage','Colores desteñidos de foto vieja'),T('pol','Polaroid','Aspecto de foto instantánea'),T('kod','Kodachrome','Colores intensos de película clásica'),T('tec','Technicolor','Colores saturados de cine antiguo'),T('bro','Brownie','Tono cálido apagado'),T('bwk','Blanco y negro','Blanco y negro con contraste'),T('emb','Relieve','Efecto de bajorrelieve'),T('edg','Contornos','Deja solo los bordes de la imagen')].join('')+'</div>'
+rg('Matiz (girar los colores)','hue',-180,180,1,f.hue||0,0)+rg('Gamma (luces y sombras)','gam',20,220,1,f.gam||100,100)+rg('Vibrancia','vib',-100,100,1,f.vib||0,0)+rg('Pixelar','pix',0,80,1,f.pix||0,0)+rg('Ruido (grano)','noi',0,600,1,f.noi||0,0)+rg('Nitidez','shp',0,100,1,f.shp||0,0)+rg('Blanco y negro duro (umbral)','thr',0,255,1,f.thr||0,0)
+sl('Duotono (dos colores)','duo',[['0','No'],['1','Sí']],f.duo?'1':'0','0')+(f.duo?col('Color de las sombras','duc1',f.duc1||'#240046','#240046')+col('Color de las luces','duc2',f.duc2||'#ff9e00','#ff9e00'):'')
+col('Tinte (color encima)','tinc',f.tinc||'#ff2bd6','#ff2bd6')+rg('Intensidad del tinte','tia',0,100,1,f.tia||0,0)}
Object.assign(HELP,{hue:'Gira todos los colores por la rueda de color.',gam:'Menos de 100 aclara las sombras; más de 100 las oscurece.',vib:'Intensifica los colores apagados sin pasarse en los ya intensos.',pix:'Tamaño de los cuadrados. 0 = sin pixelar.',noi:'Agrega grano. 0 = sin ruido.',shp:'Realza los detalles finos.',thr:'Convierte la imagen en blanco y negro puros. El valor es el punto de corte. 0 = apagado.',duo:'Pinta la imagen con solo dos colores: uno para las sombras y otro para las luces.',duc1:'Color de las zonas oscuras.',duc2:'Color de las zonas claras.',tinc:'Color que se mezcla sobre toda la imagen.',tia:'Cuánto se mezcla el tinte. 0 = sin tinte.',ais:'Más alto = más estricto: la IA agarra menos. Más bajo = agarra más zona.'});

/* ---------- IA: quitar o dejar lo que escribas ---------- */
let AITX='',AIS=35,AIT=null,AIC=null;
const ES2EN={persona:'person',personas:'people',gente:'people',hombre:'man',mujer:'woman',chico:'boy',chica:'girl',nino:'child',nina:'girl',bebe:'baby',cara:'face',rostro:'face',pelo:'hair',cabello:'hair',cuerpo:'body',mano:'hand',manos:'hands',brazo:'arm',ojos:'eyes',boca:'mouth',cielo:'sky',nube:'cloud',nubes:'clouds',sol:'sun',luna:'moon',estrellas:'stars',pared:'wall',piso:'floor',suelo:'floor',techo:'ceiling',ventana:'window',puerta:'door',mesa:'table',silla:'chair',sillon:'sofa',sofa:'sofa',cama:'bed',lampara:'lamp',cuadro:'painting',espejo:'mirror',arbol:'tree',arboles:'trees',planta:'plant',plantas:'plants',flor:'flower',flores:'flowers',pasto:'grass',cesped:'grass',hojas:'leaves',montana:'mountain',montanas:'mountains',rio:'river',agua:'water',mar:'sea',playa:'beach',arena:'sand',nieve:'snow',fuego:'fire',humo:'smoke',calle:'road',camino:'road',vereda:'sidewalk',puente:'bridge',casa:'house',edificio:'building',edificios:'buildings',ciudad:'city',auto:'car',coche:'car',autos:'cars',moto:'motorcycle',bicicleta:'bicycle',bici:'bicycle',camion:'truck',colectivo:'bus',avion:'airplane',barco:'boat',tren:'train',perro:'dog',gato:'cat',pajaro:'bird',caballo:'horse',vaca:'cow',pez:'fish',animal:'animal',animales:'animals',comida:'food',pizza:'pizza',torta:'cake',fruta:'fruit',manzana:'apple',botella:'bottle',vaso:'glass',taza:'cup',plato:'plate',libro:'book',telefono:'phone',celular:'phone',computadora:'laptop',pantalla:'screen',guitarra:'guitar',microfono:'microphone',sombrero:'hat',gorra:'cap',lentes:'glasses',anteojos:'glasses',remera:'t-shirt',camisa:'shirt',campera:'jacket',abrigo:'coat',pantalon:'pants',zapatillas:'sneakers',zapatos:'shoes',mochila:'backpack',bolso:'bag',reloj:'watch',collar:'necklace',cadena:'chain',texto:'text',letras:'text',logo:'logo',sombra:'shadow',luz:'light',luces:'lights',humano:'person',gafas:'glasses',mascota:'pet'};
const FG=['primer plano','figura','sujeto','protagonista','objeto principal','persona principal'];
function aiParse(txt){let t=String(txt||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[¿?¡!.;:]/g,' ').replace(/\s+/g,' ').trim(),mode='rm',m;
if(m=t.match(/^(?:eliminar|elimina|eliminame|borrar|borra|borrame|quitar|quita|quitame|sacar|saca|sacame|remover|remueve)\s+(.*)$/))t=m[1];
else if(m=t.match(/^(?:dejar|deja|dejame|conservar|conserva|mantener|mantene|quedarme con|quedate con|solo|solamente)\s+(.*)$/)){mode='keep';t=m[1]}
t=t.replace(/^(?:solo|solamente)\s+/,'');
const arts=/^(?:todo el|toda la|todos los|todas las|el|la|los|las|un|una|unos|unas|del|de la)\s+/;
const targets=t.split(/\s*(?:,|\by\b|\be\b)\s*/).map(x=>{x=x.trim();while(arts.test(x))x=x.replace(arts,'');return x}).filter(Boolean).map(es=>({es,en:ES2EN[es]||es.split(' ').map(w=>ES2EN[w]||w).join(' ')}));
const bg=targets.length==1&&/^(?:fondo|background|el fondo)$/.test(targets[0].es),fg=targets.length==1&&FG.includes(targets[0].es);
return{mode,targets,bg,fg}}
async function aiTLib(say){if(AIT)return AIT;const us=['https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2','https://esm.sh/@xenova/transformers@2.17.2'];let err,m;
for(const u of us){try{m=await import(u);break}catch(e){err=e;console.warn('IA texto: no cargó',u,e)}}if(!m)throw err||new Error('no se pudo cargar la librería');
const{AutoTokenizer,AutoProcessor,CLIPSegForImageSegmentation,RawImage,env}=m;if(env)env.allowLocalModels=false;const name='Xenova/clipseg-rd64-refined',pc=p=>{if(p&&p.status=='progress')say('Descargando el modelo… '+Math.round(p.progress||0)+'%')};
say('Descargando el modelo…');const tokenizer=await AutoTokenizer.from_pretrained(name),processor=await AutoProcessor.from_pretrained(name),model=await CLIPSegForImageSegmentation.from_pretrained(name,{progress_callback:pc});
AIT={tokenizer,processor,model,RawImage};return AIT}
function aiSet(o,inC,rc){const w=inC.width,h=inC.height;o.bgo=o.bgo||o.getSrc();if(!o.eo){o.eo=uid();IMG[o.eo]=snapCv(inC)}o._ew=null;o._eoC=null;
const same=rc.width==w&&rc.height==h;o.setElement(rc,same?{width:o.width,height:o.height}:{width:rc.width,height:rc.height});if(!same){o.scaleX*=w/rc.width;o.scaleY*=h/rc.height}
o.iid=uid();IMG[o.iid]=snapCv(rc);o.dirty=true;if(o.filters&&o.filters.length)o.applyFilters();C.requestRenderAll();snap();pp()}
async function aiText(o){if(AIBUSY)return toast('La IA ya está trabajando…');const q=aiParse(AITX),say=t=>{const e=$('#aist');if(e)e.textContent=t};
if(!q.targets.length)return toast('Escribí qué querés quitar o dejar. Por ejemplo: eliminar fondo, eliminar persona, quitar el cielo, dejar solo el perro.');
if(q.bg||q.fg){const rm=q.mode=='rm';return aiCut(o,{invert:q.bg?!rm:rm})}
AIBUSY=1;try{say('Interpreté: '+(q.mode=='rm'?'quitar ':'dejar solo ')+q.targets.map(t=>t.es+(t.es!=t.en?' → “'+t.en+'”':'')).join(' y '));
const key=q.targets.map(t=>t.en).join('|');let inC,mask,S;
if(AIC&&AIC.obj===o&&AIC.key==key&&AIC.iid==o.iid){inC=AIC.inC;mask=AIC.mask;S=AIC.S}
else{const L=await aiTLib(say),el=o._originalElement,w=el.naturalWidth||el.width,h=el.naturalHeight||el.height;inC=document.createElement('canvas');inC.width=w;inC.height=h;inC.getContext('2d').drawImage(el,0,0);
const blob=await new Promise(rs=>inC.toBlob(rs,'image/png')),url=URL.createObjectURL(blob),image=await L.RawImage.read(url);URL.revokeObjectURL(url);
say('Analizando la imagen… puede tardar unos segundos');const ti=L.tokenizer(q.targets.map(t=>t.en),{padding:true,truncation:true}),ii=await L.processor(image),{logits}=await L.model({...ti,...ii});
const dm=logits.dims,SS=dm[dm.length-1],n=dm.length>=3?dm[0]:1;S=SS;mask=new Float32Array(S*S);for(let k=0;k<n;k++)for(let i=0;i<S*S;i++){const v=1/(1+Math.exp(-logits.data[k*S*S+i]));if(v>mask[i])mask[i]=v}}
const w=inC.width,h=inC.height,mc=document.createElement('canvas');mc.width=mc.height=S;const mx=mc.getContext('2d'),md=mx.createImageData(S,S);for(let i=0;i<S*S;i++){md.data[i*4]=md.data[i*4+1]=md.data[i*4+2]=255;md.data[i*4+3]=Math.round(mask[i]*255)}mx.putImageData(md,0,0);
const up=document.createElement('canvas');up.width=w;up.height=h;const ux=up.getContext('2d');ux.imageSmoothingQuality='high';ux.drawImage(mc,0,0,w,h);const ud=ux.getImageData(0,0,w,h).data,rc=document.createElement('canvas');rc.width=w;rc.height=h;const rx=rc.getContext('2d');rx.drawImage(inC,0,0);const rd=rx.getImageData(0,0,w,h),t=AIS/100,e0=t-.08,e1=t+.08;
for(let i=0;i<w*h;i++){const p=ud[i*4+3]/255;let m=(p-e0)/(e1-e0);m=m<0?0:m>1?1:m;m=m*m*(3-2*m);rd.data[i*4+3]=Math.round(rd.data[i*4+3]*(q.mode=='rm'?1-m:m))}
rx.putImageData(rd,0,0);aiSet(o,inC,rc);AIC={obj:o,key,iid:o.iid,inC:snapCv(inC),mask,S};
say('Listo. Si quedó de más o de menos, cambiá la sensibilidad y tocá Aplicar otra vez, o retocá con el Pincel.');toast('Listo: '+(q.mode=='rm'?'quité ':'dejé solo ')+q.targets.map(t=>t.es).join(' y ')+'. Podés retocar con el Pincel (Borrar / Restaurar).')}
catch(e){console.error(e);toast('No se pudo usar la IA: '+((e&&e.message)||e)+'. Hace falta internet la primera vez.')}finally{AIBUSY=0}}
$('#side').addEventListener('input',e=>{if(e.target.id=='aitx')AITX=e.target.value});
$('#side').addEventListener('keydown',e=>{if(e.target.id=='aitx'&&e.key=='Enter'){e.preventDefault();const o=C.getActiveObject();if(o)aiText(o)}});

const sv=()=>document.documentElement.style.setProperty('--h',innerHeight+'px');sv();addEventListener('resize',sv);
let dp;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e});
if(matchMedia('(display-mode: standalone)').matches)$('#bd').hidden=1;
$('#bd').onclick=async()=>{if(dp){dp.prompt();await dp.userChoice;dp=null}else M(`<h3>Instalar RichArt</h3><p>Tu navegador no mostró el aviso automático. Instalala a mano:</p><p><b>Brave / Chrome (Android):</b> menú ⋮ → “Instalar aplicación” o “Agregar a pantalla principal”.</p><p><b>PC:</b> ícono de instalar en la barra de direcciones, o menú ⋮ → “Instalar RichArt”.</p><p><b>iPhone (Safari):</b> Compartir → “Añadir a pantalla de inicio”.</p><button onclick="$('#dl').hidden=1">Entendido</button>`)};
if('serviceWorker' in navigator){const had=navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js').catch(()=>0);navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)saveDraft().finally(()=>location.reload())})}
applyTheme();home();
