// A tiny orthographic renderer for the services display. A depth buffer allows
// moving parts to intersect, even on devices without a WebGL context.
function serviceObjects(canvas){
 const ctx=canvas.getContext('2d'), W=canvas.width,H=canvas.height,N=W*H;
 const frame=ctx.createImageData(W,H), rgba=frame.data, depth=new Float32Array(N);
 const {sin,cos,round,ceil,max,min,abs,sqrt,PI}=Math;
 const ink=0x1a1a29,white=0xfff7dd,ice=0xe6f8ff,rim=0xadaabc,coal=0x303044,
       orange=0xff551c,honey=0xffb031,navy=0x182642,blue=0x3653fa,mint=0x64ffbd;
 let ca,sa,cb,sb,scale,cy,t;
 function project(x,y,z){
  const d=z*ca-x*sa;
  return [W*.5+scale*(x*ca+z*sa),cy-scale*(y*cb-d*sb),d*cb+y*sb];
 }
 function quad(a,b,c,d,color,light){
  const r=min(255,(color>>16)*light), g=min(255,((color>>8)&255)*light), bl=min(255,(color&255)*light);
  const dx=b[0]-a[0],dy=b[1]-a[1],ex=d[0]-a[0],ey=d[1]-a[1],det=dx*ey-dy*ex;
  if(abs(det)<.001)return;
  const left=max(0,ceil(min(a[0],b[0],c[0],d[0]))),right=min(W-1,max(a[0],b[0],c[0],d[0])),
        top=max(0,ceil(min(a[1],b[1],c[1],d[1]))),bottom=min(H-1,max(a[1],b[1],c[1],d[1]));
  const ux=ey/det,uy=-ex/det,vx=-dy/det,vy=dx/det;
  for(let y=top;y<=bottom;y++){
   let u=(left-a[0])*ux+(y-a[1])*uy,v=(left-a[0])*vx+(y-a[1])*vy;
   for(let x=left;x<=right;x++,u+=ux,v+=vx){
    if(u<-.0001||v<-.0001||u>1.0001||v>1.0001)continue;
    const z=a[2]+u*(b[2]-a[2])+v*(d[2]-a[2]),i=y*W+x;
    if(z<depth[i]-.0001)continue;
    depth[i]=z;
    const p=i*4;rgba[p]=r;rgba[p+1]=g;rgba[p+2]=bl;rgba[p+3]=255;
   }
  }
 }
 // Coordinates refer to centers. The top, right and front faces get separate lighting.
 function box(x,y,z,w,h,l,color){
  const X=x-w/2,U=x+w/2,Y=y-h/2,V=y+h/2,Z=z-l/2,F=z+l/2;
  const a=project(X,Y,F),b=project(U,Y,F),d=project(X,V,F),e=project(U,V,F);
  const j=project(X,V,Z),k=project(U,V,Z);
  quad(a,b,e,d,color,1);
  quad(d,e,k,j,color,1.29);
  if(sa<0)quad(b,project(U,Y,Z),k,e,color,.62);
  else quad(a,project(X,Y,Z),j,d,color,.73);
 }
 function casing(x,y,z,w,h,l,col,bevel=2){
  box(x,y,z,w-bevel*2,h,l,col);
  box(x,y,z,w,h-bevel*2,l,col);
  if(bevel>1)box(x,y,z,w-2,h-2,l,col);
 }
 function glyph(rows,palette,x,y,z,unit=1,thick=1){
  rows.forEach((row,j)=>{
   for(let i=0;i<row.length;){
    const k=row[i];let end=i+1;while(row[end]===k)end++;
    if(palette[k]!==undefined)box(x+unit*(i+end-row.length)/2,y+unit*((rows.length-1)/2-j),z,unit*(end-i),unit,thick,palette[k]);
    i=end;
   }
  })
 }
 function shine(x,y,z,r,col=white){
  box(x,y,z,r*2,.85,1,col);box(x,y,z,.85,r*2,1,col);box(x,y,z,1.9,1.9,1.5,col);
 }
 const cursor=['X.............','XX............','XWX...........','XWWX..........','XWWWX.........','XWWWWX........','XWWWWWX.......','XWWWWWWX......','XWWWWWWWX.....','XWWWWWWWWX....','XWWWWWWWWWX...','XWWWWWWWWWWX..','XWWWWWWWXXXXX.','XWWWXXWWX.....','XWWX.XWWWX....','XWX...XWWX....','XX....XWWWX...','.......XWWX...','........XX....'];
 function web(){
  // The front window, its recessed glass and the second tab behind it.
  casing(1,3,-7,65,44,4,0xa83218,3);casing(1,4,-6,64,43,3,orange,3);
  casing(-3,0,-1,64,44,4,0x868193,3);casing(-3,1,0,64,44,4,white,3);
  casing(-3,-3,2,60,32,1,navy);
  casing(-3,17,2,60,8,1,orange,1);
  for(let i=0;i<3;i++)box(-28+i*4,17,3,2,2,1,[white,0xffcd6a,ink][i]);
  box(6,17,3,33,2,1,0xffd7ae);
  box(-3,-3,2.6,56,28,.6,0x293254);
  // Responsive grid geometry builds the miniature mountain page.
  box(-15,-1,3,24,19,1,0x6978ff);
  for(let i=0;i<24;i++){
   const h=1+max(0,11-abs(7-i)*1.4,8-abs(17-i)*1.3);
   box(i-26.5,-10.5+h/2,4,1,h,1,i<8?0xdbceff:0xa391fc);
  }
  casing(-10,4,4,5,5,1,honey,1);
  box(10,6,3,19,3,1,white);
  for(let j=0;j<3;j++)box(1+[9,11,7][j],1-j*2.5,3,[18,22,14][j],1,1,0xbbbfe3);
  const click=max(0,cos(t*2.1))**8;
  casing(7,-10,4,15,5,1,click>.65?mint:orange,1);
  glyph(cursor,{X:ink,W:0xfffef0},20+3*sin(t*1.3),-16+2*cos(t*2.1),11-4*click,1.44,2);
  if(click>.35)shine(11,-8,9,click*4);
  shine(-40,16,4,3+sin(t*2),honey);shine(36,10,0,2+cos(t*2),ice);
 }
 function store(){
  const green=0x8ac63f;
  // Hollow shopping bag with handles, folded sides and a rising parcel.
  for(let z of [-9,10]){
   for(let x of [-9,9])box(x,18,z,2,18,2,green);
   box(0,28,z,14,2,2,green);
   for(let x of [-8,8])box(x,26,z,3,3,2,green)
  }
  box(0,-6,-10,39,31,2,0x548432);
  const lift=cos(t*1.55)*3+11;
  box(1,lift,0,24,15,14,0xf37c31);box(1,lift+6,0,26,4,16,orange);
  box(1,lift,0,4,17,16.5,0xffdc8d);
  for(let x of [-4,6])casing(x,lift+10,-1,8,5,4,honey,1);
  for(let i=0;i<7;i++){
   const w=38+i*1.65,y=8-5*i;
   box(0,y,10,w,5,2,green);
   for(let s of [-1,1])box(s*(w/2-1),y,0,2,5,20,s>0?0x689e35:green);
  }
  box(0,10,11,38,1,1,0xcafe69);
  glyph(['..WWWWWW.','.WWWWWWWW','WWW......','WWW......','.WWWW....','..WWWWW..','....WWWW.','......WWW','......WWW','WW...WWW.','.WWWWWW..'],{W:white},-1,-6,12,1.85,1);
  const heart=['.XX..XX.','XXXXXXXX','XXXXXXXX','.XXXXXX.','..XXXX..','...XX...'];
  glyph(heart,{X:0xff7960},-32,13+sin(t*2)*3,6,1.4,2);
  shine(31,10+cos(t)*3,0,3.6,honey);shine(-30,-12,-5,2,white)
 }
 function software(){
  for(let i=0;i<3;i++){
   const y=(i-1)*(16+1.6*sin(t*1.6));
   casing(0,y,0,46,10,27,0x4e40a8);
   casing(0,y+1,0,46,9,27,[0x7461de,0x9281fa,0xa396ff][i]);
   casing(0,y,13.6,42,6,1,0x251d51,1);
   for(let k=0;k<3;k++)box(-17+4*k,y,14,2,2,1,sin(t*5+i+k*2)>.1?mint:0x58577c);
   for(let j=0;j<6;j++)box(5+j*2.4,y,14,1,3,1,0xab9bf1);
   box(-7,y+5.6,0,26,.6,17,0xd6caff);
  }
  const y=-4+sin(t*1.6)*2;
  casing(17,y,23,33,19,3,0x141134);
  glyph(['...W....W...W...','..WW...WW...WW..','.WW....W.....WW.','WW....WW......WW','.WW...W......WW.','..WW.WW.....WW..','...W.W......W...'],{W:0xa6fff1},17,y,25,1.55,1);
  for(let j=0;j<5;j++){
   const h=(t*19+j*9)%44-22;
   box(-34,h,-5,2,3,2,j%2?0xa99aff:mint);
  }
  shine(34,16,0,3,0xbaaaff);
 }
 function ai(){
  for(let i=-3;i<=3;i++){
   const u=i*5.25;
   for(let s of [-1,1]){
    const color=cos(t*3+i*.6+s)>0?0xffdc86:0xbd9a66;
    box(u,23*s,-2,3,8,3,color);box(23*s,u,-2,8,3,3,color);
    box(u,27*s,-1,3,1,4,white);box(27*s,u,-1,1,3,4,white)
   }
  }
  casing(0,0,-2,43,43,6,0x126363,3);casing(0,0,0,40,40,5,0x48d8bb,3);
  casing(0,0,3,34,34,4,0x1f4648,3);casing(0,0,5,31,31,3,0x102634,2);
  const z=9+sin(t*2)*2;
  for(let i=-12;i<=12;i++){
   const w=round(1+11*(1-sqrt(abs(i)/12))**1.4);
   box(0,i,z,w*2,1,2,i>0?0xc1ffe4:0x55ffc8);
  }
  shine(10,10,z+2,3,honey);shine(-31,21,6,3+cos(t*2),mint);
  for(let j=0;j<10;j++){
   const s=j%2?1:-1;
   box(s*(31+j%4*3),((t*12+j*13)%42)-21,2,1.4,1.4,1.4,j%3?0x49dbd3:0xffdf77);
  }
 }
 function care(){
  for(let j=0;j<51;j++){
   const y=26-j,w=rnWidth(j);
   box(0,y,0,w*2,1,7,honey);
   if(w>5&&j>4)box(0,y,4,(w-4)*2,1,2,0xff7733);
   if(w>7&&j>7){
    box(0,y,5,(w-6)*2,1,2,0x303459);
    box(-(w-6)/2,y,6,w-6,1,1,0x434875);
   }
  }
  function rnWidth(j){return round(j<8?3+2.65*j:j<28?23:23*sqrt(max(0,1-((j-28)/23)**1.5)))}
  const z=10+cos(t*2);
  for(let j=0;j<8;j++)box(-11+j,2-j,z,4,4,2,0xa0ffc9);
  for(let j=0;j<16;j++)box(-4+j,-5+j,z,4,4,2,0xa0ffc9);
  for(let i=0;i<90;i++){
   const a=t*1.45+i*.023;box(35*cos(a),5*sin(a)+10*cos(a)-8,24*sin(a),1,1,1,i>60?white:honey);
  }
  const a=t*1.45+2.07;shine(35*cos(a),5*sin(a)+10*cos(a)-8,24*sin(a),3.5,honey);
  shine(-30,21,0,2+cos(t),white)
 }
 const scenes=[web,store,software,ai,care];
 return function render(index,clock,turn=0,pitch=0){
  t=clock;
  const angle=-.38+.16*sin(t*.81)+turn*.66,el=.26+.045*cos(t*.93)+pitch*.38;
  ca=cos(angle);sa=sin(angle);cb=cos(el);sb=sin(el);
  scale=H/(index===0?82:78);cy=H*.48+4*sin(t*1.7);depth.fill(-1e3);rgba.fill(0);
  scenes[index]();
  // One-pixel ink outline with a small reflected rim on the upper edges.
  for(let i=W+1;i<N-W-1;i++){
   if(depth[i]===-1e3)continue;
   const j=i*4;
   if(depth[i]-depth[i-W]>2||depth[i]-depth[i-1]>3){
    rgba[j]+=32;rgba[j+1]+=27;rgba[j+2]+=22;
   }else if(depth[i]-depth[i+W]>2){
    rgba[j]*=.69;rgba[j+1]*=.65;rgba[j+2]*=.76;
   }
  }
  ctx.putImageData(frame,0,0);
 }
}
