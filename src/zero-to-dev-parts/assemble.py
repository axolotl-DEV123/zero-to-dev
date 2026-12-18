s=open('./zero-to-dev-parts/orig_index.html').read()
defs=open('./zero-to-dev-parts/defs.js').read()
tracks=open('./zero-to-dev-parts/lua.js',encoding='utf-8').read()+open('./zero-to-dev-parts/tracks.js').read()
tail=open('./zero-to-dev-parts/hl.js').read()+'\n'+open('./zero-to-dev-parts/ivdata.js').read()+'\n'+open('./zero-to-dev-parts/sync.js').read()+'\n'+open('./zero-to-dev-parts/iv.js').read()+'\n'+open('./zero-to-dev-parts/chk.js').read()+'\n'+open('./zero-to-dev-parts/tail.js').read().replace('syncInit();\nroute();',open('./zero-to-dev-parts/libs-reg.js').read()+'\n'+open('./zero-to-dev-parts/study.js',encoding='utf-8').read()+'\n'+open('./zero-to-dev-parts/git.js',encoding='utf-8').read()+'\nsyncInit();\nroute();',1)
css=open('./zero-to-dev-parts/extra.css').read()
i=s.index("\n];\n\nconst ORDER")
head=s[:i]
head=head.replace("const LANGS=[\n",defs+"\nconst LANGS=[\n",1)
old=[l for l in head.split('\n') if l.startswith('const L=(')][0]
new="const L=(id,lv,t,x,tr,c,o,q,ex)=>Object.assign({id,lv,t,x,tr,c:fix(c).replace(/^\\n/,'').replace(/\\s+$/,''),o:o?fix(o).replace(/^\\n/,'').replace(/\\s+$/,''):'',q},ex||{},ex&&ex.sol?{sol:fix(ex.sol).replace(/^\\n/,'').replace(/\\s+$/,'')}:{});"
head=head.replace(old,new)
j=head.index('<script>\nconst r=String.raw')
head=head[:j]+css+head[j:]
a=s.index('<meta name="claude:search"');b=s.index('<link rel="preconnect"')
meta='<meta name="claude:search" content="An interactive coding course that takes a learner from absolute beginner toward a first developer job, with a 20 percent learning and 80 percent building split. Fifteen tracks: programming basics, job toolkit (terminal, Git, SQL, APIs, testing), Python, JavaScript, TypeScript, HTML and CSS, Rust, Java, C#, C, C++, assembly, Lua for Minecraft, algorithms and a build lab with auto-tested projects. Includes a daily session timer, streak tracking and a 12-month job path. Also known as a programming tutorial or code academy.">\n'
head=head[:a]+meta+head[b:]
open('./zero-to-dev.html','w').write(head+",\n"+tracks+"\n];\n\n"+open('./zero-to-dev-parts/libs.js').read()+'\n'+open('./zero-to-dev-parts/libs2.js').read()+'\n'+open('./zero-to-dev-parts/libs3.js').read()+'\n'+open('./zero-to-dev-parts/libs4.js').read()+'\n'+open('./zero-to-dev-parts/libs5.js').read()+'\n'+open('./zero-to-dev-parts/libs6.js').read()+'\n'+open('./zero-to-dev-parts/libs-build.js').read()+"\n"+tail+"\n</script>\n</body>\n</html>\n")
