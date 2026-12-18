/* ---------------- account sync (db + user capabilities) ---------------- */
const SYNC={db:null,uid:null,ready:false,state:'local',msg:'Saved on this device only',timer:null,busy:false,dirty:false,merging:false,tries:0};
const isSK=k=>typeof k==='string'&&k.indexOf('z2d-')===0&&k.indexOf('z2d-sync')!==0;
const UNION_FLAG=['z2d-done','z2d-jobs','z2d-ivc'];
function mtGet(){try{return JSON.parse(localStorage.getItem('z2d-sync-mt')||'{}')||{};}catch(e){return {};}}
function mtSet(k){try{const m=mtGet();m[k]=Date.now();localStorage.setItem('z2d-sync-mt',JSON.stringify(m));}catch(e){}}
(function(){try{
  const sp=Storage.prototype,si=sp.setItem,ri=sp.removeItem;
  const isLS=o=>{try{return o===window.localStorage;}catch(e){return false;}};
  sp.setItem=function(k,v){const r=si.apply(this,arguments);if(isLS(this)&&isSK(k)&&!SYNC.merging){mtSet(k);syncDirty();}return r;};
  sp.removeItem=function(k){const r=ri.apply(this,arguments);if(isLS(this)&&isSK(k)&&!SYNC.merging){mtSet(k);syncDirty();}return r;};
}catch(e){}})();
function syncUi(){
  const e=document.getElementById('syncst');if(!e)return;
  e.className='syncst '+SYNC.state;e.textContent=SYNC.msg;
}
function syncSet(state,msg){SYNC.state=state;SYNC.msg=msg;syncUi();}
function localSnap(){
  const core={},code={};
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!isSK(k))continue;const v=localStorage.getItem(k);if(k.indexOf('z2d-code-')===0||k.indexOf('z2d-proof-')===0)code[k]=v;else core[k]=v;}}catch(e){}
  return {core,code};
}
function capCode(code){
  let tot=0;const ks=Object.keys(code);ks.forEach(k=>tot+=(code[k]||'').length);
  if(tot<=300000)return code;
  const out={},s=ks.sort((a,b)=>(code[a]||'').length-(code[b]||'').length);let n=0;
  for(const k of s){const l=(code[k]||'').length;if(n+l>300000)break;out[k]=code[k];n+=l;}
  return out;
}
function pj(s){try{return s==null?null:JSON.parse(s);}catch(e){return null;}}
const MERGE_KEYS=['z2d-done','z2d-jobs','z2d-ivc','z2d-built','z2d-fails','z2d-log','z2d-ivh'];
function mergeVal(k,l,c){
  const a=pj(l),b=pj(c);
  if(a==null)return c;if(b==null)return l;
  if(UNION_FLAG.indexOf(k)>=0){const o=Object.assign({},b);for(const x in a)if(a[x])o[x]=a[x];return JSON.stringify(o);}
  if(k==='z2d-built'){const o={};[b,a].forEach(s=>{for(const x in s){if(!s[x])continue;o[x]=(o[x]===1||s[x]===1)?1:(o[x]||s[x]);}});return JSON.stringify(o);}
  if(k==='z2d-fails'){const o=Object.assign({},b);for(const x in a)o[x]=Math.max(o[x]||0,a[x]||0);return JSON.stringify(o);}
  if(k==='z2d-log'){const seen=new Set(),o=[];a.concat(b).forEach(e=>{const j=JSON.stringify(e);if(!seen.has(j)){seen.add(j);o.push(e);}});o.sort((x,y)=>String(x.d).localeCompare(String(y.d)));return JSON.stringify(o);}
  if(k==='z2d-ivh'){const m={};b.concat(a).forEach(e=>{m[e.id]=e;});return JSON.stringify(Object.keys(m).map(i=>m[i]).sort((x,y)=>x.t-y.t).slice(-80));}
  return l;
}
function applyCloud(cd){
  const lm=mtGet(),cm=cd.m||{},ck=cd.k||{},loc=localSnap(),lk=Object.assign({},loc.core,loc.code);
  const keys=new Set(Object.keys(lk).concat(Object.keys(ck)));
  SYNC.merging=true;const newM=Object.assign({},lm);
  try{keys.forEach(k=>{
    const l=lk[k]==null?null:lk[k],c=ck[k]==null?null:ck[k],lt=lm[k]||0,ct=cm[k]||0;
    let v;
    if(MERGE_KEYS.indexOf(k)>=0)v=(l==null?c:c==null?l:mergeVal(k,l,c));
    else v=(ct>lt)?c:(lt>ct?l:(l!=null?l:c));
    const mt=Math.max(lt,ct);
    if(v==null){if(l!=null)localStorage.removeItem(k);}
    else if(v!==l)localStorage.setItem(k,v);
    if(mt)newM[k]=mt;
  });localStorage.setItem('z2d-sync-mt',JSON.stringify(newM));}catch(e){}
  SYNC.merging=false;
  done=ld('z2d-done',{});built=ld('z2d-built',{});log=ld('z2d-log',[]);jobs=ld('z2d-jobs',{});
  plan=Object.assign({track:'st',mins:90},ld('z2d-plan',{}));
  if(!TM.running&&TM.acc===0){TM.mins=plan.mins||90;}
  if(typeof fails==='object'){const f=ld('z2d-fails',{});for(const k in fails)delete fails[k];Object.assign(fails,f);}
}
async function syncPull(){
  const dc=SYNC.db.collection('data/users/'+SYNC.uid);
  const [a,b]=await Promise.all([dc.doc('core').get(),dc.doc('code').get()]);
  if(!a.exists&&!b.exists&&(a.metadata&&a.metadata.fromCache)){throw new Error('cache');}
  const ca=a.exists?a.data():{},cb=b.exists?b.data():{};
  applyCloud({k:Object.assign({},ca.k||{},cb.k||{}),m:Object.assign({},ca.m||{},cb.m||{})});
}
async function syncPush(){
  if(!SYNC.ready||SYNC.busy||!SYNC.dirty)return;
  SYNC.busy=true;SYNC.dirty=false;syncSet('busy','Saving to your account…');
  try{
    const s=localSnap(),m=mtGet(),dc=SYNC.db.collection('data/users/'+SYNC.uid),code=capCode(s.code);
    const pick=(o)=>{const r={};Object.keys(o).forEach(k=>{if(m[k])r[k]=m[k];});return r;};
    await dc.doc('core').set({v:1,t:Date.now(),k:s.core,m:pick(s.core)});
    await dc.doc('code').set({v:1,t:Date.now(),k:code,m:pick(code)});
    syncSet('ok','Saved to your account');SYNC.tries=0;
  }catch(e){SYNC.dirty=true;SYNC.tries++;syncSet('err','Could not save to your account. Will retry.');if(SYNC.tries<4)setTimeout(syncDirty,15000*SYNC.tries);}
  SYNC.busy=false;
  if(SYNC.dirty&&SYNC.tries===0)syncDirty();
}
function syncDirty(){
  SYNC.dirty=true;if(!SYNC.ready)return;
  clearTimeout(SYNC.timer);SYNC.timer=setTimeout(syncPush,3000);
}
async function syncInit(){
  syncUi();
  try{
    const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
    if(!db||!user||!user.id){syncSet('local','Saved on this device only. Open this in Claude while signed in to sync.');return;}
    SYNC.db=db;SYNC.uid=await user.id();
    syncSet('busy','Loading your saved progress…');
    let ok=false;
    for(let i=0;i<3&&!ok;i++){try{await syncPull();ok=true;}catch(e){await new Promise(r=>setTimeout(r,2000));}}
    if(!ok){syncSet('err','Could not reach your account. Working locally, will not overwrite saved progress.');return;}
    SYNC.ready=true;SYNC.dirty=true;
    syncSet('ok','Synced to your account');
    route();
    syncPush();
    document.addEventListener('visibilitychange',()=>{
      if(document.visibilityState==='hidden'){clearTimeout(SYNC.timer);syncPush();}
      else if(SYNC.ready&&!SYNC.busy&&!SYNC.dirty){syncPull().then(()=>{syncSet('ok','Synced to your account');}).catch(()=>{});}
    });
  }catch(e){syncSet('local','Saved on this device only.');}
}
