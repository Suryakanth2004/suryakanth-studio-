(()=>{
// Hand-pixeled icons on a common 32-unit grid.
const ink='#141326',ivory='#fffce2';
function sprite(id){
 let shape='';
 function box(x,y,w,h,c){shape+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`}
 function panel(x,y,w,h,c,r=2){
  box(x+r,y,w-2*r,h,c);box(x,y+r,w,h-2*r,c);
  for(let i=1;i<r;i++)box(x+i,y+r-i,w-i*2,h-2*(r-i),c);
 }
 function spark(x,y,c){box(x-2,y,5,1,c);box(x,y-2,1,5,c)}
 function heart(x,y,c){
  ['0110110','1111111','1111111','0111110','0011100','0001000'].forEach((l,i)=>[...l].forEach((v,j)=>{if(+v)box(x+j,y+i,1,1,c)}))
 }
 switch(id){
 case 0: // a folder of photos
  panel(1,7,30,21,ink);panel(1,4,13,9,ink);panel(3,6,10,5,'#ffdd6d',1);panel(3,9,26,15,'#e58133',1);
  panel(8,2,19,17,ink);box(10,4,15,13,ivory);box(11,5,13,10,'#66cffe');
  panel(19,6,4,4,'#fff684',1);
  for(let i=0;i<6;i++)box(15-i,8+i,i*2+2,1,'#286fae');
  for(let i=0;i<5;i++)box(20-i,10+i,i*2+2,1,'#1b9988');
  panel(1,13,30,16,ink);panel(3,15,26,12,'#fa9c33',1);box(3,16,25,8,'#ffcf4e');box(4,15,24,2,'#fff6a4');box(4,17,1,6,'#fff69b');box(20,22,6,2,'#fffaab');break;
 case 1: // robot
  box(15,4,2,6,ink);panel(13,1,6,6,ink);panel(14,2,4,4,'#ff8ea9',1);box(14,3,2,1,'white');
  panel(0,13,32,11,ink);panel(1,15,30,7,'#a382fc');panel(3,7,26,22,ink,5);panel(5,9,22,18,'#a687f8',4);panel(5,9,21,15,'#e7d8ff',4);box(9,9,13,2,'white');
  panel(7,13,18,10,ink,3);box(10,15,2,5,'#70f8ff');box(20,15,2,5,'#70f8ff');box(14,20,4,1,'#87e2ff');box(8,20,3,1,'#ff83bf');box(21,20,3,1,'#ff83bf');break;
 case 2: // love letter
  for(let i=0;i<=10;i++)box(14-i,2+i,4+i*2,1,ink);
  panel(1,11,30,18,ink);panel(3,12,26,15,'#55afea',1);
  panel(6,4,20,19,ink);box(8,6,16,15,ivory);box(8,6,16,1,'white');heart(12,9,'#ff5466');
  for(let i=0;i<13;i++){box(3+i,13+Math.floor(i*.67),1,13-Math.floor(i*.67),'#a2e7ff');box(28-i,13+Math.floor(i*.67),1,13-Math.floor(i*.67),'#74c2ff');box(3+i,12+Math.floor(i*.67),1,1,ink);box(28-i,12+Math.floor(i*.67),1,1,ink)}
  for(let i=0;i<9;i++){box(14-1.5*i|0,18+i,4+i*3,1,i<2?'#4b72ac':'#89dcff')}
  spark(28,5,'#ffe497');break;
 case 3: // signal bolt
  for(let i=0;i<28;i++){
    let a=i<14?15-i*.76:13-(i-14)*.23,b=i<10?24-i*.5:27-(i-10)*.94;
    a=Math.round(a);b=Math.round(b);box(a-2,1+i,b-a+4,3,ink);
  }
  for(let i=0;i<27;i++){
   const a=Math.round(i<14?15-i*.76:13-(i-14)*.23),b=Math.round(i<10?24-i*.5:27-(i-10)*.94);
   box(a,3+i,b-a,1,'#ff832d');box(a,3+i,Math.max(1,b-a-3),1,'#ffdc39');box(a,3+i,1,1,'#fff6aa')
  }
  box(16,3,7,1,ivory);spark(5,6,'#ffc23d');spark(25,25,'#fff38e');break;
 case 4: // care
  ['0011100011100','0111110111110','1111111111111','1111111111111','1111111111111','1111111111111','0111111111110','0011111111100','0001111111000','0000111110000','0000011100000','0000001000000'].forEach((l,y)=>[...l].forEach((v,x)=>{if(+v)box(1+x*2,2+y*2,6,6,ink)}));
  for(let i=0;i<12;i++){
   const a=Math.max(0,2-i,i-5)*2;
   box(3+a,4+i*2,26-2*a,2,'#e03766');box(3+a,4+i*2,Math.max(1,23-2*a),2,'#ff6b88');
  }
  box(13,4,6,2,ink);box(15,6,2,2,ink);box(7,6,5,2,'#ffd3dc');box(5,8,2,3,'#ffd3dc');box(14,10,4,11,ivory);box(10,14,12,4,ivory);break;
 case 5: // a sprout on a globe
  panel(4,9,24,22,ink,7);panel(6,11,20,18,'#2788cc',6);panel(7,11,17,15,'#63d6ff',5);
  box(7,16,6,4,'#46c56d');box(9,18,7,4,'#46c56d');box(12,21,3,5,'#279681');box(20,14,3,8,'#9ce861');box(18,18,7,3,'#acec59');box(22,20,2,5,'#46c56d');
  box(14,7,4,8,ink);box(15,9,2,6,'#46c56d');panel(4,2,12,9,ink,2);panel(16,0,12,10,ink,2);
  panel(6,4,8,5,'#83e44b',1);panel(18,2,8,6,'#5ac451',1);box(7,4,4,2,'#ddff8b');box(19,3,5,2,'#a2fa5e');break;
 case 6: // warning beacon
  panel(5,7,22,20,ink,5);panel(7,9,18,17,'#c2274f',4);panel(7,9,15,16,'#ff584e',4);box(8,15,13,6,'#ff823e');box(10,12,3,8,'#ffeebb');box(12,11,4,2,'#ffcee4');
  panel(2,22,28,8,ink);box(4,24,24,4,'#625882');box(5,24,20,2,'#ccccf7');box(15,0,2,5,'#ffd35d');for(let i=0;i<4;i++){box(3+i,4+i,2,2,'#ff8d4d');box(27-i,4+i,2,2,'#ff8d4d')}break;
 case 7: // two-finger glove
  panel(7,2,7,18,ink);panel(17,0,7,20,ink);box(9,4,3,13,'#ffc153');box(19,2,3,16,'#ffd478');
  panel(5,12,23,16,ink,4);panel(7,14,19,12,'#f19b36',3);box(9,14,15,9,'#ffce68');panel(3,13,12,9,ink);panel(5,15,8,5,'#ffdf87',1);
  panel(14,12,7,9,ink);panel(20,12,7,9,ink);box(16,14,3,5,'#ffd683');box(22,14,3,5,'#ffd683');box(9,5,1,8,'#fff0ba');box(19,3,1,9,'#fff0ba');
  panel(9,25,16,7,ink);box(11,27,12,3,'#957bef');box(12,27,3,2,'#dfcaff');break;
 }
 return `<svg aria-hidden="true" viewBox="0 0 32 32" shape-rendering="crispEdges">${shape}</svg>`;
}
const apps=[['AI Media Renamer','WordPress · Gemini 2.5 Flash','My WordPress plugin gives photos searchable names, updates links across the site and lets editors undo a whole batch.','ai-media-renamer'],...software];
const labels=['Media Renamer','MindMate AI','EchoLoved','Signal GTM','Perinatal care','Thooyazh','Accident alerts','Sign language'];
const accents=['#ffaf6b','#c5adff','#99daff','#ffd268','#ffa8bc','#a5e98d','#ff9b81','#c2b5ff'];
const shortcuts=$('#shortcuts'),app=$('#appWindow'),demo=$('#playground');
const sprites=apps.map((_,i)=>sprite(i));
shortcuts.innerHTML=apps.map(([name],i)=>`<button aria-controls="appWindow" aria-label="${name}" title="${name}" aria-pressed="false">${sprites[i]}<span>${labels[i]}</span></button>`).join('');
const keys=all('#shortcuts button');
const photos=[['range','IMG_5284.jpg','himalayan-ridge.jpg'],['volatus','DSC_2401.jpg','mountain-drone.jpg'],['yumi','IMG_5031.jpg','school-backpacks.jpg']];
let current=0;
function rename(){
 demo.innerHTML=`<div class="contactSheet">${photos.map(([pic,file])=>`<div><img loading="lazy" src="assets/${pic}.webp" alt=""><span>${file}</span></div>`).join('')}</div>
  <button id="rename">${icon('spark')}<span>Rename 3 images</span></button>`;
 let done=false;
 $('#rename').onclick=()=>{
  done=!done;
  all('.contactSheet div').forEach((row,i)=>{
   row.querySelector('span').textContent=photos[i][done?2:1];
   row.classList.toggle('done',done);
   if(!reduced.matches)row.animate([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{delay:i*80,duration:300,fill:'backwards'});
  });
  $('#rename span').textContent=done?'Undo rename':'Rename 3 images';
  $('#appStatus').textContent=done?photos.map(p=>p[2]).join(', '):'Original filenames restored';
 };
}

// All examples are self-contained. No visitor input is sent to a service.
function choices(prompt,items,render){
 demo.innerHTML=`<strong>${prompt}</strong><div class="choices">${items.map(x=>`<button>${x}</button>`).join('')}</div><div class="response" role="status"></div>`;
 const buttons=all('.choices button'),result=$('.response');
 buttons.forEach((btn,i)=>btn.onclick=()=>{
   press(buttons,btn);result.innerHTML=render(i);
   if(!reduced.matches)result.animate([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:240});
 });
 buttons[0].click();
}
function sequence(states){
 let pos=0;
 demo.innerHTML=`<div class="flow">${states.map(([label],i)=>`<span><b>${i+1}</b>${label}</span>`).join('')}</div><div class="stepText" role="status"></div><button class="advance"></button>`;
 const button=$('.advance');
 function show(){
  all('.flow span').forEach((s,i)=>{s.classList.toggle('passed',i<=pos);s.classList.toggle('now',pos===i)});
  $('.stepText').textContent=states[pos][1];button.textContent=states[pos][2];
 }
 button.onclick=()=>{pos=(pos+1)%states.length;show()};show();
}
const demos=[
 rename,
 ()=>choices('Choose a mood for a sample reply',['Excited','Tired','Unsure'],i=>`${sprites[1]}<span>${[
  '“That sounds like a win! What part are you most excited about?”',
  '“Sounds like a long day. Would you like to talk about it or take a quiet moment?”',
  '“It’s okay to be undecided. What’s the biggest question on your mind?”'][i]}</span>`),
 ()=>choices('Find a memory in a sample journal',['First trip','Music','Birthday'],i=>`<span class="journal">${[
  '“We took the little blue train to Ooty and shared warm corn on the platform.”<small>Travel notebook · Page 3</small>',
  '“Every Sunday, Dad tuned the radio to the old film songs while he made coffee.”<small>Family journal · Page 14</small>',
  '“I still have the paper flowers she made for my tenth birthday.”<small>Birthday album · Page 6</small>'][i]}</span>`),
 ()=>sequence([['Import','Four sample leads arrived from the website.','Find duplicates'],['Check','Two enquiries share an email address. Three unique leads remain.','Group by service'],['Group','Two Shopify enquiries and one website enquiry are ready for review.','Replay workflow']]),
 ()=>sequence([['Intake','A sample intake form creates a patient record.','Open assessment'],['Review','The completed assessment joins the case file.','Assign follow-up'],['Follow-up','A clinician receives a follow-up task with the case history.','Restart case']]),
 ()=>choices('Choose an item for the sorting belt',['Can','Bottle','Box'],i=>`<div class="belt"><span>${[
  '<rect x="9" y="3" width="14" height="26" rx="4" fill="#ff8767"/><path d="M10 4h12M10 27h12M9 15h14" />',
  '<path d="M13 2h6v7l4 6v14H9V15l4-6z" fill="#6ecbff"/><path d="M13 6h6M9 19h14"/>',
  '<path d="M3 9h26v18H3z" fill="#e5ad64"/><path d="M14 9v9h4V9"/>'
 ].map(p=>`<svg viewBox="0 0 32 32" fill="#ffe4ad" stroke="#171521" stroke-width="2">${p}</svg>`)[i]}</span></div><b>${['Metal','Plastic','Cardboard'][i]} bin</b>`),
 ()=>sequence([['Sensor','A sample impact is detected with no GPS signal.','Relay signal'],['Gateway','The radio network estimates the location as Zone B.','Send test alert'],['Dashboard','Zone B · Impact alert received via MQTT.','Reset simulation']]),
 ()=>choices('Try a sample glove reading',['Fist','L shape','Little finger'],i=>`<div class="meters" aria-hidden="true">${[[22,15,15,15,15],[67,98,15,15,15],[18,15,15,15,80]][i].map(n=>`<i style="height:${n}%"></i>`).join('')}</div><span>ASL via Bluetooth</span><b class="glyph">${['A','L','I'][i]}</b>`)
];
function launch(i,reset=false){
 current=i;
 const [title,stack,desc,repo]=apps[i];
 press(keys,keys[i]);
 app.style.setProperty('--accent',accents[i]);app.dataset.app=i;
 $('#stamp').innerHTML=sprites[i];
 $('#appName').textContent=title;
 $('#appDesc').textContent=desc;
 $('.appFoot').innerHTML=`<span>${stack}</span>${repo?external('github.com/Suryakanth2004/'+repo,'View on GitHub'):''}`;
 demos[i]();
 if(!reduced.matches&&app.animate)app.animate([{opacity:.68,transform:'translateY(7px) scale(.985)'},{opacity:1,transform:'none'}],{duration:265,easing:'cubic-bezier(.2,.9,.2,1)'});
 $('#appStatus').textContent=title+(reset?' demo restarted':' opened');
}
keys.forEach((key,i)=>{
 key.onclick=()=>{if(current!==i)launch(i)};
 key.onkeydown=e=>{
   if(e.metaKey||e.altKey||e.ctrlKey)return;
   const step={ArrowRight:1,ArrowLeft:-1,ArrowDown:4,ArrowUp:-4}[e.key];
   if(step){e.preventDefault();const j=(i+step+keys.length)%keys.length;keys[j].focus();launch(j)}
 };
});
$('.resetApp').onclick=()=>launch(current,true);
$('#offers').addEventListener('click',e=>{if(e.target.closest('a[href="#software"]'))launch(0)});
launch(0);
})();
