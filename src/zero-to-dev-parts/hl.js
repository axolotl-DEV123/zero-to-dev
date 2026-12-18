/* ---------------- code highlighting + problem marking ---------------- */
const KW={
 py:'False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case print self',
 js:'async await break case catch class const continue debugger default delete do else export extends finally for function if import in instanceof let new of return static super switch this throw try typeof var void while with yield null undefined true false NaN Infinity get set',
 jv:'abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while var record true false null',
 c:'auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while NULL true false bool',
 cp:'alignas auto bool break case catch char class const constexpr continue default delete do double else enum explicit extern false float for friend if inline int long mutable namespace new noexcept nullptr operator override private protected public return short signed sizeof static struct switch template this throw true try typedef typename union unsigned using virtual void volatile while',
 cs:'abstract as async await base bool break byte case catch char checked class const continue decimal default delegate do double else enum event explicit extern false finally fixed float for foreach goto if implicit in int interface internal is lock long namespace new null object operator out override params private protected public readonly record ref return sbyte sealed short sizeof static string struct switch this throw true try typeof uint ulong unchecked unsafe ushort using var virtual void volatile when where while with yield',
 rs:'as async await break const continue crate dyn else enum extern false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type unsafe use where while',
 sql:'select from where group by order having limit offset insert into values update set delete create table primary key not null references foreign join left right inner outer on as and or in is distinct count sum avg min max like between union drop alter add index unique default integer text real asc desc case when then else end exists autoincrement',
 as:'mov add sub mul imul div idiv inc dec cmp jmp je jne jg jge jl jle ja jb jae jbe jz jnz call ret push pop lea syscall int xor and or not shl shr sar test loop cmove cmovne cmovg cmovge cmovl cmovle cmova cmovb nop neg section global extern db dw dd dq resb resw resd resq equ times bits default',
 sh:'cd ls mkdir echo cat git python python3 node npm npx cargo gcc g++ javac java dotnet nasm ld pwd touch rm cp mv grep curl'
};
KW.ts=KW.js+' interface type enum implements readonly private public protected abstract declare namespace keyof infer satisfies string number boolean any unknown never object symbol bigint';
const HK={};for(const k in KW)HK[k]=new Set(KW[k].split(' '));
const HL={
 py:{lc:['#'],tri:1},js:{lc:['//'],bc:1,tpl:1},ts:{lc:['//'],bc:1,tpl:1},jv:{lc:['//'],bc:1},c:{lc:['//'],bc:1},cp:{lc:['//'],bc:1},cs:{lc:['//'],bc:1},
 rs:{lc:['//'],bc:1,noApos:1},sql:{lc:['--'],bc:1,ci:1},as:{lc:[';'],noApos:0},sh:{lc:['#']}
};
const REG=/^([re]?[abcd]x|[abcd][lh]|[re]?(si|di|bp|sp)|r(8|9|1[0-5])[dwb]?|xmm\d+)$/i;
const TYPES=new Set('int string number boolean void double float long char byte short bool str list dict set tuple object any unknown never String Integer Boolean Object Math Console Array Map Set Promise Error Vec Option Result Box Arc Mutex Rc'.split(' '));
const escRe=s=>s.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&');
const HRE={};
function hlRe(key){
  if(HRE[key])return HRE[key];
  const c=HL[key],p=[];
  c.lc.forEach(x=>p.push(escRe(x)+'[^\\n]*'));
  if(c.bc)p.push('\\/\\*[\\s\\S]*?(?:\\*\\/|$)');
  const com=p.join('|');
  const q=[];
  if(c.tri)q.push('"""[\\s\\S]*?(?:"""|$)',"'''[\\s\\S]*?(?:'''|$)");
  if(c.tpl)q.push('`(?:\\\\[\\s\\S]|[^`\\\\])*(?:`|$)');
  q.push('"(?:\\\\.|[^"\\\\\\n])*(?:"|(?=\\n)|$)');
  if(!c.noApos)q.push("'(?:\\\\.|[^'\\\\\\n])*(?:'|(?=\\n)|$)");
  const re=new RegExp('('+com+')|('+q.join('|')+')|(\\b(?:0[xX][\\da-fA-F_]+|0[bB][01_]+|\\d[\\d_]*\\.?\\d*(?:[eE][+-]?\\d+)?)[a-zA-Z]*\\b)|([A-Za-z_$@][\\w$]*)','g');
  return HRE[key]=re;
}
function genSegs(text,key,off){
  const segs=[],re=hlRe(key),kw=HK[key]||new Set(),ci=HL[key].ci;
  re.lastIndex=0;let m;
  while((m=re.exec(text))){
    const s=m.index+off,e=s+m[0].length;
    if(m[1]!==undefined)segs.push({s,e,c:'c'});
    else if(m[2]!==undefined){
      const t=m[2],q=t[0],tri=t.startsWith('"""')||t.startsWith("'''");
      const bs=(t.slice(0,-1).match(/\\*$/)||[''])[0].length;
      const ok=tri||q==='`'||(t.length>=2&&t[t.length-1]===q&&bs%2===0);
      segs.push({s,e,c:'s',bad:!ok&&!tri&&q!=='`'});
    }
    else if(m[3]!==undefined)segs.push({s,e,c:'n'});
    else{
      const w=m[4],lw=ci?w.toLowerCase():w;let c='';
      let j=m.index+m[0].length;while(text[j]===' ')j++;
      if(text[m.index-1]==='@'&&key==='py'){c='f';}
      else if(w[0]==='@')c='f';
      else if(kw.has(lw))c='k';
      else if(key==='as'&&REG.test(w))c='t';
      else if(TYPES.has(w)||/^[A-Z][a-z0-9]\w*$/.test(w)&&key!=='sql')c='t';
      else if(text[j]==='('&&key!=='sh')c='f';
      if(c)segs.push({s,e,c});
    }
  }
  return segs;
}
function cssSegs(text,off){
  const segs=[],re=/(\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:%|[a-zA-Z]+)?)|(@[\w-]+)|([.#][A-Za-z_][\w-]*)|([A-Za-z-]+)(?=\s*:)/g;
  let m;while((m=re.exec(text))){const s=m.index+off,e=s+m[0].length;
    const c=m[1]!==undefined?'c':m[2]!==undefined?'s':m[3]!==undefined?'n':m[4]!==undefined?'k':m[5]!==undefined?'t':'v';segs.push({s,e,c});}
  return segs;
}
function htmlSegs(text){
  const segs=[],n=text.length;let i=0;
  while(i<n){
    if(text.startsWith('<!--',i)){let j=text.indexOf('-->',i+4);j=j<0?n:j+3;segs.push({s:i,e:j,c:'c'});i=j;continue;}
    if(text[i]==='<'&&(/[A-Za-z!]/.test(text[i+1]||'')||(text[i+1]==='/'&&/[A-Za-z]/.test(text[i+2]||'')))){
      const m=/^<\/?!?[A-Za-z][\w:-]*/.exec(text.slice(i,i+60));
      const nameEnd=i+(m?m[0].length:2);segs.push({s:i,e:nameEnd,c:'k'});
      const tag=(m?m[0].replace(/^<\/?!?/,''):'').toLowerCase();
      let j=nameEnd;
      while(j<n&&text[j]!=='>'){
        if(/\s/.test(text[j])||text[j]==='/'){j++;continue;}
        if(text[j]==='"'||text[j]==="'"){let k=text.indexOf(text[j],j+1);k=k<0?n:k+1;segs.push({s:j,e:k,c:'s'});j=k;continue;}
        if(text[j]==='<')break;
        let k=j;while(k<n&&!/[\s=\/>"'<]/.test(text[k]))k++;
        if(k===j){j++;continue;}
        segs.push({s:j,e:k,c:'v'});j=k;
        if(text[j]==='='){j++;if(text[j]!=='"'&&text[j]!=="'"){let k2=j;while(k2<n&&!/[\s>]/.test(text[k2]))k2++;if(k2>j)segs.push({s:j,e:k2,c:'s'});j=k2;}}
      }
      if(text[j]==='>'){segs.push({s:j,e:j+1,c:'k'});j++;}
      i=j;
      if((tag==='script'||tag==='style')&&text[j-2]!=='/'&&!text.slice(i-60<0?0:i-60,i).includes('</')){
        const cl=text.toLowerCase().indexOf('</'+tag,i);const end=cl<0?n:cl;
        const inner=text.slice(i,end);
        (tag==='script'?genSegs(inner,'js',i):cssSegs(inner,i)).forEach(x=>segs.push(x));i=end;
      }
      continue;
    }
    i++;
  }
  return segs;
}
function hlSegs(text,key){return key==='html'?htmlSegs(text):HL[key]?genSegs(text,key,0):[];}
const VOIDT=new Set('area base br col embed hr img input link meta source track wbr'.split(' '));
const STRICT=new Set('div span ul ol section main header footer nav form table h1 h2 h3 h4 h5 h6 a button script style body html head article aside label select textarea'.split(' '));
function hlProblems(text,key,segs){
  const P=[];
  if(key==='html'){
    const st=[],re=/<(\/?)([A-Za-z][\w:-]*)([^<>]*?)(\/?)>/g;let m;
    const skip=segs.filter(g=>g.c==='c');const inC=i=>skip.some(g=>i>=g.s&&i<g.e);
    while((m=re.exec(text))){
      if(inC(m.index))continue;const tag=m[2].toLowerCase();
      if(VOIDT.has(tag)||m[4]==='/')continue;
      if(m[1]!=='/'){st.push({tag,s:m.index,e:m.index+m[0].length});if(tag==='script'||tag==='style'){const c=text.toLowerCase().indexOf('</'+tag,m.index);if(c>0)re.lastIndex=c;}}
      else{
        let k=st.length-1;while(k>=0&&st[k].tag!==tag)k--;
        if(k<0)P.push({s:m.index,e:m.index+m[0].length,msg:'Unexpected closing tag </'+tag+'>'});
        else{while(st.length-1>k){const o=st.pop();if(STRICT.has(o.tag))P.push({s:o.s,e:o.e,msg:'<'+o.tag+'> is never closed'});}st.pop();}
      }
    }
    st.forEach(o=>{if(STRICT.has(o.tag))P.push({s:o.s,e:o.e,msg:'<'+o.tag+'> is never closed'});});
    return P;
  }
  const skip=new Uint8Array(text.length+1);
  segs.forEach(g=>{if(g.c==='c'||g.c==='s')for(let i=g.s;i<g.e;i++)skip[i]=1;if(g.c==='s'&&g.bad)P.push({s:g.s,e:Math.min(g.s+1,text.length),msg:'Unterminated string'});});
  if(key==='as'||key==='sh')return P;
  const st=[],pair={')':'(',']':'[','}':'{'};
  for(let i=0;i<text.length;i++){
    if(skip[i])continue;const ch=text[i];
    if(ch==='('||ch==='['||ch==='{')st.push({ch,i});
    else if(pair[ch]){
      if(!st.length)P.push({s:i,e:i+1,msg:"Unexpected '"+ch+"'"});
      else if(st[st.length-1].ch!==pair[ch]){const o=st[st.length-1];P.push({s:i,e:i+1,msg:"'"+ch+"' does not match '"+o.ch+"' opened earlier"});st.pop();}
      else st.pop();
    }
  }
  st.forEach(o=>P.push({s:o.i,e:o.i+1,msg:"Unclosed '"+o.ch+"'"}));
  return P;
}
const hesc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function hlRender(text,key,probs,errLine,segs){
  const n=text.length,cl=new Array(n).fill(''),sq=new Uint8Array(n);
  segs.forEach(g=>{for(let i=g.s;i<g.e&&i<n;i++)cl[i]=g.c;});
  probs.forEach(p=>{for(let i=p.s;i<Math.min(p.e,n);i++)sq[i]=1;});
  const lines=[];let cur='',run='',rk=null,ln=1;
  const flush=()=>{if(run){cur+=rk?'<span class="'+rk+'">'+hesc(run)+'</span>':hesc(run);run='';}};
  const endLine=()=>{flush();lines.push('<div class="l'+(ln===errLine?' err':'')+'">'+(cur||'&#8203;')+'</div>');cur='';ln++;};
  for(let i=0;i<n;i++){
    const ch=text[i];
    if(ch==='\n'){endLine();rk=null;continue;}
    const k=(cl[i]?'t-'+cl[i]:'')+(sq[i]?' sq':'');
    if(k!==rk){flush();rk=k;}
    run+=ch;
  }
  endLine();
  return {html:lines.join(''),count:lines.length};
}
/* attach to a textarea: gutter, colored overlay, status bar */
function attachHl(ta,key){
  if(!HL[key]&&key!=='html')return null;
  const wrap=document.createElement('div');wrap.className='edwrap';
  const gut=document.createElement('div');gut.className='gut';gut.setAttribute('aria-hidden','true');
  const gi=document.createElement('div');gut.appendChild(gi);
  const box=document.createElement('div');box.className='edin';
  const pre=document.createElement('pre');pre.className='hl';pre.setAttribute('aria-hidden','true');
  ta.parentNode.insertBefore(wrap,ta);wrap.appendChild(gut);wrap.appendChild(box);box.appendChild(pre);box.appendChild(ta);
  ta.classList.add('ov');
  const stat=document.createElement('div');stat.className='edstat';stat.setAttribute('aria-live','polite');
  wrap.parentNode.insertBefore(stat,wrap.nextSibling);
  const E={err:null,key,probs:[]};
  const syncScroll=()=>{pre.scrollTop=ta.scrollTop;pre.scrollLeft=ta.scrollLeft;gi.style.transform='translateY('+(-ta.scrollTop)+'px)';};
  const caret=()=>{const v=ta.value,p=ta.selectionStart,ln=v.slice(0,p).split('\n').length,col=p-v.lastIndexOf('\n',p-1);return 'Ln '+ln+', Col '+col;};
  const paint=()=>{
    const t=ta.value,segs=hlSegs(t,key);E.probs=hlProblems(t,key,segs);
    const r=hlRender(t,key,E.probs,E.err?E.err.line:0,segs);
    pre.innerHTML=r.html;
    const lineOf=i=>t.slice(0,i).split('\n').length;
    const bad=new Set(E.probs.map(p=>lineOf(p.s)));
    let g='';for(let i=1;i<=r.count;i++)g+='<div class="'+((E.err&&E.err.line===i)||bad.has(i)?'ge':'')+'">'+i+'</div>';
    gi.innerHTML=g;
    let s='<span>'+caret()+'</span>';
    if(E.err)s+='<span class="bad">Error'+(E.err.line?' on line '+E.err.line:'')+': '+hesc(String(E.err.msg||'').slice(0,160))+'</span>';
    else if(E.probs.length){const p=E.probs[0];s+='<span class="bad">'+E.probs.length+' problem'+(E.probs.length>1?'s':'')+'. Line '+lineOf(p.s)+': '+hesc(p.msg)+'</span>';}
    else s+='<span class="good">No problems found</span>';
    stat.innerHTML=s;syncScroll();
  };
  ta.addEventListener('scroll',syncScroll);
  ta.addEventListener('input',()=>{E.err=null;paint();});
  ['keyup','click','focus'].forEach(ev=>ta.addEventListener(ev,()=>{const f=stat.firstChild;if(f)f.textContent=caret();}));
  E.render=paint;
  E.setErr=(line,msg)=>{E.err={line,msg};paint();};
  new ResizeObserver(syncScroll).observe(ta);
  paint();
  return E;
}
function errLineOf(text){
  let m=/<exec>[^\n]*line (\d+)|line (\d+)[^\n]*<exec>/.exec(text)||/\(line (\d+)\)/.exec(text)||/Syntax error \(line (\d+)\)/.exec(text)||/\bline (\d+)\b/i.exec(text);
  return m?+(m[1]||m[2]):0;
}
