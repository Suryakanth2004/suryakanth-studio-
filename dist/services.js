(()=>{
 const host=$('#services'), track=$('.serviceTrack'), shell=$('.serviceConsole');
 const bank=$('.serviceKeys'), offers=$('#offers'), mode=$('.serviceMode');
 const heading=$('.serviceHeading'),guide=$('.serviceGuide'),count=$('.serviceCount'),viewport=$('.serviceViewport');
 const colors=['255,100,32','162,225,74','166,145,255','75,245,212','255,182,56'];
 const total=services.length;
 const pad=n=>String(n).padStart(2,'0');
 const example=s=>s.project
  ? `<button type="button" class="line" data-proof="${s.project}" aria-haspopup="dialog">${s.proof}</button>`
  : s.url?external(s.url,s.proof):`<a class="line" href="${s.target}">${s.proof}</a>`;

 bank.innerHTML=services.map(({key,label,short,title},i)=>`
  <button class="serviceKey" type="button" id="key-${key}" aria-label="${title}" aria-controls="panel-${key}">
   <span class="cap" aria-hidden="true">${icon(key)}<span class="keyLong">${label}</span><span class="keyShort">${short}</span><i></i></span>
  </button>`).join('');
 offers.innerHTML=services.map((s,i)=>`
  <div class="serviceDisplay" id="panel-${s.key}" aria-labelledby="title-${s.key}" style="--glow:${colors[i]}">
   <div class="modelScene" aria-hidden="true">
    <div class="perspectiveFloor"></div><div class="contactShadow"></div>
    <canvas class="serviceModel" width="340" height="220"></canvas>
   </div>
   <div class="serviceCopy">
    <h3 id="title-${s.key}">${s.title}</h3><p>${s.text}</p>
    <div class="serviceActions">
     <a class="btn" data-service="${i}" href="#contact">Start a project ${icon('mail')}</a>
     ${example(s)}
    </div>
   </div>
  </div>`).join('');
 $('.serviceGauge').innerHTML='<i></i>'.repeat(total);
 const buttons=all('.serviceKey'),panels=all('.serviceDisplay'),bars=all('.serviceGauge i');
 const scenes=all('.modelScene'),art=all('.serviceModel');
 const bloom=all('#career details').find(row=>row.querySelector('summary span').textContent==='Bloom Agency');
 if(bloom)bloom.id='bloomExperience';
 offers.addEventListener('click',e=>{
  const a=e.target.closest('a,button');
  if(!a)return;
  if(a.hasAttribute('data-service'))$('#need').value=services[+a.dataset.service].need;
  if(a.dataset.proof)openCase(sites.findIndex(p=>p.id===a.dataset.proof),true,'#services');
  if(a.hash==='#bloomExperience'&&bloom)bloom.open=true;
 });

 let guided=null,allRequested=false,index=-1,step=0,pin=0;
 let elapsed=0,frame=0,last=null,scrollFrame=0,layoutFrame=0;
 const inView=new Set();
 const models=art.map(()=>({x:0,y:0,tx:0,ty:0}));
 function paint(i){
  const m=models[i];
  if(!m.render)m.render=serviceObjects(art[i]);
  m.x+=(m.tx-m.x)*.18;m.y+=(m.ty-m.y)*.18;
  m.render(i,elapsed,m.x,m.y);
 }
 function loop(now){
  if(last===null)last=now;
  if(now-last>=40){
   elapsed+=Math.min(84,now-last)*.001;last=now;
   if(guided)paint(index);else inView.forEach(paint);
  }
  frame=requestAnimationFrame(loop);
 }
 function sync(){
  cancelAnimationFrame(frame);last=null;
  const run=inView.size>0&&!document.hidden&&!modal.open&&!reduced.matches;
  host.classList.toggle('is-playing',run);
  if(run)frame=requestAnimationFrame(loop);
 }
 function show(i,animate=true){
  if(i===index)return;
  const old=index;
  const focusKey=bank.contains(document.activeElement);
  const focusAction=offers.contains(document.activeElement);
  index=i;
  buttons.forEach((button,n)=>{
   if(guided){
    button.setAttribute('aria-selected',String(i===n));
    button.tabIndex=n===i?0:-1;
    panels[n].hidden=n!==i;
   }else{
    button.setAttribute('aria-current',String(i===n));
   }
  });
  if(!guided)return;
  if(focusKey||focusAction)buttons[i].focus({preventScroll:true});
  count.textContent=pad(i+1)+' / '+pad(total);
  guide.textContent=i===total-1?'Last service':'Scroll to explore';
  paint(i);
  if(animate&&old!==-1&&art[i].animate&&!reduced.matches){
   const dir=i>old?1:-1;
   const body=panels[i].querySelector('.serviceCopy');
   for(const el of [art[i],body])el.getAnimations().forEach(a=>a.cancel());
   art[i].animate([{opacity:.24,transform:'translateY('+dir*5+'%) scale(.89) rotate('+dir*-4+'deg)'},{opacity:1,transform:'translateY(-1%) scale(1.025)',offset:.73},{transform:'none'}],{duration:365,easing:'cubic-bezier(.15,.8,.28,1)'});
   body.animate([{opacity:.45,transform:'translateY('+dir*10+'px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
  }
 }
 // The page owns scrolling. The sticky area has one equal interval per service.
 // Its top is measured on demand, including after expanding content above it.
 function readScroll(){
  scrollFrame=0;
  if(modal.open)return;
  if(guided){
   const pos=Math.max(0,Math.min(total,(pin-track.getBoundingClientRect().top)/step));
   const i=Math.min(total-1,Math.floor(pos));
   show(i);
   bars.forEach((b,n)=>{
    const fill=n<i?1:n>i?0:.16+.84*(pos-i);
    if(b.progress!==fill){b.style.setProperty('--fill',fill);b.progress=fill}
   });
  }else{
   const mid=window.innerHeight*.5;
   const next=panels.findIndex(p=>p.getBoundingClientRect().bottom>mid);
   show(next<0?total-1:next);
  }
 }
 function queueScroll(){
  if(!scrollFrame)scrollFrame=requestAnimationFrame(readScroll);
 }
 function jump(i,focus=false){
  if(guided){
   const position=track.getBoundingClientRect().top+window.scrollY-pin+(i+.5)*step;
   // Jump straight to the selected dwell point, avoiding intermediate flashes.
   window.scrollTo({top:position,behavior:'instant'});
   show(i);queueScroll();
   if(focus)buttons[i].focus({preventScroll:true});
  }else{
   panels[i].focus({preventScroll:true});
   panels[i].scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
  }
 }
 function layout(){
  layoutFrame=0;
  // The tallest panel is always measurable. If the console cannot fit in full,
  // remove pinning entirely and let every service occupy normal document space.
  const vh=viewport.offsetHeight||window.innerHeight;
  const style=getComputedStyle(offers);
  const height=shell.offsetHeight-offers.offsetHeight+parseFloat(style.paddingTop)+parseFloat(style.paddingBottom)
              +Math.max(...panels.map(p=>p.offsetHeight));
  const headingHeight=heading.offsetHeight+parseFloat(getComputedStyle(heading).marginBottom);
  const fits=height+36<=vh&&!reduced.matches;
  const next=fits&&!allRequested;
  const old=guided;
  const rect=track.getBoundingClientRect();
  const progress=old&&step?(pin-rect.top)/step:-1;
  const previous=index;
  mode.hidden=!fits;
  const pinTitle=next&&height+headingHeight+44<=vh;
  host.classList.toggle('pinTitle',pinTitle);
  // The scroll origin is the top of the track, even when only the console fits.
  pin=Math.round((vh-height-10)/2-headingHeight*(pinTitle ? .5 : 1));
  track.style.setProperty('--heading',headingHeight+'px');
  step=Math.round(Math.min(640,Math.max(305,vh*.52)));
  track.style.setProperty('--distance',(next?total*step:0)+'px');
  track.style.setProperty('--pin',pin+'px');
  if(next!==old){
   guided=next;
   host.classList.toggle('guided',guided);
   bank.setAttribute('role',guided?'tablist':'group');
   mode.querySelector('span').textContent=guided?'Show all':'Scroll view';
   mode.querySelector('use').setAttribute('href',guided?'#i-list':'#i-screen');
   buttons.forEach((b,i)=>{
    b.removeAttribute('aria-current');b.removeAttribute('aria-selected');
    b.tabIndex=0;
    if(guided)b.setAttribute('role','tab');else b.removeAttribute('role');
    const p=panels[i];p.hidden=false;
    p.setAttribute('role',guided?'tabpanel':'region');
    p.setAttribute('aria-labelledby',(guided?'key-':'title-')+services[i].key);
    p.tabIndex=-1;
    if(!guided)paint(i);
   });
   index=-1;
  }
  if(old&&progress>=0&&progress<=total&&guided){
   const delta=rect.top-pin+progress*step;
   if(Math.abs(delta)>1)window.scrollBy({top:delta,behavior:'instant'});
  }else if(old&&!guided&&progress>=0&&progress<=total&&previous>=0&&!allRequested){
   panels[previous].scrollIntoView({block:'center',behavior:'instant'});
  }
  readScroll();sync();
 }
 function queueLayout(){
  if(!layoutFrame)layoutFrame=requestAnimationFrame(layout);
 }
 mode.onclick=()=>{
  const anchored=heading.getBoundingClientRect().top;
  allRequested=!allRequested;
  layout();
  // Keep the mode switch under the pointer and the complete list in reading order.
  const delta=heading.getBoundingClientRect().top-anchored;
  if(Math.abs(delta)>1)window.scrollBy({top:delta,behavior:'instant'});
  readScroll();
 };
 buttons.forEach((button,i)=>{
  button.onclick=()=>jump(i);
  button.onkeydown=e=>{
   const dest={ArrowRight:(i+1)%total,ArrowLeft:(i+total-1)%total,Home:0,End:total-1}[e.key];
   if(dest===undefined||e.altKey||e.metaKey||e.ctrlKey)return;
   e.preventDefault();
   if(guided)jump(dest,true);else buttons[dest].focus();
  };
 });
 scenes.forEach((scene,i)=>{
  const m=models[i];
  scene.onpointermove=e=>{
   if(e.pointerType!=='mouse'||reduced.matches)return;
   const r=scene.getBoundingClientRect();
   m.tx=(e.clientX-r.left)/r.width-.5;m.ty=(e.clientY-r.top)/r.height-.5;
  };
  scene.onpointerleave=()=>{m.tx=m.ty=0};
  let touch;
  scene.ontouchstart=e=>{touch=guided&&e.touches.length===1?e.touches[0]:null};
  scene.ontouchend=e=>{
   if(!guided||!touch)return;
   const end=e.changedTouches[0],dx=end.clientX-touch.clientX,dy=end.clientY-touch.clientY;
   if(Math.abs(dx)>Math.max(38,Math.abs(dy)*1.45))jump((i+(dx<0?1:-1)+total)%total);
   touch=null;
  };
  scene.ontouchcancel=()=>{touch=null};
 });
 layout();
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries){
   const i=panels.indexOf(e.target);
   if(e.isIntersecting)inView.add(i);else inView.delete(i);
  }
  sync();
 });
 panels.forEach(p=>observer.observe(p));
 const resize=new ResizeObserver(queueLayout);
 [viewport,bank,heading,...panels].forEach(el=>resize.observe(el));
 new MutationObserver(()=>{sync();queueScroll()}).observe(modal,{attributes:true,attributeFilter:['open']});
 window.addEventListener('scroll',queueScroll,{passive:true});
 window.addEventListener('pageshow',queueScroll);
 document.addEventListener('visibilitychange',sync);
 document.addEventListener('toggle',queueScroll,true);
 reduced.addEventListener('change',queueLayout);
 document.fonts.ready.then(queueLayout);
})();
