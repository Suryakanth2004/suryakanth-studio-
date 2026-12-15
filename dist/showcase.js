(()=>{
 const reel=$('#reel'),strip=$('.strip'),stage=$('#projection'),art=$('#imageTrack');
 const index=$('#workIndex'),modes=all('[data-mode]'),query=$('.workSearch input');
 const count=sites.length, pad=n=>String(n).padStart(2,'0'),path=p=>'assets/'+p.id+'.webp';
 const tints={pahadi:'#295d47',little:'#8c5caa',aarohi:'#667234',bloom:'#435ca7',ygcapital:'#4a477a',ars:'#9f4244',pandit:'#b34a1a',astrovastu:'#896046'};
 const brands={volatus:'va-logo.png',yumi:'logo.webp'};
 $('#workTotal').textContent='('+count+')';
 let active=-1;
 strip.innerHTML=sites.map((p,i)=>`<button aria-pressed="false" aria-label="Show ${p.name}" title="${p.name}" aria-controls="projection">
   <img src="${path(p)}" loading="lazy" alt=""><span>${p.short||p.name}</span></button>`).join('');
 const frames=all('.strip button');
 function center(instant){
   const per=parseInt(getComputedStyle(strip).getPropertyValue('--per'),10);
   const first=Math.max(0,active-Math.floor((per-1)/2));
   strip.scrollTo({left:frames[first].offsetLeft-frames[0].offsetLeft,behavior:instant||reduced.matches?'instant':'smooth'});
 }
 function select(n,focus=false){
   const i=(n+count)%count;
   if(focus)frames[i].focus({preventScroll:true});
   if(active===i){center();return}
   const prev=active,p=sites[i],brand=brands[p.id];
   active=i;
   if(prev!==-1){frames[prev].setAttribute('aria-pressed',false);frames[prev].tabIndex=-1}
   frames[i].setAttribute('aria-pressed',true);frames[i].tabIndex=0;
   center(prev<0);
   stage.dataset.cover=brand?p.id:'web';
   stage.style.setProperty('--hue',tints[p.id]||'#414986');
   const img=`<img src="${path(p)}" alt="${p.alt||p.name+' homepage'}" draggable="false">`;
   art.innerHTML=brand?img:`<div class="webScreenshot"><div><i></i><b>${p.url}</b></div>${img}</div>`;
   $('.filmMark').innerHTML=brand?`<img src="assets/${brand}" alt="">`:`${icon('site')} ${p.type}`;
   $('#filmName').textContent=p.name;
   $('.filmStory p').textContent=p.summary||p.label||p.intro;
   $('.filmLinks button').textContent=p.shots?'View case study':'View project';
   $('.filmLinks button').dataset.project=i;
   $('.filmLinks a').href='https://'+p.url;
   $('.filmNumber').innerHTML=`<b>${pad(i+1)}</b> / ${pad(count)}`;
   if(prev<0)return;
   // Keep the case study accessible when a thumbnail is tapped below the fold.
   if($('#filmName').getBoundingClientRect().top<0 && stage.offsetHeight+$('.transport').offsetHeight+32<innerHeight){
     stage.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
   }
   $('#reelStatus').textContent=`${i+1} of ${count}, ${p.name}. ${p.summary||p.type}`;
   if(!reduced.matches&&art.animate){
     art.animate([{opacity:.25,transform:'scale(1.045)'},{opacity:1,transform:'none'}],{duration:530,easing:'cubic-bezier(.18,.7,.2,1)'});
     $('.filmStory').animate([{opacity:.1,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'});
   }
 }
 frames.forEach((b,i)=>{b.tabIndex=-1;b.onclick=()=>select(i)});
 all('.shuttle').forEach((b,i)=>b.onclick=()=>select(active+(i?1:-1)));
 reel.onkeydown=e=>{
   if(e.metaKey||e.altKey||e.ctrlKey)return;
   const next={ArrowLeft:active-1,ArrowRight:active+1,Home:0,End:count-1}[e.key];
   if(next!==undefined){e.preventDefault();select(next,strip.contains(e.target))}
 };
 let start=null;
 stage.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
 stage.ontouchend=e=>{
   if(!start)return;
   const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
   if(Math.abs(dx)>Math.max(38,Math.abs(dy)*1.3)){
     if(e.cancelable)e.preventDefault();select(active+(dx<0?1:-1));
   }
   start=null;
 };
 stage.ontouchcancel=()=>{start=null};
 motion(stage,art);
 select(0);
 new ResizeObserver(()=>{if(!reel.hidden)center(true)}).observe(strip);

 // The searchable index and the reel share one project list and dialog.
 const pageSize=5,[prev,next]=all('.pager button');
 let page=0;
 function list(){
   const term=query.value.trim().toLowerCase();
   const found=sites.map((p,i)=>({p,i})).filter(({p})=>
     [p.name,p.url,p.type,p.label,p.tools,p.intro,p.summary].join(' ').toLowerCase().includes(term));
   const first=page*pageSize,total=found.length;
   $('#results').innerHTML=found.slice(first,first+pageSize).map(({p,i})=>`
    <div class="result">
      <button data-project="${i}" aria-haspopup="dialog"><small>${pad(i+1)}</small><img src="${path(p)}" alt="">
      <span>${p.name}<small>${p.type}</small></span>${icon('plus')}</button>
      ${external(p.url,'Visit site')}
    </div>`).join('')||'<p>No matching projects. Try a different name or service.</p>';
   $('.pager span').textContent=total?`${first+1}–${Math.min(first+pageSize,total)} of ${total}`:'0 results';
   prev.disabled=!first;next.disabled=first+pageSize>=total;
 }
 prev.onclick=()=>{page--;list()};
 next.onclick=()=>{page++;list()};
 query.oninput=()=>{page=0;list()};
 modes.forEach((btn,i)=>btn.onclick=()=>{
   reel.hidden=!!i;index.hidden=!i;press(modes,btn);
   if(i)list();else center(true);
 });
})();
