// Tunnel: interlocking inner arch and two sloped collars, scree, hikers, dog
function cave(){
 let g=new Grove(),rocks=new Batch(),arch=new Batch(),mouth=new Batch();
 let h=(x,s)=>-.06+min(3.8,pow(max(0,abs(x)-2.08),1.24)*.17)*smooth((s+21)/13)+.15*(fb(x*.3,s*.24)-.46);
 ground(-72,72,-64,112,222,284,h,mat('caveFloor',`
 float t=abs(q.x-.16*sin(q.y*.87)-.26*sin(q.y*1.46));
 float creek=smoothstep(.025,.26,t+.23*n(q*5.1));
 vec3 ochre=T3(extra,q*.26)*vec3(.66,.51,.41)*(.81+.38*n(q*4.9));
 vec3 gravel=T3(al,q*.38)*(.67+.60*T3(al,q*.94).r);
 C=mix(ochre,gravel,smoothstep(.93,2.44,t+.83*grain(q*.69)));
 C=mix(vec3(.229,.174,.143),C,creek); C*=.82+.30*n(q*17.)+.1*n(q*31.1+17.); C+=.158*(T3(al,q*1.48)-.37);
 float wet=smoothstep(.31,.62,grain(q*1.84))*(1.-smoothstep(.11,1.22,t));
 C=mix(C,C*vec3(.67,.691,.72)+vec3(.057,.068,.082)*smoothstep(.04,.21,wet),.49*wet);C*=.76+.33*mottled(P);
 float tram=abs(t-.91+.16*sin(.54*q.y));
 float track=(1.-smoothstep(.085,.29,tram))*(.4+.49*n(q*7.9));
 C*=1.-.27*track;
 C+=.135*(T3(al,q*3.59+vec2(.31,.18))-.4)*(1.-smoothstep(5.,17.,dist));
 float puddle=smoothstep(.39,.57,grain(q*1.6)+track*.146);
 C=mix(C,C*vec3(.53,.58,.65)+vec3(.014,.028,.05),puddle*.86);
 `,'gravel','sand'));
 function ring(a,s){let cs=cos(a),sn=sin(a),d=1.+.25*(fb(cs*3+17+s*.28,sn*3-7+s*.21)-.5)+.061*noise(a*6,s*2);
 return [2.48*cs*d+.17*sin(s*.34),1.31+sn*2.79*d]}
 arch.grid(110,213,(u,v)=>{
 let a=u*TAU-PI*.5,s=v*23.,[x,y]=ring(a,s),val=.89+.23*noise(4*u,8*v);
 arch.pt(x,y,s,u,v,val,val,val*1.1)
 });
 arch.finish(stoneM(),scene,true).renderOrder=-8;
 for(let end of [0,23]){
 let sign=end?1:-1;
 mouth.grid(110,49,(u,v)=>{
 let a=u*TAU-PI*.5,[X,Y]=ring(a,end),x=X*(1+5.05*v),y=(Y-1.31)*(1+4.14*v)+1.31;
 let k=fb(x*.86,y*.86),z=end+sign*(sin(PI*v)*3.5*(k-.48)+.35*v-3.8*v*v);
 let t=(.42+.98*smooth(v*9))*(.54+k);
 mouth.pt(x,y,z,u,v,t,t,t*.98)
 });
 for(let i=0;i<33;i++){
 let a=R(-.16,PI+.16),r=R(5.33,12.64),x=cos(a)*r,y=1.44+sin(a)*r,s=end-sign*R(1.29,3);
 crag(rocks,x,y,s,min(r-3.5,R(1.56,4.4)),min(r-3.23,R(3.6,6)),R(1.14,3.81),R(.64,1.7),14,R(-.095,.096))}
 }
 mouth.finish(stoneM(),scene,true).renderOrder=-7;
 for(let i=0;i<34;i++){
 let side=i%2===0?1:-1,s=R(0,23);
 crag(rocks,side*R(9.2,13),4.51,s,R(3.1,5.3),R(5.1,9.8),R(3.46,7),R(.61,1.34),14)
 }
 for(let i=0;i<460;i++){
 let x=R(-43,43),s=R(-43,83);
 if((abs(x)<12&&s<47)||(x>4&&x<23&&s<24&&s>-23))continue;
 g.tree(x,h(x,s)-.37,s,R(9,24),R()>.45?1:0,R(.78,1.63),abs(x)>25?0:1);
 if(R()<.54)g.bush(x,h(x,s)-.47,s,R(2,5.1),1.26)}
 for(let i=0;i<77;i++){
 let x=R(4.12,9)*(i%2?1:-1),s=R()<.62?R(-37,-10):R(29,53);
 g.bush(x,h(x,s)-.43,s,R(2,4.6),R(.89,1.66))}
 for(let i=0;i<252;i++){
 let x=R(-8,8),s=R(-25,43);
 if(abs(x)<1.9||(s>0&&s<23))continue;debris(rocks,h,x,s,R(.041,.32),R(.62,1.59))}
 rocks.finish(stoneM(),scene,true);g.finish();
 seeded(14718,()=>{
  let b=new Batch();
  for(let i=0;i<1547;i++){
   let a=R(0,PI),d=R(1,10.1),x=cos(a)*d,s=-sin(a)*d-1.45;
   if(abs(x)<.73&&R()<.71)continue;
   let size=R(.013,.092)*(abs(x)>2.1?1:.71);
   let y=h(x,s);crag(b,x,y+.013,s,size,size*R(.32,.53),size*.71,R(.58,1.43),3,R(0,PI))
  }
  b.finish(stoneM(),scene,true)
 });
 seeded(71727,()=>{
   let groundStone=new Batch();
   for(let j=0;j<1750;j++){
    let side=R()<.5?-1:1,x=side*(.21+1.93*sqrt(R())),z=R(-2.2,31.8);
    let radius=(.014+.084*R()**3)*(.37+.64*abs(x)*.5);
    crag(groundStone,x,h(x,z)+.002,z,radius,radius*R(.31,.73),radius*.81,R(.68,1.3),3,R(0,PI));
   }
   groundStone.finish(stoneM(),scene,true);
   const casing=new T.MeshStandardMaterial({color:0x151619,metalness:.63,roughness:.36});
   const core=new T.MeshBasicMaterial({color:new T.Color(1,.74,.36)});
   const aura=canvas('amber',128,128,(c,w,h)=>{
    const g=c.createRadialGradient(64,64,0,64,64,64);
    g.addColorStop(0,'rgba(255,201,126,.81)');g.addColorStop(.13,'rgba(255,162,61,.38)');
    g.addColorStop(.4,'rgba(255,133,33,.1)');g.addColorStop(1,'rgba(255,103,10,0)');
    c.fillStyle=g;c.fillRect(0,0,w,h);
   });
   const halo=new T.SpriteMaterial({map:aura,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.81});
   const footG=new T.CylinderGeometry(.048,.097,.51,12);
   const tubeG=new T.CylinderGeometry(.055,.058,.176,12);
   const capG=new T.CylinderGeometry(.041,.084,.052,12);
   for(let i=0;i<5;i++){
    let side=i%2?1:-1,z=2.1+i*4.7,x=side*1.78;
    let base=group(x,0,z);
    mesh(footG,casing,base).position.y=.19;
    mesh(tubeG,core,base).position.y=.53;
    mesh(capG,casing,base).position.y=.643;
    let glow=new T.Sprite(halo);glow.position.set(-side*.075,.536,.073);
    glow.scale.set(1.13,1.19,1);base.add(glow);
   }
   // Dust is spatial: a shaft reveals motes only between the eye and the opening.
   const points=new Float32Array(530*3);
   for(let j=0;j<points.length;j+=3){points[j]=R(-1.93,1.93);points[j+1]=R(.05,3.8);points[j+2]=-R(.12,23)}
   const geometry=new T.BufferGeometry();
   geometry.setAttribute('position',new T.BufferAttribute(points,3));
   const dust=new T.ShaderMaterial({uniforms:{clock:baseU.clock,pixels:post.uniforms.pixels},transparent:true,depthWrite:false,
    blending:T.AdditiveBlending,vertexShader:`
     uniform float clock;uniform vec2 pixels;varying float strength;
     void main(){
      vec3 p=position;
      p.x+=.12*sin(clock*.7+p.z);p.y+=.19*sin(clock*.43+p.x*2.);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp(.0043*pixels.y/max(.05,-mv.z),1.,5.);
      strength=(.08+.39*exp(-abs(p.z+21.)*.4))*smoothstep(.35,2.,-mv.z)*(1.-smoothstep(8.,21.,-mv.z));
     }`,fragmentShader:`
     varying float strength;
     void main(){gl_FragColor=vec4(1.,.88,.63,strength*(1.-smoothstep(.11,.5,length(gl_PointCoord-.5))));}`
   });
   scene.add(new T.Points(geometry,dust));
 });
 walkingParty(h);
}
// Two walkers and a small running dog. Preserve the white overshirt, cross-body
// camera, white cap, teal shorts and white terrier from the pass at 1:35.
function ovalCut(parent,color,rings,steps=18){
 const b=new Batch();
 b.grid(steps,rings.length-1,(u,v,i,j)=>{
  let [y,x,z,off=0]=rings[j],angle=u*TAU;
  b.pt(x*cos(angle),y,z*sin(angle)+off,u,v)
 });
 return b.finish(material(color),parent,true)
}
function puddle(parent,x,y,s,width,length,alpha=.5){
 let mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{strength:{value:alpha}},
  vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float strength;varying vec2 u;void main(){float r=length((u-.5)*2.);gl_FragColor=vec4(.052,.032,.021,strength*(1.-smoothstep(.0,1.,r)));}'});
 let o=mesh(new T.PlaneGeometry(width,length),mat,parent);o.position.copy(V(x,y,s));o.rotation.x=-PI/2;return o
}
// Merge each rigid section after modelling. Only articulated joints stay separate.
function weldRig(root){
 root.children.filter(o=>o.isGroup).forEach(weldRig);
 let objects=root.children.filter(o=>o.isMesh&&o.material.isMeshLambertMaterial);
 if(objects.length<2)return;
 let p=[],n=[],col=[],idx=[],v=new T.Vector3(),nm=new T.Matrix3();
 for(let o of objects){
  o.updateMatrix();nm.getNormalMatrix(o.matrix);
  let g=o.geometry,c=o.material.color,base=p.length/3;
  for(let i=0;i<g.attributes.position.count;i++){
   v.fromBufferAttribute(g.attributes.position,i).applyMatrix4(o.matrix);p.push(v.x,v.y,v.z);
   v.fromBufferAttribute(g.attributes.normal,i).applyNormalMatrix(nm);n.push(v.x,v.y,v.z);col.push(c.r,c.g,c.b)
  }
  if(g.index){for(let i of g.index.array)idx.push(i+base)}
  else for(let i=base;i<p.length/3;i++)idx.push(i);
  root.remove(o);g.dispose();o.material.dispose()
 }
 let g=new T.BufferGeometry();
 for(let [key,arr] of [['position',p],['normal',n],['color',col]])g.setAttribute(key,new T.Float32BufferAttribute(arr,3));
 g.setIndex(idx);mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),root)
}
function walkingParty(h){
 for(let j of [0,1]){
  const adult=!!j,person=group(),scale=adult?1:.744;
  person.scale.setScalar(scale);
  let body=group(0,.886,0,person),chest=group(0,.0,0,body),head=group(0,.619,-.013,chest);
  let skin=adult?0xc18d75:0xc18561,face=adult?0xdeb39b:0xd99f77;
  let trouser=adult?0xbfcfe1:0x236350,shirt=adult?0xe1e8f2:0x91c1df;
  let hair=adult?0x3b2421:0x6a3821,shoe=adult?0xf4f1ec:0x354871;
  let shadow=puddle(person,-.057,.026,.05,.96,.68,.68);
  let limbs=[],eyes=[];
  // Fitted waist, shoulder seams and a flared shirt hem.
  ovalCut(chest,shirt,[[.012,.181,.131],[.044,.209,.133],[.198,.177,.122],[.382,.211,.14],[.472,.216,.132],[.535,.158,.092],[.547,.065,.065]]);
  rod(chest,skin,[0,.486,0],[0,.616,0],.077,.068,15);
  ell(chest,adult?0x253345:0x719ab3,0,.531,-.015,.104,.022,.096);
  ovalCut(body,trouser,[[-.088,.151,.096],[-.01,.20,.134],[.085,.18,.121]]);
  // Shaped jaw, bridge, ears, hairline and a brim which casts a dark brow.
  ovalCut(head,face,[[-.058,.043,.046,-.044],[-.042,.079,.083,-.017],[.026,.104,.114,-.012],[.104,.113,.103],[.174,.083,.079],[.205,.012,.012]]);
  ell(head,hair,0,.125,.031,.121,.118,.115);
  ell(head,skin,0,.039,-.125,.017,.022,.022);
  ell(head,0x99534a,0,.002,-.117,.031,.006,.008);
  for(let side of [-1,1]){
   ell(head,skin,side*.102,.048,.008,.016,.034,.02);
   let eye=group(side*.044,.067,-.112,head);eyes.push(eye);
   ell(eye,0xece0ce,0,0,0,.019,.009,.008);ell(eye,0x332822,.003,0,-.007,.0086,.009,.004);
   ell(eye,0xefeee0,.004,.003,-.011,.0027,.0027,.0027);
   rod(head,hair,[side*.023,.088,-.109],[side*.064,.091,-.092],.0062,.0041);
   if(adult){
    ell(head,hair,side*.101,.062,.021,.033,.123,.058);
    ell(head,hair,side*.106,-.038,.063,.045,.138,.071);
    ell(head,0xc6a667,side*.114,.015,-.005,.007,.01,.007);
    rod(chest,0x546b7f,[side*.148,.516,.06],[side*.173,.337,-.11],.027,.023,9);
    rod(chest,0x243044,[side*.127,.518,-.101],[side*.068,.215,-.19],.012,.009);
    rod(chest,0xf1f4ff,[side*.117,.518,-.064],[side*.05,.364,-.142],.027,.021)
   }
  }
  if(!adult){
   ell(head,0xd3e1ec,0,.159,.004,.134,.104,.139);
   ell(head,0xf1f3f5,0,.134,-.124,.133,.014,.112);
   ell(head,0xb9cee2,0,.26,0,.018,.013,.018);
   box(head,0x678797,0,.175,-.133,.038,.027,.011);
   for(let i=0;i<4;i++){
    let w=.169-i*.027;
    box(chest,i%2?0xe2e8e6:0x344364,0,.336-i*.042,-.137,w,.021,.014)
   }
  }else{
   ell(head,hair,-.041,.189,-.046,.081,.046,.061);
   ell(head,hair,.045,.193,-.046,.079,.042,.059);
   ell(chest,0x1f2f43,0,.418,-.128,.058,.097,.018);
   ell(chest,0x394459,0,.273,.126,.195,.24,.112);
   box(chest,0x263a4b,0,.205,-.181,.143,.086,.074);
   rod(chest,0x253440,[0,.207,-.188],[0,.207,-.284],.044,.047,14);
   rod(chest,0x7194ae,[0,.207,-.283],[0,.207,-.29],.035,.032,14)
  }
  for(let side of [-1,1]){
   let leg=group(side*.103,-.009,0,body),shin=group(0,-.381,0,leg),foot=group(0,-.392,0,shin);
   ovalCut(leg,trouser,[[-.211,.101,.107],[-.16,.094,.105],[-.058,.102,.116],[.049,.09,.122]]);
   rod(leg,skin,[0,-.18,0],[0,-.39,0],.079,.057,11);
   ell(shin,skin,0,-.015,-.002,.061,.067,.059);
   rod(shin,skin,[0,-.013,0],[0,-.141,.011],.053,.063,12);
   rod(shin,skin,[0,-.134,.01],[0,-.393,0],.063,.036,12);
   rod(shin,adult?0xf1e7d9:0xa3c4c9,[0,-.312,0],[0,-.413,0],.043,.045,12);
   ell(foot,shoe,0,-.031,-.036,.059,.063,.112);
   ell(foot,0xeae6d8,0,-.081,-.048,.062,.018,.123);
   ell(foot,adult?0xf2e7d6:0xacc3da,0,-.031,-.116,.051,.041,.048);
   let shoulder=group(side*.181,.465,0,chest),elbow=group(side*.052,-.287,.0,shoulder);
   ell(shoulder,shirt,0,0,0,.073,.071,.089);
   rod(shoulder,shirt,[0,.01,0],[side*.035,adult?-.25:-.159,0],.078,.069,12);
   rod(shoulder,skin,[side*.026,-.136,0],[side*.052,-.287,0],.055,.039,12);
   rod(elbow,skin,[0,.019,0],[side*.008,-.254,0],.046,.029,12);
   ell(elbow,skin,side*.011,-.284,.002,.035,.058,.037);
   ell(elbow,face,-side*.019,-.27,-.018,.017,.031,.018);
   if(adult&&side<0)rod(elbow,0x27323c,[0,-.201,0],[.01,-.225,0],.041,.039);
   if(!adult)for(let i=0;i<4;i++)rod(leg,0x89a674,[side*.058,-.035-i*.041,-.095],[side*.003,-.06-i*.041,-.11],.009,.005);
   limbs.push({side,leg,shin,foot,shoulder,elbow});
  }
  weldRig(person);

  movers.push(t=>{
   let second=t>=109.36;person.visible=adult||!second;
   let run=adult?0:max(0,t-94.43);
   let dash=clamp(run,0,2.38),active=smooth(dash/.4),d=2.71*(dash-.27*smooth(dash/.53));
   let x=adult?(second?3.82:1.61):-.284+.296*d+.068*sin(d*1.18);
   let s=adult?(second?-13.73:-3.86):-3.36-d;
   person.position.copy(V(x,h(x,s)+.013,s));
   let phase=2.38+dash*10.78;
   body.position.y=.882+active*(.086*abs(cos(phase))-.039)+.006*sin(t*3);
   body.rotation.y=adult?-.109:-.05+.343*active;
   chest.rotation.y=.107*active*sin(phase)+.026*sin(t*2.81);
   chest.rotation.x=.033+.153*active;
   head.rotation.y=adult?-.39*smooth((t-94.27)/.82)+.17*smooth((t-95.63)/.91):-.11-.116*active;
   head.rotation.x=(adult?-.105:.009)-.21*active+.039*sin(2.96*t);
   for(let eye of eyes)eye.scale.y=1.-.963*pow(max(0.,sin(2.03*t+(adult?2.:0.))),226);
   shadow.scale.x=1.-.179*active*abs(cos(phase));
   for(let {side,leg,shin,foot,shoulder,elbow} of limbs){
    let step=sin(phase)*side,drag=max(0,side*cos(phase));
    leg.rotation.x=.067*side-.10+active*(.63*step-.17);
    leg.rotation.z=side*.047;
    shin.rotation.x=.147+active*(.171+1.01*drag);
    foot.rotation.x=-.055+active*(.25*step+.21*drag);
    shoulder.rotation.z=side*(.038+.063*active);
    shoulder.rotation.x=(adult?.019:-.096)-active*.97*step+.057*cos(2.76*t+side);
    elbow.rotation.x=adult?-.79+.11*cos(t*3.1+side):-.31-active*1.14;
    elbow.rotation.z=adult?-.451*side:-.12*side;
   }
  })
 }
 let dog=group(),pet=group(0,.244,0,dog),head=group(.183,.127,0,pet),tail=group(-.196,.053,0,pet),paws=[];
 let cream=0xece7dc,grey=0xbcc5d0;
 puddle(dog,0,.026,0,.89,.37,.67);
 ell(pet,cream,-.017,.02,0,.213,.114,.112);
 ell(head,cream,.044,.03,0,.119,.114,.119);
 ell(head,0xddd7c4,.134,.012,0,.082,.058,.078);
 ell(head,0x1d2028,.201,.034,0,.034,.027,.028);
 seeded(235,()=>{
  for(let j=0;j<29;j++){
   let a=R(0,TAU);
   ell(pet,j%3?cream:grey,R(-.19,.158),.018+.069*cos(a),.064*sin(a),R(.033,.059),R(.034,.068),.044)
  }
 });
 for(let side of [-1,1]){
  ell(head,0x756055,.002,.049,side*.103,.049,.105,.043).rotation.z=.432;
  ell(head,0x23212a,.135,.069,side*.061,.017,.022,.016);
  for(let x of [-.14,.122]){
   let paw=group(x,-.013,side*.062,pet);paws.push(paw);
   rod(paw,cream,[0,.009,0],[0,-.191,0],.048,.029);
   ell(paw,grey,.015,-.205,0,.053,.032,.036)
  }
 }
 rod(tail,cream,[0,0,0],[-.106,.119,0],.031,.028);ell(tail,cream,-.096,.122,0,.053,.041,.038);
 rod(pet,0xa03525,[.116,.074,0],[.13,.102,0],.107,.107,14);weldRig(dog);
 movers.push(t=>{
  dog.visible=t<109.36;let b=smooth((t-94.27)/1.62),x=2.81+1.01*b,s=-3.31-.13*b;
  dog.position.copy(V(x,h(x,s)+.006,s));dog.rotation.y=.093;
  pet.position.y=.24+.021*abs(sin(t*12.7))*sin(PI*b);
  tail.rotation.y=.71*sin(t*16);
  head.rotation.y=-.96+.84*b;head.rotation.z=.23*sin(t*2.33)-.105;
  paws.forEach((p,i)=>p.rotation.z=(i===0||i===3?1:-1)*.61*sin(t*12.7)*sin(PI*b))
 })
}

