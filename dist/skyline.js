// Low resolution dusk skyline. Cache the entire city and only animate lights.
(()=>{
 const screen=$('#skyline'),ctx=screen.getContext('2d',{alpha:false});
 const plate=document.createElement('canvas'),g=plate.getContext('2d',{alpha:false});
 let W=0,H=0,seen=false,raf=0,last=0,time=0,stars=[],lights=[];
 const rnd=Math.round;
 function build(){
   const w=Math.ceil(screen.clientWidth/3),h=Math.ceil(screen.clientHeight/3);
   if(!w||!h||(w===W&&h===H))return;
   W=plate.width=screen.width=w;H=plate.height=screen.height=h;
   stars=[];lights=[];
   let seed=147;
   function rand(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(n*seed/4294967296)}
   function rect(x,y,a,b,c){g.fillStyle=c;g.fillRect(rnd(x),rnd(y),rnd(a),rnd(b))}
   const sky=g.createLinearGradient(0,0,0,H);
   [[0,'#101120'],[.22,'#1b1937'],[.52,'#302661'],[.69,'#65438f'],[.79,'#db6381'],[.89,'#ff9956'],[1,'#ffcc82']].forEach(([p,c])=>sky.addColorStop(p,c));
   rect(0,0,W,H,sky);
   const R=rnd(Math.min(W*.077,H*.095)),x0=rnd(W*(W<280?.33:.266)),y0=rnd(H*.875);
   const glow=g.createRadialGradient(x0,y0,1,x0,y0,R*2.35);
   glow.addColorStop(0,'#ffbf5c');glow.addColorStop(.35,'#ff9938aa');glow.addColorStop(1,'#ff715900');
   rect(0,0,W,H,glow);
   for(let j=0;j<W*.77;j++){
     const x=rand(W),y=rand(H*.69);
     if(rand(9)===0)stars.push([x,y,rand(68)]);
     else rect(x,y,1,1,['#fff4db27','#9e9ef76b','#ffb7bd75','#fff6ea8a'][rand(4)]);
   }
   // The sun dips behind the skyline.
   for(let i=-R;i<=R;i++){
     const half=rnd(Math.sqrt(R*R-i*i));
     if(i>-R*.18&&i%4===0)continue;
     rect(x0-half,y0+i,half*2+1,1,i<-R*.45?'#fffdd1':i<0?'#ffe797':'#ffd67a');
   }
   for(let j=0;j<39;j++){
     let x=rand(W+65)-34,y=H*(.66+rand(20)*.01),n=4+rand(6);
     for(let i=0;i<n;i++){
       const l=rand(25)+3,k=rand(5);
       rect(x,y-k,l,2,'#f796ae41');rect(x+2,y-k+2,l,1,'#ffbb924a');x+=rand(11);
     }
   }
   // Three independent horizons with cooling towers, aerials and lit offices.
   const tiers=[['#93436c','#c96778','#ffb680'],['#432658','#794173','#ffa672'],['#201a40','#462959','#ff9c72'],['#100f23','#252042','#fbb880']];
   tiers.forEach(([body,rim,lit],z)=>{
     const scale=Math.min(1,W/395);
     for(let x=-4;x<W;){
       const far=Math.min(1,Math.abs(x-x0)/(W*.235)),bw=5+rand(11+z*4);
       const base=[.093,.063,.039,.012][z],height=base*H+scale*(rand(8)+rand(15)*far+((rand(5)===0)?rand(21)*far:0));
       let y=rnd(H-height);
       if(z===3)y=Math.min(H-3,y+5);
       rect(x,y,bw,H-y,body);
       rect(x,y,bw,1,rim);
       rect(x+(x>x0?0:bw-2),y,2,H-y,rim);
       if(rand(3)!==0)rect(x+rand(bw-4),y-2,4,2,body);
       if(rand(4)===0){
         rect(x+2,y-7,1,8,body);rect(x+2,y-7,1,1,lit);
         if(z!==0)lights.push([x+2,y-7]);
       }
       for(let yy=y+2;yy<H;yy+=3){
         for(let xx=x+2;xx<x+bw-2;xx+=3){
           if(rand(3)===1)rect(xx,yy,z<2?1:2,1,rand(4)===1?lit:rim);
         }
       }
       x+=bw+rand(3);
     }
   });
   // Foreground utility poles and slack wires.
   const dark='#100f23';
   const pole=(x,level)=>{
     rect(x-1,level,3,H-level,dark);
     for(let j=0;j<2;j++){
       const row=level+4+5*j;
       rect(x-7,row,15,1,dark);
       for(let dx=-6;dx<=6;dx+=4)rect(x+dx,row-2,1,3,dark);
     }
   };
   let start=-12,sy=H*.85;
   for(const [t,v] of [[.063,.776],[.398,.90],[.72,.905],[.959,.768],[1.2,.84]]){
     const x=rnd(W*t),y=rnd(H*v);
     pole(x,y);
     for(let a=start;a<x;a++){
       const q=(a-start)/(x-start);
       for(const k of [3,8])rect(a,sy+(y-sy)*q+k+4*q*(1-q)*(k===3?11:16),1,1,dark);
     }
     start=x;sy=y;
   }
   draw();
 }
 function draw(){
   ctx.drawImage(plate,0,0);
   stars.forEach(([x,y,n])=>{
     const b=Math.sin(time*1.7+n)*.5+.5;
     ctx.fillStyle='rgba(255,236,190,'+(.3+.7*b)+')';
     ctx.fillRect(x,y,1,1);
     if(b>.86){ctx.fillRect(x-1,y,3,1);ctx.fillRect(x,y-1,1,3)}
   });
   lights.forEach(([x,y])=>{if(Math.sin(time*2+x)>.25){ctx.fillStyle='#ff564c';ctx.fillRect(x,y,1,1)}});
   const t=time%8;
   if(t>4&&t<5){
     const x0=W*.48-(t-4)*64,y0=H*.03+(t-4)*40;
     for(let j=0;j<24;j++){
       ctx.fillStyle='rgba(255,219,163,'+Math.sin((t-4)*Math.PI)*(1-j/24)+')';
       ctx.fillRect(rnd(x0+j),rnd(y0-j*.625),1,1);
     }
   }
 }
 function frame(now){
  if(!last)last=now;
  if(now-last>=62){time+=Math.min(now-last,100)/1000;draw();last=now}
  raf=requestAnimationFrame(frame);
 }
 function sync(){
   cancelAnimationFrame(raf);last=0;
   if(seen&&!document.hidden&&!modal.open&&!reduced.matches)raf=requestAnimationFrame(frame);
 }
 new ResizeObserver(build).observe(screen);
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;sync()}).observe(screen);
 document.addEventListener('visibilitychange',sync);
 new MutationObserver(sync).observe(modal,{attributes:true,attributeFilter:['open']});
 reduced.addEventListener('change',sync);
 build();
})();
