/* DataPath core helpers + interactive labs */
window.MODULES=[];
function MOD(m){window.MODULES.push(m);}
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
let timers=[];
const later=(fn,ms)=>{const id=setTimeout(fn,ms);timers.push(()=>clearTimeout(id));};
const every=(fn,ms)=>{const id=setInterval(fn,ms);timers.push(()=>clearInterval(id));};
const sleep=ms=>new Promise(r=>later(r,RM?0:ms));
const clearTimers=()=>{timers.forEach(f=>f());timers=[];};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=n=>Number(n).toLocaleString('en-US');

async function typeInto(el,text,speed,alive){
  el.textContent='';
  if(RM){el.textContent=text;return alive();}
  for(let i=0;i<text.length;i++){if(!alive())return false;el.textContent+=text[i];await sleep(speed);}
  return alive();
}
function countUp(el,to,ms,format,alive){
  const t0=performance.now();
  const step=t=>{if(!alive())return;const p=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-p,3);el.textContent=format(to*e);if(p<1)requestAnimationFrame(step);else el.textContent=format(to);};
  if(RM){el.textContent=format(to);return;}
  requestAnimationFrame(step);
}
function hlSQL(s){
  return esc(s).replace(/\b(SELECT|FROM|WHERE|ORDER BY|GROUP BY|LIMIT|DESC|ASC|AS|SUM|COUNT|AVG|AND|OR|LEFT JOIN|JOIN|ON|HAVING)\b/g,'<span class="kw">$1</span>').replace(/\b(\d+)\b/g,'<span class="num">$1</span>');
}
function hlPy(s){
  return esc(s).replace(/(&quot;.*?&quot;)/g,'<span class="str">$1</span>').replace(/\b(import|as|from|True|False|None)\b/g,'<span class="kw">$1</span>').replace(/\b(\d+)\b/g,'<span class="num">$1</span>').replace(/\.(\w+)(?=\()/g,'.<span class="fn">$1</span>');
}

/* =========================================================
   DEMOS — one animated, interactive widget per module
   ========================================================= */

/* 1 — analysis workflow pipeline */
function demoPipeline(root){
  const S=[
    ['Ask','Define the question','Turn a vague request into a specific, measurable question that leads to a decision.','“Which marketing channel brings customers who stay the longest?”'],
    ['Collect','Get the data','Pull data from databases (with SQL), spreadsheets, APIs, exports or surveys.','SELECT * FROM customers JOIN orders …'],
    ['Clean','Prepare the data','Fix duplicates, missing values, typos and inconsistent formats. Often the most time-consuming step.','“NYC”, “new york ”, “New York” → “New York”'],
    ['Analyze','Find the pattern','Summarize, compare groups, spot trends and check whether differences are real.','Referral customers stay twice as long as paid-ad customers'],
    ['Visualize','Show the pattern','Choose the chart that makes the insight obvious within seconds.','A sorted bar chart of retention by channel'],
    ['Act','Share & recommend','Tell the story, recommend a next step, then measure what happens.','“Move 20% of the ad budget into the referral program.”']
  ];
  root.innerHTML=`<div class="pipe"><div class="pipe-track"><div class="pipe-fill"></div></div>${S.map((s,i)=>`<button class="pipe-node" data-i="${i}" aria-label="Step ${i+1}: ${s[0]}"><span class="pipe-dot">${i+1}</span><span class="pipe-label">${s[0]}</span></button>`).join('')}</div>
  <div class="pipe-info" aria-live="polite"></div>
  <div class="controls"><button class="btn sm ghost" data-act="toggle">Pause</button><span class="hint">Tap any step to explore it</span></div>`;
  let cur=0,playing=true;
  const nodes=$$('.pipe-node',root),fill=$('.pipe-fill',root),info=$('.pipe-info',root),tg=$('[data-act=toggle]',root);
  function show(i){
    cur=i;
    nodes.forEach((n,j)=>{n.classList.toggle('on',j===i);n.classList.toggle('past',j<i);});
    fill.style.width=(i/(S.length-1)*100)+'%';
    info.innerHTML=`<div class="pi-in"><div class="pi-step">Step ${i+1} · ${S[i][1]}</div><p>${S[i][2]}</p><div class="pi-ex"><b>Example</b>${esc(S[i][3])}</div></div>`;
  }
  nodes.forEach(n=>n.onclick=()=>{playing=false;tg.textContent='Play';show(+n.dataset.i);});
  tg.onclick=()=>{playing=!playing;tg.textContent=playing?'Pause':'Play';};
  show(0);
  every(()=>{if(playing)show((cur+1)%S.length);},3000);
}

/* 2 — spreadsheet formulas */
function demoSheet(root){
  const data=[['Rep','Region','Sales'],['Asha','North',420],['Ben','South',310],['Chen','North',560],['Dana','East',290],['Eli','South',380],['Fatima','North',470]];
  const C=['C2','C3','C4','C5','C6','C7'],B=['B2','B3','B4','B5','B6','B7'];
  const F={
    SUM:{f:'=SUM(C2:C7)',hl:C,r:2430,d:'<b>SUM</b> adds every number in the range C2:C7.'},
    AVERAGE:{f:'=AVERAGE(C2:C7)',hl:C,r:405,d:'<b>AVERAGE</b> = total ÷ count → 2,430 ÷ 6 = 405.'},
    MAX:{f:'=MAX(C2:C7)',hl:C,hit:['C4'],r:560,d:'<b>MAX</b> returns the largest value in the range (Chen’s 560).'},
    COUNTIF:{f:'=COUNTIF(B2:B7,"North")',hl:B,hit:['B2','B4','B7'],r:3,d:'<b>COUNTIF</b> counts cells in B2:B7 that equal "North".'},
    SUMIF:{f:'=SUMIF(B2:B7,"North",C2:C7)',hl:B,hit:['B2','B4','B7','C2','C4','C7'],r:1450,d:'<b>SUMIF</b> adds Sales only on rows where Region is "North": 420 + 560 + 470.'},
    XLOOKUP:{f:'=XLOOKUP("Dana",A2:A7,C2:C7)',scan:['A2','A3','A4','A5'],hit:['A5','C5'],r:290,d:'<b>XLOOKUP</b> searches column A for "Dana", then returns the value from the same row in column C.'}
  };
  let g='<div class="hd"></div>'+['A','B','C'].map(c=>`<div class="hd">${c}</div>`).join('');
  for(let r=1;r<=9;r++){
    g+=`<div class="hd">${r}</div>`;
    ['A','B','C'].forEach((c,ci)=>{
      let v='';if(r<=7)v=data[r-1][ci];if(r===9&&c==='B')v='Result →';
      const num=typeof v==='number'||(r===9&&c==='C');
      g+=`<div class="cell${r===1?' colh':''}${num?' n':''}" data-c="${c}${r}">${v}</div>`;
    });
  }
  root.innerHTML=`<div class="scroll-x"><div class="sheet"><div class="fx"><div class="ref">C9</div><div class="fxl">fx</div><div class="f"></div></div><div class="sgrid">${g}</div></div></div>
  <div class="f-btns">${Object.keys(F).map(k=>`<button class="btn sm ghost" data-k="${k}">${k}</button>`).join('')}</div>
  <div class="f-desc"></div>`;
  const cell=c=>$(`[data-c="${c}"]`,root),fx=$('.f',root),res=cell('C9'),desc=$('.f-desc',root),btns=$$('[data-k]',root);
  let run=0;
  async function play(k){
    const my=++run,alive=()=>my===run&&root.isConnected,cfg=F[k];
    btns.forEach(b=>b.classList.toggle('on',b.dataset.k===k));
    $$('.cell',root).forEach(c=>c.classList.remove('hl','hit','scan','res'));
    res.textContent='';desc.innerHTML='';
    fx.innerHTML='<span class="t"></span><span class="cur"></span>';
    if(!await typeInto($('.t',fx),cfg.f,42,alive))return;
    await sleep(250);
    for(const c of cfg.hl||[]){if(!alive())return;cell(c).classList.add('hl');await sleep(90);}
    for(const c of cfg.scan||[]){if(!alive())return;cell(c).classList.add('scan');await sleep(420);}
    for(const c of cfg.hit||[]){if(!alive())return;cell(c).classList.remove('scan');cell(c).classList.add('hit');await sleep(170);}
    await sleep(300);if(!alive())return;
    res.classList.add('res');countUp(res,cfg.r,700,v=>fmt(Math.round(v)),alive);
    desc.innerHTML=cfg.d;
  }
  btns.forEach(b=>b.onclick=()=>play(b.dataset.k));
  later(()=>{if(!run)play('SUM');},500);
}

/* 3 — mean / median / outliers on a number line */
function demoStats(root){
  const base=[12,15,15,18,20,22,25,28];
  let vals=[...base],els=[];
  root.innerHTML=`<div class="nl" title="Tap the line to add a point"><div class="nl-axis"></div><div class="nl-dots"></div>
    <div class="nl-mark mean"><span>Mean</span></div><div class="nl-mark median"><span>Median</span></div>
    ${[0,20,40,60,80,100].map(t=>`<div class="nl-tick" style="left:${t}%">${t}</div>`).join('')}</div>
  <div class="stat-grid">${['n:Count','mean:Mean','median:Median','mode:Mode','sd:Std dev','range:Range'].map(s=>{const[k,l]=s.split(':');return`<div class="st ${k}"><b data-s="${k}">–</b><span>${l}</span></div>`;}).join('')}</div>
  <p class="insight" aria-live="polite"></p>
  <div class="controls"><button class="btn sm" data-a="outlier">Add an outlier (95)</button><button class="btn sm ghost" data-a="rand">Add random point</button><button class="btn sm ghost" data-a="undo">Remove last</button><button class="btn sm ghost" data-a="reset">Reset</button><span class="hint">or tap the number line</span></div>`;
  const nl=$('.nl',root),dots=$('.nl-dots',root),mMean=$('.nl-mark.mean',root),mMed=$('.nl-mark.median',root),ins=$('.insight',root);
  function stats(a){
    const n=a.length,s=[...a].sort((x,y)=>x-y),mean=a.reduce((p,c)=>p+c,0)/n;
    const med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;
    const cnt={};a.forEach(v=>cnt[v]=(cnt[v]||0)+1);const mx=Math.max(...Object.values(cnt));
    const mode=mx>1?Object.keys(cnt).filter(k=>cnt[k]===mx).join(', '):'none';
    const sd=n>1?Math.sqrt(a.reduce((p,c)=>p+(c-mean)**2,0)/(n-1)):0;
    const q=p=>{const pos=(n-1)*p,lo=Math.floor(pos),hi=Math.ceil(pos);return s[lo]+(s[hi]-s[lo])*(pos-lo);};
    const q1=q(.25),q3=q(.75),iqr=q3-q1;
    return{n,mean,median:med,mode,sd,range:s[n-1]-s[0],lo:q1-1.5*iqr,hi:q3+1.5*iqr};
  }
  function render(){
    while(els.length<vals.length){const d=document.createElement('div');d.className='nl-dot';dots.appendChild(d);els.push(d);}
    while(els.length>vals.length)els.pop().remove();
    const st=stats(vals),seen={};let outs=0;
    vals.forEach((v,i)=>{const b=Math.round(v/3);seen[b]=(seen[b]||0)+1;const e=els[i];e.style.left=v+'%';e.style.bottom=(34+(seen[b]-1)*18)+'px';const o=v<st.lo||v>st.hi;if(o)outs++;e.classList.toggle('out',o);});
    mMean.style.left=st.mean+'%';mMed.style.left=st.median+'%';
    const f=x=>Number.isInteger(x)?x:x.toFixed(1);
    const set=(k,v)=>{$(`[data-s="${k}"]`,root).textContent=v;};
    set('n',st.n);set('mean',f(st.mean));set('median',f(st.median));set('mode',st.mode);set('sd',st.sd.toFixed(1));set('range',st.range);
    const diff=st.mean-st.median;
    if(outs)ins.innerHTML=`<b>Red dots are outliers</b> (beyond 1.5 × IQR). The mean (${f(st.mean)}) got dragged toward them while the median (${f(st.median)}) barely moved. That’s why medians are used for skewed data like salaries and house prices.`;
    else if(Math.abs(diff)<2)ins.innerHTML=`Mean and median are almost equal, so the data is roughly <b>symmetric</b>. Try adding an outlier and watch which marker moves.`;
    else ins.innerHTML=`The mean is ${diff>0?'above':'below'} the median, so the data is <b>skewed ${diff>0?'right':'left'}</b> (a tail of ${diff>0?'high':'low'} values).`;
  }
  $$('[data-a]',root).forEach(b=>b.onclick=()=>{
    const a=b.dataset.a;
    if(a==='outlier')vals.push(95);
    if(a==='rand')vals.push(Math.round(8+Math.random()*30));
    if(a==='undo'&&vals.length>2)vals.pop();
    if(a==='reset'){vals=[...base];els.forEach(e=>e.remove());els=[];}
    render();
  });
  nl.addEventListener('click',e=>{const r=nl.getBoundingClientRect();const v=Math.max(0,Math.min(100,Math.round((e.clientX-r.left)/r.width*100)));vals.push(v);render();});
  render();
}

/* 4 — SQL query animator */
function demoSQL(root){
  const rows=[[1,'Asha','North',120],[2,'Ben','South',80],[3,'Chen','North',200],[4,'Dana','East',60],[5,'Eli','South',150],[6,'Fatima','North',90],[7,'Gita','East',175],[8,'Hugo','South',40]];
  const Q={
    all:{l:'SELECT *',sql:'SELECT *\nFROM orders;'},
    where:{l:'WHERE',sql:'SELECT *\nFROM orders\nWHERE amount > 100;'},
    order:{l:'ORDER BY + LIMIT',sql:'SELECT customer, amount\nFROM orders\nORDER BY amount DESC\nLIMIT 3;'},
    group:{l:'GROUP BY',sql:'SELECT region, SUM(amount) AS total\nFROM orders\nGROUP BY region\nORDER BY total DESC;'}
  };
  root.innerHTML=`<div class="q-btns">${Object.entries(Q).map(([k,q])=>`<button class="btn sm ghost" data-q="${k}">${q.l}</button>`).join('')}</div>
  <div class="q-box"></div>
  <div class="sql-wrap"><div><p class="tlabel">Table: orders</p><div class="scroll-x"><div class="tbl src" style="min-width:300px"><div class="tr th"><span>id</span><span>customer</span><span>region</span><span class="r">amount</span></div><div class="tb"></div></div></div></div>
  <div><p class="tlabel">Result</p><div class="res-box"></div></div></div>`;
  const tb=$('.tb',root),tbl=$('.tbl.src',root),qbox=$('.q-box',root),out=$('.res-box',root),btns=$$('[data-q]',root);
  const rowEls=rows.map(r=>{const d=document.createElement('div');d.className='tr';d.dataset.id=r[0];d.innerHTML=r.map((v,i)=>`<span class="c${i}${i===3?' r':''}">${v}</span>`).join('');return d;});
  const reset=()=>{tbl.classList.remove('coldim');rowEls.forEach(e=>{e.className='tr';e.style.transform='';tb.appendChild(e);});};
  reset();
  function flip(order){
    const first=new Map(order.map(e=>[e,e.getBoundingClientRect().top]));
    order.forEach(e=>tb.appendChild(e));
    order.forEach(e=>{const d=first.get(e)-e.getBoundingClientRect().top;e.style.transition='none';e.style.transform=`translateY(${d}px)`;});
    tb.offsetHeight;
    order.forEach(e=>{e.style.transition='';e.style.transform='';});
  }
  function result(cols,data,meta,bars){
    const max=bars?Math.max(...data.map(r=>r[1])):0;
    out.innerHTML=`<div class="tbl res-tbl" style="--cols:${cols.length}"><div class="tr th">${cols.map(c=>`<span>${c}</span>`).join('')}</div>${data.map((r,i)=>`<div class="tr" style="animation-delay:${i*.12}s">${r.map((v,j)=>`<span${typeof v==='number'?' class="r"':''}>${v}${bars&&j===1?`<span class="mini-bar" style="width:${Math.round(v/max*50)}px;animation-delay:${.2+i*.12}s"></span>`:''}</span>`).join('')}</div>`).join('')}</div><div class="res-meta">${meta}</div>`;
  }
  let run=0;
  async function play(k){
    const my=++run,alive=()=>my===run&&root.isConnected;
    btns.forEach(b=>b.classList.toggle('on',b.dataset.q===k));
    reset();out.innerHTML='<div class="waiting"><i></i>Waiting for query…</div>';
    if(!await typeInto(qbox,Q[k].sql,28,alive))return;
    qbox.innerHTML=hlSQL(Q[k].sql);
    await sleep(300);if(!alive())return;
    if(k==='all'){
      for(const e of rowEls){if(!alive())return;e.classList.add('flash');await sleep(110);}
      result(['id','customer','region','amount'],rows,'8 rows returned — every column, every row.');
    }
    if(k==='where'){
      for(const e of rowEls){if(!alive())return;const a=$('.c3',e);a.classList.add('scan');await sleep(260);a.classList.remove('scan');e.classList.add(+a.textContent>100?'match':'dim');}
      result(['id','customer','region','amount'],rows.filter(r=>r[3]>100),'4 rows returned — rows with amount ≤ 100 were filtered out.');
    }
    if(k==='order'){
      tbl.classList.add('coldim');await sleep(500);if(!alive())return;
      flip([...rowEls].sort((a,b)=>+$('.c3',b).textContent-+$('.c3',a).textContent));
      await sleep(800);if(!alive())return;
      [...tb.children].forEach((e,i)=>e.classList.add(i<3?'match':'dim'));
      result(['customer','amount'],[...rows].sort((a,b)=>b[3]-a[3]).slice(0,3).map(r=>[r[1],r[3]]),'3 rows returned — sorted high→low, then cut to the top 3.');
    }
    if(k==='group'){
      for(const e of rowEls){if(!alive())return;e.classList.add('g-'+$('.c2',e).textContent);await sleep(120);}
      await sleep(300);if(!alive())return;
      const ord={North:0,South:1,East:2};
      flip([...rowEls].sort((a,b)=>ord[$('.c2',a).textContent]-ord[$('.c2',b).textContent]));
      await sleep(900);if(!alive())return;
      const t={};rows.forEach(r=>t[r[2]]=(t[r[2]]||0)+r[3]);
      result(['region','total'],Object.entries(t).sort((a,b)=>b[1]-a[1]),'3 rows returned — 8 orders collapsed into one row per region.',true);
    }
  }
  btns.forEach(b=>b.onclick=()=>play(b.dataset.q));
  later(()=>{if(!run)play('where');},500);
}

/* 5 — data cleaning step-through */
function demoClean(root){
  const init=[
    [1,' asha rao','new york','2024-01-05','120'],
    [2,'Ben Ito','NYC','05/02/2024',''],
    [3,'Chen Li','Boston','2024-02-11','90'],
    [3,'Chen Li','Boston','2024-02-11','90'],
    [4,'DANA K','boston ','Mar 3 2024','200'],
    [5,'Eli Ma','New York','2024-03-09','']
  ];
  const issues=[[0,1],[0,2],[1,2],[1,3],[1,4],[4,1],[4,2],[4,3],[5,4]];
  const TOTAL=10;
  const steps=[
    {t:'Remove duplicate rows',note:'Chen Li appears twice with identical values in every column — keep one copy.',code:'df = df.drop_duplicates()',dup:3},
    {t:'Trim spaces & fix capitalization',note:'Leading spaces and ALL CAPS make the same name look different to a computer.',code:"df['name'] = df['name'].str.strip().str.title()",ch:[[0,1,'Asha Rao'],[4,1,'Dana K']]},
    {t:'Standardize categories',note:'“new york”, “NYC” and “New York” must become one value, or your group totals will be wrong.',code:"df['city'] = (df['city'].str.strip().str.title()\n              .replace({'Nyc': 'New York'}))",ch:[[0,2,'New York'],[1,2,'New York'],[4,2,'Boston']]},
    {t:'Convert dates to one format',note:'“05/02/2024” is ambiguous (May 2 or Feb 5?). This source uses US month-first dates, so it becomes 2024-05-02.',code:"df['date'] = pd.to_datetime(df['date'], format='mixed')",ch:[[1,3,'2024-05-02'],[4,3,'2024-03-03']]},
    {t:'Handle missing values',note:'Fill the 2 blanks with the median of known spend (120) — and flag them (*) so nobody mistakes them for real data.',code:"df['spend_filled'] = df['spend'].isna()\ndf['spend'] = df['spend'].fillna(df['spend'].median())",ch:[[1,4,'120*'],[5,4,'120*']]}
  ];
  root.innerHTML=`<div class="clean-wrap"><div><div class="scroll-x"><div class="tbl ctbl"><div class="tr th"><span>id</span><span>name</span><span>city</span><span>signup_date</span><span class="r">spend</span></div><div class="tb"></div></div></div>
    <div class="step-note" aria-live="polite"></div><div class="code-sm"></div></div>
    <div><div class="meter-l"><span>Data quality</span><span class="q-txt"></span></div><div class="meter"><i></i></div>
    <ul class="steps-list">${steps.map((s,i)=>`<li data-i="${i}"><i>${i+1}</i><span>${s.t}</span></li>`).join('')}</ul>
    <div class="controls"><button class="btn sm" data-a="next">Run step 1</button><button class="btn sm ghost" data-a="reset">Reset</button></div></div></div>`;
  const tb=$('.tb',root),note=$('.step-note',root),code=$('.code-sm',root),nextB=$('[data-a=next]',root),meter=$('.meter i',root),qtxt=$('.q-txt',root),lis=$$('.steps-list li',root);
  let idx=0,left=TOTAL,busy=false,run=0,rowEls=[];
  const setQ=()=>{const p=Math.round((TOTAL-left)/TOTAL*100);meter.style.width=Math.max(4,p)+'%';qtxt.textContent=left?`${left} issues left`:'Clean ✓';};
  function build(){
    tb.innerHTML='';
    rowEls=init.map((r,ri)=>{const d=document.createElement('div');d.className='tr';d.innerHTML=r.map((v,ci)=>{let c='c'+ci+(ci===4?' r':'');if(v==='')c+=' miss';else if(issues.some(x=>x[0]===ri&&x[1]===ci))c+=' issue';return`<span class="${c}">${v===''?'NaN':esc(v)}</span>`;}).join('');tb.appendChild(d);return d;});
    rowEls[3].classList.add('dup-cand');
  }
  function reset(){run++;idx=0;left=TOTAL;busy=false;build();setQ();note.innerHTML='Spot the problems highlighted in <b style="color:var(--amber-ink)">amber</b> and <b style="color:var(--red)">red</b>, then run the cleaning steps one by one.';code.textContent='# cleaning code appears here';lis.forEach((l,i)=>l.className=i===0?'now':'');nextB.textContent='Run step 1';nextB.disabled=false;}
  async function next(){
    if(busy||idx>=steps.length)return;busy=true;nextB.disabled=true;
    const my=run,alive=()=>my===run&&root.isConnected,s=steps[idx];
    note.innerHTML=`<b>Step ${idx+1}:</b> ${s.note}`;
    if(!await typeInto(code,s.code,16,alive))return;
    await sleep(250);if(!alive())return;
    if(s.dup!=null){const e=rowEls[s.dup];e.classList.add('dup');$('.c1',e).insertAdjacentHTML('beforeend','<span class="badge">DUPLICATE</span>');await sleep(1100);if(!alive())return;e.classList.add('gone');left-=1;setQ();}
    for(const[r,c,v]of s.ch||[]){if(!alive())return;const cell=$('.c'+c,rowEls[r]);cell.classList.remove('issue','miss');cell.classList.add('fixing');await sleep(380);if(!alive())return;cell.textContent=v;cell.classList.remove('fixing');cell.classList.add('fixed');left-=1;setQ();await sleep(200);}
    lis[idx].className='ok';idx++;
    if(idx<steps.length){lis[idx].className='now';nextB.textContent=`Run step ${idx+1}`;nextB.disabled=false;}
    else{nextB.textContent='All clean!';nextB.disabled=true;note.innerHTML+=' <b style="color:var(--green)">Dataset is now analysis-ready.</b>';}
    busy=false;
  }
  nextB.onclick=next;$('[data-a=reset]',root).onclick=reset;
  reset();
}

/* 6 — pandas notebook */
function demoNotebook(root){
  const T=(rows)=>'<table>'+rows.map((r,i)=>`<tr style="animation-delay:${i*.08}s">${r.map(c=>i===0?`<th>${c}</th>`:`<td>${c}</td>`).join('')}</tr>`).join('')+'</table>';
  const cells=[
    {c:'import pandas as pd\n\ndf = pd.read_csv("sales.csv")\ndf.head(3)',n:'Load a CSV into a DataFrame (a table in Python) and peek at the first 3 rows.',o:T([['','region','product','units','price'],['0','North','Laptop','3','900'],['1','South','Phone','5','500'],['2','North','Phone','4','500']])},
    {c:'df["revenue"] = df["units"] * df["price"]\ndf.shape',n:'Create a new column from two others. .shape returns (rows, columns).',o:'(6, 5)'},
    {c:'df["revenue"].mean()',n:'Average revenue per order: 10,800 ÷ 6.',o:'1800.0'},
    {c:'df.groupby("region")["revenue"].sum().sort_values(ascending=False)',n:'The pandas version of SQL’s GROUP BY + SUM + ORDER BY.',o:'region\nNorth    4700\nSouth    3700\nEast     2400\nName: revenue, dtype: int64'},
    {c:'df[df["revenue"] > 2000]',n:'Filter rows, like SQL’s WHERE.',o:T([['','region','product','units','price','revenue'],['0','North','Laptop','3','900','2700'],['1','South','Phone','5','500','2500']])}
  ];
  root.innerHTML=`<details class="nb-file"><summary>View sales.csv (6 rows)</summary><div class="nb-out">${T([['region','product','units','price'],['North','Laptop','3','900'],['South','Phone','5','500'],['North','Phone','4','500'],['East','Laptop','1','900'],['South','Tablet','4','300'],['East','Phone','3','500']])}</div></details>
  ${cells.map((c,i)=>`<div class="nb-cell" data-i="${i}"><div class="nb-g">In [ ]:</div><div class="nb-code">${hlPy(c.c)}<button class="nb-run" aria-label="Run cell"><svg width="12" height="12" viewBox="0 0 12 12"><path d="M3 1.5v9l7-4.5z" fill="#fff"/></svg></button></div><p class="nb-note">${c.n}</p></div>`).join('')}
  <div class="controls"><button class="btn sm" data-a="all">Run all cells</button><button class="btn sm ghost" data-a="clear">Clear outputs</button></div>`;
  let count=0,run=0;
  async function exec(i,alive){
    const el=$(`.nb-cell[data-i="${i}"]`,root),g=$('.nb-g',el),code=$('.nb-code',el);
    $$('.nb-out,.nb-g.out',el).forEach(x=>x.remove());
    g.textContent='In [*]:';code.classList.add('running');
    await sleep(700);if(!alive())return false;
    code.classList.remove('running');count++;g.textContent=`In [${count}]:`;
    const o=cells[i].o;
    $('.nb-note',el).insertAdjacentHTML('beforebegin',`<div class="nb-g out">Out[${count}]:</div><div class="nb-out">${o.startsWith('<table')?o:esc(o)}</div>`);
    return true;
  }
  $$('.nb-run',root).forEach((b,i)=>b.onclick=()=>{const my=++run;exec(i,()=>my===run&&root.isConnected);});
  $('[data-a=all]',root).onclick=async()=>{const my=++run,alive=()=>my===run&&root.isConnected;for(let i=0;i<cells.length;i++){if(!await exec(i,alive))return;await sleep(250);}};
  $('[data-a=clear]',root).onclick=()=>{run++;count=0;$$('.nb-out,.nb-g.out',root).forEach(x=>{if(!x.closest('details'))x.remove();});$$('.nb-cell .nb-g:not(.out)',root).forEach(g=>g.textContent='In [ ]:');$$('.nb-code',root).forEach(c=>c.classList.remove('running'));};
}

/* 7 — chart chooser */
function demoCharts(root){
  const X0=42,X1=345,Y0=185,Y1=18;
  const axis=(max,ticks)=>ticks.map(t=>{const y=Y0-(t/max)*(Y0-Y1);return`<line x1="${X0}" x2="${X1}" y1="${y}" y2="${y}" class="grid-l"/><text x="${X0-8}" y="${y+4}" class="ax" text-anchor="end">${t}</text>`;}).join('')+`<line x1="${X0}" x2="${X1}" y1="${Y0}" y2="${Y0}" class="axl"/>`;
  function bar(){const d=[['Phones',72],['Laptops',48],['Tablets',30],['Watches',22]],max=80,w=(X1-X0)/d.length;
    return axis(max,[0,20,40,60,80])+d.map(([k,v],i)=>{const h=v/max*(Y0-Y1),x=X0+i*w+w*.2,bw=w*.6;return`<rect class="bar" x="${x}" y="${Y0-h}" width="${bw}" height="${h}" rx="5" style="fill:${i===0?'var(--accent)':'var(--edge)'};animation-delay:${i*.12}s"/><text x="${x+bw/2}" y="${Y0-h-6}" class="val" text-anchor="middle" style="animation-delay:${.6+i*.12}s">${v}</text><text x="${x+bw/2}" y="${Y0+15}" class="ax" text-anchor="middle">${k}</text>`;}).join('');}
  function line(){const m=['Jan','Feb','Mar','Apr','May','Jun'],v=[32,45,38,56,61,74],max=80,st=(X1-X0-24)/(m.length-1);
    const p=v.map((y,i)=>[X0+12+i*st,Y0-y/max*(Y0-Y1)]),d='M'+p.map(q=>q.join(',')).join(' L');
    return axis(max,[0,20,40,60,80])+`<path class="area" d="${d} L${p[5][0]},${Y0} L${p[0][0]},${Y0} Z"/><path class="ln" d="${d}"/>`+p.map((q,i)=>`<circle class="pt" cx="${q[0]}" cy="${q[1]}" r="4.5" style="fill:#fff;stroke:var(--accent);stroke-width:2.5;animation-delay:${1+i*.08}s"/>`).join('')+m.map((k,i)=>`<text x="${p[i][0]}" y="${Y0+15}" class="ax" text-anchor="middle">${k}</text>`).join('');}
  function donut(){const d=[['Online',55,'var(--accent)'],['In-store',30,'var(--teal)'],['Partner',15,'var(--amber)']],r=64,Cc=2*Math.PI*r;let acc=0,s='<g transform="rotate(-90 115 105)">';
    d.forEach(([k,v,c],i)=>{const len=v/100*Cc-3;s+=`<circle class="seg" cx="115" cy="105" r="${r}" fill="none" stroke-width="30" style="stroke:${c};stroke-dasharray:0 ${Cc};stroke-dashoffset:${-acc}" data-len="${len}" data-c="${Cc}" data-delay="${i*380}"/>`;acc+=v/100*Cc;});
    return s+`</g><text x="115" y="104" text-anchor="middle" class="big">55%</text><text x="115" y="121" text-anchor="middle" class="ax">online</text>`+d.map(([k,v,c],i)=>`<g class="lg" style="animation-delay:${.3+i*.35}s"><rect x="228" y="${72+i*28}" width="13" height="13" rx="3" style="fill:${c}"/><text x="248" y="${83+i*28}" class="lt">${k} · ${v}%</text></g>`).join('');}
  function scatter(){let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;const pts=[];
    for(let i=0;i<26;i++){const x=5+rnd()*90;pts.push([x,Math.max(4,Math.min(96,.75*x+12+(rnd()-.5)*30))]);}
    const sx=x=>X0+x/100*(X1-X0),sy=y=>Y0-y/100*(Y0-Y1);
    return axis(100,[0,25,50,75,100])+pts.map((p,i)=>`<circle class="pt" cx="${sx(p[0])}" cy="${sy(p[1])}" r="5" style="fill:var(--accent);opacity:.75;animation-delay:${i*.04}s"/>`).join('')+`<path class="trend" d="M${sx(0)},${sy(12)} L${sx(100)},${sy(87)}"/><text x="${X1}" y="${Y0+15}" class="ax" text-anchor="end">Ad spend →</text><text x="${X0+4}" y="${Y1+4}" class="ax">↑ Sales</text>`;}
  function hist(){const c=[3,8,15,22,18,11,6,3,1],max=25,w=(X1-X0)/c.length;
    return axis(max,[0,5,10,15,20,25])+c.map((v,i)=>{const h=v/max*(Y0-Y1);return`<rect class="bar" x="${X0+i*w+.5}" y="${Y0-h}" width="${w-1}" height="${h}" style="fill:var(--teal);animation-delay:${i*.07}s"/>`;}).join('')+[0,2,4,6,8].map(i=>`<text x="${X0+i*w}" y="${Y0+15}" class="ax" text-anchor="middle">$${i*20}</text>`).join('')+`<text x="${X1}" y="${Y0+15}" class="ax" text-anchor="end">order value</text>`;}
  const T=[
    {q:'How do categories compare?',n:'Bar chart',u:'Comparing amounts across categories: products, regions, teams. Sort the bars so the ranking is instant.',a:'Starting the value axis above zero. Bar length is the value, so a cut axis exaggerates differences.',f:bar},
    {q:'How does it change over time?',n:'Line chart',u:'Trends across time: daily users, monthly revenue. Time always runs left → right.',a:'More than 4–5 lines on one chart (“spaghetti”). Highlight one, grey the rest.',f:line},
    {q:'What share of the whole?',n:'Donut / pie chart',u:'Parts of a whole that add to 100%, with 2–4 slices that differ clearly.',a:'Many slices or similar sizes. People can’t compare angles well; use a bar chart instead.',f:donut},
    {q:'Are two things related?',n:'Scatter plot',u:'The relationship between two numbers: ad spend vs. sales, price vs. demand. Add a trend line.',a:'Claiming causation. A pattern shows correlation; it doesn’t prove one thing causes the other.',f:scatter},
    {q:'How are values spread out?',n:'Histogram',u:'The distribution of one number: order values, delivery times, ages. Shows skew and outliers.',a:'Too few or too many bins, which hides the shape. Try a few bin sizes.',f:hist}
  ];
  root.innerHTML=`<div class="chart-tabs">${T.map((t,i)=>`<button class="tab" data-i="${i}">${t.q}</button>`).join('')}</div>
  <div class="chart-stage"><svg viewBox="0 0 360 205" class="chart-svg" role="img" aria-label="Animated example chart"></svg><div class="chart-info"></div></div>
  <div class="controls"><span class="hint">Pick a question. The right chart follows from the question you’re answering.</span></div>`;
  const svg=$('.chart-svg',root),info=$('.chart-info',root),tabs=$$('.tab',root);
  let cur=0,auto=true;
  function show(i){
    cur=i;tabs.forEach((t,j)=>t.classList.toggle('on',j===i));
    svg.innerHTML=T[i].f();
    $$('.ln,.trend',svg).forEach(p=>{const L=p.getTotalLength();p.style.strokeDasharray=p.classList.contains('trend')?'':L;if(!p.classList.contains('trend')){p.style.strokeDashoffset=L;p.classList.add('draw');}else{p.style.opacity=0;p.style.transition='opacity .6s';later(()=>p.style.opacity=1,1300);}});
    $$('.seg',svg).forEach(s=>later(()=>{s.style.transition='stroke-dasharray .7s ease';const L=+s.dataset.len,C=+s.dataset.c;s.style.strokeDasharray=`${L} ${C-L}`;},60+ +s.dataset.delay));
    info.style.animation='none';info.offsetHeight;info.style.animation='';
    info.innerHTML=`<div class="ci-name">${T[i].n}</div><p><span class="lbl ok">Use it for</span>${T[i].u}</p><p><span class="lbl no">Watch out for</span>${T[i].a}</p>`;
  }
  tabs.forEach(t=>t.onclick=()=>{auto=false;show(+t.dataset.i);});
  show(0);
  every(()=>{if(auto)show((cur+1)%T.length);},5500);
}

/* 8 — dashboard KPIs + declutter */
function demoDash(root){
  const K=[['Revenue',1240000,v=>'$'+(v/1e6).toFixed(2)+'M','▲ 12%',[4,5,5,6,7,6,8,9]],['Orders',8432,v=>fmt(Math.round(v)),'▲ 8%',[5,6,5,7,7,8,8,9]],['Conversion',3.8,v=>v.toFixed(1)+'%','▲ 0.4 pts',[6,5,6,6,7,7,7,8]],['Avg order',147.06,v=>'$'+v.toFixed(2),'▲ 4%',[6,6,7,6,7,7,8,8]]];
  const D=[['Laptops',[60,62,61,63,60,58]],['Phones',[40,45,52,58,66,72]],['Tablets',[30,28,31,29,27,26]],['Watches',[15,18,17,20,22,21]],['Headphones',[25,24,26,25,28,27]]];
  const cols=['var(--red)','var(--s1)','var(--amber)','var(--green)','var(--s2)'];
  const sx=i=>44+i*50,sy=v=>170-v/80*150;
  let svg=`<rect class="bgbox" x="40" y="14" width="262" height="160"/>`;
  [0,20,40,60,80].forEach(t=>svg+=`<line class="gl" x1="40" x2="302" y1="${sy(t)}" y2="${sy(t)}"/><text class="ax" x="34" y="${sy(t)+4}" text-anchor="end">${t}</text>`);
  ['Jan','Feb','Mar','Apr','May','Jun'].forEach((m,i)=>svg+=`<text class="ax" x="${sx(i)}" y="188" text-anchor="middle">${m}</text>`);
  D.forEach(([k,v],li)=>{svg+=`<polyline class="sl l${li}" points="${v.map((y,i)=>sx(i)+','+sy(y)).join(' ')}"/>`;v.forEach((y,i)=>svg+=`<circle class="mk" cx="${sx(i)}" cy="${sy(y)}" r="3.5" style="fill:${cols[li]}"/>`);});
  svg+=`<text class="dl" x="${sx(5)+8}" y="${sy(72)+4}" style="fill:var(--accent);font-weight:800;font-size:12px">Phones</text><text class="dl" x="${sx(5)+8}" y="${sy(58)+4}" style="fill:var(--muted);font-weight:700;font-size:12px">Laptops</text><text class="dl" x="${sx(5)+8}" y="${sy(25)+4}" style="fill:var(--muted);font-size:10.5px">Others</text>`;
  svg+=`<g class="ann"><circle cx="${sx(4)}" cy="${sy(66)}" r="9" style="fill:none;stroke:var(--accent);stroke-width:2"/><text x="${sx(4)-14}" y="${sy(66)-16}" text-anchor="end" style="font-size:11px;font-weight:700;fill:var(--accent)">Overtakes in May</text></g>`;
  root.innerHTML=`<div class="kpis">${K.map((k,i)=>`<div class="kpi"><span>${k[0]}</span><b data-k="${i}">0</b><em>${k[3]}</em><svg viewBox="0 0 100 30" preserveAspectRatio="none"><polyline points="${k[4].map((v,j)=>(j*100/7).toFixed(1)+','+(28-v*2.7).toFixed(1)).join(' ')}"/></svg></div>`).join('')}</div>
  <div class="story"><div class="story-title"><span class="t-bad">Sales by Product (Units), January–June</span><span class="t-good">Phones overtook laptops in May</span></div>
  <div class="story-sub">Units sold per month (thousands)</div>
  <svg viewBox="0 0 360 196">${svg}</svg>
  <div class="lgd">${D.map((d,i)=>`<span><i style="background:${cols[i]}"></i>${d[0]}</span>`).join('')}</div></div>
  <div class="controls"><button class="btn sm" data-a="tog">Declutter this chart</button><button class="btn sm ghost" data-a="replay">Replay KPIs</button><span class="hint">Same data, different message.</span></div>`;
  const story=$('.story',root),tog=$('[data-a=tog]',root);
  let run=0;
  function kpis(){const my=++run,alive=()=>my===run&&root.isConnected;
    K.forEach((k,i)=>countUp($(`[data-k="${i}"]`,root),k[1],1400,k[2],alive));
    $$('.kpi polyline',root).forEach((p,i)=>{const L=p.getTotalLength?p.getTotalLength():200;p.style.transition='none';p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.getBoundingClientRect();p.style.transition=`stroke-dashoffset 1.4s ${i*.12}s ease`;p.style.strokeDashoffset=0;});}
  tog.onclick=()=>{story.classList.toggle('clean');tog.textContent=story.classList.contains('clean')?'Show the cluttered version':'Declutter this chart';};
  $('[data-a=replay]',root).onclick=kpis;
  kpis();
  later(()=>{if(!story.classList.contains('clean'))tog.click();},3200);
}

/* 9 — career roadmap */
function demoRoadmap(root){
  const R=[
    ['Weeks 1–2','Spreadsheets','Formulas, pivot tables, charts. Mini-project: analyze your own monthly spending.'],
    ['Weeks 3–4','Statistics','Averages, spread, distributions, correlation and A/B-test basics.'],
    ['Weeks 5–7','SQL','Filtering, aggregation, JOINs, then window functions. Practise a little every day.'],
    ['Weeks 8–10','Python + pandas','Load, clean and analyze real datasets in a free notebook like Google Colab.'],
    ['Weeks 11–12','Dashboards & storytelling','Build one dashboard in Power BI, Tableau Public or Looker Studio.'],
    ['Weeks 13–14','Portfolio','2–3 end-to-end projects with clear write-ups, published on GitHub.'],
    ['Week 15 +','Apply','Tailor your résumé to each role, practise SQL interviews, and share your projects.']
  ];
  root.innerHTML=`<div class="road">${R.map((r,i)=>`<div class="rstep${i===R.length-1?' last':''}" data-n="${i+1}" style="animation-delay:${.15+i*.3}s"><small>${r[0]}</small><b>${r[1]}</b><p>${r[2]}</p></div>`).join('')}</div>
  <div class="controls"><button class="btn sm ghost" data-a="replay">Replay animation</button><span class="hint">A realistic pace at 1–2 hours a day.</span></div>`;
  $('[data-a=replay]',root).onclick=()=>demoRoadmap(root);
}

