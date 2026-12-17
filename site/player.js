'use strict';
const names={
 wheat:'Золотое поле',wind:'На ветру',forest:'Лесная тропа',meadow:'Разнотравье',
 horse:'Левада',lake:'Зеркало озера',river:'По течению',pit:'Каменная чаша',
 shelf:'Над уступом',spire:'На острие',ravine:'Ущелье',cave:'Сквозь скалу'
};
const query=new URLSearchParams(location.search);
const stamp=t=>String(floor(t/60)).padStart(2,'0')+':'+String(floor(t)%60).padStart(2,'0');
const screenSize=()=>Math.min(window.innerWidth*9/16,window.innerHeight);
let current=clamp(Number(query.get('t'))||0,0,dur-.04),held=false;
let paused=query.has('pause')||matchMedia('(prefers-reduced-motion: reduce)').matches;
let last=0,idle=0,dirty=true,drag=null,mode='auto',status,raf;
const modes={'auto':0,hd:720,fhd:1080,qhd:1440,ultra:2160};
const narrow=matchMedia('(pointer:coarse)').matches||innerWidth<720;
function resize(option){
 let height=modes[option]|| (narrow?540:screenSize()*devicePixelRatio>=925?1080:720);
 let width=height/9*16;
 const context=gl.getContext();
 if(width>Math.min(gl.capabilities.maxTextureSize,context.getParameter(context.MAX_RENDERBUFFER_SIZE))){
   notice('Недостаточный размер буфера. Включено HD.');option='hd';height=720;width=1280;
 }
 mode=option;$('quality').value=option;quality=height;
 gl.setPixelRatio(1); gl.setSize(width,height,false);
 if(context.drawingBufferWidth!==width||context.drawingBufferHeight!==height){
   if(height>720){notice('Устройство не выделило буфер. Включено HD.');return resize('hd')}
   throw new Error('Недоступен буфер WebGL');
 }
 cam.aspect=width/height;cam.updateProjectionMatrix();target.setSize(width,height);
 post.uniforms.pixels.value.set(width,height);
 pool.setSize(width/2,height/2);
 $('resolution').textContent=width+' × '+height;
 $('ultra').setAttribute('aria-pressed',String(height===2160));
 dirty=true;
}
function notice(msg){
 $('notice').textContent=msg;clearTimeout(notice.id);notice.id=setTimeout(()=>$('notice').textContent='',3500);
}
function ui(){
 document.body.classList.remove('idle');
 clearTimeout(idle);
 idle=setTimeout(()=>{
   if(!paused&&!held&&!drag&&document.activeElement?.tagName!=='SELECT')document.body.classList.add('idle');
 },3100);
}
function setPaused(value){
 paused=value;last=0;ui();
 $('play').setAttribute('aria-label',paused?'Воспроизвести':'Пауза');
 $('play').classList.toggle('paused',paused);
}
function jump(t){
 current=clamp(t,0,dur-.04);last=0;dirty=true;ui();
}
function resetCamera(){
 offset=[0,0,1];dirty=true;
}
function run(ms){
 if(!paused&&!held){
   if(last)current=(current+Math.max(0,ms-last)*.001)%dur;
   last=ms;dirty=true;
 }
 if(dirty){status=draw(current);dirty=false;}
 raf=requestAnimationFrame(run);
}
function info(){
 let g=gl.getContext();
 return {mode,time:current,paused,shots:tracks.length,scene:status?.name,s:status?.s,
   canvas:[g.drawingBufferWidth,g.drawingBufferHeight],sceneTarget:[target.width,target.height],
   reflection:[pool.width,pool.height],gain:baseU.exposure.value,shaft:post.uniforms.portalStrength.value};
}
async function fullscreen(){
 try{
 if(document.fullscreenElement)await document.exitFullscreen();
 else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
 else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen();
 else notice('Разверни устройство горизонтально');
 }catch{notice('Этот браузер не разрешает полный экран')}
 ui();
}
function controls(){
 timeline.max=dur-.04;
 timeline.addEventListener('pointerdown',()=>{held=true});
 window.addEventListener('pointerup',()=>{held=false;last=0});
 window.addEventListener('pointercancel',()=>{held=false;drag=null;last=0});
 timeline.addEventListener('input',()=>jump(+timeline.value));
 $('play').onclick=()=>setPaused(!paused);
 $('zero').onclick=()=>{resetCamera();jump(0);setPaused(false)};
 $('tunnel').onclick=()=>{jump(93.7);resetCamera();setPaused(false)};
 $('full').onclick=fullscreen;
 $('ultra').onclick=()=>{resize(mode==='ultra'?'auto':'ultra');ui()};
 $('quality').onchange=event=>{resize(event.target.value);event.target.blur();ui()};
 window.addEventListener('resize',()=>{if(mode==='auto')resize('auto')});
 window.addEventListener('pointermove',ui); window.addEventListener('pointerdown',ui);
 window.addEventListener('focusin',ui);
 document.addEventListener('visibilitychange',()=>{last=0});
 viewport.addEventListener('pointerdown',e=>{
   if(drag)return;
   viewport.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:offset[0],b:offset[1],touch:e.pointerType!=='mouse',moved:false};
 });
 viewport.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!drag.moved&&hypot(dx,dy)<6)return;
   drag.moved=true;
   offset[0]=clamp(drag.a-dx/viewport.clientWidth,-.43,.43);
   offset[1]=clamp(drag.b+dy/viewport.clientHeight,-.31,.31);dirty=true;
 });
 viewport.addEventListener('pointerup',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(!drag.moved&&!drag.touch)setPaused(!paused);drag=null;
 });
 viewport.addEventListener('dblclick',resetCamera);
 viewport.addEventListener('wheel',e=>{e.preventDefault();offset[2]=clamp(offset[2]+e.deltaY*.00047,.63,1.15);dirty=true;ui()},{passive:false});
 window.addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='SELECT')return;
   if((e.key===' '||e.key==='Enter')&&e.target.tagName==='BUTTON')return;
   if(e.key===' ')setPaused(!paused);
   else if(e.key==='ArrowRight')jump(current+5);
   else if(e.key==='ArrowLeft')jump(current-5);
   else if(e.code==='KeyF')fullscreen();
   else if(e.code==='KeyU')$('ultra').click();
   else if(e.code==='KeyT')$('tunnel').click();
   else if(e.code==='KeyR')resetCamera();
   else if(e.key==='Home')jump(0);
   else return;
   e.preventDefault();ui();
 });
 viewport.addEventListener('webglcontextlost',e=>{
   e.preventDefault();cancelAnimationFrame(raf);setPaused(true);$('loading').hidden=false;
   $('wait').textContent='Буфер недоступен. Перезапусти в HD.';$('retry').hidden=false;
 });
}
async function boot(){
 const next=()=>new Promise(resolve=>requestAnimationFrame(resolve));
 resize(Object.hasOwn(modes,query.get('quality'))?query.get('quality'):'auto');
 await next();growSurfaces();botanical();await next();
 const keys=[...new Set(tracks.map(q=>q[1]))];
 for(let i=0;i<keys.length;i++){
   $('wait').textContent=names[keys[i]]+'  /  '+String(i+1).padStart(2,'0')+' из 12';
   $('meter').style.width=(100*(i+.1)/keys.length)+'%';
   await next();
   prepare(keys[i]);
   // Generate the static occlusion map before the shot appears and compile the
   // shared materials once. Saves a first-use stall on every cutting point.
   const shot=tracks.find(item=>item[1]===keys[i]);
   const [x,y,s]=shot[2](0);cam.position.copy(V(x,y,s));
   ({scene,movers,water}=library[keys[i]]);
   movers.forEach(fn=>fn(shot[0]/30));
   baseU.insideCave.value=Number(keys[i]==='cave');
   shadow(keys[i]);
 }
 $('wait').textContent='Первый свет';$('meter').style.width='100%';
 await next();
 controls();setPaused(paused);
 status=draw(current);dirty=false;last=0;
 window.PASSAGE={info,seek:jump,play:()=>setPaused(false),pause:()=>setPaused(true),
   quality:key=>{if(Object.hasOwn(modes,key))resize(key)},reset:resetCamera};
 $('loading').hidden=true;document.body.classList.add('ready');window.ready=true;
 raf=requestAnimationFrame(run);
}
boot().catch(error=>{console.error(error);$('wait').textContent='Не удалось запустить сцену. Попробуй HD.';$('retry').hidden=false});
