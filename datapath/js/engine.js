/* =========================================================
   DataPath animation engine
   Every topic animation is a "scene": a type + a list of steps.
   Each step has `say` (the narration) plus changes to apply.
   Types: grid (tables + code), flow (diagrams), chart, sort, cards
   ========================================================= */
const ENG = {};

function holdTime(s){ const n = (s.say||'').replace(/<[^>]+>/g,'').length; return s.ms || Math.max(2400, Math.min(7000, 1500 + n*38)); }

function mountPlayer(root, spec){
  const eng = ENG[spec.type];
  const N = spec.steps.length;
  root.innerHTML = `<div class="ap" tabindex="0" aria-label="Step-by-step animation. Use left and right arrow keys to move between steps.">
    <div class="ap-stage"></div>
    <div class="ap-cap"><span class="ap-n"></span><p aria-live="polite"></p></div>
    <div class="ap-ctl">
      <button class="ap-b prev" aria-label="Previous step"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M9 2L4 7l5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <button class="ap-b play"></button>
      <button class="ap-b next" aria-label="Next step"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M5 2l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <div class="ap-dots">${spec.steps.map((_,i)=>`<button data-i="${i}" aria-label="Go to step ${i+1}"></button>`).join('')}</div>
    </div></div>`;
  const ap = $('.ap',root), stage = $('.ap-stage',root), cap = $('.ap-cap p',root), num = $('.ap-n',root);
  const dots = $$('.ap-dots button',root), playB = $('.play',root), prevB = $('.prev',root), nextB = $('.next',root);
  const ctx = eng.init(stage, spec);
  let cur = -1, token = 0, playing = false, playId = 0;

  function ui(){
    num.textContent = `Step ${cur+1} of ${N}`;
    cap.innerHTML = spec.steps[cur].say || '';
    cap.style.animation='none'; cap.offsetHeight; cap.style.animation='';
    dots.forEach((d,i)=>{ d.classList.toggle('on', i===cur); d.classList.toggle('seen', i<cur); });
    prevB.disabled = cur<=0; nextB.disabled = cur>=N-1;
    playB.innerHTML = playing ? '<svg width="12" height="12" viewBox="0 0 12 12"><rect x="2" y="1.5" width="3" height="9" rx="1" fill="currentColor"/><rect x="7" y="1.5" width="3" height="9" rx="1" fill="currentColor"/></svg> Pause'
      : (cur>=N-1 ? '<svg width="12" height="12" viewBox="0 0 12 12"><path d="M10 6a4 4 0 1 1-1.2-2.85M10 1.5v2.7H7.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg> Replay' : '<svg width="12" height="12" viewBox="0 0 12 12"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor"/></svg> Play');
  }
  async function go(k, animate){
    const my = ++token, alive = ()=> my===token && root.isConnected;
    if(!(animate && k===cur+1)){
      stage.classList.add('instant'); eng.reset(ctx);
      const upto = animate ? k-1 : k;
      for(let i=0;i<=upto;i++) eng.apply(ctx, spec.steps[i], false, alive);
      stage.offsetHeight;
      if(!animate){ cur=k; ui(); requestAnimationFrame(()=>requestAnimationFrame(()=>stage.classList.remove('instant'))); return true; }
      stage.classList.remove('instant'); stage.offsetHeight;
    }
    cur = k; ui();
    await eng.apply(ctx, spec.steps[k], !RM, alive);
    return alive();
  }
  async function play(){
    const me = ++playId; playing = true;
    const start = (cur<0 || cur>=N-1) ? 0 : cur+1;
    if(!await go(start, true)) return;
    while(playing && me===playId){
      await sleep(holdTime(spec.steps[cur]));
      if(!playing || me!==playId || !root.isConnected) return;
      if(cur>=N-1){ playing=false; ui(); return; }
      if(!await go(cur+1, true)) return;
    }
  }
  const stop = ()=>{ playing=false; playId++; };
  playB.onclick = ()=>{ if(playing){ stop(); ui(); } else play(); };
  prevB.onclick = ()=>{ stop(); if(cur>0) go(cur-1,false); };
  nextB.onclick = ()=>{ stop(); if(cur<N-1) go(cur+1,true); };
  dots.forEach(d=>d.onclick=()=>{ stop(); const i=+d.dataset.i; go(i, i===cur+1); });
  ap.addEventListener('keydown', e=>{ if(e.key==='ArrowRight'){e.preventDefault();nextB.click();} if(e.key==='ArrowLeft'){e.preventDefault();prevB.click();} if(e.key===' '&&e.target===ap){e.preventDefault();playB.click();} });
  go(0,false);
  if('IntersectionObserver' in window && !RM){
    const io = new IntersectionObserver(es=>{ if(es[0].isIntersecting){ io.disconnect(); if(cur<=0 && !playing) play(); } },{threshold:.55});
    io.observe(ap);
  }
}

/* ---------- code highlighting ---------- */
function hlXL(s){ return esc(s).replace(/(&quot;.*?&quot;)/g,'<span class="str">$1</span>').replace(/(\$?[A-Z]{1,2}\$?\d+)/g,'<span class="ref">$1</span>').replace(/\b([A-Z][A-Z.]+)(?=\()/g,'<span class="fn">$1</span>'); }
function hlCode(s, lang){
  if(lang==='sql') return hlSQL(s).replace(/(--[^\n]*)/g,'<span class="cm">$1</span>');
  if(lang==='py') return hlPy(s).replace(/(#[^\n]*)/g,'<span class="cm">$1</span>');
  if(lang==='xl') return hlXL(s);
  return esc(s);
}
async function typeCode(pre, text, lang, alive){
  pre.classList.add('typing');
  const sp = text.length>160 ? 9 : text.length>80 ? 16 : 26;
  if(!await typeInto(pre, text, sp, alive)) return false;
  pre.classList.remove('typing'); pre.innerHTML = hlCode(text, lang); return true;
}

/* =========================================================
   GRID: tables, a code panel and a result panel
   addresses: "t.2.3" = table t, data row 2, column 3
              "t.2"   = whole row     "t..3" = whole column
              "t.h.3" = header cell
   ========================================================= */
ENG.grid = {
  init(st, spec){
    let h = '';
    if(spec.code) h += `<div class="g-code"><div class="g-code-l">${spec.codeLabel || {sql:'SQL query',py:'Python',xl:'Formula bar',txt:'Code'}[spec.code]}</div><pre class="g-pre"></pre></div>`;
    if(spec.tables) h += `<div class="g-tabs">${spec.tables.map(t=>`<div class="g-tw" style="flex:${t.flex||1} 1 ${t.basis||'240px'}">${t.name?`<div class="g-tn">${t.name}</div>`:''}<div class="scroll-x"><div class="g-t${t.xl?' xl':''}" data-t="${t.id}" style="min-width:${t.min||0}px"></div></div></div>`).join('')}</div>`;
    if(spec.out) h += `<div class="g-out"><div class="g-tn">${spec.outLabel||'Result'}</div><div class="g-ob"><div class="g-empty">Result appears here</div></div></div>`;
    st.innerHTML = h;
    return {spec, st, pre: $('.g-pre',st), ob: $('.g-ob',st)};
  },
  reset(c){
    (c.spec.tables||[]).forEach(t=>{ $(`.g-t[data-t="${t.id}"]`,c.st).innerHTML = gridTable(t); });
    if(c.pre) c.pre.innerHTML = '';
    if(c.ob) c.ob.innerHTML = '<div class="g-empty">Result appears here</div>';
  },
  async apply(c, s, anim, alive){
    const st = c.st;
    if(!s.keep) $$('.hl,.hit,.bad,.dim,.scanc',st).forEach(e=>e.classList.remove('hl','hit','bad','dim','scanc'));
    if(s.code!==undefined && c.pre){
      if(anim){ if(!await typeCode(c.pre, s.code, c.spec.code, alive)) return; await sleep(200); if(!alive()) return; }
      else c.pre.innerHTML = hlCode(s.code, c.spec.code);
    }
    for(const cls of ['scanc','hl','hit','bad','dim']){
      const list = s[cls==='scanc'?'scan':cls]; if(!list) continue;
      for(const a of list){
        gsel(st,a).forEach(e=>e.classList.add(cls));
        if(anim){ await sleep(cls==='scanc'?320:(list.length>8?45:120)); if(!alive()) return; if(cls==='scanc') gsel(st,a).forEach(e=>e.classList.remove('scanc')); }
      }
    }
    if(s.set) for(const [a,v] of Object.entries(s.set)){
      gsel(st,a).forEach(e=>{ e.textContent=v; if(anim){ e.classList.remove('flash'); e.offsetWidth; e.classList.add('flash'); } });
      if(anim){ await sleep(170); if(!alive()) return; }
    }
    if(s.hide) s.hide.forEach(a=>gsel(st,a).forEach(e=>e.classList.add('gone')));
    if(s.show) s.show.forEach(a=>gsel(st,a).forEach(e=>e.classList.remove('gone')));
    if(s.order) for(const [id,ord] of Object.entries(s.order)) gReorder(st,id,ord,anim);
    if(s.out!==undefined && c.ob){
      if(anim){ await sleep(260); if(!alive()) return; }
      c.ob.innerHTML = gridOut(s.out, anim);
    }
  }
};
function gridTable(t){
  const n = t.cols.length, cw = t.cw || `repeat(${n},minmax(58px,1fr))`, tmpl = t.xl ? `30px ${cw}` : cw;
  let h = '';
  if(t.xl) h += `<div class="gr gl" style="grid-template-columns:${tmpl}"><span></span>${t.cols.map((_,i)=>`<span>${String.fromCharCode(65+i)}</span>`).join('')}</div>`;
  h += `<div class="gr gh" style="grid-template-columns:${tmpl}">${t.xl?'<span class="rn">1</span>':''}${t.cols.map((v,i)=>`<span data-a="${t.id}.h.${i}" data-hc="${i}">${esc(v)}</span>`).join('')}</div>`;
  t.rows.forEach((r,ri)=>{
    h += `<div class="gr${(t.hidden||[]).includes(ri)?' gone':''}" style="grid-template-columns:${tmpl}" data-a="${t.id}.${ri}" data-r="${ri}">${t.xl?`<span class="rn">${ri+2}</span>`:''}${r.map((v,i)=>`<span data-a="${t.id}.${ri}.${i}" data-c="${i}"${typeof v==='number'?' class="n"':''}>${v===null?'<i class="null">NULL</i>':esc(v)}</span>`).join('')}</div>`;
  });
  return h;
}
function gsel(st,a){
  const p = a.split('.');
  if(p.length===3 && p[1]==='') return $$(`.g-t[data-t="${p[0]}"] [data-c="${p[2]}"], .g-t[data-t="${p[0]}"] [data-hc="${p[2]}"]`,st);
  return $$(`[data-a="${a}"]`,st);
}
function gReorder(st,id,ord,anim){
  const t = $(`.g-t[data-t="${id}"]`,st), rows = ord.map(i=>$(`[data-r="${i}"]`,t)).filter(Boolean);
  const first = anim ? rows.map(r=>r.getBoundingClientRect().top) : null;
  rows.forEach(r=>t.appendChild(r));
  if(anim){ rows.forEach((r,i)=>{ const d=first[i]-r.getBoundingClientRect().top; r.style.transition='none'; r.style.transform=`translateY(${d}px)`; }); t.offsetHeight; rows.forEach(r=>{ r.style.transition=''; r.style.transform=''; }); }
}
function gridOut(o, anim){
  if(o===null) return '<div class="g-empty">Result appears here</div>';
  if(typeof o==='string') return `<pre class="g-txt${anim?' in':''}">${esc(o)}</pre>`;
  const n=o.cols.length, cw=o.cw||`repeat(${n},minmax(58px,1fr))`;
  return `<div class="scroll-x"><div class="g-t out">`+`<div class="gr gh" style="grid-template-columns:${cw}">${o.cols.map(c=>`<span>${esc(c)}</span>`).join('')}</div>`+
    o.rows.map((r,i)=>`<div class="gr${anim?' in':''}" style="grid-template-columns:${cw};animation-delay:${i*.09}s">${r.map(v=>`<span${typeof v==='number'?' class="n"':''}>${v===null?'<i class="null">NULL</i>':esc(v)}</span>`).join('')}</div>`).join('')+`</div></div>${o.note?`<div class="g-note">${o.note}</div>`:''}`;
}

/* =========================================================
   FLOW: boxes positioned in % with connecting lines
   node: {id, t, s, x, y, w, hid, k}  link: [from, to, label]
   ========================================================= */
ENG.flow = {
  init(st, spec){
    const H = spec.h || 50;
    st.innerHTML = `<div class="fl" style="aspect-ratio:100/${H}"><svg class="fl-l" viewBox="0 0 100 ${H}" preserveAspectRatio="none"></svg><div class="fl-n"></div><i class="fl-tok"></i></div>`;
    return {spec, st, H, svg:$('svg',st), nb:$('.fl-n',st), tok:$('.fl-tok',st)};
  },
  reset(c){
    const {spec,H} = c, pos = {};
    spec.nodes.forEach(n=>pos[n.id]=n);
    c.svg.innerHTML = (spec.links||[]).map(([a,b])=>`<line data-l="${a}>${b}" x1="${pos[a].x}" y1="${pos[a].y*H/100}" x2="${pos[b].x}" y2="${pos[b].y*H/100}" vector-effect="non-scaling-stroke"/>`).join('');
    c.nb.innerHTML = spec.nodes.map(n=>`<div class="fnd${n.hid?' hid':''}${n.k?' k-'+n.k:''}" data-id="${n.id}" style="left:${n.x}%;top:${n.y}%;width:${n.w||20}%">${n.t?`<b>${n.t}</b>`:''}${n.s?`<small>${n.s}</small>`:''}<em class="fb"></em></div>`).join('')
      + (spec.links||[]).filter(l=>l[2]).map(([a,b,t])=>`<span class="fl-ll" data-ll="${a}>${b}" style="left:${(pos[a].x+pos[b].x)/2}%;top:${(pos[a].y+pos[b].y)/2}%">${t}</span>`).join('');
    c.tok.className='fl-tok';
    flLinks(c);
  },
  async apply(c, s, anim, alive){
    const nd = id=>$(`.fnd[data-id="${id}"]`,c.nb);
    if(!s.keep){ $$('.fnd.on,.fnd.bad',c.nb).forEach(e=>e.classList.remove('on','bad')); $$('line.act',c.svg).forEach(e=>e.classList.remove('act')); }
    (s.show||[]).forEach(id=>nd(id).classList.remove('hid'));
    (s.hide||[]).forEach(id=>nd(id).classList.add('hid'));
    flLinks(c);
    if(s.t) Object.entries(s.t).forEach(([id,v])=>{ const b=$('b',nd(id)); if(b) b.innerHTML=v; });
    if(s.sub) Object.entries(s.sub).forEach(([id,v])=>{ const b=$('small',nd(id)); if(b) b.innerHTML=v; });
    if(s.badge) Object.entries(s.badge).forEach(([id,v])=>{ const b=$('.fb',nd(id)); b.innerHTML=v; b.classList.toggle('show',!!v); });
    (s.done||[]).forEach(id=>nd(id).classList.add('done'));
    (s.undone||[]).forEach(id=>nd(id).classList.remove('done'));
    (s.link||[]).forEach(([a,b])=>{ const l=$(`line[data-l="${a}>${b}"]`,c.svg)||$(`line[data-l="${b}>${a}"]`,c.svg); if(l) l.classList.add('act'); });
    if(s.token && anim){
      const pos={}; c.spec.nodes.forEach(n=>pos[n.id]=n);
      for(const [a,b] of s.token){
        const tk=c.tok; tk.style.transition='none'; tk.style.left=pos[a].x+'%'; tk.style.top=pos[a].y+'%'; tk.classList.add('show'); tk.offsetWidth;
        tk.style.transition=''; tk.style.left=pos[b].x+'%'; tk.style.top=pos[b].y+'%';
        await sleep(720); if(!alive()) return;
        nd(b).classList.add('ping'); later(()=>nd(b)&&nd(b).classList.remove('ping'),500);
      }
      c.tok.classList.remove('show');
    }
    (s.on||[]).forEach(id=>nd(id).classList.add('on'));
    (s.bad||[]).forEach(id=>nd(id).classList.add('bad'));
  }
};
function flLinks(c){
  $$('line',c.svg).forEach(l=>{ const [a,b]=l.dataset.l.split('>'); const hid=$(`.fnd[data-id="${a}"]`,c.nb).classList.contains('hid')||$(`.fnd[data-id="${b}"]`,c.nb).classList.contains('hid'); l.classList.toggle('hid',hid); const lab=$(`.fl-ll[data-ll="${a}>${b}"]`,c.nb); if(lab) lab.classList.toggle('hid',hid); });
}

/* =========================================================
   CHART: bar | line | hist | scatter | dots | bell | pie
   Step keys merge into the chart state; hl/ref/note/shade
   reset each step unless keep:true.
   ========================================================= */
const CW=360, CH=214, CL=40, CR=14, CT=16, CB=34;
ENG.chart = {
  init(st, spec){
    st.innerHTML = `<div class="ch"><div class="ch-t"></div><div class="ch-note"></div><svg viewBox="0 0 ${CW} ${CH}" class="ch-svg" role="img"></svg><div class="ch-leg"></div></div>`;
    return {spec, st, svg:$('svg',st), tt:$('.ch-t',st), note:$('.ch-note',st), leg:$('.ch-leg',st), state:null, raf:0};
  },
  reset(c){ c.state=null; c.svg.innerHTML=''; c.tt.textContent=''; c.note.className='ch-note'; c.leg.innerHTML=''; cancelAnimationFrame(c.raf); },
  async apply(c, s, anim, alive){
    const prev = c.state;
    const base = prev ? Object.assign({}, prev) : (({type,steps,...rest})=>rest)(c.spec);
    const perStep = ['hl','ref','note','shade','mark'];
    if(!s.keep) perStep.forEach(k=>delete base[k]);
    ['kind','cats','vals','vals2','pts','yMax','yMin','xMax','gray','title','labels','box','mu','sd','trend','xl','yl','legend','colors','unit','hl','ref','note','shade','mark','s2label','fmt'].forEach(k=>{ if(s[k]!==undefined) base[k]=s[k]; });
    c.state = base;
    c.tt.innerHTML = base.title||''; c.tt.classList.toggle('show',!!base.title);
    if(base.note){ c.note.innerHTML=base.note; c.note.className='ch-note show'; } else c.note.className='ch-note';
    c.leg.innerHTML = base.legend ? base.legend.map(([t,col])=>`<span><i style="background:${col}"></i>${t}</span>`).join('') : '';
    cancelAnimationFrame(c.raf);
    const canTween = anim && prev && prev.kind===base.kind && ['bar','line','hist','bell','dots'].includes(base.kind)
      && (!base.vals || (prev.vals && prev.vals.length===base.vals.length));
    if(canTween){
      const t0=performance.now(), D=650;
      const from = {vals:prev.vals, vals2:prev.vals2, yMin:prev.yMin||0, yMax:prev.yMax, mu:prev.mu, sd:prev.sd};
      const frame = t=>{
        if(!alive()) return;
        const p=Math.min(1,(t-t0)/D), e=1-Math.pow(1-p,3), L=(a,b)=>a==null||b==null?b:a+(b-a)*e;
        const st=Object.assign({},base,{
          vals: base.vals&&from.vals ? base.vals.map((v,i)=>L(from.vals[i],v)) : base.vals,
          vals2: base.vals2&&from.vals2&&from.vals2.length===base.vals2.length ? base.vals2.map((v,i)=>L(from.vals2[i],v)) : base.vals2,
          yMin: L(from.yMin, base.yMin||0), yMax: base.yMax!=null&&from.yMax!=null?L(from.yMax,base.yMax):base.yMax,
          mu: L(from.mu, base.mu), sd: L(from.sd, base.sd)
        });
        c.svg.innerHTML = drawChart(st, false);
        if(p<1) c.raf=requestAnimationFrame(frame);
      };
      c.raf=requestAnimationFrame(frame);
    } else {
      c.svg.innerHTML = drawChart(base, anim && (!prev || prev.kind!==base.kind));
    }
  }
};
function niceMax(v){ if(v<=0) return 1; const p=Math.pow(10,Math.floor(Math.log10(v))), m=v/p; return ([1,1.2,1.6,2,2.4,3,4,5,6,8,10].find(x=>m<=x+1e-9))*p; }
function fmtN(v,f){ if(f==='k') return (v>=1000?(v/1000).toFixed(v>=10000?0:1)+'k':Math.round(v)); if(f==='%') return Math.round(v)+'%'; if(f==='1') return (+v).toFixed(1); return Math.round(v).toLocaleString('en-US'); }
function drawChart(s, enter){
  const axN=v=>s.fmt==='k'?fmtN(v,'k'):(Math.abs(v-Math.round(v))<1e-6?Math.round(v).toLocaleString('en-US'):(+v).toFixed(1));
  const k=s.kind, E=enter?' enter':'';
  const accent='var(--accent)', soft='var(--edge)', grayc='var(--line)';
  const hl=s.hl||[];
  let o='';
  const yAxis=(lo,hi,ticks)=>{ let r=''; for(let i=0;i<=ticks;i++){ const v=lo+(hi-lo)*i/ticks, y=CH-CB-(CH-CB-CT)*i/ticks; r+=`<line x1="${CL}" x2="${CW-CR}" y1="${y}" y2="${y}" class="c-grid"/><text x="${CL-7}" y="${y+3.5}" class="c-ax" text-anchor="end">${axN(v)}</text>`; } return r; };
  const ylab = s.yl?`<text x="${CL-4}" y="${CT-5}" class="c-ax" text-anchor="start">${s.yl}</text>`:'';
  const xlab = s.xl?`<text x="${CW-CR}" y="${CH-3}" class="c-ax" text-anchor="end">${s.xl}</text>`:'';
  if(k==='bar'||k==='hist'){
    const n=s.vals.length, lo=s.yMin||0, hi=s.yMax||niceMax(Math.max(...s.vals)*1.12);
    const Y=v=>CH-CB-(CH-CB-CT)*(Math.max(lo,Math.min(hi,v))-lo)/(hi-lo);
    const band=(CW-CL-CR)/n, bw=k==='hist'?band-1.5:band*.62;
    o+=yAxis(lo,hi,4);
    s.vals.forEach((v,i)=>{
      const x=CL+i*band+(band-bw)/2, y=Y(v), h=Math.max(0,Y(lo)-y);
      const col=s.colors?s.colors[i]:hl.includes(i)?accent:(s.gray?grayc:(hl.length?soft:accent));
      o+=`<rect class="cb${E}" x="${x}" y="${y}" width="${bw}" height="${h}" rx="${k==='hist'?1.5:4}" style="fill:${col};animation-delay:${i*.06}s"/>`;
      if(s.labels!==false && n<=12) o+=`<text x="${x+bw/2}" y="${y-5}" class="c-val${E}" text-anchor="middle" style="animation-delay:${.4+i*.06}s">${fmtN(v,s.fmt)}</text>`;
      if(s.cats) o+=`<text x="${x+bw/2}" y="${CH-CB+14}" class="c-ax" text-anchor="middle">${s.cats[i]}</text>`;
    });
    if(lo>0) o+=`<path d="M${CL-4},${CH-CB-6} l8,-4 m-8,8 l8,-4" class="c-brk"/>`;
    (s.ref||[]).forEach(r=>{ const y=Y(r.v); o+=`<line x1="${CL}" x2="${CW-CR}" y1="${y}" y2="${y}" class="c-ref" style="stroke:${r.c||'var(--amber)'}"/><text x="${CW-CR}" y="${y-5}" class="c-refl" text-anchor="end" style="fill:${r.c||'var(--amber-ink)'}">${r.t}</text>`; });
  }
  if(k==='line'){
    const all=[...s.vals,...(s.vals2||[])], lo=s.yMin||0, hi=s.yMax||niceMax(Math.max(...all)*1.12), n=s.vals.length;
    const X=i=>CL+14+i*(CW-CL-CR-28)/(n-1), Y=v=>CH-CB-(CH-CB-CT)*(v-lo)/(hi-lo);
    o+=yAxis(lo,hi,4);
    const path=a=>'M'+a.map((v,i)=>`${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' L');
    if(!s.vals2) o+=`<path d="${path(s.vals)} L${X(n-1)},${Y(lo)} L${X(0)},${Y(lo)} Z" class="c-area${E}"/>`;
    if(s.vals2) o+=`<path d="${path(s.vals2)}" class="c-line2${E}" pathLength="1"/>`;
    o+=`<path d="${path(s.vals)}" class="c-line${E}" pathLength="1" style="stroke:${s.gray?grayc:accent}"/>`;
    s.vals.forEach((v,i)=>{ const on=hl.includes(i); o+=`<circle cx="${X(i)}" cy="${Y(v)}" r="${on?6:3.5}" class="c-pt${E}${on?' on':''}" style="animation-delay:${.8+i*.05}s"/>`; if(on) o+=`<text x="${X(i)}" y="${Y(v)-11}" class="c-val" text-anchor="middle">${fmtN(v,s.fmt)}</text>`; });
    if(s.cats) s.cats.forEach((t,i)=>{ if(n<=12||i%2===0) o+=`<text x="${X(i)}" y="${CH-CB+14}" class="c-ax" text-anchor="middle">${t}</text>`; });
    (s.ref||[]).forEach(r=>{ const y=Y(r.v); o+=`<line x1="${CL}" x2="${CW-CR}" y1="${y}" y2="${y}" class="c-ref" style="stroke:${r.c||'var(--amber)'}"/><text x="${CW-CR}" y="${y-5}" class="c-refl" text-anchor="end" style="fill:${r.c||'var(--amber-ink)'}">${r.t}</text>`; });
    if(s.mark!=null){ const x=X(s.mark); o+=`<line x1="${x}" x2="${x}" y1="${CT}" y2="${CH-CB}" class="c-ref" style="stroke:var(--red)"/>`; }
  }
  if(k==='scatter'){
    const xm=s.xMax||100, ym=s.yMax||100, X=v=>CL+(CW-CL-CR)*v/xm, Y=v=>CH-CB-(CH-CB-CT)*v/ym;
    o+=yAxis(0,ym,4);
    for(let i=0;i<=4;i++) o+=`<text x="${X(xm*i/4)}" y="${CH-CB+14}" class="c-ax" text-anchor="middle">${axN(xm*i/4)}</text>`;
    s.pts.forEach((p,i)=>{ o+=`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${hl.includes(i)?6.5:4.5}" class="c-pt fill${E}${hl.includes(i)?' bad':''}" style="animation-delay:${i*.025}s"/>`; });
    if(s.trend){ const n=s.pts.length, mx=s.pts.reduce((a,p)=>a+p[0],0)/n, my=s.pts.reduce((a,p)=>a+p[1],0)/n; const b=s.pts.reduce((a,p)=>a+(p[0]-mx)*(p[1]-my),0)/s.pts.reduce((a,p)=>a+(p[0]-mx)**2,0), a0=my-b*mx; const y0=a0, y1=a0+b*xm; o+=`<path d="M${X(0)},${Y(Math.max(0,Math.min(ym,y0)))} L${X(xm)},${Y(Math.max(0,Math.min(ym,y1)))}" class="c-trend${enter?' enter':''}" pathLength="1"/>`; }
  }
  if(k==='dots'){
    const xm=s.xMax||100, X=v=>CL-14+(CW-CL-CR+14)*v/xm, base=CH-CB;
    o+=`<line x1="${X(0)}" x2="${X(xm)}" y1="${base}" y2="${base}" class="c-axl"/>`;
    for(let i=0;i<=5;i++) o+=`<text x="${X(xm*i/5)}" y="${base+16}" class="c-ax" text-anchor="middle">${fmtN(xm*i/5)}</text>`;
    const sorted=[...s.vals].sort((a,b)=>a-b), q=p=>{const pos=(sorted.length-1)*p,l=Math.floor(pos),h=Math.ceil(pos);return sorted[l]+(sorted[h]-sorted[l])*(pos-l);};
    const q1=q(.25),q3=q(.75),iq=q3-q1,lo=q1-1.5*iq,hi=q3+1.5*iq;
    const stack={}; s.vals.forEach((v,i)=>{ const b=Math.round(v/(xm/45)); stack[b]=(stack[b]||0)+1; const out=s.box&&(v<lo||v>hi);
      o+=`<circle cx="${X(v)}" cy="${base-8-(stack[b]-1)*12}" r="5.2" class="c-pt fill${E}${out||hl.includes(i)?' bad':''}" style="animation-delay:${i*.03}s"/>`; });
    if(s.box){ const y=CT+26, wl=Math.min(...s.vals.filter(v=>v>=lo)), wh=Math.max(...s.vals.filter(v=>v<=hi));
      o+=`<g class="c-box${E}"><line x1="${X(wl)}" x2="${X(q1)}" y1="${y}" y2="${y}"/><line x1="${X(q3)}" x2="${X(wh)}" y1="${y}" y2="${y}"/><line x1="${X(wl)}" x2="${X(wl)}" y1="${y-7}" y2="${y+7}"/><line x1="${X(wh)}" x2="${X(wh)}" y1="${y-7}" y2="${y+7}"/><rect x="${X(q1)}" y="${y-13}" width="${X(q3)-X(q1)}" height="26" rx="3"/><line x1="${X(q(.5))}" x2="${X(q(.5))}" y1="${y-13}" y2="${y+13}" class="med"/>
      <text x="${X(q1)}" y="${y-18}" class="c-ax" text-anchor="middle">Q1</text><text x="${X(q3)}" y="${y-18}" class="c-ax" text-anchor="middle">Q3</text></g>`; }
    (s.ref||[]).forEach((r,j)=>{ const x=X(r.v), ty=CT+(s.box?44:6)+j*14; o+=`<line x1="${x}" x2="${x}" y1="${ty+4}" y2="${base}" class="c-ref" style="stroke:${r.c||'var(--accent)'}"/><text x="${Math.max(CL,Math.min(CW-CR-20,x))}" y="${ty}" class="c-refl" text-anchor="middle" style="fill:${r.c||'var(--accent)'}">${r.t}</text>`; });
  }
  if(k==='bell'){
    const mu=s.mu??50, sd=s.sd??10, lo=mu-4*sd, hi=mu+4*sd, X=v=>CL-14+(CW-CL-CR+14)*(v-lo)/(hi-lo), base=CH-CB;
    const pdf=v=>Math.exp(-((v-mu)**2)/(2*sd*sd)), Y=p=>base-(base-CT-14)*p;
    let d=''; for(let i=0;i<=120;i++){ const v=lo+(hi-lo)*i/120; d+=(i?' L':'M')+X(v).toFixed(1)+','+Y(pdf(v)).toFixed(1); }
    if(s.shade){ const [a,b]=s.shade; let sd2=`M${X(mu+a*sd)},${base}`; for(let i=0;i<=60;i++){ const v=mu+(a+(b-a)*i/60)*sd; sd2+=` L${X(v).toFixed(1)},${Y(pdf(v)).toFixed(1)}`; } sd2+=` L${X(mu+b*sd)},${base} Z`;
      const pct={1:'68%',2:'95%',3:'99.7%'}[Math.round(b)]; o+=`<path d="${sd2}" class="c-shade"/>`+(a===-b&&pct?`<text x="${X(mu)}" y="${base-14}" class="c-big" text-anchor="middle">${pct}</text>`:''); }
    o+=`<path d="${d}" class="c-line${E}" pathLength="1"/><line x1="${X(lo)}" x2="${X(hi)}" y1="${base}" y2="${base}" class="c-axl"/>`;
    for(let k2=-3;k2<=3;k2++) o+=`<text x="${X(mu+k2*sd)}" y="${base+15}" class="c-ax" text-anchor="middle">${k2===0?'μ':(k2>0?'+':'−')+(Math.abs(k2)+'σ')}</text>`;
    (s.ref||[]).forEach(r=>{ const x=X(r.v); o+=`<line x1="${x}" x2="${x}" y1="${CT}" y2="${base}" class="c-ref" style="stroke:${r.c||'var(--red)'}"/><text x="${x+4}" y="${CT+8}" class="c-refl" style="fill:${r.c||'var(--red)'}">${r.t}</text>`; });
  }
  if(k==='pie'){
    const cx=110, cy=CH/2+2, R=78, r0=44, tot=s.vals.reduce((a,b)=>a+b,0), cols=s.colors||['var(--accent)','var(--teal)','var(--amber)','var(--red)','var(--muted)','var(--s2)'];
    let a0=-Math.PI/2;
    s.vals.forEach((v,i)=>{ const a1=a0+2*Math.PI*v/tot, big=a1-a0>Math.PI?1:0, off=hl.includes(i)?8:0, mid=(a0+a1)/2, dx=Math.cos(mid)*off, dy=Math.sin(mid)*off;
      const P=(a,r)=>`${(cx+dx+Math.cos(a)*r).toFixed(2)},${(cy+dy+Math.sin(a)*r).toFixed(2)}`;
      o+=`<path d="M${P(a0,R)} A${R},${R} 0 ${big} 1 ${P(a1,R)} L${P(a1,r0)} A${r0},${r0} 0 ${big} 0 ${P(a0,r0)} Z" class="c-seg${E}" style="fill:${s.gray&&!hl.includes(i)?grayc:cols[i%cols.length]};animation-delay:${i*.12}s"/>`;
      o+=`<rect x="214" y="${46+i*24}" width="12" height="12" rx="3" style="fill:${s.gray&&!hl.includes(i)?grayc:cols[i%cols.length]}"/><text x="232" y="${56+i*24}" class="c-lt">${s.cats[i]} · ${Math.round(v/tot*100)}%</text>`;
      a0=a1; });
  }
  return o+ylab+xlab;
}

/* =========================================================
   SORT: chips start in a tray and move into labelled buckets
   items: [{t:'Eye colour', b:0}]   step: {move:[0,3] | 'all', on:[1]}
   ========================================================= */
ENG.sort = {
  init(st, spec){
    st.innerHTML = `<div class="so"><div class="so-tray"></div><div class="so-bk" style="grid-template-columns:repeat(${spec.buckets.length},minmax(0,1fr))">${spec.buckets.map((b,i)=>{const o=typeof b==='string'?{t:b}:b;return`<div class="so-b" data-b="${i}"><div class="so-bh"><b>${o.t}</b>${o.s?`<small>${o.s}</small>`:''}</div><div class="so-bi"></div></div>`;}).join('')}</div></div>`;
    return {spec, st, tray:$('.so-tray',st)};
  },
  reset(c){ c.tray.innerHTML = c.spec.items.map((it,i)=>`<span class="chip" data-i="${i}">${it.t}</span>`).join(''); $$('.so-bi',c.st).forEach(b=>b.innerHTML=''); },
  async apply(c, s, anim, alive){
    if(!s.keep) $$('.chip.on',c.st).forEach(e=>e.classList.remove('on'));
    const idx = s.move==='all' ? c.spec.items.map((_,i)=>i) : (s.move||[]);
    for(const i of idx){
      const ch=$(`.chip[data-i="${i}"]`,c.st); if(!ch) continue;
      const dest=$(`.so-b[data-b="${c.spec.items[i].b}"] .so-bi`,c.st); if(ch.parentNode===dest) continue;
      const r0=anim?ch.getBoundingClientRect():null; dest.appendChild(ch);
      if(anim){ const r1=ch.getBoundingClientRect(); ch.style.transition='none'; ch.style.transform=`translate(${r0.left-r1.left}px,${r0.top-r1.top}px)`; ch.offsetWidth; ch.style.transition=''; ch.style.transform=''; ch.classList.add('land'); later(()=>ch.classList.remove('land'),700); await sleep(idx.length>6?160:380); if(!alive()) return; }
    }
    (s.on||[]).forEach(i=>{ const ch=$(`.chip[data-i="${i}"]`,c.st); if(ch) ch.classList.add('on'); });
  }
};

/* =========================================================
   CARDS: concept cards revealed and highlighted step by step
   items: [{k:'1', h:'Title', p:'text'}]  step: {show:[0], on:[0]}
   ========================================================= */
ENG.cards = {
  init(st, spec){ st.innerHTML = `<div class="cd" style="--cols:${spec.cols||3}"></div>`; return {spec, st, box:$('.cd',st)}; },
  reset(c){ c.box.innerHTML = c.spec.items.map((it,i)=>`<div class="cdi${c.spec.open?'':' hid'}" data-i="${i}">${it.k!==undefined?`<span class="cdk">${it.k}</span>`:''}<b>${it.h}</b>${it.p?`<p>${it.p}</p>`:''}</div>`).join(''); },
  async apply(c, s, anim, alive){
    if(!s.keep) $$('.cdi.on,.cdi.bad',c.box).forEach(e=>e.classList.remove('on','bad'));
    const show = s.show==='all' ? c.spec.items.map((_,i)=>i) : (s.show||[]);
    for(const i of show){ const e=$(`.cdi[data-i="${i}"]`,c.box); if(e&&e.classList.contains('hid')){ e.classList.remove('hid'); if(anim){ await sleep(show.length>4?110:220); if(!alive()) return; } } }
    (s.on||[]).forEach(i=>{ const e=$(`.cdi[data-i="${i}"]`,c.box); if(e) e.classList.add('on'); });
    (s.bad||[]).forEach(i=>{ const e=$(`.cdi[data-i="${i}"]`,c.box); if(e) e.classList.add('bad'); });
    (s.done||[]).forEach(i=>{ const e=$(`.cdi[data-i="${i}"]`,c.box); if(e) e.classList.add('done'); });
  }
};
