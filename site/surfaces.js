// The terrain is entirely synthetic. Each map is generated once at startup.
// Rock: domain-warped laminations, inclusions, and faults. Gravel: cells & grit.
// The canvas is uploaded in the same display-referred space as the film shaders.
function growSurfaces() {
 const palette={
   wheat:[166,105,47], field:[171,110,57], brown:[46,48,30], path:[88,74,55],
   bark:[41,32,28], meadow:[125,113,49], pop:[154,167,168], tuft:[134,99,53],
   leaves:[46,68,31], sand:[201,173,140], verge:[137,124,53], pine:[35,59,39],
   stone:[95,83,67], basalt:[70,70,69], gravel:[131,116,94]
 };
 for(const [key,rgb] of Object.entries(palette)){
  let rock=key==='stone'||key==='basalt', gravel=key==='gravel';
  let res=(rock||gravel)?768:key==='bark'||key==='sand'?384:256;
  let rough=key.charCodeAt(1)*117+key.length*23;
  const surface=canvas(key,res,res,(ctx,w,h)=>{
   const pixels=ctx.createImageData(w,h), data=pixels.data;
   for(let j=0,k=0;j<h;j++) for(let i=0;i<w;i++){
    let x=i/w,y=j/h,X=x*8+rough,Y=y*8+37;
    let grit=hash(i+rough,j)-.5;
    let body=fb(X,Y)-.5, chip=fb(Y*4.9+31,X*5.7)-.5, detail=noise(X*25,Y*25)-.5;
    let value=.99+1.52*body+.85*chip+.49*detail+.29*grit, cool=chip*13;
    if(rock){
     let warp=fb(X*.7,Y*.7+37)-.5, line=y+x*.14+.195*warp+.054*body+.014*chip;
     let seam=abs(noise(X*.89,line*28+31)-.497);
     let fault=abs(noise(X*2.7+.3*body,Y*1.08)-.498);
     let grain=pow(abs(sin(line*154+4*warp)),11);
     value+=.75*body+.21*grain+.85*chip+.85*detail+.38*grit;
     value+=.37*(1-smooth(abs(seam-.037)/.017))-.61*(1-smooth(seam/.028));
     value*=.53+.47*smooth(fault/.039);
     value+=.38*smooth((chip+detail-.3)*4);
     cool=24*(body+warp)+6*grit;
    }else if(gravel){
     let u=X*6+body,v=Y*8+chip,dx=0,dy=0,near=12,next=12,hue=0;
     for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
      let m=floor(u)+a,n=floor(v)+b;
      let p=m+hash(m,n)-u,l=n+hash(n,m)-v,d=p*p+l*l;
      if(d<near){next=near;near=d;dx=p;dy=l;hue=hash(m*31,n)}else if(d<next)next=d;
     }
     let edge=smooth((next-near)/.089);
     value=.91+.53*body+.45*detail+.38*grit+(hue-.5)*.51+(.47*dx-.36*dy)*edge+.28*edge-.14;
     cool=(hue-.5)*21;
    }else if(key==='bark'){
     value+=1.17*(noise(X*14+body*.67,Y*.61)-.5);
     value*=.48+.52*smooth(abs(noise(X*6+chip*.5,Y*.26)-.5)*7);
    }else if(key==='sand'){
     value+=.08*sin(x*59+y*177+body*7)+.39*grit;
    }else if(key==='pine'||key==='leaves'){
     value+=.77*(noise(X*11+chip,Y*5)-.5)+.72*detail;
    }
    value=clamp(value,.105,2.4);
    data[k++]=rgb[0]*value-cool;data[k++]=rgb[1]*value;data[k++]=rgb[2]*value+cool;data[k++]=255;
   }
   ctx.putImageData(pixels,0,0);
  });
  surface.wrapS=surface.wrapT=T.MirroredRepeatWrapping;
 }
}
