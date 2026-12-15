(()=>{
const machine=$('.machine'),screen=$('.screen'),channel=$('.channel'),image=$('#sceneImage'),dial=$('.dial');
const canvas=$('#flight'),ctx=canvas.getContext('2d');
const counter=$('.pixelNumber'),title=$('.pixelName');
const palette=['#252a44','#653985','#193833','#48335f','#353e23','#212950','#282544','#4b2625','#4b3222','#484037'];
let pos=0,playing=false,over=false,inView=false,animation=0,last=0,elapsed=0,liveAudio,noise;
const pad=n=>String(n).padStart(2,'0');
const file=p=>p.id==='volatus'?'rockies':p.id==='yumi'?'clouds':p.id;

// Five columns of 7-bit glyphs. Each run becomes solid display pixels.
const letters={
 A:[126,9,9,9,126],B:[127,73,73,73,54],C:[62,65,65,65,34],D:[127,65,65,34,28],
 E:[127,73,73,73,65],F:[127,9,9,9,1],G:[62,65,73,73,122],H:[127,8,8,8,127],
 I:[65,127,65],J:[32,64,65,63,1],K:[127,8,20,34,65],L:[127,64,64,64,64],
 M:[127,2,12,2,127],N:[127,4,8,16,127],O:[62,65,65,65,62],P:[127,9,9,9,6],
 Q:[62,65,81,33,94],R:[127,9,25,41,70],S:[38,73,73,73,50],T:[1,1,127,1,1],
 U:[63,64,64,64,63],V:[31,32,64,32,31],W:[63,64,56,64,63],X:[99,20,8,20,99],
 Y:[7,8,112,8,7],Z:[97,81,73,69,67],' ':[0,0,0],'/':[96,24,6,1],
 0:[62,81,73,69,62],1:[66,127,64],2:[98,81,73,73,70],3:[34,65,73,73,54],
 4:[24,20,18,127,16],5:[39,69,69,69,57],6:[62,73,73,73,50],7:[1,113,9,5,3],
 8:[54,73,73,73,54],9:[38,73,73,73,62]
};
function pixels(el,str,size){
 let x=0,d='';
 for(const letter of str.toUpperCase()){
  for(const column of letters[letter]||letters[' ']){
   for(let y=0;y<7;y++)if(column&(1<<y))d+='M'+x+' '+y+'h1.12v1.08h-1.12Z';
   x++;
  }
  x+=1.35;
 }
 el.style.width=Math.min(49,x*size)+'cqw';
 el.innerHTML='<svg aria-hidden="true" viewBox="0 0 '+x+' 7.1" fill="currentColor"><path d="'+d+'"/></svg>';
}
function renderLabel(){
 const project=sites[pos];
 pixels(title,project.id==='little'?'Little Diya':project.id==='astrovastu'?'Astrovastu':(project.short||project.name).slice(0,23),.385);
 pixels(counter,pad(pos+1)+'/'+pad(sites.length),.32);
 screen.setAttribute('aria-label','View '+project.name+' case study');
 $('#readout').textContent=(pos+1)+' of '+sites.length+', '+project.name;
}
function tone(pitches){
 if(!playing)return;
 const audio=liveAudio;
 pitches.forEach((note,i)=>{
  const osc=audio.createOscillator(),gain=audio.createGain(),start=audio.currentTime+i*.069;
  osc.type='triangle';osc.frequency.value=note;
  gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(.12,start+.013);gain.gain.exponentialRampToValueAtTime(.0001,start+.16);
  osc.connect(gain).connect(audio.destination);osc.start(start);osc.stop(start+.18);
 });
}
dial.onclick=()=>{
 try{
  if(!liveAudio)liveAudio=new (window.AudioContext||window.webkitAudioContext)();
  if(liveAudio.state==='suspended')liveAudio.resume();
  playing=!playing;
  dial.setAttribute('aria-pressed',String(playing));dial.title=playing?'Turn sound off':'Turn sound on';
  tone([392,523,784]);notify(playing?'Sound on':'Sound off');
 }catch{notify('Audio isn’t available on this device')}
};
function box(x,y,w,h,col){
 ctx.fillStyle=col;ctx.fillRect(Math.round(x),Math.round(y),w,h);
}
let target=null;
const pilot={x:203,y:68};
screen.addEventListener('pointermove',e=>{
 if(reduced.matches||e.pointerType!=='mouse')return;
 const rect=screen.getBoundingClientRect();
 target={x:Math.max(52,Math.min(268,320*(e.clientX-rect.left)/rect.width)),y:Math.max(24,Math.min(141,220*(e.clientY-rect.top)/rect.height))};
});
screen.addEventListener('pointerleave',()=>target=null);
function drone(t){
 ctx.save();
 const tx=target?.x??203+Math.sin(t*.68)*22,ty=target?.y??63+5*Math.sin(.69*t);
 const dx=tx-pilot.x,dy=ty-pilot.y;
 pilot.x+=dx*(target ? .15 : .07);pilot.y+=dy*(target ? .15 : .07);
 const x=pilot.x,y=pilot.y+4*Math.cos(t*1.8);
 ctx.translate(Math.round(x),Math.round(y));
 if(Math.abs(dx)>8)ctx.rotate(Math.max(-.16,Math.min(.16,dx*.002)));
 const navy='#181731',mid='#41334d',lit='#ffcc85',steel='#716478';
 for(const side of [-1,1]){
  ctx.save();ctx.scale(side,1);
  for(const far of [true,false]){
   const ax=far?20:32,ay=far?-10:-2;
   for(let u=0;u<6;u++)box(8+u*(far?2:4),1-Math.floor(u*(far?1.7:.55)),far?4:6,3,navy);
   box(ax-3,ay-3,7,8,navy);box(ax-2,ay-3,5,1,steel);
   box(ax,ay-6,2,4,navy);
   const len=Math.round((far?13:17)*Math.cos(t*20+side+(far?1.6:0)));
   box(ax-16,ay-5,33,1,'#54284080');box(ax-12,ay-4,26,1,'#7e42585c');
   box(ax-len,ay-5,2*len,1,navy);
   box(ax-2,ay+3,5,1,side<0?'#ff5319':'#27fddb');
  }
  for(let j=0;j<6;j++)box(9+j,6+j*2,2,3,navy);
  box(10,17,12,2,navy);box(11,16,4,1,lit);
  ctx.restore();
 }
 box(-13,-3,26,9,navy);box(-10,-5,20,13,navy);box(-8,-6,15,1,lit);
 box(-8,-5,16,3,steel);box(-10,-2,20,2,mid);box(-12,-3,3,2,lit);
 box(-8,2,4,1,'#ffc841');box(5,2,3,1,'#39e7ff');
 box(-4,7,6,3,navy);box(-6,10,10,6,navy);box(-5,9,8,1,steel);box(-5,16,8,1,mid);
 box(-4,11,5,4,'#517197');box(-3,11,3,4,navy);box(-4,11,2,1,'#d8f6ff');
 if(t%2<.25)box(1,-6,2,2,'#f54620');
 ctx.restore();
}
let world;
function draw(t){
 if(world){world(t);return}
 ctx.clearRect(0,0,320,220);
 if(pos===0){
   drone(t);
   for(let i=0;i<15;i++){
    let dx=(i*17)%25-11,dy=i*7%24;
    if(Math.sin(t*3+i*8)>.25)box(111+dx+dy*.45,138+dy,2+i%6,1,'#fff29caa');
   }
   for(let i=0;i<3;i++){
    const bx=21+i*12+Math.sin(t*.29)*12,by=61+i%2*5+3*Math.cos(t*.6+i);
    const flap=Math.round(Math.sin(4*t+i));
    box(bx,by,2,1,'#482242');box(bx-2,by+flap,2,1,'#482242');box(bx+2,by+flap,2,1,'#482242');
   }
 }else if(pos===1){
   for(let i=1;i<24;i++){
    const n=Math.max(0,Math.round(3*Math.sin(i*3.5+t*2))),x=i*139%306+7,y=12+i*57%140;
    if(n){box(x-n,y,2*n+1,1,'#ffffc7');box(x,y-n,1,2*n+1,'white')}
   }
 }
}
function tick(now){
 if(!last)last=now;
 if(now-last>=41){elapsed+=Math.min(now-last,80)*.001;last=now;draw(elapsed)}
 animation=requestAnimationFrame(tick);
}
function sync(){
 cancelAnimationFrame(animation);last=0;
 draw(elapsed);
 if(inView&&!over&&!reduced.matches&&!document.hidden)animation=requestAnimationFrame(tick);
}
new IntersectionObserver(([e])=>{inView=e.isIntersecting;sync()}).observe(screen);
new MutationObserver(()=>{over=modal.open;sync()}).observe(modal,{attributes:true,attributeFilter:['open']});
document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
function change(step){
 pos=(pos+step+sites.length)%sites.length;
 const p=sites[pos];target=null;
 world=pos>1?pixelWorld(ctx,p.id):null;
 if(!world) image.src='assets/'+file(p)+'.webp';
 channel.toggleAttribute('data-pixel',!!world);
 channel.dataset.key=p.id;channel.style.backgroundColor=palette[pos]||'#151a2d';
 renderLabel();sync();
 if(!reduced.matches&&channel.animate){
   noise?.cancel();noise=channel.animate([
    {transform:'scaleY(.06) scaleX(.94)',filter:'brightness(3)'},
    {transform:'scaleY(1.03) translateX(1%)',filter:'brightness(1.4)',offset:.46},
    {transform:'none',filter:'none'}],{duration:270,easing:'ease-out'});
 }
 const k=step>0?$('.forward'):$('.prev');k.classList.add('struck');setTimeout(()=>k.classList.remove('struck'),130);
 tone(step>0?[523,659]:[494,392]);
}
function launch(){tone([392,494,587,784]);openCase(pos)}
$('.prev').onclick=()=>change(-1);$('.forward').onclick=()=>change(1);$('.selectProject').onclick=launch;
let start=null,skipClick=false;
screen.onpointerdown=e=>{start=[e.clientX,e.clientY];skipClick=false;screen.setPointerCapture(e.pointerId)};
screen.onpointerup=e=>{
 if(!start)return;
 const dx=e.clientX-start[0],dy=e.clientY-start[1];
 if(Math.abs(dx)>28&&Math.abs(dx)>Math.abs(dy)){skipClick=true;change(dx<0?1:-1)}
 start=null;
};
screen.onpointercancel=()=>{start=null};
screen.onclick=e=>{if(skipClick&&e.detail){skipClick=false;return}launch()};
machine.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();change(e.key==='ArrowLeft'?-1:1)}
});
renderLabel();sync();
})();
