'use strict';
// PASSAGE UHD • all coordinates are in metres; +s follows the flight, -Z in WebGL.
const T=THREE, PI=Math.PI, TAU=2*PI, {sin,cos,abs,min,max,pow,exp,sqrt,hypot,floor,round,atan2}=Math;
const V=(x=0,y=0,s=0)=>new T.Vector3(x,y,-s), clamp=(v,a=0,b=1)=>min(b,max(a,v)),mix=(a,b,t)=>a+(b-a)*t, smooth=t=>clamp(t)**2*(3-2*clamp(t)),
hash=(x,y=0)=>{let h=(Math.imul(x,15731)^Math.imul(y,789221));h=Math.imul(h^(h>>>16),0x7feb352d);h=Math.imul(h^(h>>>15),0x846ca68b);return((h^(h>>>16))>>>0)/4294967296},
noise=(x,z)=>{let i=floor(x),j=floor(z),a=smooth(x-i),b=smooth(z-j);return mix(mix(hash(i,j),hash(i+1,j),a),mix(hash(i,j+1),hash(i+1,j+1),a),b)},
fb=(x,s)=>noise(x,s)*.54+noise(x*2.21+7,s*2.21)*.26+noise(x*4.13,s*4.13+8)*.14+noise(x*9.41,s*9.41)*.06;
let seed=47;
function R(a=0,b=1){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return mix(a,b,seed/4294967296)}
const viewport=document.getElementById('cinema'),gl=new T.WebGLRenderer({canvas:viewport,alpha:false,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
gl.outputColorSpace=T.LinearSRGBColorSpace; gl.autoClear=true;
const cam=new T.PerspectiveCamera(72,16/9,.034,5600),mirror=cam.clone(),target=new T.WebGLRenderTarget(1134,640),pool=new T.WebGLRenderTarget(560,316);
target.depthTexture=new T.DepthTexture(1134,640,T.UnsignedIntType);
const tex={};
function register(k,t,mirror=true){t.wrapS=t.wrapT=mirror?T.MirroredRepeatWrapping:T.RepeatWrapping;t.anisotropy=t.isDataTexture?1:Math.min(6,gl.capabilities.getMaxAnisotropy());t.needsUpdate=true;tex[k]=t;return t}

function canvas(k,w,h,fn){
 let el=document.createElement('canvas');el.width=w;el.height=h;let ctx=el.getContext('2d',{willReadFrequently:true}); fn(ctx,w,h);
 return register(k,new T.CanvasTexture(el),false)
}
const mat4=new T.Matrix4(), baseU={aa:{value:0},clock:{value:0},ref:{value:pool.texture},rmat:{value:mat4},exposure:{value:1},mist:{value:new T.Vector3(.52,.60,.67)},haze:{value:.003},ambient:{value:0},sun:{value:new T.Vector3(.55,.81,-.25)},warm:{value:0},mirrorPass:{value:0},shadowTex:{value:null},shadowVP:{value:new T.Matrix4()},sd:{value:0},shadowTexel:{value:.00085},insideCave:{value:0}};
const vertex=`
attribute vec3 tint; varying vec2 st; varying vec3 v,N,P; varying vec4 rq;
uniform mat4 rmat; uniform float clock;

#ifdef PATCHED
attribute vec3 root,axis,lift;
#endif
// Wind travels diagonally across the ground. All layers share the gust fronts.
vec2 fieldFlow(vec2 q){
 float f=dot(q,vec2(.59,.34))-clock*2.19;
 float w=.51*sin(f+.47*sin(.71*q.y-clock*1.06))+.31*sin(f*.524-clock*.27)+.18*sin(f*1.79-clock);
 return vec2(.41+w,.26*w+.19*sin(.74*q.y+clock*2.53));
}
vec3 spruceBend(vec3 p){
 float t=smoothstep(11.,32.5,p.y);
 float fr=.66*sin(.255*p.z+1.81*clock)+.34*sin(.63*p.x+3.04*clock);
 float fore=smoothstep(.15,3.4,length(p.xz-vec2(0.,-8.)));
 return vec3(t*(.185*fr+.094*sin(clock*.8)),.073*fore*fr*t,t*(.053*fr+.026*cos(clock*2.21)));
}
void main(){
 st=uv; v=tint;vec3 p=position,nn=normal;
 #ifdef PATCHED
 p=root+vec3(axis.x,axis.z*2.*st.y,axis.y)*position.x+lift*st.y;
 nn=vec3(0.,1.,0.);
 #endif
 #ifdef USE_INSTANCING
 p=(instanceMatrix*vec4(p,1.)).xyz;nn=mat3(instanceMatrix)*nn;
 #ifdef USE_INSTANCING_COLOR
 v*=instanceColor;
 #endif
 #endif
 p=(modelMatrix*vec4(p,1.)).xyz; N=mat3(modelMatrix)*nn;
 #if BREEZE==1 || BREEZE==2
 float f=.71*sin(clock*1.85+.142*p.x+.22*p.z)+.29*sin(clock*2.54-.42*p.x+.163*p.z);
 float leaf=.49*sin(4.6*clock+.85*p.x-.75*p.y)+.40*cos(3.7*clock+.97*p.z+.37*p.y);
 float k=.103+.154*smoothstep(2.,16.,p.y);
 #if BREEZE==2
 k*=.74;
 #endif
 p.xz+=k*vec2(.8*f+.43*leaf*st.y,.21*f+.19*leaf);
 p.y+=k*(.18*leaf+.12*f)*(st.y+.35);
 v*=1.+.082*leaf+.049*f;
 #elif BREEZE==3 || BREEZE==4
 vec2 w=fieldFlow(p.xz);
 float k=st.y*st.y;
 #if BREEZE==3
 k*=.194;
 #else
 k*=.108;
 #endif
 #ifdef USE_INSTANCING
 float r=length(cameraPosition-p);p.y-=.38*smoothstep(8.,18.,r)*st.y;
 #endif
 p.xz+=k*(w+vec2(.13*sin(clock*5.21+p.x*4.+p.z*.71),.056*cos(p.z*2.36-clock*4.1)));
 p.y-=k*.11*dot(w,w);
 v*=1.-.095*w.x;
 #elif BREEZE==5
 p+=spruceBend(p);
 #elif BREEZE==6
 p+=spruceBend(p);
 p.x+=st.y*.012*sin(p.y*5.1+p.x*6.7+clock*4.2);
 #elif BREEZE==8
 vec2 w=fieldFlow(.6*p.xz);p.xz+=w*.089;p.y+=.038*w.x;
 #elif BREEZE==7
 float amp=smoothstep(.0,.68,st.y);
 vec2 w=fieldFlow(p.xz);p.xz+=amp*w*.084;v*=1.+w.y*.13;
 #endif
 P=p;rq=rmat*vec4(p,1.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
const utils=`
varying vec2 st;varying vec3 v,N,P;varying vec4 rq;
uniform float aa,clock,exposure,haze,ambient,warm,mirrorPass,sd,insideCave,shadowTexel;uniform mat4 shadowVP,rotorInv;uniform sampler2D shadowTex;uniform vec3 mist,sun;
uniform sampler2D nm,al,extra,detail,ref;
float n(vec2 q){ return texture2D(nm,q/256.).r;}
float grain(vec2 q){return n(q)*.57+n(2.37*q)*.26+n(5.21*q)*.12+n(12.*q)*.05;}
vec3 T3(sampler2D t,vec2 q){return texture2D(t,q).rgb;}
float mottled(vec3 p){
 vec2 q=p.xz-sun.xz*(p.y/sun.y);
 q+=.076*vec2(sin(clock*1.83+q.y*.83),cos(clock*1.19+q.x*.55));return smoothstep(.476,.714,grain(q*.38)+.12*n(q*2.7));}
vec3 triple(sampler2D t,vec3 q,vec3 W){
 vec3 a=abs(W);a*=a;a*=a;a/=max(.001,dot(a,vec3(1.)));
 return T3(t,q.zy)*a.x+T3(t,q.xz)*a.y+T3(t,q.xy)*a.z;
}
// Two openings, stone bounce and five real, low, alternating guide lanterns.
// All attenuation is evaluated in world metres, including in the mirrored view.
vec3 passageLight(vec3 color,vec3 p,vec3 normal,vec3 toEye){
 float z=-p.z;
 float inRock=smoothstep(-.56,.74,z)*(1.-smoothstep(22.26,23.56,z))*(1.-smoothstep(2.62,3.54,abs(p.x)))*(1.-smoothstep(3.96,5.06,p.y));
 if(inRock<.001)return color;
 float entry=exp(-max(0.,z)*.41), exitL=exp(-max(0.,23.-z)*.37);
 float rough=grain(p.xz*2.9+p.yy*6.);
 float damp=smoothstep(.32,.68,rough)*(1.-smoothstep(.045,.5,p.y));
 vec3 eye=normalize(toEye);
 vec3 nn=faceforward(normal,-eye,normal);
 nn=normalize(nn+vec3(n(p.xz*43.)-.5,0.,n(p.zx*31.)-.5)*(.09+.2*(1.-damp)));
 vec3 slate=vec3(.105,.18,.256)+vec3(.94,.94,.87)*(entry+exitL);
 float beam=exp(-pow(abs((p.x-.48+.21*(23.-z))*.82),2.)-pow(abs((p.y+.25*(23.-z)-1.4)*.74),2.));
 slate+=vec3(.98,.75,.49)*beam*exitL;
 vec3 outC=color*slate;
 float lampIndex=clamp(floor((z-2.1)/4.7+.5),0.,4.);
 float side=mod(lampIndex,2.)*2.-1.;
 vec3 lightPos=vec3(side*1.78,.53,-(2.1+lampIndex*4.7));
 vec3 L=lightPos-p;
 float d2=dot(L,L);
 float beamShape=(1.-smoothstep(1.6,2.35,abs(L.z)));
 float energy=(.975+.025*sin(clock*1.42+lampIndex*2.31))*beamShape;
 float direct=max(0.,dot(nn,normalize(L)));
 vec3 amber=vec3(1.,.494,.154);
 outC+=color*amber*energy*(.32+direct*1.04)/(.48+d2);
 // Floor reflects the point lights using their virtual positions below its plane.
 vec3 virtualLamp=lightPos*vec3(1.,-1.,1.);
 vec3 R=reflect(-eye,nn);
 float sheen=pow(max(0.,dot(R,normalize(L))),22.);
 float path=pow(max(0.,dot(-eye,normalize(virtualLamp-cameraPosition))),96.);
 outC+=amber*energy*(sheen*.72+path*damp*.65)/(.46+d2*.53);
 float floorMask=1.-smoothstep(.03,.32,p.y);
 vec3 stripe=normalize(vec3(lightPos.x-cameraPosition.x,0.,lightPos.z-cameraPosition.z));
 float glint=pow(max(0.,dot(normalize(-eye.xz),stripe.xz)),127.);
 outC+=amber*glint*floorMask*(.12+.36*damp)*beamShape*smoothstep(-.1,1.32,L.z)/(.68+d2*.42);
 outC*=1.-.53*floorMask*(1.-smoothstep(.07,.24,length(L.xz)));
 outC+=vec3(.28,.399,.51)*damp*(.33+.79*exitL)*pow(max(0.,-R.z),5.);
 return mix(color,outC,inRock);
}
`;
let scene,water,movers,cache={};
function solid(m){m.side=T.FrontSide;return m}
function mat(k,code,a='leaves',b='pine',c='stone',wind=false){
 if(!cache[k])cache[k]=new T.ShaderMaterial({defines:{BREEZE:Number(wind),...((k==='caveFloor'||k.startsWith('rock'))?{POROUS:1}:{})},side:T.DoubleSide,uniforms:{...baseU,nm:{value:tex.nm},al:{value:tex[a]},extra:{value:tex[b]},detail:{value:tex[c]}},vertexShader:vertex,fragmentShader:utils+`
 void main(){
 if(mirrorPass>.5&&P.y<-.01) discard;vec3 D=P-cameraPosition;float dist=length(D);vec3 W=normalize(N);vec2 q=vec2(P.x,-P.z);vec3 C=v;
 `+code+`
 
 if(sd>.001){
   vec3 hpos=(shadowVP*vec4(P,1.)).xyz*.5+.5;
   if(max(abs(hpos.x-.5),abs(hpos.y-.5))<.497){
     float sh=0.; float depth=hpos.z-.00042;
     for(int k=0;k<4;k++){vec2 o=vec2(k%2,k/2)-.5;sh+=step(texture2D(shadowTex,hpos.xy+o*shadowTexel).r,depth);}
     C*=1.-sd*sh*.25;
   }
 }
 #if defined(POROUS)
 if(insideCave>.5) C=passageLight(C,P,W,-D);
 #endif
 float altitude=.72+.48*exp(-max(0.,P.y)*.055);
 float fogFactor=1.-exp(-haze*dist*altitude);
 float air=pow(max(0.,dot(normalize(D),sun)),14.)*smoothstep(25.,340.,dist);
 C+=vec3(.113,.079,.041)*air; C+=.022*vec3(1.,.868,.63)*pow(max(0.,dot(normalize(D),sun)),6.);gl_FragColor=vec4(mix(max(C*exposure,vec3(.0)),mist,min(.975,fogFactor*fogFactor)),1.);
 #ifdef PATCHED
 if(aa>.0 && mirrorPass<.5 && sd>0.){
   float ca=texture2D(al,st).a;
   gl_FragColor.a=smoothstep(.205,.731,ca);
 }
 #endif
 }`});
 return cache[k]
}
function mesh(g,m,parent=scene){let o=new T.Mesh(g,m);parent.add(o);return o}
function tint(g,r=1,b=r,c=r){const L=g.attributes.position.count,a=new Float32Array(L*3);for(let i=0;i<L;i++)a.set([r,b,c],3*i);g.setAttribute('tint',new T.BufferAttribute(a,3));return g}
function material(c){return new T.MeshLambertMaterial({color:new T.Color().setHex(c,T.LinearSRGBColorSpace),side:T.FrontSide})}
function group(x=0,y=0,s=0,parent=scene){let g=new T.Group();g.position.copy(V(x,y,s));parent.add(g);return g}
function box(par,c,x,y,s,w,h,d){let a=mesh(new T.BoxGeometry(w,h,d),material(c),par);a.position.copy(V(x,y,s));return a}
function ell(par,c,x,y,s,w,h,d){let a=mesh(new T.SphereGeometry(1,12,10),material(c),par);a.position.copy(V(x,y,s));a.scale.set(w,h,d);return a}
function rod(par,c,a,b,r,r2=r,n=7){let p=V(...a),q=V(...b),ob=mesh(new T.CylinderGeometry(r2,r,p.distanceTo(q),n),material(c),par);ob.position.lerpVectors(p,q,.5);ob.quaternion.setFromUnitVectors(V(0,1,0),q.sub(p).normalize());return ob}
class Batch{
 constructor(){this.p=[];this.u=[];this.t=[];this.i=[]}
 pt(x,y,s,u,v,k=1,g=k,b=k){let n=this.p.length/3; this.p.push(x,y,-s);this.u.push(u,v);this.t.push(k,g,b);return n}
 face(a,b,c,d){this.i.push(a,b,d,b,c,d)}
 grid(w,h,fn){let o=this.p.length/3;for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
 fn(i/w,j/h,i,j);let n=o+j*(w+1)+i;if(i&&j)this.face(n-w-2,n-w-1,n,n-1)
 }}
 card(x,y,s,w,h,ang,k,g=k,b=k,dx=0,ds=0,sl=0){let xx=.5*w*cos(ang),zz=.5*w*sin(ang),a=this.pt(x-xx,y,s-zz,0,0,k,g,b);
 this.pt(x+xx,y,s+zz,1,0,k,g,b);this.pt(x+xx+dx,y+h+sl,s+zz+ds,1,1,k,g,b);this.pt(x-xx+dx,y+h-sl,s-zz+ds,0,1,k,g,b); this.face(a,a+1,a+2,a+3)}
 finish(m,par=scene,normal=false){
 if(!this.i.length)return;let g=new T.BufferGeometry();for(let [n,a,k] of [['position',this.p,3],['uv',this.u,2],['tint',this.t,3]])g.setAttribute(n,new T.Float32BufferAttribute(a,k));
 g.setIndex(this.i);if(normal)g.computeVertexNormals();let o=mesh(g,m,par);this.p=this.u=this.t=this.i=null;return o}
}
function ground(x0,x1,s0,s1,w,h,fn,m){
 let b=new Batch();b.grid(w,h,(u,v)=>{let x=mix(x0,x1,u),s=mix(s0,s1,v),y=fn(x,s);b.pt(x,y,s,u,v)});return b.finish(m,scene,true)
}
function sky(){
 const skyM=mat('sky',`
 vec3 d=normalize(D);float h=max(0.,d.y);
 vec3 horizon=mix(vec3(.86,.884,.896),vec3(.62,.757,.83),smoothstep(.0,.13,h));
 C=mix(horizon,vec3(.099,.377,.61),pow(h,.59));
 // Advection at two elevations. Bright edges face the same sun as the terrain.
 vec2 u=d.xz/(h+.105)*2.65+clock*vec2(.004,.0016);
 vec2 warp=vec2(grain(u*.67+3.),grain(u*.8+62.));
 float vapor=grain(u+warp*1.1)+.26*grain(u*3.13)+.085*grain(u*10.4);
 float edge=grain(u+warp*1.1+sun.xz*.54)+.26*grain(u*3.13+.17);
 float clouds=smoothstep(.552,.822,vapor)*smoothstep(.02,.16,h);
 vec3 cSky=mix(vec3(.66,.723,.795),vec3(1.,.992,.96),smoothstep(-.08,.14,vapor-edge));
 C=mix(C,cSky,clouds);
 C+=.155*smoothstep(.5,.82,grain(u*vec2(.66,6.1)+clock*.014))*smoothstep(.1,.51,h);
 float solar=max(0.,dot(d,sun));
 C+=vec3(1.,.84,.58)*(.21*pow(solar,10.)+.54*pow(solar,180.)+.65*pow(solar,2380.))*(1.-.6*clouds);
 // Two receding ridge lines, warped along azimuth (no cylindrical seam).
 vec2 bearing=normalize(d.xz+vec2(.0001));
 float ridges=grain(bearing*11.+14.)+.17*grain(bearing*57.);
 float farEdge=.012+.115*ridges+.079*abs(n(bearing*19.)-.52);
 float nearEdge=.025+.061*grain(bearing*16.+7.)+.022*n(bearing*73.);
 float dust=.056*grain(bearing*39.+h*29.);
 vec3 cliff=vec3(.49,.6,.639)-dust+.035*pow(max(0.,dot(d,sun)),3.);
 C=mix(C,cliff,(1.-smoothstep(farEdge-.001,farEdge+.001,d.y))*.75);
 C=mix(C,vec3(.365,.491,.492)-dust,(1.-smoothstep(nearEdge-.002,nearEdge+.002,d.y))*.69);
 C=mix(C,vec3(.143,.205,.204),.84*(1.-smoothstep(.0,.08,h))*smoothstep(.09,.27,ambient));
 C=mix(C,vec3(.088,.115,.079),smoothstep(.73,.84,ambient)*(1.-smoothstep(.094,.2,d.y)));
 gl_FragColor=vec4(C,1.);return;
 `);
 skyM.depthWrite=false;skyM.side=T.BackSide;const o=mesh(tint(new T.SphereGeometry(3900,48,24)),skyM);o.renderOrder=10;return o
}
function lake(level,shade,terrain,kind){
 // Static depth field in metres. Rendering the water itself is view-dependent.
 const res=576,bed=new Uint8Array(res*res);
 for(let j=0;j<res;j++)for(let i=0;i<res;i++){
  const x=(i+.5)/res*126-63,s=(j+.5)/res*154-42;
  bed[j*res+i]=round(255*clamp((terrain(x,s)+1.85)/2.55));
 }
 let bath=register('slope'+kind,new T.DataTexture(bed,res,res,T.RedFormat),false);
 bath.wrapS=bath.wrapT=T.ClampToEdgeWrapping;bath.magFilter=bath.minFilter=T.LinearFilter;
 const m=mat('lake'+kind,`
 vec2 p=P.xz; vec3 view=normalize(-D);
 float depth=1.85-2.55*texture2D(al,(q+vec2(63.,42.))/vec2(126.,154.)).r;
 float rim=1.-smoothstep(-.04,.54,depth);
 float close=1.-smoothstep(6.,65.,dist);
 vec2 sc=p*vec2(1.52,3.73)+.55*sin(p.yx*.89+clock*.54);
 vec2 flow=vec2(.88,.36)*clock;
 float stripe=sin(dot(p,vec2(2.25,9.57))+clock*2.34+2.2*n(sc*.4-flow*.46));
 float lobe=sin(dot(p,vec2(10.12,-4.6))-clock*3.09+2.67*n(sc*.72));
 vec2 slope=vec2(n(sc-flow),n(sc.yx*1.51+flow*.83))-.5;
 slope+=vec2(.255*stripe+.19*lobe,.37*stripe-.145*lobe);
 slope+=.54*(vec2(n(sc*3.14+flow*1.18),n(sc.yx*4.1-flow*1.34))-.5);
 float breeze=.47+.83*n(p*.31-flow*.306);
 slope*=breeze*(.37+.63*close);
 slope+=(vec2(n(sc*7.9+flow),n(sc.yx*9.-flow*2.15))-.5)*.24*close;
 vec3 wn=normalize(vec3(slope.x*.056,1.,slope.y*.053));
 float facing=abs(dot(view,wn));
 vec2 uv=.5+.5*rq.xy/rq.w+slope*vec2(.0066,.0147)*(.09+.91*smoothstep(.057,.56,depth));
 vec2 uv2=clamp(uv,.001,.999);
 vec3 r=texture2D(ref,uv2).rgb;
 float fres=.291+.565*pow(1.-facing,2.77);
 float patches=grain(p*.47+vec2(clock*.049,.0));
 float shallow=smoothstep(.45,.87,patches+.52*rim);
 float poolBright=smoothstep(.32,.73,grain(p*.12));
 vec3 deep=mix(vec3(.012,.043,.049),vec3(.015,.092,.077),poolBright);
 vec3 jade=vec3(.023,.18,.13)+T3(extra,p*.21)*vec3(.094,.109,.069);
 float glaze=pow(max(0.,.5+.5*sin(p.x*12.7-p.y*7.1+n(sc*3.)*4.4+clock*2.1)),7.);
 jade+=vec3(.14,.16,.07)*glaze*.3;
 deep=mix(deep,jade,.78*shallow*clamp(.28+rim,0.,1.));
 C=mix(deep,r*vec3(.74,.855,.95),fres);
 float crossed=abs(sin(p.x*11.+p.y*4.+slope.x*2.7+clock*.61)+cos(p.y*8.+slope.y*3.1-clock*.71));
 float caustic=(1.-smoothstep(.0,.24,crossed))*close*rim*(1.-fres);
 C+=vec3(.192,.198,.136)*caustic;
 C+=vec3(.045,.066,.071)*pow(1.-facing,4.)*smoothstep(.33,.9,breeze);
 float pp=smoothstep(.57,.75,patches+rim*.49+.13*n(p*6.9+clock*.04));
 C=mix(C,vec3(.032,.154,.092)*(.93+poolBright*.69),pp*`+Number(shade).toFixed(2)+`);
 vec3 reflected=reflect(-view,wn);
 float sparkle=pow(max(0.,dot(sun,reflected)),188.);
 C+=vec3(1.,.842,.61)*(.79*sparkle+.14*pow(max(0.,slope.y),3.0)) * close;
 C+=vec3(.23,.208,.115)*smoothstep(.943,.989,n(p*12.-clock*.11))*smoothstep(.75,.97,pp);
 C*=1.-.35*(1.-smoothstep(.0,.132,depth));
 C+=vec3(.071,.089,.068)*smoothstep(.43,.83,rim)*smoothstep(.68,.77,n(p*10.41-clock*.081))*close;
 `,'slope'+kind,'gravel');
 let o=mesh(tint(new T.PlaneGeometry(640,640)),solid(m));o.rotation.x=-PI/2;o.position.y=level;o.renderOrder=2;water=o;
}
function reflection(){
 const level=water.position.y;mirror.fov=cam.fov;mirror.aspect=cam.aspect;mirror.updateProjectionMatrix();
 let up=V(0,1,0).applyQuaternion(cam.quaternion),v=cam.getWorldDirection(V());up.y*=-1;v.y*=-1;
 mirror.position.copy(cam.position);mirror.position.y=level*2-cam.position.y;mirror.up.copy(up);mirror.lookAt(v.add(mirror.position));mirror.updateMatrixWorld();
 mat4.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
 water.visible=false;baseU.mirrorPass.value=1;baseU.ref.value=null;gl.setRenderTarget(pool);gl.render(scene,mirror);baseU.ref.value=pool.texture;baseU.mirrorPass.value=0;water.visible=true;
}
const pass=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,2);
const post=new T.ShaderMaterial({uniforms:{pixels:{value:new T.Vector2()},portal:{value:new T.Vector2()},portalStrength:{value:0},exitRange:{value:0},src:{value:target.texture},depthRT:{value:target.depthTexture},amount:{value:1},focal:{value:0},sunSpot:{value:0},shade:{value:0},time:{value:0},fadeout:{value:1},zoom:{value:1}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,
fragmentShader:`
uniform sampler2D src,depthRT;uniform vec2 pixels,portal; uniform float portalStrength,exitRange;uniform float amount,focal,sunSpot,time,shade,fadeout,zoom;varying vec2 u;
float H(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
void main(){
 vec2 q=u-.5;float r=dot(q,q);vec2 p=q*(.994+.012*r)*zoom+.5;
 vec2 stepPx=1./pixels;
 vec3 c=texture2D(src,p).rgb;
 // A 5-tap contrast filter suppresses single-pixel edges, never downsamples.
 vec3 a=texture2D(src,p+vec2(stepPx.x,0.)).rgb;
 vec3 b=texture2D(src,p-vec2(stepPx.x,0.)).rgb;
 vec3 e=texture2D(src,p+vec2(0.,stepPx.y)).rgb;
 vec3 f=texture2D(src,p-vec2(0.,stepPx.y)).rgb;
 vec3 average=(a+b+e+f)*.25;
 float jump=length(a-b)+length(e-f);
 c+= (average-c)*mix(-.17,.43,smoothstep(.23,1.27,jump));
 if(portalStrength>0.){
   vec2 to=portal-p;
   float scatter=0.;
   float jitter=H(gl_FragCoord.xy);
   for(int i=0;i<14;i++){
    vec2 sampleUv=p+to*(float(i)+jitter)*.069;
    float sampleD=texture2D(depthRT,sampleUv).r;
    float meters=.034/(1.+.034/5600.-sampleD);
    vec3 incoming=texture2D(src,sampleUv).rgb;
    float lum=dot(incoming,vec3(.2126,.7152,.0722));
    scatter+=smoothstep(.37,.95,lum)*smoothstep(exitRange-.18,exitRange+1.9,meters)*(1.-.043*float(i));
   }
   float glow=exp(-2.87*length(to*vec2(1.66,1.)));
   c+=portalStrength*vec3(1.,.859,.615)*(.061*scatter+.06)*glow;
   c+=vec3(.047,.063,.071)*portalStrength*glow;
 }
 if(focal>0.){
  float z=texture2D(depthRT,p).r;
  float meters=.034/(1.+.034/5600.-z);
  float coc=smoothstep(focal*1.24,focal*3.6,meters);
  vec2 ruv=vec2(.0014,.00249)*coc;
  vec3 c2=c*.128;
  for(int i=0;i<10;i++){
   float t=float(i)*2.399963,rad=.36+.070*float(i);
   c2+=.0872*texture2D(src,p+ruv*rad*vec2(cos(t),sin(t))).rgb;
  }
  c=mix(c,c2,.94*coc);
  c=mix(c,vec3(.204,.264,.228),.19*coc);
 }
 // Halo between the forest crowns. A short, filtered radial sample uses actual
 // bright openings; no overlay or fake particle texture.
 if(sunSpot>0.){
  vec2 sunUV=vec2(.525+.046*sin(time*.51),.951+.014*sin(time*.84));
  vec2 to=sunUV-p;
  float ray=0.;
  for(int i=0;i<9;i++){
   vec2 sampleUv=p+to*(float(i)+.5)*.105;
   vec3 c2=texture2D(src,sampleUv).rgb;
   ray+=smoothstep(.18,.76,dot(c2,vec3(.228,.687,.085)));
  }
  c+=sunSpot*vec3(.97,.81,.52)*(.022*ray*exp(-2.77*length(to))+.066*exp(-4.22*length(to)));
 }
 c=max(vec3(.0),c*(1.078-.262*r)-vec3(.009,.005,.001));c+=vec3(.004,.005,.012)*(1.-c.r);c=mix(c,vec3(.043,.039,.051),.081);
 c=mix(c,vec3(.07,.062,.058)+dot(c,vec3(.234,.424,.084))*.86,shade);
 float j=H(gl_FragCoord.xy+floor(time*24.));
 float y=dot(c,vec3(.232,.685,.083));
 c*=1.+vec3(.047,.021,-.018)*smoothstep(.23,.72,y);
 c+=vec3(-.001,.004,.008)*(1.-smoothstep(.05,.34,y));
 c=mix(c,c*(1.065-.052*c),.64);c-=(.16*pow(r,1.3))*c;
 c+=(j-.5)*.009;gl_FragColor=vec4(c*fadeout,amount);
}`});
mesh(new T.PlaneGeometry(2,2),post,pass);

function shadow(name){
 let L=library[name];baseU.sd.value=0;baseU.shadowTex.value=null;
 if(L.shadow&&L.shadow.RT.width!==shadowSize(name)){
   L.shadow.RT.dispose();L.shadow=null;
 }
 if(!L.shadow){
  const w=name==='wind'?355:name==='forest'?43:name==='wheat'?98:65;
  const size=shadowSize(name);
  const RT=new T.WebGLRenderTarget(size,size,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,format:T.RedFormat});
  RT.depthTexture=new T.DepthTexture(size,size,T.UnsignedIntType);
  const sunCam=new T.OrthographicCamera(-w,w,w,-w,.3,w*8);
  const center=V(0,0,name==='river'?36:name==='wind'?0:name==='forest'?27:11);
  sunCam.position.copy(center).addScaledVector(baseU.sun.value,4*w);sunCam.lookAt(center);sunCam.updateMatrixWorld();
  if(water)water.visible=false;
  gl.setRenderTarget(RT);gl.render(scene,sunCam);if(water)water.visible=true;
  L.shadow={RT,M:new T.Matrix4().multiplyMatrices(sunCam.projectionMatrix,sunCam.matrixWorldInverse)}
 }
 baseU.shadowTexel.value=1./L.shadow.RT.width;
 baseU.shadowTex.value=L.shadow.RT.depthTexture;baseU.shadowVP.value=L.shadow.M;
 baseU.sd.value=({wheat:.085,meadow:.12,forest:.16,wind:.19})[name]||.29
}

