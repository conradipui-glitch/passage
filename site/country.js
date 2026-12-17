// Lowland flight, meadow, wind farm and paddock
function fieldHeight(x,s){return .009*max(0,s-60)+max(0,min(1,(s-33)/123))*(fb(x*.014,s*.013)*24+1)}
function fields(mode){
 let farm=mode===1,horses=mode===2,g=new Grove(),h=fieldHeight;
 ground(-400,400,-90,540,130,136,h,mat('furrows'+mode,`
 vec2 uv=q*.12;float green=grain(uv*.14);
 vec3 stalk=T3(al,vec2(q.x*.58,q.y*.195))*(.74+.56*green);
 vec3 lawn=T3(extra,q*.073)*vec3(1.08,1.11,1.18);
 float limit=abs(abs(q.x)-.9);
 float wheel=1.-smoothstep(.13,.29,limit+.055*n(q*13.));
 C=`+(farm||horses?'lawn':'mix(stalk*vec3(1.13,1.2,1.35),lawn*.29,wheel)')+`;
 if(q.y>86.)C=mix(C,lawn,smoothstep(.42,.63,grain(q*.027)));
 C*=.76+.32*grain(q*.35);
 `,'wheat','meadow'));
 if(!horses)for(let i=0;i<550;i++){
 let s=R(83,305),x=R(-214,214);if(s<121&&x>-22&&x<42)continue;
 g.bush(x,h(x,s)-2.4,s,R(7,13),R(.35,.85))}
 if(farm){
 for(let j=0;j<6;j++){let x=R(-19,31),s=R(89,117),y=h(x,s),w=R(6,13);
 box(scene,0x937e6c,x,y+2,s,w,4,6);for(let j=-1;j<=1;j++)box(scene,0x383730,x+j*w*.29,y+2,s-3.04,w*.14,1.6,.04);
 for(let side of [-1,1])box(scene,j%2?0x85352b:0x615653,x,y+4.6,s+side*1.57,w+.6,.22,3.8).rotation.x=side*-.46}
 for(let i=0;i<55;i++){let s=R(45,107),x=R(-46,-21);g.tree(x,h(x,s)-1,s,R(5,14),0,.94,1)}
 }
 let b=new WindPatches(12),f=horses?6.41:79;
 for(let j=0;j<(horses?2000:42100);j++){
 let x=(j%5<2?R(-5,5):R(-28,28)),s=R(-3,f);
 if(!farm&&abs(abs(x)-.90)<.355)continue;
 let y=h(x,s),d=(farm?.61:1.08)*R(.91,1.055),k=R(.78,1.08)*(farm?1.47:1);
 let scale=.43+.57*smooth((abs(x)-1.)/4.);b.card(x,y-.038,s,R(.95,1.56)*scale,d,R(-1.1,1.1),k,k*(farm?.84:.95),k*(farm?.67:.89),.102,.104)}
 if(!horses)for(let i=0;i<24000;i++){let x=R(-89,89),s=R(6,119);if(abs(x)<4.4)continue;let k=R(.82,1.08)*(farm?1.47:1);
 b.card(x,h(x,s)-.08,s,R(1.86,3.51),farm?.61:1.09,R(-.81,.81),k,k*(farm?.84:.95),k*(farm?.67:.89),.104,.133)}
 b.finish(grassM(!farm));
 if(!farm)cerealHeads(h,horses);else tallMeadow(h);
 for(let i=0;i<146;i++){let s=R(107,138),x=R(-166,166);g.bush(x,h(x,s)-2.65,s,R(6,13),R(.44,.72))}
 
 if(horses){
 seeded(7771,()=>{
  let meadow=new WindPatches(12);
  for(let n=0;n<6807;n++){
   let x=R(-30,30),s=R(8.21,26.5),k=R(.41,.84);
   meadow.card(x,.006,s,R(.18,.63),R(.081,.32),R(0,PI),k,k*1.18,k*.78)
  }
  meadow.finish(grassM(false))
 });
 for(let j=0;j<19;j++){
 let x=-100+11.12*j;g.tree(x,0,28,R(14,22),2,1.26,2);
 for(let i=0;i<2;i++)rod(scene,0x594832,[x+i*5.56,0,12],[x+i*5.56,1.11,12],.047);
 }
 for(let y of [.58,1.08])rod(scene,0xb4a68a,[-100,y,12],[105,y,12],.014);
 ground(-124,124,7.1,8.1,1,1,()=>.018,mat('track',`C=T3(al,vec2(q.x*.4,q.y*.2))*.62;`,'gravel'));
 for(let i=0;i<3;i++)pony([-4.7,-1.7,3.6][i],[17.2,14.6,14.5][i],[0x683725,0xbb8b69,0x776057][i],[1.64,1.10,-.34][i],i);
 }
 g.finish()
}
function pony(x,s,c,angle,i){
 const horse=group(x,0,s);horse.rotation.y=-angle;
 const tail=group(0,1.27,.69,horse),neck=group(0,1.18,-.484,horse),head=group(0,.56,-.372,neck),ears=[];
 let mane=i===1?0x50352b:0x241e1c;
 ell(horse,c,0,1.065,0,.359,.359,.793);
 ell(horse,c,0,1.12,.447,.334,.362,.406);ell(horse,c,0,1.168,-.418,.31,.343,.345);
 for(let a of [-1,1])for(let b of [-1,1]){
  let z=.50*b+a*.051,lip=(b===1?.118:.026)*a;
  ell(horse,c,a*.146,.976,z,.166,.313,.192);
  rod(horse,c,[a*.17,.994,z],[a*.195,.566,z+.093*b],.128,.072,12);
  ell(horse,c,a*.195,.566,z+.095*b,.077,.089,.079);
  rod(horse,0x412d22,[a*.195,.566,z+.093*b],[a*.207,.157,z+lip],.06,.043,10);
  ell(horse,i===1&&a<0?0xbfb5a1:0x302625,a*.207,.164,z+lip,.062,.062,.058);
  rod(horse,0x281e19,[a*.207,.161,z+lip],[a*.207,.058,z+lip-.026],.055,.077,11);
  ell(horse,0x201914,a*.207,.043,z+lip-.051,.079,.053,.108)
 }
 rod(neck,c,[0,0,0],[0,.56,-.372],.248,.152,15);
 for(let j=0;j<13;j++){
  let t=j/12;
  ell(neck,mane,.0,.21+t*.46,.086-t*.367,.057,.112,.068);
  rod(neck,mane,[0,.21+t*.46,.086-t*.367],[.114,.058+t*.449,.113-t*.35],.035,.008)
 }
 ell(head,c,0,-.076,-.093,.149,.241,.185);
 rod(head,c,[0,-.121,-.131],[0,-.323,-.332],.134,.097,13);
 ell(head,0x372a24,0,-.332,-.341,.112,.093,.125);
 for(let a of [-1,1]){
  let ear=group(a*.082,.088,-.032,head);ears.push(ear);
  rod(ear,c,[0,0,0],[a*.034,.186,.052],.049,.011);
  ell(head,0x171314,a*.129,-.047,-.187,.021,.027,.033);
  ell(head,0x130f0d,a*.067,-.309,-.424,.022,.017,.024)
 }
 for(let j=0;j<8;j++){
  let x0=.046*sin(j*3.4),z=.251+.087*cos(j*3.4);
  rod(tail,mane,[x0,0,.05],[x0*1.8,-.511,z],.034,.05);
  rod(tail,mane,[x0*1.8,-.511,z],[x0*1.27,-.932-j*.018,z+.01*sin(j)],.048,.014)
 }
 puddle(horse,-.127,.03,.061,1.29,2.38,.68);weldRig(horse);
 movers.push(t=>{
  let a=t-27.86;
  tail.rotation.z=.051*sin(3.1*a+i)+.51*exp(-5.4*(a-.34-i*.65)**2)*sin(7.*a+i);
  neck.rotation.x=.048*sin(t*2+i)+(i===1?.78*smooth((a-.21)/1.74):.053);
  head.rotation.y=.139*sin(t*1.86+i*2.1)+(i===2?-.24:.063);
  ears.forEach((ear,j)=>ear.rotation.x=.29*sin(4.7*t+i*3+j*1.4)*(.5+.5*sin(t*3.1)))
 })
}
function heightFarm(x,s){return (fb(x*.002+12,s*.002+42)-.41)*83*clamp((hypot(x,s)-70)/462)}
function turbines(){
 let h=heightFarm;
 const principal={value:new T.Matrix4()};
 cam.layers.enable(1);
 baseU.rotorInv=principal;
 ground(-2080,2080,-1810,2330,177,177,h,mat('farmland',`
 vec2 w=q+vec2(16.*sin(q.y*.006)+7.*sin(q.y*.017),27.*sin(q.x*.004));
 vec2 field=w/vec2(212.,295.)+vec2(.2,.33);
 vec2 cell=floor(field);vec2 uv=fract(field);
 vec2 e=min(uv,1.-uv)*vec2(212.,295.);
 float rng=n(cell*15.+.5);if(length(cell)<.1)rng=.41;
 float distedge=min(e.x,e.y);
 float bell=3.+2.*sin(w.y*.026);
 float tram=abs(mod(w.x+bell,46.)-15.5);float row=min(abs(tram-1.34),abs(distedge-8.));
 float lane=smoothstep(.95,0.,row)*smoothstep(6.,17.,distedge)+smoothstep(1.,0.,abs(distedge-7.));
 float hedge=1.-smoothstep(.8,3.4,distedge);
 vec3 soil=T3(al,w*.007)*vec3(1.16,1.24,1.34);
 soil*=.943+.12*n(vec2(w.x*.48,w.y*.004));
 vec3 green=T3(extra,w*.017)*vec3(.63,.77,.92);
 C=mix(soil,green,smoothstep(.65,.72,rng))*(.86+.28*rng);
 C=mix(C,green,1.-smoothstep(23.,26.,length(q*vec2(.88,1.2))));
 C=mix(C,vec3(.697,.557,.39),1.-smoothstep(1.15,1.82,abs(q.y-6.-8.*sin(q.x*.0045))));
 C*=1.-.23*lane-.37*hedge;
 C*=.775+.318*grain(w*.007); C*=.87+.22*n(vec2(w.x*.14,w.y*.004));
 C*=.86+.25*grain(q*.00094+.38)+.09*n(w*.012);
 // A moving, projected rotor shadow rather than a frozen three-blade map.
 vec3 oL=(rotorInv*vec4(P,1.)).xyz,rL=(rotorInv*vec4(sun,0.)).xyz;
 if(abs(rL.z)>.023){
  float l=-oL.z/rL.z;
  vec2 foot=(oL+l*rL).xy;
  float rad=length(foot);
  float d=abs(mod(atan(foot.x,foot.y)+1.04719755,2.0943951)-1.04719755)*rad;
  float shadow=1.-smoothstep(0.4,3.35,d+1.7*rad/52.);
  C*=1.-.24*shadow*(1.-smoothstep(49.,54.,rad))*step(0.,l);
 }
 `,'field','meadow'));
 let g=new Grove();
 for(let i=0;i<2100;i++){
 let s=R(-1050,1450),x=(round(R(-5,5))-.2)*212-16*sin(s*.006)-7*sin(s*.017)+R(-4,4);
 if(sin(s*.02+x)>.54||hypot(x,s)<60)continue;
 g.bush(x,h(x,s)-2,s,R(8,16),R(.42,.74))}
 for(let i=0;i<2100;i++){
 let a=R(0,TAU),r=R(415,1350),s=sin(a)*r,x=cos(a)*r;
 g.bush(x,h(x,s)-7,s,R(16,32),.55)}
 for(let i=0;i<790;i++){let s=R(-760,1400),x=R(-1180,1260); s=round(s/295-.33)*295-97-27*sin(x*.004);if(sin(x*.014+s)>.55)continue;g.bush(x,h(x,s)-2.25,s,R(9,21),.49)}
 for(let i=0;i<65;i++){let x=R(-106,47),s=R(16,36)+sin(x*.046)*6;g.bush(x,h(x,s)-1.6,s,R(5,12),.57)}
 g.finish();
 for(let [x,s,a] of [[0,0,.33],[132,383,-.33],[-470,211,.61],[641,563,.72],[-320,-385,.2]]){
 let hub=group(x,h(x,s),s);
 let pole=tint(new T.CylinderGeometry(1.65,3.11,96,40));
 mesh(pole,mat('tower',`float lit=dot(normalize(W),sun);
 float seam=smoothstep(.89,.986,cos(st.y*25.1327));
 C=mix(vec3(.50,.567,.635),vec3(.993,.991,.978),.46+.54*lit);
 C*=1.-.047*seam-.107*exp(-st.y*24.);
 C+=vec3(.065,.067,.071)*pow(max(0.,dot(normalize(sun-normalize(D)),W)),36.);`),hub).position.y=48;
 box(hub,0x1f6d67,15,1.91,-5,5,3.8,13);box(hub,0x31a898,15,3.85,-5,5.23,.35,13.35);
 let nac=group(0,96,0,hub);nac.rotation.y=a;box(nac,0xc6c9cf,0,0,1.4,4.5,4.28,8.96);box(nac,0xe4e5ed,0,2.14,1.4,4.62,.28,8.85);box(nac,0x757982,0,.12,5.97,3.6,1.68,.19);
 let rot=group(0,0,-4.1,nac);ell(rot,0xd5d8e1,0,0,0,2.25,2.25,3.09);
 for(let j=0;j<3;j++){
 let arm=group(0,0,0,rot);arm.rotation.z=j*TAU/3;
 rod(arm,0xe7e9ee,[0,1.49,0],[0,3.71,0],1.19,.765,22);
 rod(arm,0x89939b,[0,2.091,0],[0,2.207,0],1.168,1.133,22);
 let blade=new Batch();
 blade.grid(14,56,(u,v)=>{
 let w=mix(1.3,2.2,smooth(v*5))*(1.-.965*pow(v,1.24)),a=TAU*u;
 blade.pt(w*cos(a)+.46*sin(PI*v),1.7+51*v,w*.275*sin(a)+cos(a)*w*.48*(1-v)-v*v*1.52,u,v)
 });blade.finish(mat('blade',`
 float t=st.y;bool band=(t>.69&&t<.763)||(t>.827&&t<.893)||(t>.948);
 vec3 normal=gl_FrontFacing?W:-W;
 C=(band?vec3(.83,.092,.085):vec3(.971,.977,.998))*(.83+.197*dot(normal,sun)+.044*(1.-t));
 C+=vec3(.069,.063,.057)*pow(max(0.,dot(normal,normalize(sun-normalize(D)))),52.);
 C*=.78+.22*smoothstep(.012,.14,t);
 `),arm,true)
 }
 // Roof access, sensors, rear intake, flange bands and hub seam.
 if(x===0){
  for(let k=0;k<7;k++)box(nac,0x424958,0,-.55+k*.22,6.08,3.25,.092,.083);
  for(let sign of [-1,1]){
   rod(nac,0x8c97a4,[sign*1.81,2.36,-1.74],[sign*1.81,2.36,4.98],.047);
   rod(nac,0xb2b5bc,[sign*1.81,3.11,.71],[sign*1.81,3.11,5.21],.042);
   for(let j of [.71,2.94,5.21])rod(nac,0xd2d2cf,[sign*1.81,2.22,j],[sign*1.81,3.11,j],.042)
  }
  box(nac,0x303642,0,2.369,-1.25,1.57,.176,1.74);
  for(let j=0;j<5;j++)box(nac,0x697780,.0,2.465,-1.98+.32*j,1.48,.045,.1);
  rod(nac,0x7d8390,[.15,2.24,4.71],[.15,4.68,4.71],.062);
  rod(nac,0x788796,[-1.07,4.56,4.71],[1.16,4.56,4.71],.052);
  ell(nac,0xd35332,0,3.61,2.93,.167,.23,.167);
  rod(nac,0x89909e,[0,2.1,2.93],[0,3.49,2.93],.084);
  rod(nac,0x57606d,[0,0,-2.72],[0,0,-3.33],2.08,2.09,42);
  rod(nac,0xe4e4e3,[0,0,-2.78],[0,0,-3.18],2.18,2.13,42);
  for(let j=0;j<12;j++)ell(nac,0xa5a4a0,1.98*cos(TAU*j/12),1.98*sin(TAU*j/12),-3.28,.091,.091,.076);
 }
 rot.traverse(o=>o.layers.set(1));
 movers.push(t=>{
   // Camera-side pass, front view and fast overhead flight have independent phase.
   const far=x!==0, variation=far? .82+.27*hash(x,s):1.;
   const a0=t<10?1.45:t<75?.096:.053;
   const delta=t-(t<10?5.45:t<75?14.68:81.24);
   const hz=t<10?.71:t<75?.561:.984;
   rot.rotation.z=a0-(delta*hz+.031*sin(delta*1.9))*variation+(far?hash(x)*4:0);
   nac.rotation.y=a+(t<10?-1.49:0);
   if(!far){rot.updateWorldMatrix(true,false);principal.value.copy(rot.matrixWorld).invert()}
 })
 }
}

