// Forest floor, quarry, rows of fractured sandstone and the reflecting basins
function stoneM(k=0){
 return mat('rock'+k,`
 vec3 p=vec3(P.x+P.y*.43,P.y-P.z*.24,P.z+P.x*.13);
 vec3 B=normalize(W);vec3 c1=triple(al,p*.215,B),c2=triple(extra,p*.35+vec3(.1,.17,.08),B);
 float f=grain(p.xy*.63+p.zz*.19);float vein=smoothstep(.29,.73,f);
 C=mix(c1*vec3(1.29,1.08,.93),c2,vein);
 C*=.68+.64*triple(detail,p*1.64,B).r;
 C*=.72+.36*abs(dot(B,sun))+.20*max(B.y,0.);
 C*=.79+.35*mottled(P);
 // Eroded strata continue in world space across individual boulders.
 float stratum=p.y*5.18+.8*grain(p.xz*.87)+.28*n(p.xy*7.5);
 float split=abs(fract(stratum*.37+.17*f)-.5);
 float cracks=1.-smoothstep(.006,.032+fwidth(split)*.75,split);
 float calcite=smoothstep(.72,.93,n(p.xz*.52+vec2(p.y*.38,0.)));
 float closeup=1.-smoothstep(14.,42.,dist);
 float moss=smoothstep(.49,.74,f)*smoothstep(.14,.81,abs(B.y));
 C*=1.-closeup*(.38*cracks+.18*pow(abs(sin(stratum*1.6)),9.));
 C=mix(C,C*vec3(.55,.83,.42)+vec3(.015,.028,.002),moss*.62);
 C+=vec3(.114,.101,.091)*calcite*(1.-cracks)*closeup;
 C*=.91+.2*grain(p.xy*34.+p.zz*13.);
 C*=.94+.14*n(p.yz*24.1+p.xx*13.2); C*=.9+.16*grain(p.xy*5.14+p.zz*2.23); C*=v; C*=.83+.17*smoothstep(.0,.29,abs(P.y));
 if(ambient>.51){C*=.43+.59*smoothstep(.4,.88,f);}
 `,'stone','basalt','gravel')
}
function crag(b,x,y,s,dx,dy,ds,hue=1,detail=13,a=0){
 let r=R(1,20);
 b.grid(detail*2,detail,(i,j)=>{
 let u=i*TAU,p=(j-.5)*PI,sx=cos(p)*cos(u),sy=sin(p),sz=cos(p)*sin(u),
 k=.73+.63*fb(sx*2+sy*2+r,sz*2+sy*2)+.082*noise((sx+sy)*13,(sy+sz)*16);
 let xx=dx*sx*k-Xtilt(sy)*dx,ss=ds*sz*k;
 let shade=hue*(.65+.48*j+.13*R());
 b.pt(x+xx*cos(a)+ss*sin(a),y+sy*dy*k,s+ss*cos(a)-xx*sin(a),i,j,shade,shade*.95,shade*.92)
 });
 function Xtilt(u){return .13*u+(u>.5?.066:0)}
}
function debris(batch,h,x,s,size,l=1){crag(batch,x,h(x,s)-.067*size,s,size,size*R(.32,.93),size*R(.61,1.43),l,size>.57?6:3,R(0,PI))}
function forest(){
 let path=s=>1.85*sin(s*.081);
 let h=(x,s)=>.31*(fb(x*.21,s*.16)-.42)+.07*sin(s*.21)+.66*smooth((abs(x-path(s))-2)/13);
 ground(-70,70,-15,134,171,161,h,mat('forest',`
 float d=abs(q.x-1.85*sin(q.y*.081));float fade=smoothstep(1.15,2.08,d+.32*grain(q));
 vec3 dust=T3(extra,q*.47)*vec3(1.08,.87,.76);
 vec3 floor0=T3(al,q*.32)*vec3(1.24,.75,.66)*(.56+1.02*T3(detail,q*.71).r);
 float tracks=1.-.25*smoothstep(.31,.11,abs(d-.81));
 C=mix(dust*tracks,floor0,fade)*(.57+.16*grain(q)+1.24*pow(mottled(P),2.));
 C*=.97-.34*smoothstep(.0,3.,d)*grain(q*.22);C+=vec3(.32,.147,.039)*smoothstep(.73,.85,grain(q*.25));
 `,'brown','path','gravel'));
 let g=new Grove(),stones=new Batch();
 for(let j=0;j<590;j++){
 let s=R(-7,101),x=R(-33,35);if(abs(x-path(s))<2.42)continue;
 let height=R(9,23),y=h(x,s);
 g.tree(x,y,s,height,R()<.22?1:0,R(.77,1.55),abs(x)<11?2:1,true);
 if(R()<.6)g.shrub.card(x,y,s,1.31,.68,R(-1.5,1.5),.24,.31,.27);
 if(R()<.23)debris(stones,h,x,s,R(.16,.56),.52)
 }
 for(let j=0;j<84;j++){
 let s=R(-3,89),x=(R()<.5?-1:1)*R(4.5,24);
 g.bush(x,h(x,s),s,R(1.,3.19),.91)}
 for(let i=0;i<24;i++){let x=R()<.5?-1:1,s=R(0,53),y=R(3.6,8.4);
 tube(g.tr,5.4*x,y,s,x*.13,y-.6,s+R(-.23,2),.075,.016,.95);
 for(let j=0;j<5;j++)g.leaf.card(x*(j+.25)*1.03,y-.91,s+.7,R(1.,2.5),R(.74,1.36),R(0,PI),.84,1.35,.82)}
 stones.finish(stoneM(),scene,true); g.finish();understory(h);
}
const riverCenter=s=>3.8*sin(s*.076)+1.1*sin(s*.154);
function basin(kind){
 let ravine=kind==='river',pit=kind==='pit',cliff=kind==='shelf',g=new Grove(),rocks=new Batch();
 let center=s=>ravine?riverCenter(s):0;
 let shore=(x,s)=>ravine?abs(x-center(s))-(6.21+1.7*cos(s*.21)+.68*sin(s*.47)):pit?hypot(x*.74,s+3)-13:hypot(x*(cliff?.66:.86),s-13)-22;
 let h=(x,s)=>{
 if(pit)return -.47+clamp(s-9,0,30)*.225+smooth((abs(x)-3)/12)*(3.5+7*fb(x*.074,s*.13))+max(0,s-10)*.003*sin(x*.73+s*.63);
 let d=shore(x,s),irregular=fb(x*.115+41,s*.104+41);
 return -.51+clamp(d+1.4,-2,4)*(.29+irregular*.18)+smooth((d-1)/18)*(6.+11.*irregular+(ravine||cliff?6:0))+(irregular-.5)*(d>3?2.8:1.34)
 };
 ground(-117,117,-100,158,220,211,h,mat('bank'+kind,`
 float green=smoothstep(1.4,5.,P.y+2.*(grain(q*.34)-.43));
 vec3 scree=T3(al,q*.26)*(.71+.63*T3(al,q*.89).r);
 vec3 dune=T3(extra,q*.077)*vec3(1.01,.83,.66);
 C=mix(scree,dune,smoothstep(.32,.72,grain(q*.15)));
 C=mix(C,T3(detail,q*.123),green);
 C*=.62+.38*abs(dot(W,sun))+.17*mottled(P);
 C*=.55+.45*smoothstep(.0,1.1,P.y); C*=.82+.36*n(q*13.4);
 C*=mix(1.066,.54,ambient);
 `,(pit||cliff)?'sand':'gravel',pit?'sand':'stone',(pit||cliff)?'verge':'leaves'));
 for(let j=0;j<930;j++){
 let x=R(-82,82),s=R(-63,125),d=shore(x,s);if(d<2||(pit&&s<64&&s>-4&&abs(x)<18))continue;
 let y=h(x,s),treeH=R(9,24),sunlit=.74+.63*smooth((x+13)/30);
 if(d<19&&R()<.76)g.bush(x,y-.5,s,R(2,7),R(.81,1.7));
 g.tree(x,y-1.34,s,treeH,R()<(ravine?.72:.46)?1:0,R(.73,1.45)*(ravine?1.11:sunlit),d>31?0:d>12?1:2)
 }
 for(let i=0;i<590;i++){
 let s=R(-17,84),sign=R()<.5?-1:1,x=center(s)+sign*R(4.58,11.4);
 if(!ravine){let a=R(0,TAU),r=pit?R(12,27):R(21,29);x=r*cos(a)*1.19;s=(pit?-3:13)+r*sin(a)}
 if(h(x,s)<-.52)continue;debris(rocks,h,x,s,R(.045,.49),R(.61,1.81))}
 if(!ravine&&!pit&&!cliff){
 for(let i=0;i<35;i++){let a=TAU*i/35,x=cos(a)*29,s=13+sin(a)*24;
 g.tree(x,h(x,s)-1,s,R(11,22),i%4===1?1:0,R(1.22,2.15),2)}
 seeded(356741,()=>{
  const a=[-12.5,h(-12.5,35.5)+.29,35.5],b=[4.7,h(4.7,37.4)+.24,37.4];
  tube(g.tr,...a,...b,.366,.194,1.46,9);
  for(let j=0;j<17;j++){
   let t=R(.17,.94),p=a.map((v,i)=>mix(v,b[i],t));
   tube(g.tr,...p,p[0]+R(.38,1.17),p[1]+R(-.32,.68),p[2]+R(-.83,.27),.087,.023,1.47,5)
  }
 });
 for(let i=0;i<31;i++)g.shrub.card(R(-23,-21),-.106,R(7,22),2,1.33,R(0,PI),.2,.39,.19)
 }
 if(ravine){
 for(let i=0;i<29;i++){let s=R(-20,116),d=R(7,15),side=i%2?1:-1,x=center(s)+side*(d+3.79);
 crag(rocks,x,2,s,d*.51,R(2.6,10),R(2.7,8),side>0?R(1.03,1.83):.92,15,R(-.14,.14))}
 for(let i=0;i<136;i++){
 let s=R(-32,108),x=center(s)+(R()<.5?-1:1)*R(7.9,16);
 g.bush(x,h(x,s)-.49,s,R(2,5),R(1.02,1.61))}
 for(let i=0;i<43;i++)g.tree(R(-25,25),.11,R(109,124),R(13,26),1,1.48,1);
 }else if(pit||cliff){
 if(pit){
 for(let i=0;i<18;i++){let x=R(-14,14),s=R(28,34);crag(rocks,x,4.5,s,R(2,6),R(6,9),R(2.2,4),R(1.41,2.43),17)}
 for(let i=0;i<10;i++)g.tree((i%2?1:-1)*R(8,18),10,R(30,36),R(5.7,15.4),1,1.44,1);
 let portal=ell(scene,0x181316,.42,3.16,24.2,1.12,1.31,.85);
 for(let i=0;i<24;i++){let a=R(-.3,3.41);crag(rocks,.42+1.55*cos(a),3.1+1.72*sin(a),24.1,.63,.71,.86,R(1.12,1.9),8)}
 }else{
 for(let i=0;i<18;i++)crag(rocks,R(-32,-26),1.8,R(8,44),R(5,10),R(4,11),R(4,8),R(1.24,2.13),14);
 }
 }
 if(kind==='spire')norwaySpruce();
 if(ravine||kind==='lake'){
  reedBeds(h,center,kind);
  seeded(6178,()=>{
   for(let n=0;n<1640;n++){
    let a=R(-PI,PI),s=R(-20,87),x=center(s)+(n%2?1:-1)*R(4.9,10.2);
    if(!ravine){let r=R(20.7,24.01);x=r*cos(a)/.86;s=13+r*sin(a)}
    let y=h(x,s);if(y<-.091||y>1.24)continue;
    let r=R(.033,.217);crag(rocks,x,y,s,r,r*.52,r*.71,R(.75,1.51),3,R(0,PI))
   }
  })
 }
 if(ravine){
  seeded(894,()=>{
   for(let i=0;i<25;i++){
    let x=R(-14,14),s=R(101,112);
    g.bush(x,-1.32,s,R(4,12),R(.42,.75))
   }
   crag(rocks,0,-1.2,108,14,4,6,.48,8)
  })
 }
 g.finish();rocks.finish(stoneM(),scene,true);lake(0,ravine?.67:.088,h,kind);
}

