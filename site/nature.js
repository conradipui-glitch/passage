// PASSAGE / second pass: geometry at the scale of a grain, a twig and a cone.
// Additional plant populations use isolated seeds: the original route is unchanged.
function seeded(n,fn){let saved=seed;seed=n;try{return fn()}finally{seed=saved}}
function prototypeOf(b,material,normal=true){
 let temp=b.finish(material,new T.Group(),normal);return temp.geometry
}
function populate(g,m,instances,limit=0,pad=.52){
 let im=new T.InstancedMesh(g,m,instances.length);
 for(let i=0;i<instances.length;i++){
  let [matrix,r,g,b]=instances[i];im.setMatrixAt(i,matrix);
  im.setColorAt(i,new T.Color().setRGB(r,g,b))
 }
 im.computeBoundingSphere();im.boundingSphere.radius+=pad;
 if(limit)movers.push(()=>{im.visible=im.boundingSphere.distanceToPoint(cam.position)<limit});
 scene.add(im);return im
}
const transform=(x,y,s,ax=0,ay=0,az=0,w=1,h=w,d=w)=>new T.Matrix4().compose(V(x,y,s),new T.Quaternion().setFromEuler(new T.Euler(ax,ay,az,'YXZ')),new T.Vector3(w,h,d));
function cerealHeads(h,horses){
 seeded(71121,()=>{
 let m=mat('barley kernels',`
 float facing=abs(dot(W,sun));
 C=v*vec3(.815,.495,.234)*(.72+.19*facing+.135*st.y);
 C+=vec3(.081,.048,.011)*st.y*pow(max(0.,dot(-normalize(D),normalize(sun))),3.);
 `,'grain','grass','stone',3);
 let b=new Batch(),sp=(x,y,z,v)=>b.pt(x,y,z,.5,clamp(y/.87),v);
 const limb=(x,y,z,X,Y,Z,r,k)=>{
  let i=sp(x-r,y,z,k);sp(x+r,y,z,k);sp(X,Y,Z,k*1.19);b.i.push(i,i+1,i+2)
 };
 // A curved stalk plus pairs of kernels and fine glassy awns, not a painted field.
 for(let i of [0,1]){
  let k=i*PI/2;
  b.grid(1,4,(u,t)=>{let z=(u-.5)*.009;
   sp(.061*t*t+cos(k)*z,t*.97,sin(k)*z,.35+.61*t)})
 }
 for(let i=0;i<15;i++){
  let f=i/15,a=i*2.39996,z=.0125*(1-.43*f),x=.059+.039*f,y=.924+.195*f;
  let k=.87+.22*R(),dx=cos(a)*z,dz=sin(a)*z;
  let o=sp(x,y,0,k*.66);
  sp(x+dx*1.21-dz*.62,y+.018,dz*1.21+dx*.62,k);
  sp(x+dx*1.21+dz*.62,y+.018,dz*1.21-dx*.62,k);
  sp(x+dx*1.77,y+.044,dz*1.77,k*1.123);
  sp(x+dx*1.52,y+.027,dz*1.52,k*1.11);
  b.i.push(o,o+1,o+4,o,o+4,o+2,o+1,o+3,o+4,o+4,o+3,o+2);
  limb(x+dx*1.65,y+.034,dz*1.65,x+dx*4+.024,y+.126,dz*4,.00159,k*1.11)
 }
 let g=prototypeOf(b,m);
 for(let j=0;j<(horses?1:11);j++)for(let side of [-1,1]){
  let instances=[];
  for(let i=0;i<(horses?2380:805);i++){
   let x=side*R(.0,horses?12.5:6.41),s=horses?R(-1.42,6.42):R(-1,5)+j*6;
   if(abs(abs(x)-.901)<.35)continue;
   let sc=R(.72,1.22),x0=h(x,s),k=R(.85,1.13);
   instances.push([transform(x,x0-.012,s,R(-.15,.15),R(0,TAU),R(-.19,.14),sc,R(.85,1.125),sc),k,k*R(.93,1.07),k*.87])
  }
  populate(g,m,instances,horses?0:17)
 }
 })
}
function tallMeadow(h){
 seeded(22931,()=>{
 let grass=new WindPatches(9);
 for(let j=0;j<8250;j++){
  let x=R(-18,18),s=R(-2,42),k=.58+fb(x*.19,s*.17);
  grass.card(x,h(x,s),s,R(.34,.9),R(.67,.91),R(0,PI),k*.91,k*.95,k*.67,.096,.056)
 }
 grass.finish(grassM(false),scene,27)
 })
}
function understory(h){
 seeded(11868,()=>{
 const f=mat('fern leaves',`
 C=v*vec3(.114,.209,.047)*(.72+.58*abs(dot(W,sun))+.72*mottled(P));
 C+=vec3(.029,.038,.006)*st.y;
 `,'leaves','bark','stone',7);
 let ferns=new Batch();
 for(let j=0;j<6;j++){
  let a=j*2.4,dx=cos(a),ds=sin(a),H=R(.33,.68),l=R(.36,.82);
  let at=t=>[dx*t*l,t*H+.19*sin(t*PI),ds*t*l];
  for(let k=0;k<12;k++){
   let t=k/12,[x,y,s]=at(t),[X,Y,S]=at((k+1)/12);
   let n=ferns.pt(x-.008,y,s,0,t,.72);ferns.pt(x+.008,y,s,1,t,.87);
   ferns.pt(X+.007,Y,S,1,t+.083,.93);ferns.pt(X-.007,Y,S,0,t+.083,1.1);ferns.face(n,n+1,n+2,n+3);
   if(k<2)continue;
   for(let side of [-1,1]){
    let w=side*.106*(1.-.69*t),W=.074*(1.2-t),n=ferns.pt(x,y,s,0,t,.66);
    ferns.pt(x+dx*.034-ds*w*.64,y+.031,s+ds*.034+dx*w*.64,1,t,.96);
    ferns.pt(x+dx*W-ds*w*1.42,y+.036,s+ds*W+dx*w*1.42,1,t,1.45);
    ferns.pt(x+dx*W*.91,y+.008,s+ds*W*.91,0,t,1.02);ferns.face(n,n+1,n+2,n+3)
   }
  }
 }
 let gf=prototypeOf(ferns,f),l=new Batch(),lm=mat('forest litter',`
 C=v*vec3(.322,.173,.061)*(.55+.91*mottled(P))*(.71+.29*st.y);
 `);
 let o=l.pt(-.028,.01,.0,0,0,.92);l.pt(0,.012,.071,.5,1,.94);l.pt(.033,.006,-.012,1,0,1.1);l.pt(0,.002,-.054,.5,.2,.68);l.face(o,o+1,o+2,o+3);
 let glf=prototypeOf(l,lm);
 for(let k=0;k<7;k++){
  let leaves=[],fronds=[];
  for(let i=0;i<3240;i++){
   let s=R(-3.,7.1)+k*10,x=(i%2?1:-1)*R(.47,7.8)+1.85*sin(s*.081),y=h(x,s);
   let c=R(.34,1.39);
   if(abs(x-1.85*sin(s*.081))<1.22&&R()<.84)continue;
   leaves.push([transform(x,y+.014,s,R(-.106,.105),R(0,TAU),R(-.09,.098),R(.69,1.55)),c,c*R(.68,1.15),c]);
   if(i<43&&abs(x-1.85*sin(s*.081))>1.53)fronds.push([transform(x,y-.055,s,0,R(0,TAU),0,R(.41,1.58)),c,c*1.03,c*.79])
  }
  populate(gf,f,fronds,21);populate(glf,lm,leaves,19)
 }
 })
}
function reedBeds(h,center,kind){
 seeded(34499,()=>{
 let r=new WindPatches(13),b=new Batch();
 for(let i=0;i<3600;i++){
  let s=R(-8,84),x=center(s)+(R()<.5?-1:1)*R(5.,11.7);
  if(kind!=='river'){
   let a=R(0,TAU),rr=R(20.8,24.1);x=cos(a)*rr/.86;s=13+rr*sin(a)
  }
  let y=h(x,s);
  if(y<-.158||y>.61||fb(x*.31+4,s*.29)<.45)continue;
  let k=R(.34,.69),sz=R(.12,.56);
  r.card(x,y-.018,s,sz*1.67,sz,R(0,PI),k,k*1.48,k,.09,.048);
  if(i%7===1)tube(b,x,y,s,x+.088,y+.47,s-.01,.013,.003,1.,4)
 }
 r.finish(grassM(false));b.finish(barkM(),scene,true)
 })
}

// The leader, drooping branchlets and the pendant cones use one deformation
// field so that the cone stems and their parent branches never drift apart.
function norwaySpruce(){
 seeded(83139,()=>{
 const wood=solid(mat('spruce wood',`
 C=(T3(al,st*vec2(1.,3.))*vec3(.71,.67,.41)+vec3(.043,.031,.012))*v;
 C*=.53+.65*max(0.,dot(W,sun))+.26*mottled(P);`,'bark','stone','stone',5));
 const leaf=mat('spruce needles',`
 float lit=.41+.49*abs(dot(W,sun))+.29*mottled(P)+.12*n(P.xy*16.+P.z*19.);
 C=v*lit;C+=vec3(.037,.036,.006)*st.y*st.y;
 float rim=pow(max(0.,dot(normalize(D),sun)),6.);
 C+=vec3(.19,.178,.076)*rim*st.y*st.y;
 C*=.96+.12*n(P.xy*28.+P.zz*11.);
 `,'sprig','bark','stone',6);
 const coneMat=solid(mat('spruce cone scales',`
 float mask=sin(st.y*109.96+sin(st.x*56.55+st.y*35.)*1.63);
 float glow=.56+.53*max(.0,dot(W,sun))+.26*mottled(P);
 C=v*glow*(.9+.12*mask+.065*n(st*124.));
 C+=vec3(.093,.057,.032)*smoothstep(.69,1.,mask)*glow;`,'sprig','bark','stone',5));
 const trunk=new Batch(),needles=new Batch(),cone=new Batch();
 const sprigs=[],fruit=[];
 // A ring of staggered needles following a twig in local +Y. Each leaf tapers.
 tube(needles,0,0,0,0,.96,0,.046,.016,.57,5);
 for(let i=0;i<106;i++){
  let y=.002+.955*i/83,a=i*2.39996+R(-.31,.31),r=R(.082,.163)*(1.-.65*y**4),u=R(.054,.176);
  let side=R(.011,.022);
  let v=R(.66,1.24)*(.75+.41*y);
  let o=needles.pt(sin(a)*side,y,-cos(a)*side,0,0,v*.42);
  needles.pt(-sin(a)*side,y,cos(a)*side,1,0,v*.68);
  needles.pt(cos(a)*r,y+u,sin(a)*r,.5,1,v*1.43);needles.i.push(o,o+1,o+2)
 }
 let twigGeo=prototypeOf(needles,leaf);
 // Overlapping helical scales. The cone grows down the Y axis.
 cone.grid(25,42,(u,t)=>{
  let a=u*TAU,taper=pow(sin(PI*t),.52)*(1.26-.51*t);
  let bump=sin(t*PI*35+1.69*sin(a*9+t*35));
  let r=(.096+.006*bump)*taper;
  cone.pt(r*cos(a),-.623*t,-r*sin(a),u,t,.71+.43*t+.065*bump)
 });
 let coneGeo=prototypeOf(cone,coneMat);
 function sprig(start,end,width,light){
  const d=V(...end).sub(V(...start)),l=d.length();
  let q=new T.Quaternion().setFromUnitVectors(V(0,1),d.normalize());
  let matrix=new T.Matrix4().compose(V(...start),q,V(width*1.37,l,-width*1.37));
  sprigs.push([matrix,light*.239,light*.328,light*.073]);
 }
 const trunkAt=y=>[.108*cos(.552*y),y,8+.133*sin(.71*y)];
 for(let j=0;j<32;j++)tube(trunk,...trunkAt(j),...trunkAt(j+1),.025+(32-j)*.012,.024+(31-j)*.012,1,9);
 sprig(trunkAt(31.74),[.061,32.51,8.01],.395,1.36);
 for(let j=0;j<30;j++){
  let drop=.15+j*.461+R(-.079,.079),h=32-drop;
  let count=j===0?4:5+(j%3);
  for(let i=0;i<count;i++){
   let a=i*TAU/count+2.4*j+R(-.194,.194),l=(.29+.294*drop+R(.0,.32))*R(.78,1.11),sag=min(.43,drop*.099);
   let [x,y,s]=trunkAt(h),k=R(.83,1.18)*(.73+.54*clamp(1-drop/11.))*(1.+.17*cos(a));
   let at=t=>{
    let d=l*t,ang=a+.083*t*sin(j+i);
    return [x+cos(ang)*d,h+d*(.32-sag)-.14*l*sin(t*PI)+.06*t**4,s+sin(ang)*d]
   };
   for(let j=0;j<4;j++)tube(trunk,...at(j*.25),...at((j+1)*.25),l*.013*(1-j*.19)+.008,l*.013*(.8-j*.19)+.005,k,5);
   let shoots=4+floor(min(1.3,l)*9.1);
   for(let j=0;j<shoots;j++){
    const t=j/shoots,p=at(t),end=at((j+1.2)/shoots);
    sprig(p,end,min(.55,l*.128+.26),k*.97);
    for(let side of [-1,1]){
     const f=R(.52,.98)*(1.-.54*t**3),span=f*min(.54,l*.539);
     const droop=j===0?.06:(.55+.72*sag)*smooth((drop-.7)/3.);
     let b=a+side*R(.58,1.32),q=[p[0]+cos(b)*span,p[1]+span*(.52+.29*t-droop)+R(-.075,.065),p[2]+sin(b)*span];
     sprig(p,q,.27+.31*f,k*R(.73,1.17));
     if(drop>1.2&&j%2===1){
      let r=[q[0]+cos(b)*span*.216,q[1]-span*R(.85,2.21),q[2]+sin(b)*.151];
      sprig(q,r,R(.326,.51),k*.86)
     }
    }
   }
   sprig(at(.94),[at(1)[0]+.16*cos(a),at(1)[1]+.12,at(1)[2]+.16*sin(a)],.35,k*1.3);
   if(drop>.83&&drop<7.91&&R()<(drop<3?.67:.39))for(let j=0;j<(drop<3.6?3:2);j++){
    const p=at(R(.57,1.)),q=[p[0]+(j-1)*.162+R(-.078,.079),p[1]-R(.028,.235),p[2]+R(-.151,.18)];
    tube(trunk,...p,...q,.014,.011,.8,4);
    let k=R(.83,1.24),L=R(.74,1.066);
    fruit.push([transform(...q,R(-.13,.14),a,R(-.17,.194),L*.688,L,L*.688),k*.455,k*.271,k*.193])
   }
  }
 }
 trunk.finish(wood,scene,true);populate(coneGeo,coneMat,fruit);
 // Lower hidden layers are rejected independently of the sunlit leader.
 for(let i=0;i<sprigs.length;i+=860)populate(twigGeo,leaf,sprigs.slice(i,i+860),19)
 })
}

// Near the path, light breaks across a second tier of real needle geometry.
// Every bough originates on the lean of an existing trunk, never in empty air.
function boughs(trees){
 seeded(53794,()=>{
 let wood=new Batch(),sprig=new Batch();
 const stemMat=solid(mat('bough bark',`
 C=vec3(.104,.067,.033)*v*(.58+abs(dot(W,sun))*.6);
 `,'bark','gravel','bark',8));
 const m=mat('near spruce twigs',`
 C=v*vec3(.157,.244,.06)*(.48+.66*abs(dot(W,sun))+.47*mottled(P)); C*=1.-ambient*.34;
 `,'pine','sprig','bark',8);
 tube(sprig,0,0,0,0,.983,0,.038,.009,.52,4);
 for(let j=0;j<41;j++){
  let a=j*2.4,y=j/41,r=(.096+.019*R())*(1.-.63*y**5),dx=.029*sin(a),ds=.029*cos(a);
  let k=R(.72,1.51);
  let o=sprig.pt(dx,y,-ds,0,0,.54*k);
  sprig.pt(-dx,y,ds,1,0,k);sprig.pt(r*cos(a),y+R(.056,.191),r*sin(a),.5,1,1.56*k);sprig.i.push(o,o+1,o+2)
 }
 let g=prototypeOf(sprig,m),patches=new Map();
 for(let {x,y,s,h,xx,ss,thin,k} of trees){
  let center=thin?1.85*sin(s*.081):0;
  let dist=abs(x-center),count=thin?5:3;
  for(let n=0;n<count;n++){
   let ht=thin?R(3.4,6.4)+n*.35:R(.27,.47)*h;
   let a=(center<x?PI:0)+R(-1.15,1.15);
   let w=thin?min(R(1.49,3.42),dist-.86):min(R(1.12,3.81),dist*.49);
   if(w<.72)continue;
   let at=t=>[x+xx*ht/h+t*w*cos(a),y+ht-.31*t*w+.11*sin(t*5.33),s+ss*ht/h+t*w*sin(a)];
   const key=floor(s/13)+':'+floor(x/14);
   if(!patches.has(key))patches.set(key,[]);
   let rows=patches.get(key);
   for(let i=0;i<3;i++)tube(wood,...at(i/3),...at((i+1)/3),.051-.013*i,.037-.014*i,k,5);
   for(let i=0;i<13;i++){
    let t=i/13,p=at(t);
    for(let side of [-1,1]){
     let ang=a+side*R(.44,1.34),l=R(.35,.72)*(1.13-.41*t),le=R(.37,.98);
     let d=V(l*cos(ang),-le*l,l*sin(ang)),len=d.length();
     let q=new T.Quaternion().setFromUnitVectors(V(0,1),d.normalize());
     let matrix=new T.Matrix4().compose(V(...p),q,V(.81,len,-.81));
     rows.push([matrix,k*.87,k,k*.9]);
    }
   }
  }
 }
 wood.finish(stemMat,scene,true);
 for(let chunk of patches.values())populate(g,m,chunk,24)
 })
}

