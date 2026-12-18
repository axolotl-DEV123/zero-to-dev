/* ---------------- Git and GitHub guide (page #git) ---------------- */
const GITSTEPS=[
  ['g1','Install Git and run git --version'],
  ['g2','Set your name and email with git config'],
  ['g3','Create a GitHub account and turn on two-factor authentication'],
  ['g4','Make a folder, run git init, and make your first commit'],
  ['g5','Create an empty repository on GitHub and push to it'],
  ['g6','Change a file and push the change (the daily loop)'],
  ['g7','Create a branch, push it and open a pull request'],
  ['g8','Cause and fix a merge conflict on purpose'],
  ['g9','Add a .gitignore and check that a secret file is not tracked'],
  ['g10','Clone this project and run it']
];
const gitCmd=c=>'<pre class="gcmd">'+esc(c)+'</pre><button class="btn2 sm" type="button" data-gcopy>Copy</button>';
const GITSEC=[
['1. What Git and GitHub are',r`
<p><strong>Git</strong> is a program on your computer. It saves snapshots of your project, called <em>commits</em>, so you can go back, compare, and work on several ideas at once. It works without internet.</p>
<p><strong>GitHub</strong> is a website that stores a copy of your Git project online. It lets you back it up, share it, and work with other people through <em>pull requests</em>. GitHub is not Git: other sites such as GitLab do the same job.</p>
<ul><li><strong>Repository (repo)</strong>: a project folder that Git tracks.</li><li><strong>Commit</strong>: one saved snapshot with a message.</li><li><strong>Branch</strong>: a separate line of work. The main one is called <code>main</code>.</li><li><strong>Remote</strong>: a copy of the repo somewhere else, usually GitHub. The default name is <code>origin</code>.</li><li><strong>Clone</strong>: download a repo. <strong>Push</strong>: upload your commits. <strong>Pull</strong>: download new commits.</li></ul>`],
['2. Set up once',r`
<p>Install Git for Windows, then open a new terminal (PowerShell) and check it:</p>`+gitCmd('winget install --id Git.Git -e\ngit --version')+r`
<p>Tell Git who you are. This name and email are written into every commit.</p>`+gitCmd('git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"\ngit config --global init.defaultBranch main')+r`
<p>Create a free account at github.com and turn on two-factor authentication (GitHub requires it). To push, Git must prove it is you. The easiest way on Windows: at your first <code>git push</code> a browser window opens, you sign in to GitHub there, and Git Credential Manager remembers it. <strong>Never type your GitHub password into the terminal and never paste a token into a file.</strong></p>
<p>The email on GitHub can be private. In GitHub, Settings, Emails, you can use the <code>...@users.noreply.github.com</code> address and tick "Keep my email addresses private". Use that address in <code>git config</code> if you do not want your real email in public commits.</p>`],
['3. Your first repository',r`
<p>Everything starts in a folder. These commands make one, track it and save the first snapshot:</p>`+gitCmd('mkdir my-project\ncd my-project\ngit init\necho "# My project" > README.md\ngit status\ngit add README.md\ngit commit -m "Add README"\ngit log --oneline')+r`
<p>What happened: <code>git init</code> turned the folder into a repo. <code>git add</code> put the file on the <em>staging area</em>, a list of what goes into the next snapshot. <code>git commit</code> saved it. <code>git status</code> always tells you where you are and what to do next, so use it all the time.</p>
<p>Write commit messages in the present tense and say what the change does: "Fix login redirect", not "stuff".</p>`],
['4. The daily loop',r`
<p>Most days you repeat four steps:</p>`+gitCmd('git pull                # get new work first\n# ...edit files...\ngit status              # what changed?\ngit diff                # see the exact lines\ngit add .               # stage everything (or name files)\ngit commit -m "Explain the change"\ngit push                # upload')+r`
<p>Commit small and often. A commit should do one thing. If you cannot describe it in one short line, it is too big.</p>
<table class="gtab"><tr><th>Command</th><th>What it does</th></tr>
<tr><td><code>git status</code></td><td>Shows changed, staged and untracked files</td></tr>
<tr><td><code>git diff</code></td><td>Shows changes not yet staged (<code>--staged</code> for staged)</td></tr>
<tr><td><code>git log --oneline --graph</code></td><td>Shows history, one line per commit</td></tr>
<tr><td><code>git add -p</code></td><td>Stage changes piece by piece</td></tr>
<tr><td><code>git show &lt;commit&gt;</code></td><td>Shows what one commit changed</td></tr></table>`],
['5. GitHub: create a repo and push',r`
<p><strong>In the browser:</strong> open github.com/new, type a name, pick Public (everyone can see it) or Private (only you and people you invite), and press Create repository. Leave "Add a README" off if you already have a local project.</p>
<p><strong>Connect your local project</strong> (GitHub shows these lines on the empty repo page, with your own address):</p>`+gitCmd('git remote add origin https://github.com/YOUR-NAME/my-project.git\ngit branch -M main\ngit push -u origin main')+r`
<p><code>-u</code> remembers the link, so later <code>git push</code> and <code>git pull</code> need no extra words. To download someone else's repo instead:</p>`+gitCmd('git clone https://github.com/OWNER/REPO.git\ncd REPO')+r`
<p>A good repo has a <strong>README.md</strong> that says what the project is, how to install it and how to run it. Employers read it first. GitHub shows it on the front page.</p>
<p><strong>Releases</strong> (the "Releases" box on the right): attach a finished download, such as an installer, to a version tag like <code>v1.0.0</code>. People who only want the app download it there and never touch Git.</p>`],
['6. Branches and pull requests',r`
<p>A branch lets you try something without touching <code>main</code>. A <strong>pull request (PR)</strong> asks to merge your branch into <code>main</code>, with a place to review and discuss.</p>`+gitCmd('git switch main\ngit pull\ngit switch -c fix-typo      # make and enter a new branch\n# ...edit, then...\ngit add .\ngit commit -m "Fix typo in README"\ngit push -u origin fix-typo')+r`
<p>After the push, GitHub shows a "Compare &amp; pull request" button. Describe what you changed and why, press Create pull request, wait for review or checks, then press Merge. Back on your computer:</p>`+gitCmd('git switch main\ngit pull\ngit branch -d fix-typo')+r`
<p><strong>Contributing to a project you do not own:</strong> press <em>Fork</em> on GitHub (your own copy), clone your fork, make a branch, push it to your fork, then open the pull request from there.</p>`],
['7. Undo and fix mistakes',r`
<p>Git rarely loses committed work. Pick the smallest tool that fits:</p>
<table class="gtab"><tr><th>Situation</th><th>Command</th></tr>
<tr><td>Throw away edits to one file (cannot be undone)</td><td><code>git restore file.txt</code></td></tr>
<tr><td>Unstage a file but keep the edits</td><td><code>git restore --staged file.txt</code></td></tr>
<tr><td>Fix the last commit message or add a forgotten file (not pushed yet)</td><td><code>git commit --amend</code></td></tr>
<tr><td>Undo a commit that is already pushed</td><td><code>git revert &lt;commit&gt;</code> (makes a new commit that cancels it)</td></tr>
<tr><td>Find a "lost" commit</td><td><code>git reflog</code>, then <code>git switch -c rescue &lt;commit&gt;</code></td></tr></table>
<p><strong>Careful:</strong> <code>git reset --hard</code> and <code>git push --force</code> destroy work, yours or other people's. Do not use them until you understand exactly what they remove.</p>`],
['8. Merge conflicts',r`
<p>A conflict happens when two branches changed the same lines. Git cannot choose, so it stops and marks the file:</p>`+gitCmd('<<<<<<< HEAD\nyour version\n=======\ntheir version\n>>>>>>> other-branch')+r`
<p>Fix it in four steps: 1) open the file and decide what the final text should be; 2) delete the three marker lines; 3) <code>git add file.txt</code>; 4) <code>git commit</code> (or <code>git merge --continue</code>). To back out completely: <code>git merge --abort</code>. Conflicts are normal, not a sign that you did something wrong.</p>`],
['9. What never goes into Git',r`
<p>Anything in a public repo is public forever, even after you delete it, because history keeps it. <strong>Never commit passwords, API keys, tokens or <code>.env</code> files.</strong> If a secret was pushed by mistake: revoke or regenerate the key at once, then clean up. Deleting the file in a new commit does not help.</p>
<p>A file named <code>.gitignore</code> lists what Git must skip:</p>`+gitCmd('node_modules/\n.env\n*.log\nbuild/\ndist/')+r`
<p>Add it <em>before</em> the first commit. Check what is tracked with <code>git ls-files</code>. A file that was committed once stays tracked: remove it with <code>git rm --cached file</code>. Also skip big generated files: installers belong in Releases, not in the repo.</p>`],
['10. Using this project from GitHub',r`
<p>This course app is an open project on GitHub. To run it from source you need Node.js and Python:</p>`+gitCmd('git clone https://github.com/axolotl-DEV123/zero-to-dev.git\ncd zero-to-dev/app\nnpm install\nnpm start')+r`
<p>To change something: edit the lessons in <code>src/zero-to-dev-parts/</code>, run <code>python -X utf8 zero-to-dev-parts/assemble.py</code> in <code>src</code>, then <code>npm start</code> in <code>app</code>. Make a branch, commit, push and open a pull request as in step 6.</p>
<p><strong>Build the installer yourself:</strong> <code>npm run setup</code> creates <code>app/installer/Zero-to-Dev-Setup-&lt;version&gt;.exe</code>. To publish it: bump <code>version</code> in <code>app/package.json</code>, commit and push, open the repo's Releases page, press "Draft a new release", create a tag such as <code>v1.2.0</code>, attach the .exe and press Publish.</p>
<p>Your Gemini key is stored encrypted by the app on your computer. It is never inside the project folder, so it cannot end up in a commit.</p>`],
['11. When something goes wrong',r`
<table class="gtab"><tr><th>Message</th><th>Meaning and fix</th></tr>
<tr><td><code>fatal: not a git repository</code></td><td>You are in the wrong folder. <code>cd</code> into the project, or run <code>git init</code>.</td></tr>
<tr><td><code>rejected ... non-fast-forward</code></td><td>The remote has commits you do not have. Run <code>git pull</code>, fix any conflict, push again.</td></tr>
<tr><td><code>Author identity unknown</code></td><td>Set <code>user.name</code> and <code>user.email</code> (section 2).</td></tr>
<tr><td><code>Permission denied</code> or <code>403</code></td><td>You are signed in as the wrong GitHub account, or you do not own the repo. Fork it, or sign in again.</td></tr>
<tr><td><code>LF will be replaced by CRLF</code></td><td>Only a Windows line-ending warning. Safe to ignore.</td></tr>
<tr><td><code>detached HEAD</code></td><td>You checked out an old commit. <code>git switch main</code> to return, or <code>git switch -c name</code> to keep your work.</td></tr>
<tr><td><code>remote origin already exists</code></td><td>Use <code>git remote set-url origin URL</code> to change the address.</td></tr></table>`]
];
function renderGit(){
  renderNav('git');document.title='Git & GitHub guide | Zero to Dev';
  const st=ld('z2d-git',{});let ok=0;GITSTEPS.forEach(s=>{if(st[s[0]])ok++;});
  let h='<div class="lesson" style="max-width:900px"><h1 style="font-size:clamp(28px,4vw,40px);margin-bottom:10px">Git &amp; GitHub guide</h1>';
  h+='<div class="note"><strong>How to use this page.</strong> Read a section, then type the commands in a terminal yourself. Copying and pasting teaches little. Every employer expects Git, and your GitHub profile is your portfolio. The checklist at the end gives you a path from zero to your first pull request.</div>';
  GITSEC.forEach(s=>{h+='<section class="blk"><div class="bh"><span class="pc">'+esc(s[0])+'</span></div><div class="prose">'+s[1]+'</div></section>';});
  h+='<section class="blk"><div class="bh"><span class="pc b">Practice checklist</span><span>'+ok+' of '+GITSTEPS.length+' done</span></div><div class="ph">';
  GITSTEPS.forEach(s=>{h+='<label><input type="checkbox" data-gstep="'+s[0]+'"'+(st[s[0]]?' checked':'')+'><span>'+esc(s[1])+'</span></label>';});
  h+='</div></section></div>';
  $('#main').innerHTML=h;
  document.querySelectorAll('[data-gstep]').forEach(c=>c.onchange=()=>{const s=ld('z2d-git',{});if(c.checked)s[c.dataset.gstep]=1;else delete s[c.dataset.gstep];sv('z2d-git',s);renderGit();});
  window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-gcopy]');if(!b)return;
  const pre=b.previousElementSibling;if(pre)copyTxt(pre.textContent,b);
});
