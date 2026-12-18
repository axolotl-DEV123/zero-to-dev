// End-to-end check inside the real window: npm run smoke
const fs = require('fs');
const os = require('os');
const path = require('path');

module.exports = (app, win) => {
  const errors = [];
  win.webContents.on('console-message', e => { if (e.level === 'error') errors.push(e.message); });
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'z2d-folder-'));
  fs.writeFileSync(path.join(folder, 'hello_python.py'), 'name = "Axo"\nprint("Hello, " + name)\nprint(3 * 7)\nprint("bye")\nprint("done")\nprint("end")\n');
  fs.writeFileSync(path.join(app.getPath('userData'), 'settings.json'), JSON.stringify({ folder }));

  win.webContents.once('did-finish-load', async () => {
    const js = s => win.webContents.executeJavaScript(s);
    const until = async (s, ms = 20000) => {
      const end = Date.now() + ms;
      while (Date.now() < end) { const v = await js(s); if (v) return v; await new Promise(r => setTimeout(r, 200)); }
      throw new Error('timeout: ' + s);
    };
    const report = {};
    try {
      await until('typeof TOOLS!=="undefined"&&TOOLS.length');
      report.tools = await js('TOOLS');
      await js('location.hash="py1"');
      await until('!!document.querySelector("#natChk")');
      await js('document.querySelector("#run").click()');
      report.run = await until('(t=>/Running/.test(t)?"":t)(document.querySelector("#out").innerText)');
      await js('document.querySelector("#natChk").click()');
      report.folderCheck = await until('(t=>!t||/Checking/.test(t)?"":t)(document.querySelector("#chkOut").innerText)');
      report.folderTick = await js('built.py1===1&&document.querySelector("#bt").checked');
      report.ts = await js('capRun("ts","const n:number=4; console.log(n*2)")');
      report.sql = await js('capRun("sql","create table t(a); insert into t values(5); select a from t;")');
      report.remoteScriptBlocked = await js('loadScript("https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js",4000).then(()=>false,()=>true)');

      // every runnable starter program must survive the real interpreters
      report.lessonErrors = await js(`(async()=>{const bad=[];for(const l of Object.values(BY))for(const x of l.lessons){
        const rn=lessonMode(x);if(x.nocode||!['py','js','ts','jv'].includes(rn))continue;
        const r=await capRun(rn,x.c);if(r.err)bad.push(x.id+': '+(r.text.split('\\n').find(s=>/Error/.test(s))||r.text.slice(-120)));}return bad})()`);

      // reference solutions must still pass their checks on the real interpreters
      report.solutions = await js(`(async()=>{const bad=[];let n=0;
        for(const l of Object.values(BY))for(const x of l.lessons){
          if(!x.sol||x.nocode||(CHK[x.id]||{}).proof||(!['py','js','ts','sql'].includes(lessonMode(x))&&!LIBX.some(o=>o.id===x.id)))continue;
          history.replaceState(null,'','#'+x.id);route();n++;$('#code').value=x.sol;await checkBuild(x);
          const t=$('#chkOut').innerText;if(!/Passed|All tests pass/.test(t))bad.push(x.id+': '+t.slice(0,200));}
        for(const f of FX){if(!f.run)continue;n++;const r=await runHidden(f.run,f.sol,f.tests);if(!r.text.includes('ALL TESTS PASSED'))bad.push(f.id+': '+r.text.slice(-200));}
        return {checked:n,bad}})()`);
      // the untouched starter of a library lesson must NOT pass
      report.starterPasses = await js(`(async()=>{const bad=[];for(const o of LIBX){if(!o.sol||o.nocode)continue;const x=LOOK[o.id];
          history.replaceState(null,'','#'+x.id);route();$('#code').value=x.c;await checkBuild(x);
          if(/Passed|All tests pass/.test($('#chkOut').innerText))bad.push(x.id);}return bad})()`);
      // a test lesson ticks itself on Run
      report.runTicks = await js(`(async()=>{const x=Object.values(BY).flatMap(l=>l.lessons).find(x=>x.tests&&x.sol&&lessonMode(x)==='py');if(!x)return 'no such lesson';
        delete built[x.id];history.replaceState(null,'','#'+x.id);route();$('#code').value=x.sol;await runCode(x);for(let i=0;i<100&&!built[x.id];i++)await new Promise(r=>setTimeout(r,100));return x.id+' '+(built[x.id]===1)})()`);
      // interactive terminal: prompt appears, typed answer reaches the program
      report.terminal = await js(`(async()=>{const x=LOOK.py1;history.replaceState(null,'','#py1');route();
        $('#code').value='name = input("Name? ")\\nprint("Hi " + name)';const w=ms=>new Promise(r=>setTimeout(r,ms));
        runCode(x);await w(2500);const before=$('#out').textContent;const inp=$('#out .tin');
        inp.value='Ada';inp.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}));await w(2500);
        return {before,after:$('#out').textContent,btn:$('#run').textContent,stdinBox:!!$('#stdin')}})()`);

      // study session: setup -> read (sheet) -> build (sandbox, ideas, review) with a fake AI
      report.study = await js(`(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),r={};
        localStorage.removeItem('z2d-sess');SES=null;plan.track='py';location.hash='plan';route();await w(300);
        r.setup=!!$('#sGo');$('#sGo').click();await w(300);
        r.read=!!$('#shlist')&&$('#shlist').children.length>0;r.keyItems=document.querySelectorAll('.shi.key').length;
        $('#shq').value='print';$('#shq').dispatchEvent(new Event('input'));r.searchHits=document.querySelectorAll('.shi').length;
        IVSAM=async p=>({text:/study sheet/.test(p)?JSON.stringify({sections:[{title:'Basics',items:[{text:'Use \`print\` to show text',key:true,code:'print(1)'},{text:'Other',key:false}]}]}):/project ideas/.test(p)?JSON.stringify({ideas:[{title:'Dice',pitch:'Roll dice',steps:['a','b'],stretch:'x'}]}):/review what a learner/.test(p)?JSON.stringify({summary:'ok',works:['runs'],fix:[{what:'line 1',how:'rename'}],next:['more']}):'{}'});
        $('#shq').value='';await sheetGen();r.ai=document.querySelectorAll('.shi.key').length;
        $('#tmSkip').click();await w(400);r.build=!!$('#code')&&!!$('#run');
        $('#ideaGen').click();await w(500);r.idea=!!document.querySelector('[data-pick]');document.querySelector('[data-pick]').click();r.picked=SES.idea&&SES.idea.title;
        $('#code').value='print("hi")\\nprint(2+2)';$('#run').click();await w(2500);r.out=$('#out').textContent;
        $('#sbRev').disabled=false;$('#sbRev').click();await w(500);r.review=$('#sbRes').innerText.slice(0,80);
        $('#tmEnd').onclick();await w(200);r.ended=!SES;IVSAM=null;return r})()`);
      await js('location.hash="iv/mock"');
      report.badgeNoKey = await until('(t=>/checking/.test(t)?"":t)((document.querySelector("#aiBadge")||{}).textContent||"checking")');
      await js('document.querySelector("#keyBtn").click(); document.querySelector("#keyIn").value="bogus-key"; document.querySelector("#keySave").click()');
      report.badgeKey = await until('(t=>/AI feedback on/.test(t)?t:"")(document.querySelector("#aiBadge").textContent)');
      report.badKey = await js('ivAsk("hi").then(()=>"unexpected success",e=>ivErr(e))');
      await js('document.querySelector("#keyClose").click()');
      report.claudeLeft = await js('document.querySelector("#main").innerText.includes("Claude")');
      await js('location.hash="py1"');
      await until('!!document.querySelector("#natChk")');
      await js('document.querySelector("#natChk").scrollIntoView({block:"center"}); document.querySelector("#natChk").click()');
      await new Promise(r => setTimeout(r, 2500));
      report.keyBtnInIv = await js('location.hash="iv/mock"; new Promise(r=>setTimeout(()=>r(!!document.querySelector("#aiBadge + #keyBtn")),300))');
      report.settings = await js(`(async()=>{document.querySelector('#setBtn').click();
        const th=document.querySelector('#setTheme'),lg=document.querySelector('#setLang');
        th.value='dark';th.dispatchEvent(new Event('change'));lg.value='de';lg.dispatchEvent(new Event('change'));
        await new Promise(r=>setTimeout(r,300));
        return {theme:document.documentElement.dataset.theme,bg:getComputedStyle(document.body).backgroundColor,spoken:MI_SET.spoken,saved:localStorage.getItem('z2d-set'),dlgVisible:document.querySelector('#setDlg').open}})()`);
      // chat panel on a lesson, with a fake AI
      report.chat = await js(`(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));location.hash='py1';await w(500);
        const r={panel:!!$('#chat'),offWithoutAi:(IVSAM=null,ivApply(),$('#chatSend').disabled)};
        IVSAM=async m=>({text:'ANSWER '+m.length+' **bold** \`x\`'});ivApply();r.on=!$('#chatSend').disabled;
        $('#chatIn').value='what is print?';$('#chatSend').click();await w(400);
        r.log=$('#chatLog').innerText;r.bold=!!$('#chatLog b');r.saved=ld('z2d-chat-py1',[]).length;IVSAM=null;return r})()`);
      // ADHD mode: toggle in settings, nav hidden, timer runs, thought parks
      report.adhd = await js(`(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));
        const c=$('#setAdhd');c.checked=true;c.dispatchEvent(new Event('change'));await w(200);
        const r={body:document.body.classList.contains('adhd'),navHidden:getComputedStyle($('#nav')).display==='none',bar:getComputedStyle($('#adhdBar')).display!=='none',saved:ld('z2d-set',{}).adhd===true};
        $('#adhdGo').click();await w(2300);r.timer=$('#adhdTm').textContent;r.running=$('#adhdGo').textContent==='Pause';
        const i=$('#adhdPark');i.value='buy milk';i.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}));r.parked=$('#adhdCnt').textContent;
        $('#adhdSkip').click();r.brk=$('#adhdPh').textContent;
        c.checked=false;c.dispatchEvent(new Event('change'));await w(100);r.off=!document.body.classList.contains('adhd')&&getComputedStyle($('#adhdBar')).display==='none';
        localStorage.removeItem('z2d-park');return r})()`);
      // German: menus at once, lesson text through a fake AI
      await js(`localStorage.setItem('z2d-set',JSON.stringify({theme:'dark',lang:'en',ui:'de'}));location.reload()`);
      await new Promise(r => setTimeout(r, 2500));
      report.german = await js(`(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));
        const r={dbg:[typeof TR_ON,typeof TR_ON!=='undefined'&&TR_ON,SET.ui,localStorage.getItem('z2d-set'),document.documentElement.lang],menu:$('#menu').textContent,settings:$('#setBtn').textContent,home:document.querySelector('#nav').innerText.includes('Lektionen erledigt')||document.querySelector('header').innerText};
        IVSAM=async p=>({text:JSON.stringify({t:JSON.parse(p.slice(p.indexOf('\\n')+1)).map(s=>'DE:'+s)})});
        location.hash='py2';await w(2500);
        r.prose=document.querySelector('.prose').innerText.slice(0,10);r.code=!document.querySelector('.prose code')||!/^DE:/.test(document.querySelector('.prose code').innerText);
        r.run=$('#run').textContent;r.cached=Object.keys(ld('z2d-dt',{})).length>0;r.spoken=MI_SET.spoken;
        localStorage.setItem('z2d-set',JSON.stringify({theme:'dark',lang:'de'}));return r})()`);
      // another language: everything goes through the fake AI, cached per language
      await js(`localStorage.setItem('z2d-set',JSON.stringify({theme:'dark',lang:'en',ui:'es'}));location.reload()`);
      await new Promise(r => setTimeout(r, 2500));
      report.spanish = await js(`(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));
        const r={lang:document.documentElement.lang,tr:TR_ON,rtl:document.documentElement.dir};
        IVSAM=async p=>({text:JSON.stringify({t:JSON.parse(p.slice(p.indexOf('\\n')+1)).map(s=>'ES:'+s)})});
        location.hash='py2';await w(200);route();await w(2500);
        r.prose=document.querySelector('.prose').innerText.slice(0,3);r.menu=$('#menu').textContent;
        r.cache=Object.keys(ld('z2d-dt-es',{})).length>0;r.noDeCache=Object.keys(ld('z2d-dt',{})).length;r.spoken=MI_SET.spoken;
        localStorage.setItem('z2d-set',JSON.stringify({theme:'dark',lang:'en'}));return r})()`);
      await js('document.querySelector("#setBtn")&&0; location.hash="pyx3"; document.querySelector("#nav").scrollTop=520');
      await new Promise(r => setTimeout(r, 500));
      win.showInactive();
      await new Promise(r => setTimeout(r, 800));
      if (process.env.Z2D_SHOT) fs.writeFileSync(process.env.Z2D_SHOT, (await win.webContents.capturePage()).toPNG());
    } catch (e) { report.failed = e.message; }
    report.consoleErrors = errors;
    console.log(JSON.stringify(report, null, 1));
    app.exit(report.failed ? 1 : 0);
  });
};
