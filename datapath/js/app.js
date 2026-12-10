/* =========================================================
   DataPath app shell: progress, navigation, routing, pages
   ========================================================= */
const MODULES = window.MODULES || [];
const KEY = 'datapath-v2';
let P = {quiz:{}, topics:{}, ex:{}, name:'', last:''};
try{
  const s = JSON.parse(localStorage.getItem(KEY)||'null');
  if(s) P = Object.assign(P, s);
  else { const o = JSON.parse(localStorage.getItem('datapath-progress-v1')||'null'); if(o){ (o.done||[]).forEach(i=>P.quiz[i+1]=true); P.name=o.name||''; } }
}catch(e){}
const save = ()=>{ try{ localStorage.setItem(KEY, JSON.stringify(P)); }catch(e){} };
const today = ()=>{ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
const DAYS = []; MODULES.forEach(m=>m.ex.forEach((e,i)=>DAYS.push({m, i, e, k:m.id+'.'+i, n:DAYS.length+1})));
const dayOf = (m,i)=>DAYS.find(d=>d.m.id===m&&d.i===i).n;
const TOTAL_TOPICS = MODULES.reduce((a,m)=>a+m.topics.length,0);
function stats(){
  const t = Object.keys(P.topics).filter(k=>P.topics[k]).length, e = Object.keys(P.ex).filter(k=>P.ex[k]).length, q = MODULES.filter(m=>P.quiz[m.id]).length;
  return {t, e, q, pct: Math.round(((t/TOTAL_TOPICS)*0.4 + (e/DAYS.length)*0.35 + (q/MODULES.length)*0.25)*100)};
}
function modStats(m){ const t=m.topics.filter((_,i)=>P.topics[m.id+'.'+i]).length, e=m.ex.filter((_,i)=>P.ex[m.id+'.'+i]).length; return {t, e, q:!!P.quiz[m.id], pct:Math.round(((t/m.topics.length)*.4+(e/m.ex.length)*.35+(P.quiz[m.id]?.25:0))*100)}; }
function streak(){
  const ds = new Set(Object.values(P.ex).filter(Boolean)); let n=0; const d=new Date();
  if(!ds.has(today())) d.setDate(d.getDate()-1);
  for(;;){ const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); if(ds.has(k)){ n++; d.setDate(d.getDate()-1); } else break; }
  return n;
}
const nextDay = ()=>DAYS.find(d=>!P.ex[d.k]);
const nextModule = ()=>MODULES.find(m=>!P.quiz[m.id]);

/* ---------------- navigation ---------------- */
const app = $('#app'), side = $('#sidebar'), scrim = $('#scrim');
function buildNav(){
  const L = (r,href,num,txt)=>`<a class="side-link" href="${href}" data-r="${r}"><span class="side-num">${num}</span><span>${txt}</span></a>`;
  side.innerHTML = L('home','#/','⌂','Course home') + L('start','#/start','?','Start here: how to use') + L('plan','#/plan','✓','Daily plan')
    + `<div class="side-title">Modules</div>` + MODULES.map(m=>L('m'+m.id,'#/m/'+m.id,m.id,m.title)).join('')
    + `<div class="side-title">Hands-on labs</div>` + L('sql','#/sql','⌘','SQL Lab (runs in browser)') + L('python','#/python','λ','Python Lab (runs in browser)') + L('interview','#/interview','?','Interview trainer')
    + `<div class="side-title">Practice & grow</div>` + L('data','#/data','▦','Practice datasets') + L('projects','#/projects','◆','Projects') + L('free','#/free','★','Free certificates') + L('glossary','#/glossary','A','Glossary')
    + `<div class="side-title">Finish</div>` + L('ready','#/ready','✓','Job-readiness check') + L('cert','#/certificate','✦','Your certificate')
    + `<div class="side-foot">Progress is saved in this browser only.<br><button id="resetBtn">Reset my progress</button><div id="resetAsk" hidden>Erase all progress? <button id="resetYes">Yes, reset</button> · <button id="resetNo">Cancel</button></div></div>`;
  $('#resetBtn').onclick = ()=>{ $('#resetAsk').hidden=false; };
  $('#resetNo').onclick = ()=>{ $('#resetAsk').hidden=true; };
  $('#resetYes').onclick = ()=>{ P={quiz:{},topics:{},ex:{},name:'',last:''}; save(); $('#resetAsk').hidden=true; updateNav(); route(); };
}
function updateNav(){
  const s = stats(), h = location.hash||'#/';
  $('#topBar').style.width = s.pct+'%'; $('#topPct').textContent = s.pct+'%';
  $$('.side-link',side).forEach(a=>a.classList.remove('active'));
  MODULES.forEach(m=>{ const a=$(`[data-r="m${m.id}"]`,side); a.classList.toggle('done',!!P.quiz[m.id]); a.querySelector('.side-num').textContent=P.quiz[m.id]?'✓':m.id; });
  const r = h==='#/'||h==='#'?'home':h.startsWith('#/m/')?'m'+h.split('/')[2]:h.startsWith('#/certificate')?'cert':h.slice(2).split('/')[0];
  const a = $(`[data-r="${r}"]`,side); if(a) a.classList.add('active');
}
const closeMenu = ()=>{ side.classList.remove('open'); scrim.classList.remove('show'); };
$('#menuBtn').onclick = ()=>{ side.classList.toggle('open'); scrim.classList.toggle('show'); };
scrim.onclick = closeMenu;

function observeReveal(){
  const els=$$('.reveal',app);
  if(!('IntersectionObserver' in window)){ els.forEach(e=>e.classList.add('in')); return; }
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }),{threshold:.1});
  els.forEach(e=>io.observe(e));
}
function lazyPlayers(){
  const els=$$('[data-anim]',app);
  const mount=e=>{ const [m,t]=e.dataset.anim.split('.').map(Number); const mod=MODULES.find(x=>x.id===m); mountPlayer(e, mod.topics[t].anim); };
  if(!('IntersectionObserver' in window)){ els.forEach(mount); return; }
  const io=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ io.unobserve(en.target); mount(en.target); } }),{rootMargin:'400px 0px'});
  els.forEach(e=>io.observe(e));
}
async function copyText(btn, text){
  const old=btn.textContent;
  try{ await navigator.clipboard.writeText(text); btn.textContent='Copied!'; }
  catch(e){ btn.textContent='Copy blocked: select the text instead'; }
  later(()=>btn.textContent=old,1800);
}
function toast(msg){ const t=document.createElement('div'); t.className='toast'; t.innerHTML=msg; document.body.appendChild(t); setTimeout(()=>t.remove(),2600); }
const ring = (pct,size=44)=>`<svg class="ring" width="${size}" height="${size}" viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.5" class="rg-b"/><circle cx="18" cy="18" r="15.5" class="rg-f" style="stroke-dasharray:${(pct*0.974).toFixed(1)} 100"/><text x="18" y="21.5" text-anchor="middle">${pct}%</text></svg>`;

/* ---------------- HOME ---------------- */
function renderHome(){
  const s=stats(), nd=nextDay(), nm=nextModule(), st=streak();
  const eq=Array.from({length:14},(_,i)=>`<i style="height:${30+((i*37)%60)}%;animation-duration:${1.6+(i%5)*.35}s;animation-delay:-${(i*.27).toFixed(2)}s"></i>`).join('');
  const started = s.t+s.e+s.q>0;
  const cta = !nm ? `<a class="btn big" href="#/certificate">Get your certificate →</a>` : started && P.last ? `<a class="btn big" href="${P.last}">Continue where you left off →</a>` : `<a class="btn big" href="#/start">Start here →</a>`;
  app.innerHTML=`<div class="wrap wide">
  <section class="hero"><div class="hero-txt"><span class="pill">100% free · Self-paced · No sign-up · Beginner friendly</span>
    <h1>Become a data analyst by <span class="grad">watching it happen</span>.</h1>
    <p>${MODULES.length} modules, ${TOTAL_TOPICS} animated topics, ${DAYS.length} days of guided exercises, real projects and a list of free certificates to earn along the way. No experience needed.</p>
    <div class="hero-cta">${cta}<a class="btn big ghost" href="#/m/1">Jump to Module 1</a></div></div>
    <div class="hero-viz" aria-hidden="true"><div class="hero-kpi">Your progress<b>${s.pct}% complete</b></div><div class="eq">${eq}</div>
    <svg class="hero-line" viewBox="0 0 300 200" preserveAspectRatio="none"><path d="M0,170 C40,160 60,120 100,125 S160,90 190,80 S250,40 300,20"/></svg></div></section>
  <div class="today card">
    <div class="td-l"><small>${nd?'Today’s exercise':'All exercises done'}</small>${nd?`<b>Day ${nd.n}: ${nd.e.t}</b><span>${nd.m.title} · ${nd.e.time} · ${nd.e.tool}</span>`:'<b>Amazing work. Now polish your portfolio projects.</b>'}</div>
    <div class="td-s"><b>${st}</b><span>day streak</span></div>
    ${nd?`<a class="btn" href="#/m/${nd.m.id}" data-goto="ex-${nd.i}">Open Day ${nd.n} →</a>`:`<a class="btn" href="#/projects">See projects →</a>`}
  </div>
  <div class="stats-row"><div><b>${s.t}/${TOTAL_TOPICS}</b><span>topics understood</span></div><div><b>${s.e}/${DAYS.length}</b><span>daily exercises done</span></div><div><b>${s.q}/${MODULES.length}</b><span>module quizzes passed</span></div><div><b>₹0</b><span>total cost, forever</span></div></div>
  <div class="sec-h"><h2>How this course works</h2><a href="#/start">Full guide →</a></div>
  <div class="how">${[['Watch','Every topic has a step-by-step animation with narration. Press play, or step through at your own pace.'],['Read','A short theory section explains the why, with examples and key points to remember.'],['Practise daily','One exercise a day (30–60 min) with hints and solutions, using free tools and our practice data.'],['Prove it','Pass each module quiz, build the projects, earn free outside certificates, then claim your certificate here.']].map((x,i)=>`<div class="card"><i>${i+1}</i><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>
  <div class="sec-h" id="mods"><h2>Course modules</h2><span class="muted">${s.q} of ${MODULES.length} complete</span></div>
  <div class="mod-grid">${MODULES.map((m,i)=>{const ms=modStats(m);return`<a class="mod card${ms.q?' done':''}" href="#/m/${m.id}" style="animation-delay:${i*.04}s"><div class="mod-top"><span class="mod-n">${ms.q?'✓':m.id}</span>${ring(ms.pct,40)}</div><h3>${m.title}</h3><p>${m.tag}</p><div class="mod-meta">${m.topics.length} topics · ${m.ex.length} days · 1 project</div></a>`;}).join('')}</div>
  <div class="sec-h"><h2>Practise for real</h2><a href="#/ready">Am I job-ready? →</a></div>
  <div class="labs-row">${[['#/sql','SQL Lab','25 business challenges on a realistic 5-table store database, run and checked in your browser.',(Object.keys(P.sql||{}).length)+'/25 solved'],['#/python','Python Lab','10 pandas challenges with real Python in the page, with no installs.',(Object.keys(P.py||{}).length)+'/10 solved'],['#/interview','Interview trainer','39 real interview questions, a timer and model answers.','Practise daily'],['#/ready','Job-readiness check','A 19-point checklist plus free communities for feedback.','Self-check']].map(x=>`<a class="card lab-card" href="${x[0]}"><b>${x[1]}</b><p>${x[2]}</p><span class="tag ok">${x[3]}</span></a>`).join('')}</div>
  <div class="grow card">
    <div><h2>Grow beyond this course, for free</h2><p>We’ve collected genuinely free certificates and practice sites (Kaggle Learn, freeCodeCamp, HackerRank, CS50 and more) so you can add verified credentials to your résumé without spending anything.</p></div>
    <a class="btn" href="#/free">See free certificates →</a></div>
  <div class="foot">DataPath is free and open source (MIT). Fork it on GitHub, translate it, or add your own modules.</div></div>`;
  bindGoto();
}
let GOTO=null;
function bindGoto(){ $$('[data-goto]',app).forEach(a=>a.addEventListener('click',()=>{ GOTO=a.dataset.goto; if(location.hash===a.getAttribute('href')){ const el=$('#'+GOTO); GOTO=null; if(el) el.scrollIntoView({behavior:'smooth'}); } })); }

/* ---------------- START HERE ---------------- */
function renderStart(){
  app.innerHTML=`<div class="wrap prose-page"><div class="crumb">Start here</div><h1>How to use this course</h1>
  <p class="lead">Never analysed data before? Perfect. This page explains how the course works, what free tools to set up, and a study plan that fits around school, college or a job.</p>
  <section class="card pad reveal"><h2>Who this is for</h2><ul class="ticks"><li>Complete beginners who want a job as a data analyst, business analyst or MIS/reporting analyst</li><li>Students, career-switchers and working professionals who want to use data better</li><li>Anyone who can use a web browser. No maths beyond school level, no coding experience needed</li></ul></section>
  <section class="card pad reveal"><h2>How every module is built</h2>
  <div class="flowline">${[['Topics','Each topic starts with a plain-English summary, then an animation, then the theory.'],['Interactive lab','A playground where you change the data and watch what happens.'],['Daily exercises','One focused task per day with a hint and a full solution.'],['Project','A mini-project that becomes part of your portfolio.'],['Free resources','Hand-picked free courses and certificates to go deeper.'],['Quiz','5 questions. Score 4/5 to complete the module. Retry as often as you like.']].map((x,i)=>`<div><span>${i+1}</span><b>${x[0]}</b><p>${x[1]}</p></div>`).join('')}</div></section>
  <section class="card pad reveal"><h2>Using the animations</h2><ul class="ticks"><li>Animations start by themselves when you scroll to them. Press <b>Pause</b> any time.</li><li>Use the <b>‹ ›</b> buttons (or your keyboard’s arrow keys) to go one step at a time. Read the caption under the animation: it tells you what’s happening.</li><li>Tap the dots to jump to any step. When you understand a topic, press <b>Mark as understood</b>.</li></ul></section>
  <section class="card pad reveal"><h2>Free tools you’ll use</h2><div class="tool-grid">
    <div class="tool"><b><a href="https://sheets.google.com" target="_blank" rel="noopener">Google Sheets</a></b><span>Spreadsheets in your browser, free with a Google account. Excel works too if you have it.</span></div>
    <div class="tool"><b><a href="https://sqliteonline.com" target="_blank" rel="noopener">SQLite Online</a></b><span>Run SQL in your browser with no installation. Paste our “Copy as SQL” script and go.</span></div>
    <div class="tool"><b><a href="https://colab.research.google.com" target="_blank" rel="noopener">Google Colab</a></b><span>Free Python notebooks in the browser with pandas already installed.</span></div>
    <div class="tool"><b><a href="https://lookerstudio.google.com" target="_blank" rel="noopener">Looker Studio</a></b><span>Free dashboards that connect to Google Sheets. Power BI Desktop (Windows) and Tableau Public are free alternatives.</span></div>
    <div class="tool"><b><a href="https://github.com" target="_blank" rel="noopener">GitHub</a></b><span>Free home for your portfolio projects, and for this course itself.</span></div>
    <div class="tool"><b><a href="#/data">Practice datasets</a></b><span>Small datasets for the modules, plus the 5-table ShopSmart store database, with one-click copy for Sheets, SQL and Python.</span></div>
    <div class="tool"><b><a href="#/sql">SQL Lab</a> & <a href="#/python">Python Lab</a></b><span>Run real SQL and pandas inside this site, with instant answer checking. Nothing to install.</span></div></div>
    <p class="muted">Everything here is free. You never need to pay for a tool, a course or a certificate to finish DataPath.</p></section>
  <section class="card pad reveal"><h2>Pick a study plan</h2><div class="plans">
    <div><b>Steady: about 12 weeks</b><p>45–60 minutes a day, 5 days a week. One topic or exercise per sitting. Best if you’re working or studying.</p></div>
    <div><b>Focused: about 8 weeks</b><p>1.5–2 hours a day. Topics in the morning, the daily exercise in the evening.</p></div>
    <div><b>Sprint: about 5 weeks</b><p>3–4 hours a day. Do two exercise days at once and start projects early.</p></div></div>
    <p>Whatever plan you choose, follow the <a href="#/plan">Daily plan</a>. It lists all ${DAYS.length} exercise days in order and tracks your streak.</p></section>
  <section class="card pad reveal"><h2>Tips that make learning stick</h2><ul class="ticks"><li><b>Type, don’t copy.</b> Typing formulas and queries yourself builds memory far faster than reading them.</li><li><b>Try before you peek.</b> Spend at least 10 minutes on an exercise before opening the hint, and use the solution only to check.</li><li><b>Explain it back.</b> After each topic, explain it in two sentences to a friend (or out loud). If you can’t, replay the animation.</li><li><b>Keep a learning log.</b> Write one line a day about what you learned. It becomes great interview material.</li><li><b>Ship projects.</b> Employers hire from portfolios. Start Project 1 as soon as you finish Module 2.</li></ul></section>
  <section class="card pad reveal"><h2>Your progress</h2><p>Progress (topics understood, exercises done, quizzes passed) is saved <b>in this browser on this device</b>. Clearing your browser data erases it, and it doesn’t sync between phone and laptop. Use the same browser each time.</p>
  <a class="btn big" href="#/m/1">Start Module 1 →</a></section></div>`;
  observeReveal();
}

/* ---------------- MODULE PAGE ---------------- */
function renderModule(m){
  const ms=modStats(m), prev=MODULES.find(x=>x.id===m.id-1), next=MODULES.find(x=>x.id===m.id+1);
  const exHtml = m.ex.map((e,i)=>exCard(m,e,i)).join('');
  app.innerHTML=`<div class="wrap lesson">
  <div class="crumb">Module ${m.id} of ${MODULES.length}${ms.q?' · <span class="ok-t">✓ Completed</span>':''}</div>
  <h1>${m.title}</h1><p class="lead">${m.intro}</p>
  <div class="m-meta"><span>${m.topics.length} topics</span><span>${m.ex.length} daily exercises</span><span>1 project</span><span>~${m.weeks}</span>${ring(ms.pct,40)}</div>
  <div class="card pad outcomes"><h3>By the end of this module you can:</h3><ul class="ticks">${m.outcomes.map(o=>`<li>${o}</li>`).join('')}</ul></div>
  <nav class="mnav" aria-label="Module sections"><div class="scroll-x"><div class="mnav-in">
    ${m.topics.map((t,i)=>`<button data-go="t-${i}" class="${P.topics[m.id+'.'+i]?'ok':''}">${m.id}.${i+1} ${t.t}</button>`).join('')}
    <button data-go="lab">Lab</button><button data-go="ex">Daily exercises</button><button data-go="proj">Project</button><button data-go="res">Free resources</button><button data-go="quiz">Quiz</button></div></div></nav>
  ${m.topics.map((t,i)=>topicHtml(m,t,i)).join('')}
  <section class="sec" id="lab"><div class="sec-k">Interactive lab</div><h2>${m.labTitle}</h2><p class="muted">Play with it: change things and watch what happens.</p>
    <div class="demo card"><div class="demo-hd"><span class="live"></span>Interactive · ${m.labTitle}</div><div class="demo-body" id="demo"></div></div></section>
  <section class="sec" id="ex"><div class="sec-k">Daily exercises</div><h2>Practise one day at a time</h2>
    <p class="muted">Each day takes 30–60 minutes. Try it yourself first, open the hint if you’re stuck, and use the solution to check. Practice data lives on the <a href="#/data">Practice datasets</a> page.</p>${exHtml}</section>
  <section class="sec" id="proj"><div class="sec-k">Module project</div>${projHtml(m.project)}</section>
  <section class="sec" id="res"><div class="sec-k">Free resources</div><h2>Go deeper, for free</h2><div class="res-list">${m.res.map(resItem).join('')}</div></section>
  <section class="sec" id="quiz"><div class="sec-k">Module quiz</div><div class="quiz card" id="quizBox"></div></section>
  <nav class="pager">${prev?`<a class="card" href="#/m/${prev.id}"><small>← Previous</small>${prev.title}</a>`:'<a class="card" href="#/start"><small>← Back</small>Start here</a>'}${next?`<a class="card nx" href="#/m/${next.id}"><small>Next →</small>${next.title}</a>`:`<a class="card nx" href="#/certificate"><small>Finish →</small>Your certificate</a>`}</nav></div>`;
  m.lab($('#demo'));
  lazyPlayers(); renderQuiz(m); observeReveal();
  $$('.mnav [data-go]').forEach(b=>b.onclick=()=>$('#'+b.dataset.go).scrollIntoView({behavior:'smooth'}));
  $$('[data-tk]',app).forEach(b=>b.onclick=()=>{ const k=b.dataset.tk; P.topics[k]=!P.topics[k]; save(); b.classList.toggle('on',!!P.topics[k]); b.innerHTML=P.topics[k]?'✓ Understood':'Mark as understood'; const i=k.split('.')[1]; $(`.mnav [data-go="t-${i}"]`).classList.toggle('ok',!!P.topics[k]); updateNav(); if(P.topics[k]) toast('Nice! Topic marked as understood.'); });
  $$('.ex input[type=checkbox]',app).forEach(cb=>cb.onchange=()=>{ const k=cb.dataset.k; P.ex[k]=cb.checked?today():false; save(); cb.closest('.ex').classList.toggle('done',cb.checked); updateNav(); if(cb.checked) toast(`Day complete! Streak: <b>${streak()}</b> day${streak()===1?'':'s'}`); });
  $$('[data-copy]',app).forEach(b=>b.onclick=()=>copyText(b, b.closest('.code-wrap').querySelector('pre').textContent));
  const g=GOTO; if(g){ GOTO=null; later(()=>{ const el=$('#'+g); if(el) el.scrollIntoView({behavior:'smooth'}); },350); }
}
function topicHtml(m,t,i){
  const k=m.id+'.'+i, on=!!P.topics[k];
  return `<section class="topic" id="t-${i}">
    <div class="tp-h"><span class="tp-n">Topic ${m.id}.${i+1}</span><h2>${t.t}</h2></div>
    <p class="tp-plain"><b>In plain English:</b> ${t.plain}</p>
    <div class="anim-card card"><div class="demo-hd"><span class="live"></span>Animation · ${t.at||t.t}</div><div class="anim-body" data-anim="${m.id}.${i}"><div class="anim-ph">Loading animation…</div></div></div>
    <div class="theory reveal"><div class="th-k">Theory</div>${t.theory}</div>
    ${t.remember?`<div class="remember reveal"><b>Remember</b><ul>${t.remember.map(r=>`<li>${r}</li>`).join('')}</ul></div>`:''}
    <div class="tp-f"><button class="btn sm ${on?'on':'ghost'}" data-tk="${k}">${on?'✓ Understood':'Mark as understood'}</button></div></section>`;
}
function exCard(m,e,i){
  const k=m.id+'.'+i, done=!!P.ex[k];
  return `<div class="ex card${done?' done':''}" id="ex-${i}"><div class="ex-h"><span class="ex-day">Day ${dayOf(m.id,i)}</span><div class="ex-tt"><b>${e.t}</b><span>${e.time} · ${e.tool}${e.data?` · data: <a href="#/data">${DATASETS[e.data].title}</a>`:''}</span></div>
    <label class="ex-done"><input type="checkbox" data-k="${k}" ${done?'checked':''}> Done</label></div>
    ${e.why?`<p class="ex-why">${e.why}</p>`:''}
    <ol class="ex-tasks">${e.tasks.map(x=>`<li>${x}</li>`).join('')}</ol>
    ${e.hint?`<details><summary>Need a hint?</summary><div class="det">${e.hint}</div></details>`:''}
    <details><summary>Show solution</summary><div class="det">${e.sol}</div></details></div>`;
}
function codeBlock(code, lang){ return `<div class="code-wrap"><button class="copy-b" data-copy>Copy</button><pre class="code">${hlCode(code,lang)}</pre></div>`; }
function projHtml(p){
  return `<div class="proj card"><div class="proj-h"><span class="tag">Portfolio project</span><span class="tag">${p.level||'Beginner'}</span><span class="tag">${p.time}</span></div><h2>${p.title}</h2><p>${p.brief}</p>
  <div class="proj-g"><div><h4>Data</h4><ul>${p.data.map(d=>`<li>${d}</li>`).join('')}</ul><h4>Deliverables</h4><ul class="ticks">${p.deliver.map(d=>`<li>${d}</li>`).join('')}</ul></div>
  <div><h4>Step by step</h4><ol>${p.steps.map(s=>`<li>${s}</li>`).join('')}</ol>${p.stretch?`<h4>Stretch goal</h4><p>${p.stretch}</p>`:''}</div></div></div>`;
}
function resItem(r){ const c=r.cert||'Free', cls=/paid/i.test(c)?' warn':/free/i.test(c)?' ok':''; return `<a class="res card" href="${r.u}" target="_blank" rel="noopener"><div><b>${r.n}</b><p>${r.d}</p></div><span class="tag${cls}">${c}</span></a>`; }

function renderQuiz(m){
  const box=$('#quizBox'), ans={}, need=Math.ceil(m.quiz.length*0.8);
  box.innerHTML=`<h2>Module ${m.id} quiz</h2><p class="muted" style="margin:0">Get ${need} of ${m.quiz.length} right to complete this module. Explanations appear after each answer, and you can retry as many times as you like.</p>`+m.quiz.map((q,qi)=>`<div class="qq" data-q="${qi}"><p class="qq-t"><span>${qi+1}</span>${q.q}</p>${q.o.map((o,oi)=>`<button class="opt" data-o="${oi}">${esc(o)}</button>`).join('')}<div class="why"></div></div>`).join('')+`<div class="quiz-res" aria-live="polite"></div>`;
  $$('.qq',box).forEach(qEl=>{ const qi=+qEl.dataset.q,q=m.quiz[qi],opts=$$('.opt',qEl);
    opts.forEach(b=>b.onclick=()=>{ if(qi in ans) return; const oi=+b.dataset.o, ok=oi===q.a; ans[qi]=ok;
      b.classList.add(ok?'right':'wrong'); if(!ok) opts[q.a].classList.add('right'); opts.forEach(x=>x.disabled=true);
      const w=$('.why',qEl); w.innerHTML=`<b>${ok?'Correct!':'Not quite.'}</b> ${q.why}`; w.classList.add('show');
      if(Object.keys(ans).length===m.quiz.length) finish(); }); });
  function finish(){ const sc=Object.values(ans).filter(Boolean).length, res=$('.quiz-res',box);
    if(sc>=need){ P.quiz[m.id]=true; save(); updateNav(); const all=MODULES.every(x=>P.quiz[x.id]);
      res.innerHTML=`<div class="pass"><b>${sc}/${m.quiz.length}: Module ${m.id} complete!</b>${all?`<a class="btn" href="#/certificate">Claim your certificate →</a>`:m.id<MODULES.length?`<a class="btn" href="#/m/${m.id+1}">Start Module ${m.id+1} →</a>`:`<a class="btn" href="#/certificate">See what’s left →</a>`}</div>`; confetti(all?140:60); }
    else { res.innerHTML=`<div class="fail"><b>${sc}/${m.quiz.length}. So close!</b> Re-watch the topics you missed, then try again.<button class="btn ghost" id="retry">Retry quiz</button></div>`; $('#retry').onclick=()=>renderQuiz(m); } }
}

/* ---------------- DAILY PLAN ---------------- */
function renderPlan(){
  const s=stats(), nd=nextDay();
  app.innerHTML=`<div class="wrap"><div class="crumb">Daily plan</div><h1>${DAYS.length} days to job-ready basics</h1>
  <p class="lead">One exercise a day, in order. Each builds on the topics before it, so watch a module’s topics first, then work through its days. Tick a day off and your streak grows.</p>
  <div class="plan-top card"><div><b>${s.e}</b><span>of ${DAYS.length} days done</span></div><div><b>${streak()}</b><span>day streak</span></div><div><b>${nd?'Day '+nd.n:'Done!'}</b><span>up next</span></div></div>
  ${MODULES.map(m=>`<div class="plan-m"><h3><a href="#/m/${m.id}">Module ${m.id} · ${m.title}</a></h3><p class="muted">First watch the ${m.topics.length} topic animations in this module, then:</p>
    ${m.ex.map((e,i)=>{const k=m.id+'.'+i,done=!!P.ex[k],isNext=nd&&nd.k===k;return`<div class="pd${done?' done':''}${isNext?' next':''}"><label><input type="checkbox" data-k="${k}" ${done?'checked':''}><span class="pd-n">Day ${dayOf(m.id,i)}</span></label><a href="#/m/${m.id}" data-goto="ex-${i}"><b>${e.t}</b><span>${e.time} · ${e.tool}</span></a>${isNext?'<em>Up next</em>':''}</div>`;}).join('')}</div>`).join('')}
  <div class="plan-m"><h3>After Day ${DAYS.length}</h3><p>Build 2–3 <a href="#/projects">portfolio projects</a>, earn a few <a href="#/free">free certificates</a>, and claim your <a href="#/certificate">DataPath certificate</a>.</p></div></div>`;
  $$('.pd input',app).forEach(cb=>cb.onchange=()=>{ P.ex[cb.dataset.k]=cb.checked?today():false; save(); updateNav(); renderPlan(); });
  bindGoto();
}

/* ---------------- PRACTICE DATA ---------------- */
function toTSV(d){ return [d.cols.map(c=>c[0]).join('\t'),...d.rows.map(r=>r.join('\t'))].join('\n'); }
function toSQL(name,d){
  const types=d.cols.map((c,i)=>d.rows.every(r=>r[i]===''||Number.isInteger(+r[i])&&String(r[i]).trim()!=='')?'INTEGER':d.rows.every(r=>r[i]===''||!isNaN(+r[i]))?'REAL':'TEXT');
  const v=(x,i)=>x===''?'NULL':types[i]==='TEXT'?`'${String(x).replace(/'/g,"''")}'`:x;
  return `DROP TABLE IF EXISTS ${name};\nCREATE TABLE ${name} (\n  ${d.cols.map((c,i)=>c[0]+' '+types[i]).join(',\n  ')}\n);\nINSERT INTO ${name} VALUES\n${d.rows.map(r=>'  ('+r.map(v).join(', ')+')').join(',\n')};\n`;
}
function siteBase(){ return /^https?:/.test(location.protocol) && !/claude/.test(location.host) ? location.origin+location.pathname.replace(/index\.html$/,'') : 'https://YOUR-USERNAME.github.io/YOUR-REPO/'; }
function renderData(){
  const tn={sales:'sales',customers:'customers',messy:'messy_customers',scores:'exam_scores'};
  app.innerHTML=`<div class="wrap"><div class="crumb">Practice datasets</div><h1>Practice data, ready in one click</h1>
  <p class="lead">Small, realistic datasets made for this course. Exercises tell you which one to use. Pick how you want to load it:</p>
  <div class="tool-grid how-load"><div class="tool"><b>Google Sheets / Excel</b><span>Press <i>Copy for Sheets</i>, click cell A1 in a new sheet and paste. Columns split automatically.</span></div><div class="tool"><b>SQL</b><span>Press <i>Copy as SQL</i>, open sqliteonline.com, paste into the editor and press Run. The table is created for you.</span></div><div class="tool"><b>Python (Colab)</b><span>Press <i>Copy Python</i> and paste into a Colab cell. It loads the CSV straight from this site.</span></div></div>
  ${Object.entries(DATASETS).map(([k,d])=>`<div class="ds card" id="ds-${k}"><div class="ds-h"><div><h2>${d.title}</h2><p>${d.desc}</p><span class="muted">${d.rows.length} rows · ${d.cols.length} columns · table name <code>${tn[k]}</code></span></div></div>
    <div class="ds-b"><button class="btn sm" data-c="tsv" data-k="${k}">Copy for Sheets</button><button class="btn sm ghost" data-c="sql" data-k="${k}">Copy as SQL</button><button class="btn sm ghost" data-c="py" data-k="${k}">Copy Python</button><a class="btn sm ghost" href="data/${d.file}" download>Download CSV</a></div>
    <details><summary>Column guide</summary><table class="tbl-simple">${d.cols.map(c=>`<tr><td>${c[0]}</td><td>${c[1]}</td></tr>`).join('')}</table></details>
    <div class="scroll-x ds-prev"><table class="tbl-simple"><tr>${d.cols.map(c=>`<th>${c[0]}</th>`).join('')}</tr>${d.rows.slice(0,6).map(r=>`<tr>${r.map(v=>`<td>${v===''?'<i class="null">blank</i>':esc(v)}</td>`).join('')}</tr>`).join('')}</table></div><p class="muted small">Showing the first 6 rows.</p></div>`).join('')}
  <div class="ds card"><h2>ShopSmart: a realistic 5-table database</h2><p>An Indian electronics store: <b>customers</b> (400), <b>products</b> (24), <b>orders</b> (3,000, Jan 2024 – Jun 2025, with cancellations, returns and festive-season peaks), <b>order_items</b> (4,801) and website <b>sessions</b> (6,000, with an A/B test). Use it in the <a href="#/sql">SQL Lab</a> and <a href="#/python">Python Lab</a>, or download the CSVs for your own projects.</p>
  <div class="ds-b">${['customers','products','orders','order_items','sessions'].map(t=>`<a class="btn sm ghost" href="data/shop/${t}.csv" download>${t}.csv</a>`).join('')}<a class="btn sm" href="#/sql">Open SQL Lab →</a></div></div></div>`;
  $$('[data-c]',app).forEach(b=>b.onclick=()=>{ const d=DATASETS[b.dataset.k]; const t=b.dataset.c==='tsv'?toTSV(d):b.dataset.c==='sql'?toSQL(tn[b.dataset.k],d):`import pandas as pd\n\n${tn[b.dataset.k]} = pd.read_csv("${siteBase()}data/${d.file}")\n${tn[b.dataset.k]}.head()`; copyText(b,t); });
}

/* ---------------- PROJECTS / FREE / GLOSSARY ---------------- */
function renderProjects(){
  app.innerHTML=`<div class="wrap"><div class="crumb">Projects</div><h1>Projects that get you hired</h1>
  <p class="lead">Recruiters skim. A portfolio with 3 clear, finished projects beats a long list of courses. Do the module projects as you go, then pick 2–3 portfolio projects.</p>
  <h2 class="mt">Module projects (do these as you go)</h2><div class="proj-list">${MODULES.map(m=>`<a class="card pl" href="#/m/${m.id}" data-goto="proj"><span class="tag">Module ${m.id}</span><b>${m.project.title}</b><p>${m.project.brief}</p><span class="muted small">${m.project.time} · ${m.project.level||'Beginner'}</span></a>`).join('')}</div>
  <h2 class="mt">Portfolio projects (pick 2–3)</h2>${PORTFOLIO.map(projHtml).join('')}
  <h2 class="mt">How to publish a project on GitHub (free)</h2><div class="card pad"><ol class="steps-ol">${GH_STEPS.map(s=>`<li>${s}</li>`).join('')}</ol>
  <h4>A README template that recruiters like</h4>${codeBlock(README_TPL,'txt')}</div>
  <h2 class="mt">How your project will be judged</h2><div class="card pad"><table class="tbl-simple">${RUBRIC.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table></div></div>`;
  $$('[data-copy]',app).forEach(b=>b.onclick=()=>copyText(b, b.closest('.code-wrap').querySelector('pre').textContent));
  bindGoto();
}
function renderFree(){
  app.innerHTML=`<div class="wrap"><div class="crumb">Free certificates & skills</div><h1>Free certificates and skills from other sites</h1>
  <p class="lead">Every resource below is free to learn from. Where a certificate or badge is free too, it’s marked in green. We checked these in December 2026, but providers change their terms, so confirm on the site before you start.</p>
  <div class="callout info"><b>Our rule:</b> you never have to pay. If a site asks for money for a certificate, skip that certificate: the skills and the free options here are enough. Optional paid exams are clearly labelled.</div>
  ${FREE.map(g=>`<h2 class="mt">${g.h}</h2>${g.p?`<p class="muted">${g.p}</p>`:''}<div class="res-list">${g.items.map(resItem).join('')}</div>`).join('')}
  <h2 class="mt">Suggested order</h2><div class="card pad"><ol class="steps-ol">${FREE_ORDER.map(s=>`<li>${s}</li>`).join('')}</ol></div></div>`;
}
function renderGlossary(){
  app.innerHTML=`<div class="wrap"><div class="crumb">Glossary</div><h1>Data words, explained simply</h1><p class="lead">${GLOSSARY.length} terms you’ll meet in this course and in job descriptions.</p>
  <input class="search" id="gq" placeholder="Search terms, e.g. JOIN, median, KPI" aria-label="Search the glossary">
  <div class="gl-list">${GLOSSARY.map(g=>`<div class="gl card" data-s="${esc((g[0]+' '+g[1]).toLowerCase())}"><b>${g[0]}</b><p>${g[1]}</p>${g[2]?`<a href="#/m/${g[2]}" class="small">Module ${g[2]} →</a>`:''}</div>`).join('')}</div><p class="muted" id="gnone" hidden>No matching terms.</p></div>`;
  $('#gq').oninput=e=>{ const q=e.target.value.toLowerCase().trim(); let n=0; $$('.gl',app).forEach(x=>{ const ok=!q||x.dataset.s.includes(q); x.hidden=!ok; if(ok)n++; }); $('#gnone').hidden=n>0; };
}

/* ---------------- CERTIFICATE ---------------- */
function renderCert(){
  const left=MODULES.filter(m=>!P.quiz[m.id]);
  if(left.length){
    app.innerHTML=`<div class="wrap"><div class="card lock"><div class="seal" style="filter:grayscale(1);opacity:.5">★</div><h1>Certificate locked</h1><p class="muted">Pass every module quiz to unlock it. ${MODULES.length-left.length} of ${MODULES.length} done.</p><ul>${left.map(m=>`<li><a href="#/m/${m.id}" data-goto="quiz">Module ${m.id}: ${m.title}</a></li>`).join('')}</ul></div></div>`;
    bindGoto(); return;
  }
  const s=stats(), d=new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});
  app.innerHTML=`<div class="wrap"><div class="cert-form no-print"><input id="nm" placeholder="Type your full name" value="${esc(P.name||'')}" maxlength="60" aria-label="Your name"><button class="btn" id="pr">Print / save as PDF</button></div>
  <div class="cert"><small>Certificate of completion</small><h2>DataPath · Data Analyst Fundamentals</h2><p>This certifies that</p><div class="who" id="who">${esc(P.name||'Your Name')}</div>
  <p>has completed all ${MODULES.length} modules and quizzes of this free, self-paced course${s.e?`, including ${s.e} daily practice exercises`:''}.</p>
  <p class="skills">${MODULES.map(m=>m.short).join(' · ')}</p>
  <div class="seal">★</div><p style="margin-top:12px;font-size:14px">${d}</p>
  <p class="fine">Self-paced course completion record. Not an accredited qualification.</p></div>
  <p class="muted no-print">Tip: printing may be blocked inside some previews. On your published GitHub site it works normally. You can also take a screenshot.</p></div>`;
  $('#nm').oninput=e=>{ P.name=e.target.value; save(); $('#who').textContent=e.target.value||'Your Name'; };
  $('#pr').onclick=()=>{ try{ window.print(); }catch(e){} };
  confetti(120);
}
function confetti(n){
  if(RM) return; const cols=['#5b54e8','#0fa89a','#f2a516','#e5484d','#9f9bff','#5fe3d2'];
  for(let k=0;k<n;k++){ const c=document.createElement('div'); c.className='confetti'; c.style.left=Math.random()*100+'vw'; c.style.background=cols[k%cols.length]; c.style.setProperty('--dx',(Math.random()*160-80)+'px'); c.style.animationDuration=(2+Math.random()*2)+'s'; c.style.animationDelay=(Math.random()*.6)+'s'; document.body.appendChild(c); setTimeout(()=>c.remove(),5000); }
}

/* ---------------- ROUTER ---------------- */
function route(){
  clearTimers(); closeMenu();
  let h=location.hash||'#/', m;
  if((m=h.match(/^#\/lesson\/(\d+)/))) { location.replace('#/m/'+m[1]); return; }
  if((m=h.match(/^#\/m\/(\d+)/)) && MODULES.find(x=>x.id===+m[1])){ renderModule(MODULES.find(x=>x.id===+m[1])); P.last=h; save(); }
  else if(h.startsWith('#/start')) renderStart();
  else if(h.startsWith('#/plan')) renderPlan();
  else if(h.startsWith('#/data')) renderData();
  else if(h.startsWith('#/projects')) renderProjects();
  else if(h.startsWith('#/free')) renderFree();
  else if(h.startsWith('#/glossary')) renderGlossary();
  else if(h.startsWith('#/certificate')) renderCert();
  else if(h.startsWith('#/sql')) renderSQLLab();
  else if(h.startsWith('#/python')) renderPyLab();
  else if(h.startsWith('#/interview')) renderInterview();
  else if(h.startsWith('#/ready')) renderReady();
  else renderHome();
  updateNav(); window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
buildNav(); route();
