/* registers the checks of libs.js; runs after chk.js and tail.js have defined CHK, HT, HINT, BUILD */
LIBX.forEach(o=>{
  CHK[o.id]=o.proof?{proof:1,min:20,hint:o.proof,r:o.ck}:Object.assign({r:o.ck},o.test?{t:true}:{},o.post?{post:o.post}:{},o.dom?{html:1,dom:o.dom,min:o.min||3}:o.min?{min:o.min}:{});
  if(o.test)HT[o.id]={[o.run||{pyx:'py',jsx:'js',tsx:'ts',jvx:'jv',alx:'py',stx:'js'}[o.id.slice(0,3)]]:o.test};
  HINT[o.id]=o.hint;BUILD[o.id]=o.build;
});
