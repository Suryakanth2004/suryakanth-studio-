// Low-resolution, independently drawn planes join the computer to the gallery.
(()=>{
 const canvas=document.getElementById('panorama'),out=canvas.getContext('2d',{alpha:false});
 if(!out)return;
 const night='#101120', light='#fcfbf8', hero=document.querySelector('.channel');
 const motion=matchMedia('(prefers-reduced-motion:reduce)');
 let key,world,W,H,small,fantasy,seed,sky,back,middle,front,glints,visible=false,raf=0,clock=0,last=0,scroll=0;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const r=n=>Math.floor(rand()*n);
 const rect=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const layer=()=>{const l=document.createElement('canvas');l.width=W;l.height=H+18;return l.getContext('2d')};
 function disc(c,x,y,k,fill){
   for(let j=-k;j<=k;j++){
     const dx=Math.round(Math.sqrt(k*k-j*j));
     rect(c,x-dx,y+j,dx*2+1,1,fill);
   }
 }
 function ramp(c,a,b,colors){
   for(let j=a;j<=b;j++){
    const t=(j-a)/(b-a)*(colors.length-1),n=Math.min(colors.length-2,Math.floor(t));
    const rgb=colors[n].map((v,i)=>Math.round(v+(colors[n+1][i]-v)*(t-n)));
    rect(c,0,j,W,1,'rgb('+rgb.join(',')+')');
   }
 }
 function tree(c,x,y,k,col){
   const spread=.10+rand()*.079;
   rect(c,x,y-k,1,k+1,col);
   for(let j=2;j<k*.94;j++){
     const width=Math.round((j*spread+.45)*(.6+(j%5)*.11));
     const off=r(3)===0?1:0;
     rect(c,x-width-off,y-k+j,width*2+1+off,1,col);
     if(width>2&&rand()>.52)rect(c,x+width,y-k+j+1,2,1,col);
   }
 }
 // Hand-placed summits frame a central pass. Noise breaks the long edges into stepped pixels.
 function ridge(c,points,base,sunlit,shade,rough=1){
   let i=0;
   const edge=[];
   for(let x=0;x<W;x++){
     const t=x/W;
     while(t>points[i+1][0])i++;
     const [a,b]=points[i],[d,e]=points[i+1];
     const y=Math.round(b+(e-b)*(t-a)/(d-a)+rough*(Math.sin(x*.137)+Math.sin(x*.46)*.69+rand()*1.25));
     edge.push(y);rect(c,x,y,1,H,base);
   }
   if(!sunlit)return edge;
   for(let x=0;x<W;x++){
     const side=x<W*.5?1:-1;
     const facing=edge[x+side*7]-edge[x],y=edge[x];
     if(facing>1){
       const count=Math.min(15,Math.round(facing*(.7+rand()*1.5)));
       for(let j=0;j<count;j++){
         const xx=x+side*Math.round(j*.68);
         if(y+j>=edge[xx])rect(c,xx,y+j,1,1,j<2||rand()>.68?sunlit:shade);
       }
     }
   }
   return edge;
 }
 function valley(){
   sky=layer();back=layer();middle=layer();front=layer();glints=[];
   rect(sky,0,0,W,H+18,light);
   ramp(sky,2,60,[[252,251,248],[255,248,236],[255,220,180],[255,158,99],[255,116,61]]);
   const cx=Math.round(W*.49);
   for(let k=0;k<W/28;k++){
     const x=r(W),y=16+r(26),w=5+r(35);
     rect(sky,x,y,w,1,'#fff5daae');rect(sky,x+w*.23,y-1,w*.6,1,'#fff3d799');
     rect(sky,x+w*.45,y-3,w*.21,2,'#fff3d793');
   }
   disc(sky,cx,44,18,'#ffbf69');disc(sky,cx,44,16,'#ff792d');
   for(const [a,b,w] of [[-30,-2,21],[8,3,26],[-24,6,36],[-6,11,28]])rect(sky,cx+a,44+b,w,1,'#ffdf98');
   ridge(back,[[0,26],[.11,38],[.18,23],[.23,34],[.27,30],[.36,49],[.41,42],[.47,55],[.52,57],[.59,45],[.63,49],[.7,31],[.75,36],[.81,23],[.87,33],[.93,24],[1,32]],'#f79271','#ffe3a1','#ffc088',1.35);
   ridge(back,[[0,36],[.07,29],[.12,42],[.21,51],[.258,35],[.288,43],[.31,38],[.38,51],[.405,50],[.485,62],[.54,58],[.58,53],[.605,54],[.68,36],[.72,47],[.77,38],[.87,51],[.93,39],[1,33]],'#ba6580','#ffb57b','#f08a71',1.5);
   ridge(back,[[0,36],[.065,23],[.1,35],[.14,28],[.20,44],[.23,50],[.275,52],[.3,58],[.34,55],[.39,62],[.495,66],[.58,60],[.63,61],[.72,46],[.75,48],[.805,31],[.835,36],[.86,26],[.904,38],[.96,30],[1,38]],'#694180','#f99570','#ae5981',1.15);
   // The lake reflects the sunset between the headlands.
   ramp(back,63,85,[[252,140,108],[237,116,113],[85,57,125],[42,31,76]]);
   for(let j=0;j<110;j++){
     const x=cx+(rand()-.5)*W*.49,y=63+r(17);
     rect(back,x,y,r(16)+1,1,rand()>.6?'#79438166':'#ffb77a88');
   }
   for(let j=0;j<14;j++){
     const length=r(19)+2;
     rect(back,cx-length*.5+r(7)-3,j+63,length,1,j<6?'#ffe297':'#ff9e55');
   }
   const mid=ridge(middle,[[0,43],[.12,49],[.14,46],[.22,59],[.29,56],[.34,65],[.395,66],[.465,72],[.53,75],[.58,68],[.64,66],[.76,51],[.8,53],[.89,39],[.96,46],[1,34]],'#382762',null,null,.57);
   for(let x=0;x<W;x+=1+r(2)){
    const spread=Math.abs(x/W-.5);
    tree(middle,x,mid[x]+1,2+Math.round(spread*rand()*25),'#382762');
   }
   const close=ridge(front,[[0,53],[.095,60],[.14,62],[.175,67],[.23,67],[.27,72],[.33,73],[.4,78],[.52,82],[.6,79],[.7,74],[.78,66],[.83,66],[.91,57],[1,50]],'#1c1940',null,null,.7);
   for(let x=0;x<W;x+=1+r(3))tree(front,x,close[x]+2,3+Math.round(rand()*Math.abs(x/W-.5)*35),'#1c1940');
   const edge=ridge(front,[[0,60],[.06,66],[.14,71],[.19,77],[.3,80],[.38,83],[.53,86],[.74,80],[.78,78],[.88,72],[.94,66],[1,60]],night,null,null,.37);
   for(let x=0;x<W;x+=2+r(3)){
    const side=Math.abs(x/W-.5);
    tree(front,x,edge[x]+3,Math.round(3+rand()*side*side*114),night);
   }
   for(const [u,k] of [[.009,52],[.04,40],[.074,26],[.128,34],[.203,19],[.234,22],[.278,11],[.745,17],[.785,24],[.832,19],[.89,38],[.91,27],[.957,44],[.987,55]]){
     const x=Math.round(W*u);tree(front,x,edge[x]+3,k,night);
   }
   const tx=Math.round(W*.165),ty=edge[tx]+1;
   // A tiny lit cabin on the forest edge.
   rect(front,tx-8,ty-10,17,16,night);
   for(let j=0;j<6;j++)rect(front,tx-11+j,ty-10-j,22-j*2,1,night);
   rect(front,tx-5,ty-18,2,6,night);
   for(let j=0;j<3;j++)rect(front,tx-5+j*4,ty-7,2,3,'#ffab4d');
   glints.push([tx-5,ty-19]);
 }
 function cloudbank(c,low,slope,base,rim,scale){
   for(let x=-40;x<W+45;){
     const radius=scale+r(scale);
     const y=low-slope*Math.abs(x/W-.5)+r(7);
     disc(c,x,y,radius,rim);disc(c,x,y+3,radius,base);
     rect(c,x-radius,y,radius*2+1,H,base);
     x+=Math.round(radius*.93);
   }
 }
 function dream(){
   sky=layer();back=layer();middle=layer();front=layer();glints=[];
   rect(sky,0,0,W,H+18,light);
   ramp(sky,4,64,[[252,251,248],[255,237,245],[255,189,214],[242,134,203],[190,123,236]]);
   const cx=Math.round(W*.57);
   for(const [i,col] of ['#ff729a','#ffc168','#ffefac','#85e3dc','#ab99fc','#fb9bdd'].entries())disc(back,cx,79,61-i*5,col);
   disc(back,cx,79,31,'#ffbfdf');
   cloudbank(back,71,40,'#fcabc9','#fff3d2',11);
   cloudbank(back,82,45,'#c07be0','#ffd4eb',13);
   cloudbank(middle,87,33,'#7954be','#efacf4',11);
   cloudbank(middle,91,36,'#46317c','#a985ee',10);
   cloudbank(front,95,47,'#251e52','#6651a3',9);
   cloudbank(front,96,37,night,'#363068',7);
   for(let i=0;i<W/24;i++)glints.push([r(W),22+r(47)]);
 }
 function build(){
   const size=canvas.getBoundingClientRect();
   if(!size.width||!size.height)return;
   H=88;W=Math.round(H*size.width/size.height);small=W<510;
   canvas.width=W;canvas.height=H;out.imageSmoothingEnabled=false;
   seed=871;key=hero.dataset.key;fantasy=key==='yumi';
   world=key&&!fantasy&&key!=='volatus'?pixelWorld(out,key,true):null;
   if(world){paint();return}
   if(fantasy)dream();else valley();
   paint();
 }
 function paint(){
   if(world){world(clock,scroll*14);return}
   if(!sky)return;
   const c=out,t=clock,dy=Math.round(scroll*6);
   c.drawImage(sky.canvas,0,dy);
   if(dy)rect(c,0,0,W,dy,light);
   c.drawImage(back.canvas,0,dy);
   if(!fantasy){
     for(let i=0;i<9;i++){
       const a=Math.sin(i*24+t*2.4);
       if(a>0)rect(c,.49*W+Math.sin(i*124)*8,64+i+dy,1+5*a,1,'#fff6ba');
     }
     for(let i=0;i<3;i++){
       const x=Math.round(W*(small ? .34 : .39)+Math.sin(t*.21)*W*.028+i*12);
       const y=27+(i===1?-6:i*2)+Math.round(Math.sin(t*.83+i)*2)+dy;
       const wing=Math.round(Math.sin(t*3+i));
       rect(c,x,y,2,1,'#462848');
       rect(c,x-2,y+wing,2,1,'#462848');rect(c,x+2,y+wing,2,1,'#462848');
       rect(c,x-3,y+wing*2,1,1,'#462848');rect(c,x+4,y+wing*2,1,1,'#462848');
     }
   }
   c.drawImage(middle.canvas,0,Math.round(dy*.49));
   if(fantasy)glints.forEach(([x,y],i)=>{
     const size=Math.round((1+Math.cos(t*2.5+i*71))*1.9);
     if(!size)return;
     rect(c,x-size,y,size*2+1,1,'#fffdcd');rect(c,x,y-size,1,size*2+1,'#fffdcd');
     if(size>2)rect(c,x-1,y-1,3,3,'#ffdc58');
   });
   c.drawImage(front.canvas,0,0);
   if(!fantasy){
     const [x,y]=glints[0];
     for(let j=0;j<4;j++){
       const life=((t*.24+j*.25)%1);
       rect(c,x+life*9+Math.cos(life*9)*2,y-life*16,2+life*3,2,'rgba(252,230,219,'+((1-life)*.5)+')');
     }
   }
   rect(c,0,H-1,W,1,night);
 }
 function loop(now){
   if(!last)last=now;
   if(now-last>60){
     clock+=Math.min(now-last,130)/1000;last=now;
     scroll=Math.min(1,Math.max(0,window.scrollY/Math.max(1,canvas.offsetTop+canvas.offsetHeight*.4)));
     paint();
   }
   raf=requestAnimationFrame(loop);
 }
 function sleepOrWake(){
   cancelAnimationFrame(raf);last=0;
   if(motion.matches){scroll=0;paint()}
   else if(visible&&!document.hidden)raf=requestAnimationFrame(loop);
 }
 new MutationObserver(()=>{
   if(key===hero.dataset.key)return;
   build();
   if(!motion.matches&&canvas.animate)canvas.animate([{opacity:.4},{opacity:1}],{duration:370});
 }).observe(hero,{attributes:true,attributeFilter:['data-key']});
 new ResizeObserver(build).observe(canvas);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sleepOrWake()}).observe(canvas);
 document.addEventListener('visibilitychange',sleepOrWake);motion.addEventListener('change',sleepOrWake);
 build();
})();
