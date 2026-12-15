// Shared pixel worlds. Each scene has its own cached landscape plates and moving sprites.
// The wide projection extends the horizon instead of stretching the CRT artwork.
function pixelWorld(out,key,wide=false){
 const H=220, W=wide?Math.round(out.canvas.width*H/out.canvas.height):320,
       mid=Math.round(W/2),tau=2*Math.PI,{cos,sin,round:rn}=Math,ink='#101120',cream='#fcfbf8';
 const plate=()=>{const el=document.createElement('canvas');el.width=W;el.height=H+22;return el.getContext('2d')};
 const bg=plate(),fg=plate(),near=plate(),sprites=plate();
 let c=bg,seed=907,move=()=>{};
 const rnd=n=>Math.floor(n*((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296));
 function box(x,y,w,h,k){c.fillStyle=k;c.fillRect(rn(x),rn(y),rn(w),rn(h))}
 function line(x,y,u,v,k,s=1){
  const n=Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y)))||1;
  for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,s,s,k);
 }
 function oval(x,y,a,b,k){
  for(let j=-b;j<=b;j++){const dx=rn(a*Math.sqrt(1-(j/b)**2));box(x-dx,y+j,dx*2+1,1,k)}
 }
 const dot=(x,y,r,k)=>oval(x,y,r,r,k);
 function tri(x,y,w,h,k){for(let i=0;i<h;i++){let d=rn(w*i/h);box(x-d,y+i,d*2+1,1,k)}}
 function star(x,y,r,k){box(x-r,y,r*2+1,1,k);box(x,y-r,1,r*2+1,k);if(r>3)box(x-1,y-1,3,3,k)}
 function sky(top,midTone,horizon){

  const g=c.createLinearGradient(0,0,0,164);g.addColorStop(0,wide?cream:top);
  if(wide){g.addColorStop(.09,cream);g.addColorStop(.33,top)}
  g.addColorStop(.69,midTone);g.addColorStop(1,horizon);box(0,0,W,242,g);
  for(let i=0;i<W/5;i++)box(rnd(W),rnd(104)+44,2+rnd(19),1,'#ffffff0d');
 }
 function sun(x,y,r,k){
  for(let i=4;i>0;i--)dot(x,y,r+i*6,'#fff7a519');
  dot(x,y,r,k);
 }
 function clouds(y,color){
  for(let x=-50;x<W;x+=82+rnd(87)){
   const q=y+rnd(55);
   box(x,q,65,3,color);box(x-12,q+5,91,1,color);
   for(let i=0;i<6;i++){const a=x+5+rnd(54),b=4+rnd(9);oval(a,q-2,b+4,b,color);box(a-b,q-2,b*2,5,color)}
  }
 }
 function ridge(y,a,span,k,jitter=2,phase=0){
  const edge=[];let s=0;
  for(let x=0;x<W;x++){
   const z=x/span+phase;s=.83*s+(rnd(3)-1)*jitter;
   const h=rn(y+a*(sin(z)+.42*sin(2.3*z)+.17*cos(4*z))+s);
   edge.push(h);box(x,h,1,248,k)
  }
  return edge;
 }
 function pine(x,y,h,k){
  box(x-1,y-h,3,h,k);
  for(let j=0;j<5;j++)tri(x,y-h+rn(j*h*.14),rn(h*(.07+.027*j)),rn(h*.35),k);
 }
 function pines(y,h,k){for(let x=0;x<W;x+=4+rnd(7))pine(x,y+rnd(12),h/2+rnd(h),k)}
 function water(y,a,b){
  let g=c.createLinearGradient(0,y,0,221);g.addColorStop(0,a);g.addColorStop(1,b);box(0,y,W,100,g);
  for(let j=0;j<W*.65;j++)box(rnd(W),y+rnd(220-y),rnd(13)+1,1,j%2?'#ffffff25':'#180a4333');
 }
 function reflect(t,x,y,col){
  for(let i=0;i<31;i++){const u=sin(42*i+t*1.6);box(x+sin(i*11)*(i*.8+8)+u*5,y+i*1.5,3+rn(6*(u+1)),1,col)}
 }
 function windows(x,y,w,h,k){
  for(let a=3;a<w-3;a+=5)for(let b=4;b<h-2;b+=7)if(rnd(4))box(x+a,y+b,2,3,rnd(3)?k:'#ffffff44');
 }
 // Himalayan cableway
 function pahadi(){
  sky('#1560ae','#65ddef','#fff9ce');sun(mid+68,wide?86:51,24,'#fffbcc');clouds(65,'#ffffff87');
  function peak(x,y,h,w,a,b,d){
   for(let j=0;j<h;j++){
    const l=rn(j*w/h),p=rn(j*.24+sin(j*.24)*j*.042);
    box(x-l-rnd(4),y+j,2*l+5,1,b);
    box(x-l,y+j,l+p,1,a);
    if(j<h*.56+rn(sin(j*.8)*4)){
     box(x-l,y+j,l+p-rnd(3),1,'#fcffff');box(x+p,y+j,l-p,1,d);
    }
    for(let i=1;i<6;i++){
     let z=x+rn(l*(i%2?-.19:.18)*i)+rnd(5);
     if(j>h*.13)box(z,y+j,1+rnd(1+j*.09),1,i%2?a:b);
    }
   }
  }
  for(let x=0;x<W+80;x+=108)peak(x,65+rnd(40),110,118,'#a6d8ee','#629bd4','#b7e7fa');
  for(const x of (wide?[mid-W*.32,mid+W*.08,mid+W*.35]:[mid])){
   peak(x+60,57,117,130,'#75b3db','#396fb0','#8fceee');
   peak(x-35,wide?38+rnd(26):22,152,165,'#67a2ce','#245699','#94d8f4');
  }
  ridge(148,16,39,'#267bab',2);ridge(166,10,31,'#153e6a',2);
  c=fg;pines(195,38,'#123454');ridge(184,9,36,'#11304a');pines(226,44,'#081c35');
  for(let i=0;i<W;i+=340){pine(i+9,214,97,'#0b203a');pine(i+302,226,85,'#091e36')}
  function wire(x){return (wide?46:39)+32*sin(Math.PI*x/W)+.041*x*(wide?.3:1)}
  c=bg;for(let i=0;i<W;i++){box(i,wire(i),1,2,'#14213d');box(i,wire(i)-4,1,1,'#324668')}
  move=t=>{
   const x=mid+(wide?W*.39:91)*sin(t*(wide?.21:.48)),y=wire(x);
   box(x-9,y-4,18,6,ink);box(x-2,y,4,18,ink);box(x-12,y+12,24,6,ink);
   box(x-24,y+17,48,37,ink);box(x-28,y+22,56,27,ink);
   box(x-22,y+19,44,33,'#ff4233');box(x-26,y+23,52,24,'#fd4c28');
   box(x-21,y+20,42,2,'#ffbc55');box(x-25,y+41,50,3,'#ffd469');
   for(let j=-1;j<=1;j++){
    const a=x+j*16;box(a-7,y+24,14,15,ink);box(a-6,y+25,12,9,'#3686a6');box(a-6,y+25,12,4,'#99eeff');
    line(a-6,y+32,a,y+26,'#dbfafa',2)
   }
   box(x-19,y+49,38,3,'#912437');
   for(let i=0;i<W*.23;i++)box((i*77+6*sin(t+i))%W,(i*53+t*(13+i%12))%205,1+i%2,1+i%2,'#fffefaab');
  };
 }
 // Morning school run
 function little(){
  sky('#2cabea','#97efff','#fffaac');sun(mid-95,55,23,'#ffe669');clouds(49,'#fffbed');
  ridge(135,13,40,'#70ce81',.6);ridge(145,8,25,'#35ad69',1);
  for(let x=0;x<W;x+=19){
   const y=139-rnd(24);
   box(x,y,5,40,'#8d512c');dot(x,y,16,'#1f9664');dot(x-5,y-6,13,'#79c845');dot(x-9,y-10,8,'#b9e953');
  }
  if(wide)for(let x=12;x<W;x+=63+rnd(80)){
   if(Math.abs(x-mid)<140)continue;
   const y=105+rnd(23),k=['#ff8468','#ffbc48','#ffd5a3'][rnd(3)];
   box(x-21,y,43,152-y,k);tri(x,y-27,27,28,'#b83945');
   box(x-6,132,12,20,'#8b3b41');box(x-17,y+4,9,12,'#fcffd0');box(x+9,y+4,9,12,'#fcffd0');
  }
  for(const x of [mid]){
   box(x-77,105,155,52,'#ffbd4b');box(x-81,99,163,10,'#b3354a');box(x-78,95,157,9,'#ff6446');
   for(let i=-3;i<=3;i++){
    const z=x+21*i;box(z-8,115,16,23,'#fffde0');box(z-6,117,12,19,'#1b7ab6');box(z-6,119,12,9,'#71e4ed');box(z,116,2,21,'white');
   }
   box(x-26,92,53,66,'#ffe586');tri(x,63,36,37,'#bc394d');tri(x,59,35,35,'#ff563f');tri(x,69,23,25,'#fff0a4');
   dot(x,94,12,'#992950');dot(x,94,9,'#ffffe4');box(x-1,88,2,7,ink);box(x,94,6,2,ink);
   box(x-13,113,27,41,'#b4384b');box(x-10,116,21,39,'#3381b2');box(x,116,2,39,'#9cd6db');
  }
  box(0,151,W,9,'#9eda58');box(0,160,W,52,'#635875');box(0,160,W,3,'#fff9bf');
  for(let x=0;x<W;x+=30)box(x,181,17,2,'#ffedaa');
  c=fg;ridge(195,3,61,'#245655');ridge(203,5,31,'#122b41');
  move=t=>{
   for(const x of [mid]){
    box(x,39,2,25,ink);for(let j=0;j<22;j++)box(x+2+j,40+sin(t*4-j*.26)*2,1,12-j*.35,'#ff2942');
    for(let j=0;j<3;j++){
     const ax=x+90+12*j+4*cos(t+j),ay=55+sin(t+j)*6+(j===1?-14:0);
     line(ax,ay+10,x+104,94,'#715060');oval(ax,ay,8,11,['#ff4765','#fbaf0b','#9442dd'][j]);box(ax-4,ay-6,3,5,'#ffffffbd')
    }
   }
   const phase=(t*(wide?92:42)+.47*(W+100))%(W+100);
   const x=wide?phase-50:160+101*sin(t*.44),y=rn(147+sin(t*10));
   c.save();if(!wide&&cos(t*.44)<0){c.translate(2*rn(x),0);c.scale(-1,1)}
   box(x-45,y-21,78,42,ink);box(x-40,y-25,69,7,ink);box(x+32,y-4,15,25,ink);
   box(x-43,y-19,74,37,'#ffac09');box(x-39,y-22,67,3,'#ffeb53');box(x+25,y-2,19,19,'#ffc315');
   box(x-43,y+5,86,3,ink);box(x+40,y+8,4,4,'#fffbb5');
   for(let j=0;j<5;j++){let a=x-40+j*14;box(a,y-16,12,17,ink);box(a+2,y-14,8,11,'#65ceff');box(a+2,y-14,8,4,'#edffff')}
   for(let a of [x-27,x+28]){dot(a,y+18,9,ink);dot(a,y+18,5,'#aba4c0');dot(a+2*sin(t*9),y+18+2*cos(t*9),2,ink)}
   c.restore();
  };
 }
 // A solar field catches a travelling reflection.
 function aarohi(){
  sky('#086fca','#59ccfe','#ffe595');sun(mid-67,wide?83:58,27,'#fff7a0');clouds(79,'#fffeea');
  ridge(127,15,45,'#4aaba2',.65);ridge(140,15,42,'#abda36',.3);
  ridge(159,8,30,'#53a941',.25);ridge(166,5,40,'#2e873f',.5);
  const rotors=[];
  for(const x of (wide?[mid-W*.315,mid+W*.17]:[mid])){
   for(let [dx,y,r] of [[34,wide?82:63,43],[115,107,24],[-124,112,18]]){
    const a=x+dx;
    rotors.push([a,y,r]);for(let j=0;j<150-y;j++){box(a-2-j*.025,y+j,5+j*.05,1,'#6088b1');box(a-1-j*.025,y+j,4+j*.03,1,'#ffffed')}
   }
  }
  c=fg;
  for(let row=0;row<2;row++)for(let x=-66;x<W+66;x+=95){
   const y=136+row*42;
   box(x+52,y+30,5,13,ink);
   for(let j=0;j<34;j++){
    const a=x+21-j*.6;
    box(a,y+j,91,1,j%11?'#a3d7f7':'#fbfffe');
    if(j%11)for(let k=0;k<6;k++)box(a+1+15*k,y+j,14,1,['#3473dd','#2246a2','#152663'][Math.floor(j/11)]);
   }
   box(x,y+34,91,4,'#172358');
  }
  c=near;
  for(let i=0;i<W;i++){let y=204+rnd(14);box(i,y,1,35,'#0c2d31');if(rnd(12)===0)dot(i,y,2,'#ffc33c')}
  move=t=>{
   rotors.forEach(([x,y,r])=>{
    for(let j=0;j<3;j++){
     const a=t*(1.35-r*.01)+j*tau/3,l=cos(a),n=sin(a);
     for(let d=0;d<r;d++){let m=rn(1+3*sin(Math.PI*Math.sqrt(d/r)));box(x+l*d-1,y+n*d,m+1,m+1,'#598bc1');box(x+l*d,y+n*d,m,m,d>r-5?'#ff6950':'#fffef2')}
    }
    dot(x,y,5,'#5d86ac');dot(x,y,4,'#fff');
   });
   c.drawImage(fg.canvas,0,0);
   for(let row=0;row<2;row++){
    const x=(t*119+row*116)%(W+100)-50,y=136+row*42;
    for(let j=0;j<34;j++){box(x-j*.6,y+j,20,1,'#97fffd51');box(x+4-j*.6,y+j,4,1,'#dbffffa1')}
    star(x-3,y+11,5,'white')
   }
  };
 }
 function bloom(){
  sky('#35207f','#ec56be','#ffac76');sun(mid,wide?113:98,63,'#ffae64');
  for(let j=0;j<9;j++)box(mid-65,112+j*6,132,1+j*.5,'#ea538f');
  ridge(140,19,42,'#952875');ridge(164,19,39,'#471355');
  function flower(x,y,r,dark){
   box(x-2,y,5,220,'#0a624c');
   oval(x-r,y+25,r,5,'#15b99a');oval(x+r,y+16,r,6,'#6ef2b0');
   for(let j=0;j<8;j++){
    const a=j*tau/8;dot(x+r*cos(a),y+r*sin(a),rn(r*.57),dark?'#c43787':'#ff79c5');
    dot(x+r*cos(a),y+r*sin(a)-2,rn(r*.44),dark?'#ff5782':'#ffdeee');
   }
   dot(x,y,rn(r*.71),'#f36e28');dot(x,y-2,rn(r*.54),'#ffed62')
  }
  c=fg;
  for(let x=0;x<W;x+=13+rnd(12))flower(x,154+rnd(41),6+rnd(7),true);
  for(let x=23;x<W;x+=108)flower(x,153+rnd(31),12+rnd(6),false);
  c=near;ridge(192,7,24,'#2e1049');ridge(207,8,18,'#1b0d39');
  move=t=>{
   for(let j=0;j<W/11;j++){
    const x=(j*89+t*13)%W,y=42+(j*27+9*cos(t+j))%125;
    star(x,y,rn(1+sin(t*2+j)),'#fff49a')
   }
   for(let i=0;i<(wide?5:1);i++){
    const x=wide?(i+.5)*W/5+40*cos(t+i):mid+38*cos(t*.78),y=(wide?99:88)+(wide?24:14)*sin(t*1.85+i*1.8),scale=wide?.47+i%3*.15:1;
    c.save();c.translate(rn(x),rn(y));c.scale(scale,scale);
    for(const s of [-1,1]){
     c.save();c.scale(s,1);
     const f=.68+.3*cos(t*5+i);
     for(let j=0;j<38;j++){
      const h=rn(17+sin(j/12)*26-j*.27),v=rn((j+7)*f);
      box(3+v,-j-5,h*f,2,'#261242');
      if(j<34)box(4+v,-j-5,(h-5)*f,2,j<13?'#6b43f0':j<26?'#02c3ed':'#70ffff');
     }
     for(let k=0;k<3;k++)line(3,-3,6+f*(25+17*k),-40,'#261242',2);
     oval(19*f,12,rn(20*f),19,'#261242');oval(18*f,10,rn(16*f),16,'#8b36f3');dot(24*f,14,7,'#e956ce');dot(24*f,14,4,'#fff993');
     for(let j=0;j<3;j++)dot((45+9*j)*f,-14-8*j,2,'white');
     line(0,-10,9,-21,ink,2);dot(9,-21,2,'#fff8af');c.restore();
    }
    oval(0,2,4,17,ink);dot(0,-11,5,ink);c.restore();
   }
  }
 }
 function city(y,k,light,w){
  for(let x=-5;x<W;){
   let b=13+rnd(w),a=y-rnd(48);
   box(x,a,b,174-a,k);box(x+4,a-5,b-9,5,k);if(rnd(2))box(x+6,a-12,1,10,k);
   box(x,a,2,174-a,'#78ceff44');windows(x,a,b,172-a,light);x+=b+rnd(5)
  }
 }
 function ygcapital(){
  sky('#081643','#03577b','#00f0b8');city(135,'#154d6a','#4dbfc9',17);city(159,'#101d43','#ffce72',28);
  water(172,'#0c5771','#09142d');
  for(let x=0;x<W;x+=7+rnd(14))for(let i=0;i<12;i++)box(x+rnd(6),173+i*3,2+rnd(5),1,i%3?'#19fac373':'#ffdd945a');
  move=t=>{
   for(const x of [mid]){
    const path=[];
    for(let i=0;i<11;i++){
     const step=wide?W*.078:23,a=x+step*(i-5),b=rn((wide?143:125)-i*(wide?6:7)+11*sin(i*2.14+t*1.32)+4*cos(t*2+i));
     const col=i&&path[i-1][1]<b?'#ff617e':'#54ffba';
     box(a-1,b-17,2,35,col);box(a-(wide?8:5),b-9,wide?17:11,18,col);box(a-3,b-7,2,13,'#ffffff80');
     path.push([a,b]);
     if(i){let [u,v]=path[i-1];line(u,v-27,a,b-27,'#52eacf3d',5);line(u,v-26,a,b-26,'#edffbc',2)}
    }
    const p=t*2.3%10,i=Math.floor(p);
    star(path[i][0]+(path[i+1][0]-path[i][0])*(p-i),path[i][1]+(path[i+1][1]-path[i][1])*(p-i)-26,5,'#fff');
    reflect(t,x,172,'#4cffefa1');
   }
  }
 }
 function ars(){
  sky('#833262','#ff7349','#ffdf65');sun(mid-76,wide?98:85,39,'#ffec88');
  for(let j=0;j<W/17;j++)box(rnd(W),rnd(82)+51,12+rnd(63),2,'#ffaf7780');
  for(let x=0;x<W;x+=52){
   let h=98+rnd(36);box(x,h,10,80,'#943646');for(let j=0;j<3;j++)box(x,h+6+j*10,10,4,'#ff9d66');
   box(x,145,52,60,'#873346');for(let j=0;j<52;j++)box(x+j,145-rn(j*.36),1,24,'#873346');
  }
  city(183,'#522344','#ffad42',32);
  const steel='#211735';
  for(const x of (wide?[mid-W*.285,mid+W*.245]:[mid])){
   const h=wide?58:41;
   box(x-100,h,233,3,steel);box(x-100,h+11,233,4,steel);
   for(let i=-100;i<128;i+=10)line(x+i,h+1,x+i+9,h+11,steel,2);
   for(let i=h+10;i<186;i+=14){
    line(x+75,i,x+92,i+14,steel,3);line(x+92,i,x+75,i+14,steel,3)
   }
   box(x+74,h,4,186-h,steel);box(x+92,h,4,186-h,steel);box(x+82,h-24,5,25,steel);
   line(x-82,h,x+82,h-23,steel,2);line(x+127,h,x+85,h-23,steel,2);
   box(x+59,h+14,23,20,steel);box(x+61,h+15,15,11,'#ffc850');box(x+67,h+15,2,11,steel);box(x+112,h+14,20,14,steel);
  }
  c=fg;
  box(0,177,W,60,steel);
  for(let x=0;x<W;x+=100){
   box(x,151,7,27,steel);box(x,146,95,8,'#282b51');box(x,146,95,2,'#9ed6ed');
   line(x,174,x+46,152,steel,4);line(x+50,152,x+86,175,steel,4);
   for(let i=0;i<4;i++)box(x+i*24,148,2,5,'#5b82b8');
  }
  move=t=>{
   for(const x of (wide?[mid-W*.285,mid+W*.245]:[mid])){
    const a=x-14+sin(.9*t)*35,b=(wide?113:101)+cos(t*1.8)*13,h=wide?70:53;
    box(a-9,h,18,7,steel);box(a-2,h,3,b-h,steel);
    line(a,b,a-29,b+17,steel,2);line(a,b,a+29,b+17,steel,2);
    box(a-44,b+16,88,13,steel);box(a-43,b+16,86,3,'#bbdcf4');box(a-42,b+19,84,7,'#536187');box(a-43,b+26,86,2,'#87a5cd');
    dot(x+84,h-36,2,sin(t*4)>0?'#ff3c00':'#ffcab0');
    for(let j=0;j<21;j++){
     let v=(t*1.65+j*.13)%1;box(x-98+sin(j*51)*v*29,152-(j%21)*v+23*v*v,2,2,'#ffdc67');
    }
    star(x-98,151,rn(4+sin(t*13)*3),'#fff');
   }
  }
 }
 function temple(x,y,s,k,lit){
  c.save();c.translate(x,y);c.scale(s,s);
  box(-24,-31,49,32,k);box(-30,-34,61,5,k);box(-19,-41,39,9,k);
  for(let j=0;j<6;j++){let w=22-j*3;box(-w,-44-j*7,w*2,5,k);box(-w+3,-48-j*7,w*2-6,5,k);box(-w,-44-j*7,w*2,1,lit)}
  dot(0,-86,4,k);box(-1,-104,2,18,k);tri(8,-104,9,7,'#ff4e1c');
  for(let i=-1;i<=1;i++){box(14*i-4,-20,9,20,lit);dot(14*i,-20,4,lit);box(14*i-2,-17,6,18,k)}
  c.restore()
 }
 function pandit(){
  sky('#771947','#fd5933','#ffb143');sun(mid+5,wide?107:95,43,'#ffe883');
  for(let i=0;i<W/6;i++)box(rnd(W),75+rnd(65),5+rnd(38),1,'#ffe67960');
  ridge(142,9,32,'#b9394a');
  for(let x=0;x<W;x+=43)temple(x,143,.3+rnd(4)*.1,'#9b2c46','#ff9963');
  for(const x of (wide?[mid-W*.32,mid,mid+W*.32]:[mid])){
   for(let side of [-1,1]){
    temple(x+side*137,144,.83,'#451438','#ffb347');
    temple(x+side*86,144,side>0?.74:1.12,'#361536','#ffc352');
    temple(x+side*45,144,.48,'#551438','#ffbb4d');
   }
  }
  for(let j=0;j<3;j++){box(0,142+j*5,W,5,'#621638');box(0,142+j*5,W,1,'#d8664f')}
  water(157,'#ff7348','#45113d');
  c=fg;for(let j=0;j<6;j++){box(0,163+j*7,21+j*10,8,'#220f32');box(W-21-j*10,163+j*7,22+j*10,8,'#220f32')}
  move=t=>{
   reflect(t,mid,157,'#ffce55');
   for(let j=0;j<W/47;j++){
    const x=(j*173+99+t*9)%(W+32)-16,y=161+j%3*9+sin(t*2+j)*2;
    dot(x,y-4,11,'#ffb8002b');box(x-8,y,17,3,'#451034');box(x-5,y+3,11,2,ink);
    oval(x,y-4,3,5,'#ffb504');oval(x+sin(t*7+j),y-6,1,4,'#ffffb2');box(x-4,y+7,9,1,'#ffaa3c');
   }
   for(let j=0;j<W/14;j++){
    const x=(j*47+sin(t+j)*9)%W,y=148-(j*53+t*(9+j%9))%115;
    dot(x,y,4,'#ffbb4433');box(x-1,y-2,3,4,'#ff9a38');box(x,y,1,2,'#fff797');
   }
  }
 }
 function astrovastu(){
  sky('#0e0c46','#421c95','#ce54ac');
  for(let j=0;j<W*2;j++){
   const x=rnd(W),y=rn(80+sin(x*.01)*31+rnd(38)-rnd(38));
   dot(x,y,rnd(6)+1,'#7ccaff0e');
  }
  for(let j=0;j<W;j++)box(rnd(W),rnd(wide?119:155)+(wide?42:6),1,1,'#fffacaad');
  ridge(158,14,38,'#5c2c9b');ridge(173,10,47,'#301565');ridge(191,15,32,'#1d1145');
  c=fg;
  for(const x of (wide?[mid-W*.32,mid+W*.32]:[mid])){
   for(let i of [-1,1]){
    let a=x+i*115;box(a-19,159,38,51,'#110b2f');dot(a,158,19,'#110b2f');
    box(a-22,159,44,3,'#613589');box(a-3,132,6,10,ink);box(a,122,1,15,ink);
    for(let j=-1;j<=1;j++)box(a+j*9-2,167,4,8,'#f8a659');
   }
  }
  ridge(187,6,42,'#140f33');
  move=t=>{
   for(let j=0;j<W/12;j++)star((j*123+97)%W,40+(j*41)%109,rn(1.4+1.4*sin(t*2+j)),'#acefff');
   const u=t%4;
   if(u<1.1)for(let j=0;j<36;j++)box(mid+154-u*280+j,35+u*97-j*.36,2,1,j<7?'white':'#baa6ff91');
   if(wide){
    for(let side of [-1,1]){
     let a=mid+side*W*.12,b=94;
     for(let i=0;i<8;i++){
      const nx=mid+side*W*(.15+i*.046),ny=rn(97+sin(i*5.7+side*4)*29);
      line(a,b,nx,ny,'#ffda9ea6',2);star(nx,ny,rn(5+sin(t*2+i)*2),'#ffdf8f');a=nx;b=ny;
     }
    }
   }
   for(const x of [mid]){
    let y=wide?110:94,r=wide?52:65;
    for(let b of [r,r-8,r*.57])for(let j=0;j<420;j++){
     let a=tau*j/420;box(x+b*cos(a),y+b*sin(a),1,1,'#ffcc73');
    }
    for(let j=0;j<12;j++){
     const a=t*.23+tau*j/12,l=cos(a),n=sin(a);
     line(x+(r-8)*l,y+(r-8)*n,x+r*l,y+r*n,'#ffdb94',2);
     star(x+l*r,y+n*r,j%3===0?6:3,'#fff59b');
     const b=-t*.4+j*tau/12;
     line(x+cos(b)*r*.55,y+sin(b)*r*.55,x+cos(b+tau/3)*r*.55,y+sin(b+tau/3)*r*.55,'#ffdd86aa');
    }
    dot(x,y,22,'#361664');dot(x,y,17,'#fff1a4');dot(x+6,y-5,15,'#361664');star(x+6,y-4,5,'#ffde70');
   }
  };
 }
 const create={pahadi,little,aarohi,bloom,ygcapital,ars,pandit,astrovastu}[key];
 if(typeof create!=="function")return null;
 create();
 c=near;
 const hill=ridge(wide?195:210,8,56,ink,1);
 if(wide)for(let x=0;x<W;x+=3+rnd(6)){
  if(key==='pahadi')pine(x,hill[x]+8,rnd(42)+13,ink);
  else if(['ygcapital','ars'].includes(key))box(x,hill[x]-rnd(13),10,30,ink);
  else if(!['astrovastu','pandit'].includes(key))dot(x,hill[x],4+rnd(7),ink)
 }
 const scale=out.canvas.height/H;
 out.imageSmoothingEnabled=false;
 const project=(layer,dy=0)=>out.drawImage(layer.canvas,0,rn(dy*scale),out.canvas.width,rn(242*scale));
 return (t,dy=0)=>{
  c=sprites;c.clearRect(0,0,W,242);move(t);
  if(dy){out.fillStyle=cream;out.fillRect(0,0,out.canvas.width,Math.ceil(dy*scale))}
  project(bg,dy);
  if(['ars','pandit'].includes(key))project(fg,dy);
  project(sprites,dy);
  if(!['ars','pandit','aarohi'].includes(key))project(fg,dy*.5);
  project(near);
 };
}
