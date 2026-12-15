const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const icon=name=>'<svg class="icon" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
const email='suryakanth1011@gmail.com';
const external=(url,title,cls='line')=>`<a class="${cls}" href="https://${url}" target="_blank" rel="noopener">${title}</a>`;
const gallery=$('#gallery');
function press(group,picked){group.forEach(el=>el.setAttribute('aria-pressed',el===picked))}
const modal=$('#case'), content=$('#caseContent');

function openCase(index,update=true,origin=null){
 if(update && location.protocol!=='file:'){
   const method=modal.open?'replaceState':'pushState';
   history[method]({project:sites[index].id,origin:origin||(modal.open&&history.state?.origin)||'#work'},'','#project/'+sites[index].id);
 }
 const p=sites[index], next=(index+1)%sites.length;

 $('#caseName').textContent=p.name;
 $('#share').hidden=location.protocol==='file:';
 $('#share').onclick=()=>copy(location.href,'Project link copied');
 content.innerHTML=`
 <div class="caseBody"><div class="caseAction"><span>${p.type}</span>${external(p.url,'Visit live site','btn dark')}</div>
 ${p.shots?`<h2>${p.headline}</h2>`:''}<p>${p.intro}</p>
 ${p.shots?`<section class="captureSet" aria-label="Homepage screenshots">
 <div class="previewTitle"><h3>Homepage screenshots</h3>
 <div class="shotTabs" role="group" aria-label="Choose a screenshot">${p.shots.map(([,title],i)=>`<button aria-pressed="${i===0}">${title}</button>`).join('')}</div></div>
 <div class="preview" aria-live="polite"></div>
 <a class="line full" target="_blank" rel="noopener">Open full-size screenshot</a></section>
 <div class="projectFacts">${p.tasks.map(([title,body])=>`<div><h3>${title}</h3><p>${body}</p></div>`).join('')}</div>
 <strong class="stack">${p.tools}</strong>`:`<img class="fullimg" src="assets/${p.id}.webp" alt="${p.name} website screenshot">`}
 <div class="next"><a href="#contact" class="btn hot">Start a project</a><button class="line" id="nextCase">Next project · ${sites[next].name}</button></div></div>`;
 if(!modal.open) modal.showModal();
 content.scrollTop=0;
 $('.close').focus({preventScroll:true});
 $('#nextCase').onclick=()=>openCase(next);
 $('.next a').onclick=()=>modal.close();
 if(p.shots){
   const tabs=all('.shotTabs button'), preview=$('.preview');
   let selected=0, touch=null;
   function showShot(n){
     selected=(n+tabs.length)%tabs.length;
     const [key,title]=p.shots[selected], path='captures/'+p.id+'-'+key+'.webp';
     press(tabs,tabs[selected]);
     $('.captureSet .full').href=path;
     preview.innerHTML=`<a href="${path}" target="_blank" rel="noopener" aria-label="Enlarge ${title} screenshot"><img width="1333" height="825" src="${path}" alt="${p.name} · ${title} screenshot"></a>`;
   }
   tabs.forEach((btn,i)=>{
     btn.onclick=()=>showShot(i);
     btn.onkeydown=e=>{
       if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
       e.preventDefault();showShot(i+(e.key==='ArrowLeft'?-1:1));tabs[selected].focus();
     };
   });
   preview.ontouchstart=e=>{touch=e.touches.length===1?e.touches[0]:null};
   preview.ontouchend=e=>{
     if(!touch)return;
     const {clientX,clientY}=e.changedTouches[0], dx=clientX-touch.clientX;
     if(Math.abs(dx)>Math.max(32,Math.abs(clientY-touch.clientY))){if(e.cancelable)e.preventDefault();showShot(selected+(dx<0?1:-1))}
     touch=null;
   };
   showShot(0);
 }
}
gallery.addEventListener('click',e=>{const b=e.target.closest('[data-project]');if(b)openCase(+b.dataset.project)});
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onclose=()=>{
 if(modal.open)return;
 content.replaceChildren();
 if(location.hash.startsWith('#project/'))history.replaceState(null,'',history.state?.origin||'#work');
};
function openByLink(){
 const i=sites.findIndex(p=>location.hash==='#project/'+p.id);
 if(i!==-1){
   if(!modal.open)$('#work').scrollIntoView({behavior:'instant'});
   openCase(i,false);
 } else if(modal.open){modal.close()}
}
window.addEventListener('hashchange',openByLink);
function fold(title,meta,body,lead=''){
 return `<details><summary>${lead}<span>${title}</span>${meta?`<small>${meta}</small>`:''}${icon('plus')}</summary><div class="reading">${body}</div></details>`;
}
$('#career').innerHTML=roles.map(([title,date,job,body])=>fold(title,date,'<strong>'+job+'</strong><p>'+body+'</p>')).join('');
$('#answers').innerHTML=faq.map(([title,body])=>fold(title,'','<p>'+body+'</p>')).join('');
function menu(open){$('.burger').setAttribute('aria-expanded',open);$('#menu').classList.toggle('open',open)}
$('.burger').onclick=()=>menu(!$('#menu').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.burger'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
let noticeTimeout;
function notify(msg){
 const box=$('.notify');box.textContent=msg;box.classList.add('on');clearTimeout(noticeTimeout);noticeTimeout=setTimeout(()=>box.classList.remove('on'),2700)
}
async function copy(text,msg){
 let ok=false;
 try{await navigator.clipboard.writeText(text);ok=true}catch{
   const el=document.createElement('textarea');el.value=text;el.style.cssText='position:fixed;top:0;opacity:0';document.body.append(el);el.select();
   try{ok=document.execCommand('copy')}catch{}el.remove()
 }
 if(ok&&modal.open){
   const label=$('#share span');label.textContent='Copied';$('#share use').setAttribute('href','#i-tick');
   setTimeout(()=>{label.textContent='Copy link';$('#share use').setAttribute('href','#i-copy')},2000);
 }else if(ok)notify(msg);else window.prompt('Copy this text',text);
}
all('[data-copy]').forEach(btn=>btn.onclick=()=>copy(email,'Email address copied'));
const lead=()=>({subject:'Project enquiry — '+$('#need').value,body:'Hi Suryakanth,\n\nI’m interested in '+$('#need').value.toLowerCase()+'.\n\n'+$('#detail').value.trim()});
$('#copybrief').onclick=()=>{const req=lead();copy(req.subject+'\n\n'+req.body,'Project brief copied')};
$('#brief').onsubmit=e=>{
 e.preventDefault();
 if(!$('#detail').value.trim()){$('#detail').value='';$('#brief').reportValidity();return}
 const req=lead();$('#instructions').textContent='If your email app didn’t open, copy your brief and send it to '+email+'.';
 location.href='mailto:'+email+'?subject='+encodeURIComponent(req.subject)+'&body='+encodeURIComponent(req.body);
};
if('IntersectionObserver' in window){
 const watcher=new IntersectionObserver(entries=>entries.forEach(ent=>{if(ent.isIntersecting){
   if(!reduced.matches&&ent.target.animate)ent.target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:570,easing:'cubic-bezier(.17,.77,.26,1)'});
   watcher.unobserve(ent.target);
 }}),{rootMargin:'0px 0px 40px'});
 all('.band h2,.person').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)watcher.observe(el)});
}
function motion(host,area){
 let pending;
 host.onpointermove=e=>{
   if(reduced.matches||e.pointerType!=='mouse')return;
   cancelAnimationFrame(pending);
   pending=requestAnimationFrame(()=>{
    const rect=host.getBoundingClientRect();
    area.style.setProperty('--x',((e.clientX-rect.left)/rect.width-.5).toFixed(3));
    area.style.setProperty('--y',((e.clientY-rect.top)/rect.height-.5).toFixed(3));
   })
 };
 host.onpointerleave=()=>{cancelAnimationFrame(pending);area.style.setProperty('--x',0);area.style.setProperty('--y',0)};
}



openByLink();
