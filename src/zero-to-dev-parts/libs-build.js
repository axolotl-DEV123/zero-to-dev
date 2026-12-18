/* Puts the optional lessons into the main tracks, in learning order. [after-this-lesson, [optional lessons]] */
const PLACE={
  py:[['py5',['pyx1','pyx2']],['py6',['pyx3','pyx4']],['py7',['pyx9']],['py8',['pyx5','pyx6','pyx7','pyx8']],['py10',['pyx10','pyx11','pyx12','pyx13']]],
  js:[['js3',['jsx1','jsx2']],['js4',['jsx3','jsx5']],['js6',['jsx6','jsx8']],['js7',['jsx4']],['js9',['jsx7','jsx9','jsx10','jsx11','jsx12']]],
  ts:[['ts2',['tsx1']],['ts3',['tsx2']],['ts4',['tsx3','tsx4']],['ts5',['tsx7']],['ts6',['tsx5','tsx6']]],
  ht:[['ht2',['htx1','htx2']],['ht4',['htx3','htx4']],['ht5',['htx5']],['ht6',['htx6','htx7','htx8']]],
  jv:[['jv3',['jvx1','jvx2']],['jv4',['jvx3']],['jv5',['jvx4','jvx5','jvx6']],['jv6',['jvx7','jvx8','jvx9']]],
  c:[['c3',['cx1','cx2']],['c4',['cx3']],['c5',['cx4']],['c6',['cx5','cx6','cx7','cx8','cx9']]],
  cs:[['cs2',['csx1','csx2']],['cs3',['csx6','csx3']],['cs4',['csx4','csx5']],['cs5',['csx7']],['cs6',['csx8']]],
  cp:[['cp2',['cpx1']],['cp3',['cpx2','cpx3']],['cp4',['cpx4']],['cp5',['cpx5','cpx6']],['cp6',['cpx7','cpx8','cpx9']]],
  as:[['as2',['asx1','asx2']],['as4',['asx3','asx4']],['as5',['asx5']],['as6',['asx6','asx7','asx8']]],
  st:[['st2',['stx1']],['st3',['stx2']],['st4',['stx3']],['st5',['stx4']]],
  al:[['al1',['alx1']],['al2',['alx2']],['al4',['alx5']],['al5',['alx3','alx4']],['al6',['alx6']]],
  jt:[['jt1',['jtx1']],['jt3',['jtx2','jtx3']],['jt4',['jtx4','jtx6']],['jt5',['jtx5']],['jt6',['jtx8']],['jt7',['jtx7']]],
  pj:[['pj2',['pjx1']],['pj3',['pjx2']],['pj4',['pjx3']],['pj6',['pjx4']]],
  rs:[['rs3',['rsx1']],['rs4',['rsx2','rsx3']],['rs5',['rsx4']],['rs6',['rsx5']],['rs7',['rsx6','rsx7']],['rs8',['rsx8']]]
};
const LIBLEVEL={b:0,i:1,a:2};
Object.keys(PLACE).forEach(tid=>{
  const track=LANGS.find(l=>l.id===tid);
  PLACE[tid].forEach(([after,ids])=>{
    const at=track.lessons.findIndex(x=>x.id===after);
    if(at<0)throw new Error('libs: no lesson '+after);
    const made=ids.map(id=>{
      const o=LIBX.find(z=>z.id===id);
      return L(o.id,o.lv,o.t+' (optional)',o.x,o.tr,o.c,o.o||'',o.q,Object.assign({file:o.file,sol:o.sol},o.nocode?{nocode:true}:{},o.run?{run:o.run}:{}));
    });
    track.lessons.splice(at+1,0,...made);
  });
  // levels must never go back, or the sidebar repeats Beginner/Intermediate/Advanced headings
  track.lessons.reduce((hi,x)=>{if(LIBLEVEL[x.lv]<hi)throw new Error('libs: level order broken at '+x.id);return LIBLEVEL[x.lv];},0);
});
