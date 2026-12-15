'use strict';
const $=s=>document.querySelector(s), main=$('#main'), nav=$('#nav'), modal=$('#modal');
const paths={
help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2 M12 17h.01',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 6v6l4 2',
layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
play:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M10 8l6 4-6 4z',
user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21v-2a6 5 0 0 1 6-5h4a6 5 0 0 1 6 5v2',
lock:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 15v2',
eye:'M1 12Q12-4 23 12 12 28 1 12z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
arrow:'M4 12h16 M14 6l6 6-6 6',back:'M20 12H4 M10 6l-6 6 6 6',check:'M4 12l5 5L20 6',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',close:'M6 6l12 12M6 18L18 6'};
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
const stats=`<div class="stats"><span>${icon('clock')}40 hours</span><span>${icon('layers')}11 modules</span><span>${icon('play')}Self-paced</span></div>`;
const net=`<svg class="network" viewBox="0 0 700 550" preserveAspectRatio="none" aria-hidden="true">
<g fill="none" stroke="#80eeff" stroke-width="1.2" opacity=".72"><path d="M0 132h75l49 49h94l43 43h48M0 155h66l52 52h44M0 355h99l81-81h66M700 69h-82l-49 49h-79M700 303h-72l-48-48h-58M700 322h-82l-49-49h-23M700 422h-58l-44-44h-97"/></g>
${[[309,224],[162,207],[246,274],[490,118],[522,255],[546,273],[501,378],[75,132],[618,69],[99,355]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#27eaff44"/><circle cx="${x}" cy="${y}" r="4" fill="#a8fbff" stroke="white"/>`).join('')}</svg>`;
let id='',state,player,timer,stream,recorder,active=false,busy=false,run=0;
const fresh=()=>({module:0,stage:0,clip:0,time:0,results:[],final:null});
function popup(title,body){
 modal.innerHTML=`<div class="stack"><div class="bar"><h2>${title}</h2><button aria-label="Close" onclick="modal.close()">${icon('close')}</button></div>${body}</div>`;if(!modal.open)modal.showModal()
}
let auth='',bank,nonce,users=[],admin=false;
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const stamp=v=>new Date(v).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'});
const phase=()=>[state.module,state.stage,state.clip].join('-');
async function api(route,data={}){
 if(SHARED_PORTAL)throw Error('Use the shared portal link.');
 return profileStore.handle(route,data,auth)
}
function help(){popup('Course access',SHARED_PORTAL?'<p>Select Open shared portal to sign in on your company site.</p>':'<p>Use Enrol now to create a local learner profile. Use a fictional ID and a practice password. Never use an existing work or personal password.</p><p>Profiles, scores, recordings and forum posts are saved only in this browser on this device. Clearing site data removes them. The administrator can review local learner scores and moderate local discussions.</p><p>Allow camera and microphone access only on a private device. Use HTTPS for recorded assessments.</p>')}
function page(html){
 if(stream&&!active)closeTracks();
 run++;clearInterval(timer);if(player){player.destroy?.();player=null}
 main.innerHTML=html;window.scrollTo(0,0);
 nav.innerHTML=active||busy?'':id?`<button onclick="dashboard()">Dashboard</button>${admin?'<button onclick="trial()">Trial run</button><button onclick="keys()">Answer key</button>':''}<button onclick="forum()">Q&amp;A forum</button><button onclick="logout()">Sign out</button>`:`<button onclick="help()">${icon('help')}Need help?</button>`
}
function logout(){
 api('logout').catch(()=>{});auth='';bank=null;users=[];admin=false;questions=[];modal.innerHTML='';login()
}
window.addEventListener('unhandledrejection',e=>{if(!e.reason?.message||e.reason.message==='Session changed.')return;popup('Could not complete action',`<p>${esc(e.reason.message)}</p><button onclick="modal.close();logout()">Return to login</button>`)});
async function dashboard(){
 if(admin)return report();
 if(id)state=await api('me');
 home()
}
function pct(s){return Math.floor((s.module*5+s.stage)*100/55)}
function latest(s){const r=s.results.at(-1);return r?`${r.score}/${r.n} · ${r.name}`:'No attempts yet'}
function position(s){return s.module===11?(s.final===null?'Final assessment':'Completed'):`Module ${two(s.module+1)} · ${stages[s.stage]}`}
function loginSubmit(create,uid,pin){
 $('form').onsubmit=async e=>{
  e.preventDefault();const b=$('form .primary');b.disabled=true;
  try{
   const result=await api(create?'enrol':'login',{id:uid.value,password:pin.value});
   if(!uid.isConnected)return;
   auth=result.token;id=result.id;state=result.state;admin=id==='admin';
   localStorage.setItem(profileStore.prefix+'savedID',$('#remember').checked?id:'');
   if(admin)report();else home()
  }catch(err){if(uid.isConnected){$('.error').textContent=err.message;b.disabled=false}}
 }
}

function login(create=false){
 id='';state=fresh();
 page(`<div class="landing"><section class="hero">${net}<div class="eyebrow">Smart manufacturing</div><h1>Industry <span>4.0</span></h1><p>Explore the technologies behind connected factories, intelligent machines and data-driven production.</p>${stats}</section>
 <section class="login"><div class="eyebrow">Industry 4.0 portal</div><h1>${create?'Enrol in the course':'Welcome back'}</h1>
 <p>${create?'Use a fictional learner ID and a new practice password.':'Sign in as a participant or administrator.'}</p>
 <div class="localnote">Practice mode · This browser only. Use a demo password.</div>
 <form><label for="uid">Username or learner ID</label><div class="field">${icon('user')}<input id="uid" required maxlength="50" pattern="[a-zA-Z0-9_.@\\-]{3,50}" title="Use 3–50 letters, numbers, dots, @, hyphens or underscores" placeholder="Enter your username" autocomplete="off"></div>
 <label for="pin">Password</label><div class="field">${icon('lock')}<input id="pin" placeholder="${create?'Choose':'Enter'} your password" required type="password" minlength="8" maxlength="128" title="Use at least 8 characters" autocomplete="off"><button type="button" aria-label="Show password" id="eye">${icon('eye')}</button></div>
<div class="bar"><label><input type="checkbox" id="remember">Remember my ID</label><button type="button" onclick="login(${!create})">${create?'Back to sign in':'Enrol now'}</button></div>
 <div class="error" role="alert"></div><button class="primary">${create?'Enrol now':'Sign in'} ${icon('arrow')}</button></form>
 <div class="divider">or</div><button class="outline" onclick="home()">${icon('book')}Preview course</button></section></div>`);
 if(SHARED_PORTAL){
  const url=new URL(SHARED_PORTAL);
  if(url.protocol!=='https:')throw Error('An HTTPS address is required.');
  $('.login').innerHTML=`<div class="eyebrow">Industry 4.0 portal</div><h1>Welcome back</h1><p>Continue to the shared learning portal for your account, progress and course discussions.</p><a class="primary portalLink" href="${esc(url.href)}">Open shared portal →</a><button class="outline" onclick="home()">Preview course</button>`;return
 }
 const uid=$('#uid'),pin=$('#pin');
 if(!create){uid.value=localStorage.getItem(profileStore.prefix+'savedID')||'';$('#remember').checked=!!uid.value}
 $('#eye').onclick=e=>{pin.type=pin.type==='password'?'text':'password';e.currentTarget.setAttribute('aria-label',pin.type==='text'?'Hide password':'Show password')};
 loginSubmit(create,uid,pin)
}
const stages=['Pretest','Topic 1','Topic 1 check','Topic 2','Topic 2 check'];
const two=n=>String(n).padStart(2,'0');
function home(){
 const m=state.module;
 page(`<div class="wrap">${id?'<div class="bar intro"><h2>My dashboard · Local</h2><b>'+esc(id)+'</b></div>':''}<section class="banner"><div class="eyebrow">Course overview</div><h1>Industry 4.0</h1><p>Follow an order through a connected factory, from sourcing and production planning to predictive maintenance and delivery.</p>${stats}</section>
 <div class="grid"><section class="stack"><div class="bar"><h2>11 pillars of Industry 4.0</h2>${id?'':'<button onclick="login()">Sign in to start →</button>'}</div>
 ${modules.map((a,i)=>`<button class="row ${i===m?'active':''}" onclick="detail(${i})"><span class="num">${two(i+1)}</span><span>${a.name}<small>2 hours of video · ${i<m?'Completed':i===m?(id?stages[state.stage]:'View topics'):'Locked'}</small></span>${icon(i<m?'check':i===m?'arrow':'lock')}</button>`).join('')}
 <button class="row" ${m<11?'disabled':''} onclick="advance()"><span class="num">${icon('book')}</span><span>Final assessment<small>25 industrial scenarios${state.final!==null?' · Score '+state.final+'/25':''}</small></span>${icon(m<11?'lock':'arrow')}</button></section>
 <aside class="stack">${id?`<section class="panel stack"><div class="bar"><h3>Module progress · ${pct(state)}%</h3><b>${m}/11</b></div><progress value="${m}" max="11"></progress><button class="primary" onclick="advance()">${m===11?state.final===null?'Start final assessment':'View result':state.results.length?'Continue learning':'Start pretest'} ${icon('arrow')}</button><small>Latest result</small><b>${latest(state)}</b><button onclick="review()">Results & recordings</button></section>`:''}
 <section class="panel stack"><h3>Course objectives</h3><ul><li>Map how factory data flows between assets and planning systems.</li><li>Balance a line and select locations, inventory levels and delivery routes.</li><li>Use sensor trends and digital twins to investigate production losses.</li><li>Evaluate demand forecasts and AI inspection results.</li></ul></section>
 <section class="panel stack"><h3>40-hour learning plan</h3><p>22 hours of video, 12 hours of applied exercises and 6 hours for tests and review. Practice and assessment times are estimates.</p><p>Complete a recorded pretest and two topic checks per module. Each check requires 4 out of 5 correct answers.</p></section></aside></div></div>`)
}
const tasks=[
'Map a paper defect report into a digital workflow. Specify event fields, ownership and a before-and-after KPI.',
'Balance tasks of 24, 36, 18, 30 and 12 seconds in order against a 60-second takt. Draw the stations and calculate idle time.',
'Locate a depot for demand weights 2, 5 and 3 at km 0, 12 and 35. Repeat after doubling demand at km 35.',
'Compare two vendors on landed cost, late deliveries and rejected lots. Explain when a second source is justified.',
'Calculate EOQ for annual demand 12,000, ordering cost ₹300 and annual holding cost ₹20 per unit. Test a 25% demand increase.',
'Simulate ten days of demand between 10 and 30 units. Compare two reorder policies on identical demand and tabulate shortages.',
'Allocate 160 units to sites requesting 90, 60 and 50. Compare proportional allocation with priority for the first site.',
'Sketch a motor monitoring system. Define sample timestamps, speed bands and checks for a plausible bearing alert.',
'Forecast weeks 4–8 for sales of 18, 24, 21, 23, 28, 20, 22 and 26. Compare a three-week mean and a naive forecast by MAE.',
'Plan deliveries of 3, 5, 2 and 6 tonnes using two 8-tonne trucks. Add delivery windows and revisit the route order.',
'Build a confusion matrix for 1,000 parts with 40 defects, 6 missed defects and 20 false alarms. Compute precision and recall.'
];
function detail(i){
 const a=modules[i],m=state.module;
 popup(a.name,`<p>Module ${two(i+1)} · 2 hours of video</p><ol>${a.topics.map((t,j)=>`<li>${t} · ${lectures[i][j].length} clips<br>5-question checkpoint</li>`).join('')}</ol>
 <h3>Applied exercise · ${i===10?'2 hours':'1 hour'}</h3><p>${tasks[i]} Record your reasoning in your workbook.</p>
 ${!id?'<button class="primary" onclick="modal.close();login(true)">Enrol now</button>':i===m?'<button class="primary" onclick="modal.close();advance()">Continue to '+stages[state.stage]+'</button>':i>m?'<p>Complete module '+i+' to unlock these lessons.</p>':'<p>Module completed.</p>'}`)
}
function advance(){
 if(!id)return login();
 if(state.module===11&&state.final!==null)return finish();
 if(state.stage%2===1)lecture();else consent()
}
const back='<button onclick="dashboard()">'+icon('back')+' Course overview</button>';
const duration=n=>Math.floor(n/60)+':'+two(Math.floor(n%60));
async function report(){
 const current=run,rows=await api('report');if(run!==current)return;
 users=rows;
 const metrics=[['Enrolled',rows.length],['Inactive over 5 days',rows.filter(x=>x.inactive).length],['Course completed',rows.filter(x=>x.state.final!==null).length],['Tests submitted',rows.reduce((n,x)=>n+x.state.results.length,0)]];
 page(`<div class="wrap stack"><div class="eyebrow">Administration · Industry 4.0 · Local profiles</div><div class="bar"><h1>Participant dashboard</h1><div class="flex"><button onclick="password()">Change password</button><button class="outline" onclick="report()">Refresh</button></div></div>
 <div class="metrics">${metrics.map(([t,n],i)=>`<div class="panel"><small>${t}</small><h2 class="${i===1&&n?'red':''}">${n}</h2></div>`).join('')}</div>
 <section class="panel stack"><div class="bar"><h2>Enrolments</h2><div class="flex"><input id="find" placeholder="Search learner ID" aria-label="Search learner ID"><label class="flex"><input type="checkbox" id="only">Inactive only</label></div></div>
 <div class="scroll"><table><thead><tr><th>Learner ID</th><th>Progress</th><th>Latest test</th><th>Last active</th><th>History</th></tr></thead><tbody></tbody></table></div>
 <small><b class="red">● Inactive</b> means more than 120 hours since the last recorded activity. Updated ${stamp(Date.now())}.</small></section></div>`);
 const filter=()=>{$('tbody').innerHTML=users.map(({id,last,state:s,inactive},i)=>!id.includes($('#find').value.trim().toLowerCase())||($('#only').checked&&!inactive)?'':`<tr><td><b>${esc(id)}</b></td><td>${pct(s)}% · ${position(s)}<progress max="55" value="${s.module*5+s.stage}"></progress></td><td>${latest(s)}</td><td><b class="${inactive?'red':'green'}">● ${inactive?'Inactive':'Active'}</b><br>${stamp(last)}</td><td><button onclick="historyFor(${i})">Scores →</button></td></tr>`).join('')||'<tr><td colspan="5">No matching participants.</td></tr>'};
 $('#only').onchange=$('#find').oninput=filter;filter()
}
function historyFor(i){
 const {id,joined,state:s}=users[i];
 popup(esc(id),`<p>Enrolled ${stamp(joined)} · ${s.module}/11 modules complete</p>${s.results.slice().reverse().map(r=>`<div><b>${r.name} · ${r.score}/${r.n}</b><p>${stamp(r.started)} · Tab changes: ${r.events.length}</p></div>`).join('')||'No tests submitted.'}`)
}
function password(){
 popup('Change local admin password','<form class="stack"><input type="password" required placeholder="Current password" id="old"><input type="password" minlength="12" maxlength="128" required placeholder="New password · 12+ characters" id="new"><button class="primary">Save password</button><p role="alert"></p></form>');
 $('dialog form').onsubmit=async e=>{e.preventDefault();try{await api('password',{current:$('#old').value,next:$('#new').value});modal.close();modal.innerHTML=''}catch(err){$('dialog p').textContent=err.message}}
}
async function trial(){
 if(!admin)return;
 bank??=await api('bank');
 page(`<div class="wrap stack"><div class="eyebrow">Administrator · Sandbox</div><h1>Trial run</h1><p>Open any video or test. Trial answers and playback never affect enrolment, scores or participant progress. Trial tests use no camera.</p>
 <div class="bar"><button class="primary" onclick="demo(11,0)">Try final assessment</button><button onclick="keys()">View answer key →</button></div>
 ${modules.map((m,i)=>`<section class="panel stack"><div class="bar"><h3>${two(i+1)} · ${m.name}</h3><button onclick="demo(${i},0)">Try pretest</button></div>${m.topics.map((t,j)=>`<div class="bar"><span>${t}</span><div class="flex"><button class="outline" onclick="demo(${i},${1+2*j})">Play video</button><button onclick="demo(${i},${2+2*j})">Try quiz</button></div></div>`).join('')}</section>`).join('')}</div>`)
}
function demo(m,s,c=0){
 state={...fresh(),module:m,stage:s,clip:c};
 if(s%2)return lecture();
 const [name,q]=testInfo();
 questions=q.map(([prompt,...opts])=>({prompt,choices:opts.map((text,i)=>({text,i,r:Math.random()})).sort((a,b)=>a.r-b.r)}));
 index=0;answers=[];
 page(`<div class="wrap stack"><button onclick="trial()">← Trial run</button><h2>${name}</h2><section class="panel stack" id="quiz"></section><button onclick="popup('Correct answer',esc(questions[index].choices.find(c=>c.i===0).text))">Show correct answer</button></div>`);question()
}
function trialResult(){
 const score=answers.filter(a=>a===0).length;
 popup('Trial score · '+score+'/'+questions.length,`<p>${questions.length===5&&score<4?'The learner would need to retry.':'Trial complete.'}</p><button onclick="modal.close();trial()">Return to trial run</button>`)
}
async function keys(){
 if(!admin)return;bank??=await api('bank');
 page(`<div class="wrap stack"><div class="eyebrow">Admin only · 168 questions</div><h1>Answer key</h1><select aria-label="Select question set">${modules.map((m,i)=>`<option value="${i}">${two(i+1)} · ${m.name}</option>`).join('')}<option value="11">Final assessment</option></select><div class="stack" id="key"></div></div>`);
 $('select').onchange=()=>{
  const i=Number($('select').value),sets=i===11?[bank.finalQuestions]:bank.modules[i].tests;
  $('#key').innerHTML=sets.map((qs,j)=>`<h2>${i===11?'Final assessment':stages[2*j]}</h2>${qs.map(([q,answer,...other],k)=>`<div class="panel stack"><b>${k+1}. ${esc(q)}</b><div class="green">✓ ${esc(answer)}</div>${other.map(x=>'<p>'+esc(x)+'</p>').join('')}</div>`).join('')}`).join('')
 };$('select').onchange()
}
async function forum(){
 const current=run,posts=await api('forum');if(run!==current)return;
 function post(p){return `<div class="bar"><b>${esc(p.author)} · ${stamp(p.stamp)}</b>${admin?`<button class="red" onclick="removePost(${p.id},${p.parent===null})">Delete</button>`:''}</div><p class="message">${esc(p.body)}</p>`}
 page(`<div class="wrap stack"><div class="eyebrow">Industry 4.0 · Local enrolled profiles</div><div class="bar"><h1>Questions & replies</h1><button onclick="forum()">Refresh</button></div>
 <form class="panel stack" data-parent=""><label for="ask">Ask the course group</label><textarea id="ask" required maxlength="2000" placeholder="Share your course question…"></textarea><div class="bar"><small>Your ID ${esc(id)} will appear with your post.</small><button class="primary">Post question</button></div></form>
 ${posts.filter(p=>p.parent===null).map(p=>`<section class="panel stack">${post(p)}${posts.filter(x=>x.parent===p.id).reverse().map(x=>`<div class="reply">${post(x)}</div>`).join('')}<form class="stack" data-parent="${p.id}"><textarea aria-label="Reply to ${esc(p.author)}" rows="2" maxlength="2000" required placeholder="Write a reply…"></textarea><button class="outline">Post reply</button></form></section>`).join('')||'<p>No questions yet. Start the discussion above.</p>'}</div>`);
 document.querySelectorAll('main form').forEach(f=>f.onsubmit=async e=>{
  e.preventDefault();const button=f.querySelector('button');button.disabled=true;
  try{await api('post',{text:f.querySelector('textarea').value,parent:Number(f.dataset.parent)||null});if(f.isConnected)forum()}
  catch(err){popup('Post failed',esc(err.message))}finally{button.disabled=false}
 })
}
async function removePost(id,thread){
 if(confirm(thread?'Delete this question and its replies?':'Delete this reply?')){await api('delete',{id});forum()}
}

async function lecture(){
 const m=state.module,j=(state.stage-1)/2,a=modules[m],clips=lectures[m][j],c=state.clip,[video,title,start,len,total]=clips[c],p=phase(),current=run;
 if(!admin){const data=await api('start',{phase:p});if(run!==current)return;state.time=data.time}
 page(`<div class="wrap stack">${admin?'<button onclick="trial()">← Trial run</button>':back}<div class="eyebrow">Module ${two(m+1)} · Topic ${j+1} of 2</div><h1>${a.topics[j]}</h1>
 <div class="grid"><section class="panel stack"><h3>${title}</h3>
 <div id="cinema"><div id="player"></div>
 ${admin?`<input id="seek" type="range" min="0" max="${len}" value="0" aria-label="Seek through clip">`:`<progress id="watch" max="${len}" value="${state.time}"></progress>`}
 <div class="bar"><button id="play" class="primary" disabled>Play</button><button id="rew" disabled>↶ 10 s</button>${admin?'<button id="fwd" disabled>10 s ↷</button>':''}<span id="elapsed"></span><button id="cc">CC</button><button id="full">⛶ Full screen</button></div></div>
 <p id="notice" role="status">Connecting to YouTube…</p><button hidden id="retry" onclick="lecture()">Reload player</button></section>
 <aside class="panel stack"><h3>Topic playlist</h3>${clips.map((x,i)=>admin?`<button class="outline" onclick="demo(${m},${state.stage},${i})">${i===c?'▶ ':''}${esc(x[1])} · ${duration(x[3])}</button>`:`<p>${i<c?'✓':i===c?'▶':two(i+1)} &nbsp; ${esc(x[1])} · ${duration(x[3])}</p>`).join('')}<p>${admin?'Admin preview · Seek freely within the selected excerpt.':'After the final clip, score 4/5 to continue.'}</p></aside></div></div>`);
 const token=run;
 let ready=false,done=false,high=state.time,pos=state.time,prev=performance.now(),playing=false,cc=false,last=state.time,sync=Promise.resolve();
 function fail(msg){if(run!==token)return;$('#notice').textContent=msg||'Could not load the YouTube embed. Check your connection and permissions.';$('#retry').hidden=false}
 function commit(end){
  const time=end?len:Math.floor(high);last=time;
  sync=sync.then(()=>api('watch',{phase:p,time,end}));return sync
 }
 async function end(){
  if(done||run!==token)return;
  done=true;clearInterval(timer);player.pauseVideo?.();
  if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{});
  if(admin)return c+1<clips.length?demo(m,state.stage,c+1):demo(m,state.stage+1);
  try{
   const next=await commit(true);if(run!==token)return;
   state=next;advance()
  }catch(e){fail(e.message)}
 }
 function tick(){
  if(!ready||done||run!==token)return;
  const now=performance.now(),dt=(now-prev)/1000;prev=now;
  const t=player.getCurrentTime()-start;
  if(!Number.isFinite(t))return;
  if(!admin&&playing&&t>pos+Math.min(dt,2)+1.1){player.seekTo(start+pos,true);return}
  if(t<-.5&&playing){player.seekTo(start,true);return}
  if(playing&&t>=0){pos=Math.min(t,len);high=Math.max(high,pos)}
  if(!admin){
   $('#watch').value=pos;$('#rew').disabled=pos<1;
   if(high-last>=10){state.time=Math.floor(high);commit(false).catch(e=>{if(token===run){player.pauseVideo();fail(e.message)}})}
  }else if(document.activeElement!==$('#seek'))$('#seek').value=pos;
  $('#elapsed').textContent=duration(pos)+' / '+duration(len);
  if(pos>=len-.25)end()
 }
 function jump(to){
  if(!ready||done)return;
  pos=Math.max(0,Math.min(to,admin?len:Math.min(pos,high)));
  player.seekTo(start+pos,true);prev=performance.now();
  if(admin&&pos>=len)end()
 }
 $('#rew').onclick=()=>jump(pos-10);
 if(admin){$('#fwd').onclick=()=>jump(pos+10);$('#seek').onchange=e=>{jump(Number(e.target.value));e.target.blur()}}
 $('#full').onclick=async()=>{
  try{
   const el=$('#cinema');
   if(document.fullscreenElement)await document.exitFullscreen();
   else if(el.requestFullscreen)await el.requestFullscreen();
   else el.classList.toggle('expanded')
  }catch{$('#cinema').classList.toggle('expanded')}
 };
 function init(){
  if(token!==run)return;
  player=new YT.Player('player',{videoId:video,playerVars:{controls:0,disablekb:1,fs:0,playsinline:1,rel:0,origin:location.origin,start:start+state.time,end:start+len},
   events:{onReady:()=>{if(token!==run)return;ready=true;$('#play').disabled=false;if(admin){$('#rew').disabled=$('#fwd').disabled=false}
     $('#notice').textContent=admin?'Admin trial · Playback is excluded from participant reports.':'Use ↶ to replay the previous 10 seconds. Progress syncs every 10 seconds.';timer=setInterval(tick,250)},
    onError:()=>fail(),onPlaybackRateChange:e=>{if(!admin&&e.data!==1)e.target.setPlaybackRate(1)},
    onStateChange:e=>{
     if(token!==run||done)return;
     playing=e.data===1;$('#play').textContent=playing?'Pause':'Play';
     if(playing&&e.target.getVideoData?.().video_id&&e.target.getVideoData().video_id!==video){e.target.pauseVideo();fail('Reopen the assigned clip.');return}
     if(e.data===0){
      if(pos>=len-2)end();
      else{e.target.seekTo(start+pos,true);$('#notice').textContent='Resume from your watched position.'}
     }
    }}});
 }
 $('#play').onclick=()=>playing?player.pauseVideo():player.playVideo();
 $('#cc').onclick=()=>{if(!ready)return;cc=!cc;cc?player.loadModule('captions'):player.unloadModule('captions');$('#notice').textContent=cc?'English captions requested where available.':'Captions off.';if(cc)player.setOption('captions','track',{languageCode:'en'})};
 if(window.YT?.Player)init();else{
  window.onYouTubeIframeAPIReady=init;
  const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>fail();document.head.append(s)
 }
 setTimeout(()=>{if(!ready)fail()},16000)
}

function database(action,key,value){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open(profileStore.prefix+'media',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('attempts');
  req.onerror=()=>reject(req.error);
  req.onsuccess=()=>{
   const db=req.result,tx=db.transaction('attempts',action==='get'?'readonly':'readwrite'),store=tx.objectStore('attempts');
   const op=action==='put'?store.put(value,key):store[action](key);
   tx.oncomplete=()=>{db.close();resolve(op.result)};tx.onabort=()=>{db.close();reject(tx.error)}
  }
 })
}
function testInfo(){
 const {module:m,stage:s}=state;
 const name=m===11?'Final assessment':'Module '+two(m+1)+' · '+stages[s];
 return [name,admin?(m===11?bank.finalQuestions:bank.modules[m].tests[s/2]):{length:m===11?25:s===0?3:5}]
}
function consent(message=''){
 const [name,q]=testInfo();
 page(`<div class="wrap">${back}<section class="panel stack"><div class="eyebrow">Recorded assessment</div><h1>${name}</h1>
 <p>${q.length} questions · ${q.length===5?'4 correct required to proceed. Retry if needed.':q.length===3?'Diagnostic only. Your score does not block the lecture.':'Industrial scenarios. Your score will be reported on submission.'}</p>
 <h3>Before you start</h3><p>Your camera and microphone will record from the first question until you submit or stop. Switching tabs is logged for human review. No automatic cheating decisions are made.</p>
 <p>Submitted recordings stay in this browser until deleted under Results & recordings or through browser settings. Anyone with access to the browser may be able to view them. The local admin profile can see scores and tab-change counts. No recording is uploaded. Use a private device and keep bystanders out of view.</p>
 <label class="flex"><input type="checkbox" id="allow">I agree to camera and microphone recording for assessment review.</label>
 <p class="error" role="alert">${message}</p><button class="primary" id="begin" disabled>Start recorded test ${icon('arrow')}</button></section></div>`);
 $('#allow').onchange=e=>$('#begin').disabled=!e.target.checked;
 $('#begin').onclick=startTest
}
let chunks=[],questions=[],answers=[],index=0,events=[],started;
function closeTracks(){stream?.getTracks().forEach(t=>t.stop());stream=null}
function abortTest(reason){
 if(!active)return;active=false;
 if(recorder?.state==='recording')recorder.stop();
 closeTracks();chunks=[];consent(reason)
}
async function startTest(){
 const token=run;$('#begin').disabled=true;$('#allow').disabled=true;
 try{
  const video=await navigator.mediaDevices.getUserMedia({audio:true,video:{width:480,height:270,frameRate:12}});
  if(token!==run){video.getTracks().forEach(t=>t.stop());return}
  stream=video;
  recorder=new MediaRecorder(stream,{videoBitsPerSecond:350000,audioBitsPerSecond:48000});
  const buffer=chunks=[];
  recorder.ondataavailable=e=>{if(e.data.size)buffer.push(e.data)};
  recorder.onerror=()=>abortTest('Recording failed. Please retry.');
  stream.getTracks().forEach(t=>t.onended=()=>abortTest('Camera or microphone disconnected. Attempt discarded.'));
  const [name]=testInfo();
  let payload;
  try{payload=await api('questions',{phase:phase()})}
  catch(e){video.getTracks().forEach(t=>t.stop());if(token===run)consent(esc(e.message));return}
  if(token!==run){video.getTracks().forEach(t=>t.stop());return}
  nonce=payload.nonce;
  questions=payload.items.map(([prompt,...choices])=>({prompt,choices:choices.map((text,i)=>({text,i,r:Math.random()})).sort((a,b)=>a.r-b.r)}));
  index=0;answers=[];events=[];started=Date.now();
  recorder.start(1500);active=true;
  page(`<div class="wrap"><div class="eyebrow">${name}</div><div class="grid">
  <section id="quiz" class="stack panel"></section><aside class="panel stack"><div class="badge">Recording camera & microphone</div><video autoplay muted playsinline id="preview"></video><p>Stay on this tab. Tab changes are logged.</p>
  <button onclick="abortTest('Attempt discarded. Start again when ready.')">Stop and discard</button></aside></div></div>`);
  $('#preview').srcObject=stream;question()
 }catch{
  if(run!==token)return;
  active=false;closeTracks();consent('Camera and microphone access are required. Allow both in browser settings and use HTTPS or localhost with a browser that supports recording.')
 }
}
function question(){
 const q=questions[index];
 $('#quiz').innerHTML=`<small>Question ${index+1} of ${questions.length}</small><progress value="${index+1}" max="${questions.length}"></progress><h2>${q.prompt}</h2>
 ${q.choices.map(c=>`<label class="answer"><input type="radio" name="answer" value="${c.i}" ${answers[index]===c.i?'checked':''}>${c.text}</label>`).join('')}
 <div class="bar"><button id="prev" ${index?'':'disabled'}>Previous</button><button class="primary" id="next" ${answers[index]===undefined?'disabled':''}>${index+1===questions.length?'Submit test':'Next question'} ${icon('arrow')}</button></div>`;
 $('#quiz').onchange=e=>{answers[index]=Number(e.target.value);$('#next').disabled=false};
 $('#prev').onclick=()=>{index--;question()};
 $('#next').onclick=()=>{if(index+1===questions.length)submit();else{index++;question()}};
 window.scrollTo(0,0)
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){if(active)events.push(Math.floor((Date.now()-started)/1000));player?.pauseVideo?.()}
});
window.addEventListener('pagehide',()=>{if(active)abortTest('Attempt stopped.');closeTracks()});
async function submit(){
 if(admin)return trialResult();
 if(!active)return;
 if(recorder.state!=='recording'||stream.getTracks().some(t=>t.readyState!=='live'||t.muted))return abortTest('Recording interrupted. Please reconnect and retry.');
 active=false;busy=true;
 const [name,q]=testInfo(),n=q.length;
 const stopped=new Promise(resolve=>recorder.onstop=resolve);
 recorder.stop();closeTracks();
 page('<div class="wrap">Saving recorded attempt…</div>');
 await stopped;
 const blob=new Blob(chunks,{type:recorder.mimeType});chunks=[];
 let warning='';
 try{
  if(!blob.size)throw Error('No recording captured. Please retry.');
  const temp='temp-'+crypto.randomUUID();
  await database('put',temp,blob);
  try{state=await api('submit',{phase:phase(),answers,nonce,events})}
  catch(err){await database('delete',temp);throw err}
  try{await database('put',state.results.at(-1).key,blob);await database('delete',temp)}
  catch{warning='Recording storage is full. Your score was saved but the video could not be linked.'}
 }catch(err){busy=false;return consent(esc(err.message))}
 busy=false;
 if(warning)alert(warning);
 const score=state.results.at(-1).score,passed=n!==5||score>=4;
 if(n===25)return finish();
 page(`<div class="wrap">${back}<section class="stack panel"><div class="eyebrow">${name}</div><h1>${score} / ${n} correct</h1>
 <p>${!passed?'You need 4 correct answers. Review the topic or try again.':n===3?'Pretest complete. You can begin the lecture.':state.stage===0?'Module complete. '+(state.module===11?'Final assessment unlocked.':'The next module is unlocked.'):'Topic passed. The next lecture is unlocked.'}</p>
 ${!passed?'<button class="outline" onclick="replay()">Review topic</button>':''}<button class="primary" onclick="advance()">${passed?'Continue':'Retry checkpoint'}</button></section></div>`)
}
async function replay(){state=await api('replay',{phase:phase()});advance()}
function finish(){
 page(`<div class="wrap">${back}<section class="stack panel"><div class="eyebrow">Course complete</div><h1>Industry 4.0</h1><h2>Final score · ${state.final}/25 (${state.final*4}%)</h2><p>All 11 modules and the final assessment are complete.</p><button onclick="review()">Results & recordings</button></section></div>`)
}
function review(){
 page(`<div class="wrap stack">${back}<h1>Results & recordings</h1><p>Scores and recordings stay in this browser.  Tab changes can have legitimate causes and require human review.</p>${!state.results.length?'<p>No submitted tests yet.</p>':''}
 ${state.results.map((r,i)=>`<div class="row"><div><b>${r.name} · ${r.score}/${r.n}</b><small>${new Date(r.started).toLocaleString()} · Tab changes: ${r.events.length}</small></div>${r.key?`<button style="margin-left:auto" onclick="watch(${i})">Review</button>`:'<small>Deleted</small>'}</div>`).reverse().join('')}</div>`)
}
async function watch(i){
 const r=state.results[i],token=run,blob=await database('get',r.key);
 if(token!==run)return;
 if(!blob)return popup('Recording unavailable','No recording found on this device.');
 const url=URL.createObjectURL(blob);
 popup(r.name,`<video controls controlslist="nodownload" src="${url}"></video><p>Tab changes · ${r.events.map(duration).join(', ')||'None'}</p><button id="remove">Delete recording</button>`);
 modal.onclose=()=>{URL.revokeObjectURL(url);modal.innerHTML='';modal.onclose=null};
 $('#remove').onclick=async()=>{if(confirm('Permanently delete this local recording?')){await database('delete',r.key);modal.close();review()}}
}
login();
