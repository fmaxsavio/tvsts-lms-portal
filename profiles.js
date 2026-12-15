// Standalone GitHub Pages practice edition. All data stays in the current browser.
// Local roles and scoring are for demonstration only, not a security boundary.
const profileStore=(()=>{
 const prefix='tvsts:industry4:'+location.pathname.replace(/index\.html$/,'')+':';
 const load=(key,otherwise)=>JSON.parse(localStorage.getItem(prefix+key)||'null')??otherwise;
 const save=(key,value)=>localStorage.setItem(prefix+key,JSON.stringify(value));
 const uuid=()=>crypto.randomUUID();
 const requireTrue=(ok,message='Access denied.')=>{if(!ok)throw Error(message)};
 const accountKey=id=>'profile:'+id;
 const account=id=>load(accountKey(id),null);
 const write=a=>save(accountKey(a.id),a);
 const randomSalt=()=>uuid();
 const adminStart={salt:'cdb3ba0288d66fe4d66a83d7db818a6a39ee',verifier:'5e81f3aa2f150c224a4fc2a8748424caccdcc7f218af1098afae02302284d31c'};
 async function verify(password,salt){
  const enc=new TextEncoder();
  const key=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);
  const bytes=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations:230000},key,256);
  return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('')
 }
 let session;
 const phaseOf=s=>[s.module,s.stage,s.clip].join('-');
 async function handle(route,b,token){
  const now=Date.now();
  if(route==='enrol'||route==='login'){
   const uid=b.id.trim().toLowerCase();
   requireTrue(/^[a-z0-9_.@-]{3,50}$/.test(uid)&&b.password.length>=8&&b.password.length<=128,'Choose a valid ID and an 8–128 character practice password.');
   requireTrue(window.isSecureContext&&crypto.subtle,'Open the published HTTPS site or use localhost.');
   let a=account(uid);
   if(route==='enrol'){
    requireTrue(uid!=='admin'&&!a,'That ID is already in use.');
    const salt=randomSalt(),verifier=await verify(b.password,salt);
    requireTrue(!account(uid),'That ID was just registered.');
    a={id:uid,salt,verifier,joined:now,state:fresh()}
   }else{
    if(uid==='admin'&&!a)a={id:uid,...adminStart,joined:now,state:fresh()};
    requireTrue(a&&await verify(b.password,a.salt)===a.verifier,'Check your ID and password. Profiles are saved only in the browser used to enrol.')
   }
   a.last=now;write(a);session={id:uid,token:uuid()};
   return {id:uid,token:session.token,state:a.state}
  }
  requireTrue(session&&token===session.token,'Please sign in again.');
  if(route==='logout'){session=null;return {}}
  const uid=session.id,isAdmin=uid==='admin',a=account(uid);
  requireTrue(a,'Profile unavailable. Sign in again.');
  a.last=now;write(a);
  if(['report','bank','password','delete'].includes(route))requireTrue(isAdmin);
  if(route==='password'){
   requireTrue(await verify(b.current,a.salt)===a.verifier,'The current password is incorrect.');
   requireTrue(b.next!==b.current&&b.next.length>=12&&b.next.length<=128,'Choose a new 12–128 character practice password.');
   a.salt=randomSalt();a.verifier=await verify(b.next,a.salt);write(a);return {}
  }
  if(route==='report'){
   return Object.keys(localStorage).filter(k=>k.startsWith(prefix+'profile:')).map(k=>JSON.parse(localStorage.getItem(k)))
    .filter(u=>u.id!=='admin').map(({id,joined,last,state})=>({id,joined,last,state,inactive:now-last>432000000})).sort((x,y)=>y.last-x.last)
  }
  if(route==='bank')return {modules,finalQuestions};
  if(['forum','post','delete'].includes(route)){
   const posts=load('posts',[]);
   if(route==='forum')return posts;
   if(route==='delete'){
    save('posts',posts.filter(p=>p.id!==b.id&&p.parent!==b.id));return {}
   }
   const body=b.text.trim();
   requireTrue(body.length&&body.length<=2000,'Write a message of up to 2,000 characters.');
   requireTrue(b.parent===null||posts.some(p=>p.id===b.parent&&p.parent===null),'This discussion no longer exists.');
   const next=load('next',1);save('next',next+1);
   posts.unshift({id:next,parent:b.parent,author:uid,body,stamp:now});save('posts',posts);return {}
  }
  const s=a.state;
  if(route==='me')return s;
  requireTrue(!isAdmin&&s.final===null&&phaseOf(s)===b.phase,'Open the dashboard to refresh course progress.');
  const persist=()=>{write(a);return s};
  if(route==='replay'){
   requireTrue([2,4].includes(s.stage));s.stage--;s.time=s.clip=0;return persist()
  }
  if(s.stage%2){
   const clips=lectures[s.module][(s.stage-1)/2],clip=clips[s.clip],len=clip[3];
   if(route==='start'){session.watch={phase:b.phase,at:now,base:s.time};return {clip,time:s.time}}
   const w=session.watch;
   requireTrue(route==='watch'&&w?.phase===b.phase&&Number.isFinite(b.time)&&b.time>=0&&b.time<=len&&b.time<=w.base+(now-w.at)/1000+2.5,'Resume from your last watched position.');
   s.time=Math.max(s.time,Math.floor(b.time));
   if(b.end){
    requireTrue(s.time>=len-2,'Finish the clip first.');
    s.clip++;s.time=0;session.watch=null;
    if(s.clip===clips.length){s.clip=0;s.stage++}
   }
   return persist()
  }
  const test=s.module===11?finalQuestions:modules[s.module].tests[s.stage/2];
  if(route==='questions'){
   const key=[],nonce=uuid();
   const items=test.map(([prompt,...options])=>{
    const shuffled=options.map((text,i)=>({text,i,order:Math.random()})).sort((x,y)=>x.order-y.order);
    key.push(shuffled.findIndex(c=>c.i===0));return [prompt,...shuffled.map(c=>c.text)]
   });
   session.quiz={phase:b.phase,key,nonce};return {items,nonce}
  }
  const quiz=session.quiz;
  requireTrue(route==='submit'&&quiz&&quiz.phase===b.phase&&b.nonce===quiz.nonce,'Restart the assessment.');
  const n=test.length;
  requireTrue(b.answers.length===n&&b.answers.every(v=>[0,1,2].includes(v)),'Answer every question.');
  const score=quiz.key.filter((v,i)=>b.answers[i]===v).length;
  const name=s.module===11?'Final assessment':'Module '+two(s.module+1)+' · '+stages[s.stage];
  s.results.push({key:uuid(),name,score,n,events:b.events,started:now});
  if(n===25)s.final=score;
  else if(n===3||score>=4){s.stage++;if(s.stage===5){s.stage=0;s.module++}}
  session.quiz=null;return persist()
 }
 return {handle,prefix}
})();
