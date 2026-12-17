// Editing marks in source frames (30 Hz). A route is x,y,s / yaw,pitch,bank / vertical FoV.
const tracks=[
[0,'wheat',t=>[.21*sin(t*3-1),2.79-.52*sin(t*.91),t*12,-2.34*cos(2.76*t),-14+sin(t*3)*1.06,5.5*cos(t*2.03),68]],
[122,'wind',t=>[-18+2*t,83+1.4*t,-129+8*t,6,-12.5,3.5+sin(t),68]],
[243,'forest',t=>{let s=t*7.8;return [1.85*sin(s*.081),1.61+.11*sin(t*1.4),s,5.5*cos(s*.081),-2+.42*t,1.2*sin(1.8*t),75]}],
[348,'meadow',t=>[3-1.2*t,2.21+.37*sin(t*4),t*10,1,-10.1+.36*t,3.8*cos(2*t),69]],
[409,'wind',t=>[16+7*t,93+.7*t,-120+7*t,-6.3-1.74*t,-9.5+sin(t*1.07),4.5*cos(.87*t-1.5),68]],
[573,'lake',t=>[-4+1.12*t,1.34+.2*sin(t),-3+4.56*t,8-3.9*t,1.42,3.1*sin(t*1.86),73]],
[746,'forest',t=>[1.85*sin((24+t*8)*.081),1.47,24+t*8,4*cos(2+t*2),-4,4*sin(t*1.7),76]],
[836,'horse',t=>[t*4.4-4,2.03+.12*t,3.15-.45*t,15-10*t,1.3+1.04*t,3.2*t,67]],
[925,'river',t=>stream(-4+t*9.23,.99-.48*sin(t*.84),t)],
[1106,'spire',t=>[2.51*cos(t*1.45),29.08+t*1.19,8-6.57-1.4*t,-atan2(2.51*cos(t*1.45),6.57+1.4*t)*57.29,-5-3.3*t,5*sin(t*1.97),73]],
[1206,'forest',t=>[1.85*sin((14+t*11)*.081),1.2+.09*t,14+t*11,7*cos((20+t*11)*.081),-2,3*cos(t*1.87),71]],
[1290,'lake',t=>[11-t*3.59,.72+.08*sin(t),5+t*3.16,-36+t*5.14,-.22,2.45*sin(t*1.18),69]],
[1443,'pit',t=>{let s=-3+t*5.92,y=.82+max(0,s-9)*.245+17.75*smooth((t-3.21)/2.42);
 return [-.91+1.03*sin(t*.91),y,s,4*cos(t*1.02),-3.5+29*smooth((t-2.1)/2.36)-42*smooth((t-5.02)/1.22),-3*sin(t*2),74]}],
[1655,'lake',t=>[1.81*t-2,1.09,3+3.88*t,-15-4*t,-1.68,2.61*sin(t*1.61),70]],
[1747,'ravine',t=>[1.04*sin(t*2.02),4+.38*t,-7+6.78*t,6*cos(t*1.97),-6+2*t,8*cos(t*1.61),74]],
[1838,'river',t=>[riverCenter(33+t*6)+4.9-1.8*t,14.2-1.71*t,33+t*6,-19+3*t,-26.11+t,6.7*sin(t*1.82),75]],
[1924,'lake',t=>[10-3.1*t,36-t*4,-19+7*t,-16+3.69*t,-33+1.91*t,14.8*cos(t),74]],
[2023,'lake',t=>[-9+2.2*t,32-4.39*t,-6+5.23*t,17-1.9*t,-15-t*2.7,15.2+4.16*sin(t*1.72),77]],
[2106,'shelf',t=>[-9+3.6*t,22-2.2*t,-13+7.1*t,-9-4.1*t,-26+5.6*t,4.66*sin(t*1.65),74]],
[2199,'ravine',t=>[.67*sin(t),3.7,18+7*t,-4-3*sin(t),3+1.7*sin(t),9*sin(t*1.37),75]],
[2290,'river',t=>stream(40+t*8,1.22+.35*cos(t*1.3),t)],
[2432,'wind',t=>key(t,[[0,22,101,-127,-9,-12,10,71],[1,22,114,-76,-15,-21,34,71],[2,20,132,-26,-27,-56,79,74],[2.81,18,133,8,8,-82,81,75],[3.73,9,116,54,38,-73,52,75],[4.69,2,79,98,42,-58,23,76],[5.87,-10,42,142,44,-29,4,74]])],
[2608,'river',t=>stream(7+t*9.12,.99-.41*cos(t),t)],
[2756,'cave',t=>key(t,[[0,-3.39,9,-33,6,-15,5,72],[1.82,-1.22,5.8,-21,3,-11,-3.9,72],[3.22,-.5,2.4,-13,2,-4,-.41,73],[4.71,-.24,1.69,-5,1,.8,-.9,72],[5.85,-.08,1.62,.58,-.9,.2,2.12,70],[7.74,.11,1.84,10.7,-1.09,.07,1.51,71],[9.79,-.12,1.42,21.56,2,-2.61,-.95,72],[12.4,.39,1.46,37.33,6,-6,-3,74]])],
[3128,'ravine',t=>[1.2*sin(t*1.08),3.74+.51*t,6+t*7.13,4.2*sin(t*1.64),-9-2.81*t,8.9*cos(t*.77),74]],
[3281,'cave',t=>key(t,[[0,6.58,6.77,-28,-22,-23,21,71],[1.4,1.48,5.04,-17,-16,-19,23,70],[3.37,.16,1.49,-7.38,-2,-3.5,7.5,71],[4.39,-.2,1.56,-.37,1,.43,-1,71],[6.18,.22,1.57,7.84,-1,.34,.72,70],[7.79,-.093,1.68,16.81,1.41,-1.66,2.01,71],[9.28,-.13,1.44,24.61,2.4,-4.87,3.35,72],[10.67,.17,1.52,32.4,4.2,-2.61,1.9,73]])]
];
function hike(t){return 4.64+13.8*smooth((t-3.15)/2.58)+3*smooth((t-4.73)/1.76)}
function stream(s,y,t){return [riverCenter(s),y,s,atan2(riverCenter(s+7)-riverCenter(s),7)*57.296,-2.7+1.22*sin(2*t),4.57*sin(1.71*t),75]}
function key(t,pts){let i=0;while(i+2<pts.length&&t>pts[i+1][0])i++;
 let a=pts[max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[min(i+2,pts.length-1)],h=c[0]-b[0],u=clamp((t-b[0])/h);
 return b.map((x,k)=>mix(x,c[k],smooth(u))+(c[k]-a[k])/(c[0]-a[0])*h*u*(1-u)**2-(d[k]-x)/(d[0]-b[0])*h*u*u*(1-u)).slice(1)}
function ravine(){
 const h=(x,s)=>.34+fb(x*.22,s*.14)*.62+.09*max(0,abs(x)-2);let g=new Grove(),b=new Batch();
 ground(-65,65,-54,129,145,162,h,mat('gorge',`C=T3(al,q*.16)*(.6+.49*T3(extra,q*.46).r)*(.61+.6*mottled(P));`,'gravel','sand'));
 for(let i=0;i<52;i++){let side=i%2?1:-1,x=R(7.9,10.6)*side,s=R(-11,52);if(i%5===0)continue;
 crag(b,x,2.5,s,R(2.69,4.67),R(6.4,11),R(3,6.1),side>0?1.64:.87,14,.11)}
 for(let j=0;j<351;j++){let x=R(-38,38),s=R(-17,88);if(abs(x)<6.2&&s<55)continue;g.tree(x,h(x,s),s,R(8,22),R()<.66?1:0,R(.9,1.8),1);g.bush(x,h(x,s),s,R(2,7),1.21)}
 b.finish(stoneM(),scene,true);g.finish();
}
const maps={wheat:[()=>fields(0),1.11,.00098,0],wind:[turbines,1.02,.00045,0],meadow:[()=>fields(1),1.22,.0017,0],forest:[forest,1.014,.011,.81],horse:[()=>fields(2),1.14,.0018,0],lake:[()=>basin('lake'),1.091,.0044,.38],river:[()=>basin('river'),1.26,.0043,.14],pit:[()=>basin('pit'),1.18,.003,.04],shelf:[()=>basin('shelf'),1.24,.0036,.04],spire:[()=>basin('spire'),1.19,.0024,.12],ravine:[ravine,1.11,.005,.21],cave:[cave,1.15,.004,.14]};
const library={};
function prepare(name){
 if(!library[name]){seed=name.charCodeAt(0)*811+name.length;scene=new T.Scene();movers=[];water=null;
 const sunLight=new T.DirectionalLight(0xffebcf,1.89);sunLight.position.copy(baseU.sun.value);scene.add(sunLight,new T.HemisphereLight(0xf7faff,0xb3a993,2.13));sky();maps[name][0]();library[name]={scene,movers,water}}
}

const $=id=>document.getElementById(id),timeline=$('seek'),dur=3601/30;
let offset=[0,0,1],quality=720;
function shadowSize(name){
 return quality>=2160?(name==='wind'?2304:1792):quality>=1080?(name==='wind'?1536:1152):768;
}
function draw(t,motion=t){
 let frame=t*30+1e-6,shot=tracks.findLast(x=>x[0]<=frame)||tracks[0],[start,name,route]=shot;
 prepare(name);({scene,movers,water}=library[name]);
 const [,light,fog,ambient]=maps[name];
 baseU.clock.value=motion;baseU.exposure.value=light;baseU.haze.value=fog;baseU.ambient.value=ambient;
 baseU.mist.value.set(...(name==='forest'?[.16,.19,.14]:name==='cave'?[.14,.15,.15]:name==='wind'?[.31,.396,.464]:[.286,.392,.413]));
 let [x,y,s,yaw,pitch,bank,fov]=route((frame-start)/30);
 cam.position.copy(V(x,y,s));cam.rotation.order='YXZ';let rad=PI/180;
 cam.rotation.set((pitch+.22*sin(t*3.2))*rad+offset[1],-yaw*rad-offset[0],(bank+.16*sin(t*4.3))*rad,'YXZ');
 cam.fov=fov*offset[2];cam.updateProjectionMatrix();cam.updateMatrixWorld();
 movers.forEach(fn=>fn(motion));baseU.insideCave.value=Number(name==='cave');
 const interior=name==='cave';
 // Meter in path coordinates rather than previous-frame feedback. Scrubbing
 // to a single time therefore reproduces both adaptation and the portal shaft.
 let entering=smooth((s+.4)/6.7),leaving=smooth((s-18.7)/7.6);
 let eye=interior?(entering*(1.-leaving)):0;
 let iris=interior?exp(-(((s-23.3)/2.45)**2)):0;
 baseU.exposure.value*=1.+eye*.69+iris*.23;
 post.uniforms.portalStrength.value=interior?(smooth((s+2.7)/9.3)*(1.-smooth((s-20.2)/3.2))):0;
 let aperture=V(.07,1.88,23.64).project(cam);
 post.uniforms.portal.value.set(.5+.5*aperture.x,.5+.5*aperture.y);
 post.uniforms.exitRange.value=23.-s;
 shadow(name);if(water)reflection();
 gl.setRenderTarget(target);gl.render(scene,cam);gl.setRenderTarget(null);
 let u=post.uniforms;
 u.focal.value=name==='spire'?hypot(x,8-s):0;
 u.sunSpot.value=name==='forest'?.94:name==='lake'?.21:0;
 u.time.value=t;u.shade.value=max(...[122,243,573].map(x=>smooth(1-abs(frame-x)/12)));
u.fadeout.value=smooth((3601-frame)/11.)*smooth((frame+8)/9.);
 gl.autoClear=post.uniforms.amount.value===1;
 gl.render(pass,ortho);gl.autoClear=true;
 $('tm').textContent=stamp(t);
 $('chapter').textContent=names[name];
 $('chapterN').textContent=String(tracks.indexOf(shot)+1).padStart(2,'0');
 timeline.style.setProperty('--pos',(t/dur*100)+'%');
 timeline.value=t;
 return {name,x,y,s,bank,frame}
}

