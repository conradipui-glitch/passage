// Individual branch silhouettes, conifer whorls and barley ears, generated once.
function botanical(){
 let data=Uint8Array.from({length:65536},()=>R()*256);let tn=register('nm',new T.DataTexture(data,256,256,T.RedFormat),false);tn.magFilter=T.LinearFilter;tn.minFilter=T.LinearMipMapLinearFilter;tn.generateMipmaps=true;
 // Layers are grown along twigs instead of stamping round opaque clumps.
 canvas('crown',640,640,(c,w,h)=>{
  c.lineCap='round'; let [cx,cy]=[314,326];
  for(let pass=0;pass<4;pass++)for(let j=0;j<17;j++){
   let angle=j*2.39996+pass*1.1,R0=R(112,275);
   let x=cx+cos(angle)*R0,y=cy+sin(angle)*R0*.88;
   c.strokeStyle='rgb(62,62,62)';c.lineWidth=R(1,2.5);c.beginPath();c.moveTo(cx,cy+48);c.quadraticCurveTo(mix(cx,x,.48),mix(cy,y,.64)+38,x,y);c.stroke();
   for(let k=0;k<11;k++){
    let a=angle+R(-1.3,1.3),L=R(32,76),f=R(.25,1.07),X=mix(cx,x,f),Y=mix(cy+50,y,f);
    let xx=X+L*cos(a),yy=Y+L*sin(a);
    c.strokeStyle='rgb(86,86,86)';c.lineWidth=1.3;c.beginPath();c.moveTo(X,Y);c.lineTo(xx,yy);c.stroke();
    for(let l=0;l<32;l++){
     let b=R(0,TAU),r=sqrt(R())*R(14,36),xx1=mix(X,xx,R(.51,1))+r*cos(b),yy1=mix(Y,yy,R(.56,1))+r*sin(b);
     if(xx1<9||xx1>w-9||yy1<9||yy1>h-9)continue;
     let v=round(clamp(.23+.30*(h-yy1)/h+f*.12+pass*.061+R(-.18,.22))*255);
     c.fillStyle='rgb('+v+','+v+','+v+')';c.beginPath();c.ellipse(xx1,yy1,R(3.1,8.2),R(1.8,4.03),a+R(-1.4,1.4),0,TAU);c.fill()
    }
   }
  }
 });
 canvas('sprig',768,384,(c,w,h)=>{
  c.lineCap='round';
  const twig=(x,y,x1,y1,l,k)=>{c.strokeStyle='rgb('+k+','+k+','+k+')';c.lineWidth=l;c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);c.stroke()};
  for(let pass=0;pass<3;pass++)for(let side of [-1,1]){
   const length=R(305,365),drop=R(86,193),origin=R(12,48);
   let last=[384,origin];
   for(let j=0;j<67;j++){
    let f=j/66,x=384+side*f*length,y=origin+f*drop+33*sin(f*PI);
    twig(...last,x,y,6-4.5*f,99);last=[x,y];
    let l=R(78,178)*(1-.67*f),d=R(.07,.67)*side,hop=R(-8,22);
    let a=x,b=y,light=R(.82,1.24);
    for(let k=0;k<16;k++){
     let u=k/15,xx=x+u*l*d*(1-.41*u),yy=y+u*(l+hop)-11*pow(u,5);
     twig(a,b,xx,yy,3.3-1.7*u,113);
     for(let n=0;n<7;n++){
      let v=floor((88+57*u+R(-18,48))*light);
      twig(xx,yy,xx+R(-12,14)+4*side,yy+R(-8,15),R(.77,2.14),v)
     }
     a=xx;b=yy
    }
   }
  }
 });
 canvas('grass',384,256,(c,w,h)=>{
 for(let i=0;i<250;i++){let x=R(12,365),y=R(35,190),z=x+R(-26,26),l=R(.55,1);
 c.fillStyle='rgb('+[l*211,l*167,l*82].map(floor).join()+')';c.beginPath();c.moveTo(x,h);c.lineTo(z,y);c.lineTo(x+3,h);c.fill()}
 });
 canvas('grain',512,384,(c,w,h)=>{
 for(let i=0;i<175;i++){
 let x=R(8,500),y=R(39,137),z=x+R(-47,47),l=R(.69,1.14);c.strokeStyle='rgb('+[l*184,l*122,l*63].map(floor).join()+')';c.lineWidth=1.8;c.beginPath();c.moveTo(x,h);c.quadraticCurveTo(x,h*.56,z,y);c.stroke();
 c.save();c.translate(z,y);c.rotate(R(-.4,.32));for(let j=0;j<15;j++){
 let f=j%2?1:-1,a=j*2.65,dd=l*R(.8,1.1);c.fillStyle='rgb('+[dd*236,dd*170,dd*102].map(floor).join()+')';c.beginPath();c.ellipse(f*2.3,a,1.9,4.5,f*.41,0,TAU);c.fill();c.lineWidth=.72;c.strokeStyle=c.fillStyle;c.beginPath();c.moveTo(f*2.6,a);c.lineTo(f*8.4,a-16);c.stroke()
 }c.restore()
 }
 });
}
function foliageM(pine,far=false){return mat((pine?'conifer':'crown')+far,`
 vec4 m=texture2D(al,st);if(m.a<(aa>.5?.234:.348))discard;
 vec3 leaf=T3(extra,st*1.27+v.r*.17);
 leaf=mix(leaf,dot(leaf,vec3(.23,.67,.10))*vec3(.83,1.03,.52),.31);
 float lit=.68+.71*m.r+.35*mottled(P);
 C=leaf*lit*v*vec3(.87,.94,1.04);
 C*=mix(.68,1.20,st.y); C*=.87+.22*n(P.xz*.17+P.yy*.14);
 C=mix(C,vec3(.126,.204,.076)*v*lit,.147);
 C*=.86+.29*n(P.xz*1.116+P.yy*1.8); C=C/(1.+max(.0,C.g-.31)*.63);
 C+=vec3(.10,.064,.004)*smoothstep(.52,.98,st.y)*max(0.,m.r-.44)*v;
 C*=mix(.96,.53,ambient);
 float back=pow(max(0.,dot(normalize(D),sun)),4.);
 C+=vec3(.23,.216,.118)*back*pow(m.r,2.)*smoothstep(.24,.91,st.y);
 `,pine?'sprig':'crown',pine?'pine':'leaves','stone',far?0:pine?2:1)}
function barkM(){return solid(mat('trunk',`
 C=(T3(al,st)*.65+T3(extra,vec2(st.x*2.,st.y*.29))*.32)*v;
 C*=.42+.52*abs(dot(W,sun))+.8*mottled(P);
 C*=mix(1.,.59,ambient); C*=.71+.58*n(vec2(st.x*58.,st.y*2.4)); C+=vec3(.064,.077,.027)*smoothstep(.6,.8,grain(P.xy*.63+P.zz*.19))*(1.-smoothstep(.22,.88,P.y));
 `,'bark','basalt'))}
function tube(b,x,y,s,X,Y,S,r,top,k=1,n=6,root=false){
 let dx=X-x,dy=Y-y,ds=S-s,L=hypot(dx,dy,ds)||1;dx/=L;dy/=L;ds/=L;
 let a=atan2(ds,dx),u=sin(a),w=-cos(a),vx=-dy*w,vy=dx*w-ds*u,vz=dy*u;
 b.grid(n,root?4:1,(i,j)=>{let t=root?[0,.034,.16,.58,1][round(j*4)]:j;let rad=mix(r,top,t)*(root?1+1.18*exp(-t*23):1);
 let A=TAU*i,ct=cos(A)*rad,st=sin(A)*rad,g=k*(root?.59+t*.72:1);
 b.pt(mix(x,X,t)+u*ct+vx*st,mix(y,Y,t)+vy*st,mix(s,S,t)+w*ct+vz*st,i*2,j*L*.37,g)})
}
// A single quad or segmented ribbon is instanced per spatial patch. Each patch
// has explicit conservative bounds (including breeze), so both the main and
// reflection cameras can reject full tiles before submitting foliage.
class WindPatches {
 constructor(cell=18){this.cell=cell;this.chunks=new Map()}
 card(x,y,s,w,h,a,r,g=r,b=r,dx=0,ds=0,sl=0){
  const cell=max(this.cell,hypot(x,s)*.175);
  let key=floor(x/cell)+':'+floor(s/cell)+':'+floor(hypot(x,s)/max(150,cell*1.45));
  let c=this.chunks.get(key);
  if(!c){c={root:[],axis:[],lift:[],tint:[],lo:[1e6,1e6,1e6],hi:[-1e6,-1e6,-1e6]};this.chunks.set(key,c)}
  let xw=w*cos(a),zw=-w*sin(a);
  c.root.push(x,y,-s);c.axis.push(xw,zw,sl);c.lift.push(dx,h,-ds);c.tint.push(r,g,b);
  let p=[x,y,-s],e=[abs(xw)*.5+abs(dx)+.49,abs(sl)+.17,abs(zw)*.5+abs(ds)+.28];
  for(let j=0;j<3;j++){c.lo[j]=min(c.lo[j],p[j]-e[j]);c.hi[j]=max(c.hi[j],p[j]+e[j]+(j===1?h:0))}
 }
 finish(m,parent=scene,maxDistance=0){
  m.defines.PATCHED=1;m.alphaToCoverage=true;
  const h=m.defines.BREEZE===3?2:1;
  let quads=new T.PlaneGeometry(1,1,1,h);quads.translate(0,.5,0);
  let objs=[];
  for(let c of this.chunks.values()){
   let g=new T.InstancedBufferGeometry();g.setIndex(quads.index);
   for(let k of ['position','uv','normal'])g.setAttribute(k,quads.attributes[k]);
   for(let k of ['root','axis','lift','tint'])g.setAttribute(k,new T.InstancedBufferAttribute(new Float32Array(c[k]),3));
   g.instanceCount=c.root.length/3;g.boundingBox=new T.Box3(new T.Vector3(...c.lo),new T.Vector3(...c.hi));
   g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere());let obj=mesh(g,m,parent);objs.push(obj)
  }
  this.chunks.clear();
  if(maxDistance)movers.push(()=>{for(let o of objs)o.visible=o.geometry.boundingBox.distanceToPoint(cam.position)<maxDistance});
  return objs
 }
}
class Grove{
 constructor(){this.tr=new Batch();this.leaf=new WindPatches(28);this.pine=new WindPatches(26);this.shrub=new WindPatches(21);this.tips=new WindPatches(25);this.closeSpruce=[]}
 bush(x,y,s,d,k=1){for(let i=0;i<3;i++)this.leaf.card(x,y,s,d,d*R(.74,1.22),i*1.046+R(-.27,.27),k,k*1.14,k,0,0,R(-.12,.12)*d)}
 tree(x,y,s,h=14,type=0,k=1,lod=1,thin=false){
 let r=h*R(.011,.021)*(type===2?.73:1),xx=R(-.055,.055)*h,ss=R(-.043,.043)*h;
 if(lod>=0){tube(this.tr,x,y-.23,s,x+xx,y+h,s+ss,r,r*.11,k,lod===0?3:thin?6:8,lod!==0);
 if(lod===2)for(let i=0;i<6;i++){let a=R(0,TAU),d=R(3,8)*r;tube(this.tr,x,y+r*1.42,s,x+cos(a)*d,y-.12,s+sin(a)*d,.62*r,.02,k)}
 }
 if(!type||type===2){
 // The silhouette and bark forks continue beyond the dense leaf masses.
 if(lod===2){
  let saved=seed;seed=(hash(round(x*27),round(s*13))*4294967295)>>>0;
  for(let j=0;j<7;j++){
   let a=j*2.4+R(-.24,.22),v=.37+j*.054;
   let x0=x+xx*v,y0=y+h*v,s0=s+ss*v,ww=h*R(.075,.18);
   let x1=x0+ww*cos(a),y1=y0+h*R(.08,.168),s1=s0+ww*sin(a);
   tube(this.tr,x0,y0,s0,x1,y1,s1,.31*r,.103*r,k,5);
   for(let i=0;i<2;i++){
    let ang=a+(i?1:-1)*R(.26,1.08),l=ww*R(.19,.6);
    let X=x1+cos(ang)*l,Y=y1+R(.6,1.96),S=s1+sin(ang)*l;
    tube(this.tr,x1,y1,s1,X,Y,S,r*.102,r*.018,k,4);
    let size=h*R(.048,.105);
    this.tips.card(X-.11*cos(ang),Y-.56*size,S-.11*sin(ang),size,h*R(.049,.084),a+.72*i,k,k*1.09,k*.96,0,0,R(-.18,.18));
   }
  }
  seed=saved;
 }
 }
 if(type===1){
 if(lod===2 && ((thin&&abs(x-1.85*sin(s*.081))<6.2&&s>-4&&s<62)||(!thin&&abs(x)<23&&s<77&&s>-14)))
  this.closeSpruce.push({x,y,s,h,xx,ss,thin,k});
 let n=lod===2?19:lod?10:6;
 for(let i=0;i<n;i++){
 let f=i/(n-1),v=.975-f*(thin?.43:.745),d=h*(.055+.40*pow(f,.76))*R(.65,1.16),w=R(.75,1.22)*k*(1.28-.49*f);
 for(let j=0;j<(lod===2?5:lod?3:2);j++){
 let a=i*2.4+j*PI/(lod===2?5:lod?3:2);
 this.pine.card(x+xx*v,y+h*v-d*.32,s+ss*v,d,d*.43,a,w,w*1.03,w,R(-.085,.085)*d,R(-.055,.055)*d,R(-.085,.085)*d)
 }
 }
 if(!thin)for(let j=0;j<5;j++)this.leaf.card(x+xx,y+h*(.29+j*.13),s+ss,h*(.28-j*.044),h*.23,j*2,k*.74,k*.81,k*.7)
 }else{
 let width=type===2?.15:thin?.20:.287;let cnt=lod===2?16:lod?8:3;
 for(let i=0;i<cnt;i++){
 let t=(i+.25)/cnt,l=i?R(.4,1):0,ang=i*2.4+h,rad=h*width*l*.72,ht=h*(i?R(.57,.88):.91),cx=x+cos(ang)*rad+xx*.73,cz=s+sin(ang)*rad+ss*.73;
 let scale=h*width*(lod===0?1.95:R(.85,1.34)),shade=k*R(.78,1.22)*(.56+.59*(ht/h))*(1+.18*cos(ang));
 if(lod===2&&i%2===0)tube(this.tr,x+xx*.42,y+ht*.7,s+ss*.42,cx,y+ht,cz,r*.39,r*.046,k,4);
 for(let j=0;j<2;j++)this.leaf.card(cx,y+ht-scale*.47,cz,scale,scale*(type===2?1.67:1),ang+j*PI/2,shade,shade*1.09,shade*1.04,sin(ang)*scale*.18,cos(ang)*scale*.22,R(-.19,.19)*scale)
 }}
 }
 finish(){if(this.closeSpruce.length)boughs(this.closeSpruce);this.tr.finish(barkM(),scene,true);this.leaf.finish(foliageM(false));this.tips.finish(foliageM(false),scene,44);this.pine.finish(foliageM(true));this.shrub.finish(grassM(false))}
}
function grassM(ear){return mat('stems'+ear,`
 vec4 t=texture2D(al,st);if(t.a<(aa>.5?.22:.33))discard;
 C=t.rgb*v*(.43+.60*st.y); C*=.88+.235*n(q*.46);
 `,ear?'grain':'grass','pine','stone',ear?3:4)}

