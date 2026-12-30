/* DataPath practice labs: SQL (sql.js), Python (Pyodide), interview practice, job readiness */
const SQLJS_URL = new URL('vendor/', location.href).href;   // sql.js 1.10.3 (MIT), shipped with the course
const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
function loadScript(src){ return new Promise((res,rej)=>{ if([...document.scripts].some(s=>s.src===src)) return res(); const s=document.createElement('script'); s.src=src; s.onload=res; s.onerror=()=>rej(new Error('Could not load '+src)); document.head.appendChild(s); }); }
/* ShopSmart tables come from data/shop/*.csv, and only when a learner opens a lab. */
const SHOP_TABLES=['customers','products','orders','order_items','sessions'];
let SHOP=null, shopLoading=null;
function parseCsv(text){
  const rows=[]; let row=[], cell='', quoted=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(quoted){ if(c!=='"') cell+=c; else if(text[i+1]==='"'){ cell+='"'; i++; } else quoted=false; }
    else if(c==='"') quoted=true;
    else if(c===','){ row.push(cell); cell=''; }
    else if(c==='\n'){ row.push(cell); rows.push(row); row=[]; cell=''; }
    else if(c!=='\r') cell+=c;
  }
  if(cell!==''||row.length){ row.push(cell); rows.push(row); }
  return rows;
}
function csvTable(text){
  const [cols,...raw]=parseCsv(text);
  const numeric=cols.map((_,i)=>raw.some(r=>r[i]!=='')&&raw.every(r=>r[i]===''||/^-?\d+(\.\d+)?$/.test(r[i])));
  return {cols, rows:raw.map(r=>r.map((v,i)=>v===''?null:numeric[i]?Number(v):v))};
}
async function needShop(){
  if(SHOP) return;
  shopLoading = shopLoading || Promise.all(SHOP_TABLES.map(async name=>{
    const res=await fetch(new URL('data/shop/'+name+'.csv', location.href));
    if(!res.ok) throw new Error('Could not load '+name+'.csv');
    return [name, csvTable(await res.text())];
  }));
  try{ SHOP=Object.fromEntries(await shopLoading); }
  catch(e){ shopLoading=null; throw new Error('The practice data could not be loaded. Check your connection and try again.'); }
}

const REV = 'i.quantity * i.unit_price';
const SQL_CH = [
 {id:'s1',lv:'Basics',t:'Audio products by price',q:'List every product in the <b>Audio</b> category with its list price, most expensive first.',ordered:true,hint:'WHERE category = \'Audio\' … ORDER BY list_price DESC',sol:"SELECT product_name, list_price\nFROM products\nWHERE category = 'Audio'\nORDER BY list_price DESC;"},
 {id:'s2',lv:'Basics',t:'Customers per region',q:'How many customers are there in each region? Return region and count.',hint:'GROUP BY region',sol:"SELECT region, COUNT(*) AS customers\nFROM customers\nGROUP BY region;"},
 {id:'s3',lv:'Basics',t:'Cancelled orders',q:'How many orders have status <b>Cancelled</b>? Return one number.',hint:'COUNT(*) with a WHERE filter',sol:"SELECT COUNT(*) FROM orders WHERE status = 'Cancelled';"},
 {id:'s4',lv:'Basics',t:'Missing payment method',q:'How many orders have no payment method recorded (NULL)?',hint:'Use IS NULL, never = NULL',sol:"SELECT COUNT(*) FROM orders WHERE payment_method IS NULL;"},
 {id:'s5',lv:'Basics',t:'Cities in the South',q:'List the distinct cities of customers in the <b>South</b> region, A→Z.',ordered:true,hint:'SELECT DISTINCT … ORDER BY city',sol:"SELECT DISTINCT city\nFROM customers\nWHERE region = 'South'\nORDER BY city;"},
 {id:'s6',lv:'Aggregation',t:'Total delivered revenue',q:'What is the total revenue (quantity × unit_price) of <b>Delivered</b> orders?',hint:'JOIN order_items to orders on order_id; filter status',sol:"SELECT SUM(i.quantity * i.unit_price) AS revenue\nFROM order_items i\nJOIN orders o ON o.order_id = i.order_id\nWHERE o.status = 'Delivered';"},
 {id:'s7',lv:'Aggregation',t:'Revenue by category',q:'Delivered revenue by product category, highest first.',ordered:true,hint:'Three tables: order_items, orders, products',sol:"SELECT p.category, SUM(i.quantity * i.unit_price) AS revenue\nFROM order_items i\nJOIN orders o   ON o.order_id = i.order_id\nJOIN products p ON p.product_id = i.product_id\nWHERE o.status = 'Delivered'\nGROUP BY p.category\nORDER BY revenue DESC;"},
 {id:'s8',lv:'Aggregation',t:'Monthly revenue in 2024',q:'Delivered revenue per month for 2024, as month (YYYY-MM) and revenue, in month order.',ordered:true,hint:"strftime('%Y-%m', order_date)",sol:"SELECT strftime('%Y-%m', o.order_date) AS month,\n       SUM(i.quantity * i.unit_price) AS revenue\nFROM orders o\nJOIN order_items i ON i.order_id = o.order_id\nWHERE o.status = 'Delivered' AND o.order_date LIKE '2024-%'\nGROUP BY month\nORDER BY month;"},
 {id:'s9',lv:'Aggregation',t:'Average order value by channel',q:'Average delivered order value per channel. (First total each order, then average.)',hint:'CTE: order_id, channel, order_total. Then AVG by channel.',sol:"WITH t AS (\n  SELECT o.order_id, o.channel, SUM(i.quantity * i.unit_price) AS order_total\n  FROM orders o JOIN order_items i ON i.order_id = o.order_id\n  WHERE o.status = 'Delivered'\n  GROUP BY o.order_id, o.channel)\nSELECT channel, AVG(order_total) AS aov\nFROM t GROUP BY channel;"},
 {id:'s10',lv:'Aggregation',t:'Orders by payment method',q:"Count orders per payment method, showing missing values as <b>'Unknown'</b>.",hint:'COALESCE(payment_method, \'Unknown\')',sol:"SELECT COALESCE(payment_method, 'Unknown') AS method, COUNT(*) AS orders\nFROM orders\nGROUP BY method;"},
 {id:'s11',lv:'Joins',t:'Top 10 customers',q:'Top 10 customers by delivered revenue: customer_id, name, city, revenue (highest first; break ties by customer_id).',ordered:true,hint:'Join customers → orders → order_items, GROUP BY the customer columns',sol:"SELECT c.customer_id, c.name, c.city, SUM(i.quantity * i.unit_price) AS revenue\nFROM customers c\nJOIN orders o      ON o.customer_id = c.customer_id\nJOIN order_items i ON i.order_id = o.order_id\nWHERE o.status = 'Delivered'\nGROUP BY c.customer_id, c.name, c.city\nORDER BY revenue DESC, c.customer_id\nLIMIT 10;"},
 {id:'s12',lv:'Joins',t:'Customers who never ordered',q:'How many customers have never placed any order?',hint:'LEFT JOIN orders … WHERE o.order_id IS NULL',sol:"SELECT COUNT(*)\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE o.order_id IS NULL;"},
 {id:'s13',lv:'Joins',t:'Return rate by category',q:'For each category, the % of order lines that belong to <b>Returned</b> orders (rounded to 1 decimal).',hint:"100.0 * SUM(CASE WHEN status = 'Returned' THEN 1 ELSE 0 END) / COUNT(*)",sol:"SELECT p.category,\n       ROUND(100.0 * SUM(CASE WHEN o.status = 'Returned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS return_pct\nFROM order_items i\nJOIN orders o   ON o.order_id = i.order_id\nJOIN products p ON p.product_id = i.product_id\nGROUP BY p.category;"},
 {id:'s14',lv:'Joins',t:'Most profitable brands',q:'Top 5 brands by delivered profit = quantity × (unit_price − cost_price), highest first.',ordered:true,hint:'cost_price is in products',sol:"SELECT p.brand, SUM(i.quantity * (i.unit_price - p.cost_price)) AS profit\nFROM order_items i\nJOIN orders o   ON o.order_id = i.order_id\nJOIN products p ON p.product_id = i.product_id\nWHERE o.status = 'Delivered'\nGROUP BY p.brand\nORDER BY profit DESC\nLIMIT 5;"},
 {id:'s15',lv:'CASE & subqueries',t:'Order size bands',q:'Classify delivered orders by total value: <b>Small</b> (&lt; 2,000), <b>Medium</b> (&lt; 20,000), <b>Large</b> (≥ 20,000). Return band and number of orders.',hint:'Total each order in a CTE, then CASE WHEN on the total',sol:"WITH t AS (\n  SELECT o.order_id, SUM(i.quantity * i.unit_price) AS total\n  FROM orders o JOIN order_items i ON i.order_id = o.order_id\n  WHERE o.status = 'Delivered' GROUP BY o.order_id)\nSELECT CASE WHEN total < 2000 THEN 'Small'\n            WHEN total < 20000 THEN 'Medium'\n            ELSE 'Large' END AS band,\n       COUNT(*) AS orders\nFROM t GROUP BY band;"},
 {id:'s16',lv:'CASE & subqueries',t:'Above-average orders',q:'How many delivered orders are worth more than the average delivered order?',hint:'CTE of order totals; WHERE total > (SELECT AVG(total) FROM t)',sol:"WITH t AS (\n  SELECT o.order_id, SUM(i.quantity * i.unit_price) AS total\n  FROM orders o JOIN order_items i ON i.order_id = o.order_id\n  WHERE o.status = 'Delivered' GROUP BY o.order_id)\nSELECT COUNT(*) FROM t WHERE total > (SELECT AVG(total) FROM t);"},
 {id:'s17',lv:'CASE & subqueries',t:'Festive-season first orders',q:'How many customers placed their <b>first</b> order in October or November 2024?',hint:'MIN(order_date) per customer, then filter',sol:"WITH f AS (\n  SELECT customer_id, MIN(order_date) AS first_order\n  FROM orders GROUP BY customer_id)\nSELECT COUNT(*) FROM f\nWHERE first_order BETWEEN '2024-10-01' AND '2024-11-30';"},
 {id:'s18',lv:'Window functions',t:'Best product in each category',q:'For each category, the product with the highest delivered revenue: category, product_name, revenue.',hint:'Revenue per product in a CTE, then ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC)',sol:"WITH r AS (\n  SELECT p.category, p.product_name, SUM(i.quantity * i.unit_price) AS revenue\n  FROM order_items i\n  JOIN orders o   ON o.order_id = i.order_id\n  JOIN products p ON p.product_id = i.product_id\n  WHERE o.status = 'Delivered'\n  GROUP BY p.category, p.product_name),\nranked AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC) AS rn FROM r)\nSELECT category, product_name, revenue FROM ranked WHERE rn = 1;"},
 {id:'s19',lv:'Window functions',t:'Month-over-month growth',q:'Delivered revenue per month (all months) with month-over-month growth % (rounded to 1 decimal). Columns: month, revenue, growth_pct. Month order.',ordered:true,hint:'LAG(revenue) OVER (ORDER BY month)',sol:"WITH m AS (\n  SELECT strftime('%Y-%m', o.order_date) AS month, SUM(i.quantity * i.unit_price) AS revenue\n  FROM orders o JOIN order_items i ON i.order_id = o.order_id\n  WHERE o.status = 'Delivered' GROUP BY month)\nSELECT month, revenue,\n       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month), 1) AS growth_pct\nFROM m ORDER BY month;"},
 {id:'s20',lv:'Window functions',t:'Running total',q:'Delivered revenue per month with a running total. Columns: month, revenue, running_total.',ordered:true,hint:'SUM(revenue) OVER (ORDER BY month)',sol:"WITH m AS (\n  SELECT strftime('%Y-%m', o.order_date) AS month, SUM(i.quantity * i.unit_price) AS revenue\n  FROM orders o JOIN order_items i ON i.order_id = o.order_id\n  WHERE o.status = 'Delivered' GROUP BY month)\nSELECT month, revenue, SUM(revenue) OVER (ORDER BY month) AS running_total\nFROM m ORDER BY month;"},
 {id:'s21',lv:'Window functions',t:'Repeat customers',q:'How many customers have <b>2 or more</b> delivered orders?',hint:'GROUP BY customer_id HAVING COUNT(*) >= 2, then count those rows',sol:"SELECT COUNT(*) FROM (\n  SELECT customer_id FROM orders\n  WHERE status = 'Delivered'\n  GROUP BY customer_id HAVING COUNT(*) >= 2);"},
 {id:'s22',lv:'Product analytics',t:'The funnel',q:'From the sessions table: total sessions, sessions that viewed a product, added to cart, and purchased (4 numbers in one row).',hint:'COUNT(*), SUM(viewed_product), SUM(added_to_cart), SUM(purchased)',sol:"SELECT COUNT(*) AS sessions, SUM(viewed_product) AS viewed,\n       SUM(added_to_cart) AS carted, SUM(purchased) AS purchased\nFROM sessions;"},
 {id:'s23',lv:'Product analytics',t:'A/B test conversion',q:'Conversion rate (% of sessions that purchased, 2 decimals) for checkout variant A vs B.',hint:'ROUND(100.0 * SUM(purchased) / COUNT(*), 2) grouped by variant',sol:"SELECT variant, COUNT(*) AS sessions, SUM(purchased) AS purchases,\n       ROUND(100.0 * SUM(purchased) / COUNT(*), 2) AS conversion_pct\nFROM sessions GROUP BY variant;"},
 {id:'s24',lv:'Product analytics',t:'Retention 2024 → 2025',q:'How many customers ordered in <b>both</b> 2024 and 2025?',hint:'INTERSECT, or COUNT(DISTINCT year) = 2 per customer',sol:"SELECT COUNT(*) FROM (\n  SELECT customer_id FROM orders WHERE order_date LIKE '2024-%'\n  INTERSECT\n  SELECT customer_id FROM orders WHERE order_date LIKE '2025-%');"},
 {id:'s25',lv:'Product analytics',t:'Weekend vs weekday',q:"Delivered revenue for weekends vs weekdays. strftime('%w', date) gives 0 = Sunday … 6 = Saturday.",hint:"CASE WHEN strftime('%w', order_date) IN ('0','6') THEN 'Weekend' ELSE 'Weekday' END",sol:"SELECT CASE WHEN strftime('%w', o.order_date) IN ('0','6') THEN 'Weekend' ELSE 'Weekday' END AS day_type,\n       SUM(i.quantity * i.unit_price) AS revenue\nFROM orders o JOIN order_items i ON i.order_id = o.order_id\nWHERE o.status = 'Delivered'\nGROUP BY day_type;"}
];

const PY_CH = [
 {id:'p1',t:'Count the orders',q:'Store the number of rows in <code>orders</code> in <code>answer</code>.',hint:'len(orders) or orders.shape[0]',sol:'answer = len(orders)'},
 {id:'p2',t:'Cancelled orders',q:'Store the number of orders with status "Cancelled" in <code>answer</code>.',hint:'(orders["status"] == "Cancelled").sum()',sol:'answer = (orders["status"] == "Cancelled").sum()'},
 {id:'p3',t:'Delivered revenue',q:'Merge <code>order_items</code> with <code>orders</code>, keep Delivered, and store total revenue (quantity × unit_price) in <code>answer</code>.',hint:'df = order_items.merge(orders, on="order_id")',sol:'df = order_items.merge(orders, on="order_id")\ndf = df[df["status"] == "Delivered"]\nanswer = (df["quantity"] * df["unit_price"]).sum()'},
 {id:'p4',t:'Revenue by category',q:'Delivered revenue by product category as a Series (index = category). Store it in <code>answer</code>.',hint:'Merge with products too, then groupby("category")["revenue"].sum()',sol:'df = order_items.merge(orders, on="order_id").merge(products, on="product_id")\ndf = df[df["status"] == "Delivered"]\ndf["revenue"] = df["quantity"] * df["unit_price"]\nanswer = df.groupby("category")["revenue"].sum()'},
 {id:'p5',t:'Top 5 brands',q:'A <b>list</b> of the 5 brands with the highest delivered revenue, highest first.',hint:'.sort_values(ascending=False).head(5).index.tolist()',sol:'df = order_items.merge(orders, on="order_id").merge(products, on="product_id")\ndf = df[df["status"] == "Delivered"]\ndf["revenue"] = df["quantity"] * df["unit_price"]\nanswer = df.groupby("brand")["revenue"].sum().sort_values(ascending=False).head(5).index.tolist()'},
 {id:'p6',t:'Monthly revenue in 2025',q:'Delivered revenue per month for 2025 as a Series indexed by "YYYY-MM" strings.',hint:'df["month"] = df["order_date"].str[:7]',sol:'df = order_items.merge(orders, on="order_id")\ndf = df[(df["status"] == "Delivered") & (df["order_date"].str[:4] == "2025")]\ndf["revenue"] = df["quantity"] * df["unit_price"]\nanswer = df.groupby(df["order_date"].str[:7])["revenue"].sum()'},
 {id:'p7',t:'AOV by channel',q:'Average delivered order value per channel (Series indexed by channel). Total each order first!',hint:'groupby(["order_id","channel"]) sum, then groupby("channel").mean()',sol:'df = order_items.merge(orders, on="order_id")\ndf = df[df["status"] == "Delivered"]\ndf["revenue"] = df["quantity"] * df["unit_price"]\nper_order = df.groupby(["order_id", "channel"])["revenue"].sum().reset_index()\nanswer = per_order.groupby("channel")["revenue"].mean()'},
 {id:'p8',t:'UPI share',q:'% of <i>all</i> orders paid by UPI, rounded to 1 decimal (missing payment methods count in the total).',hint:'(orders["payment_method"] == "UPI").mean() * 100',sol:'answer = round((orders["payment_method"] == "UPI").mean() * 100, 1)'},
 {id:'p9',t:'A/B conversion',q:'Conversion rate (% purchased) per variant as a Series indexed by "A"/"B", rounded to 2 decimals.',hint:'sessions.groupby("variant")["purchased"].mean() * 100',sol:'answer = (sessions.groupby("variant")["purchased"].mean() * 100).round(2)'},
 {id:'p10',t:'Repeat customers',q:'Number of customers with 2 or more delivered orders.',hint:'value_counts() on customer_id of delivered orders, then count ≥ 2',sol:'d = orders[orders["status"] == "Delivered"]\nanswer = (d["customer_id"].value_counts() >= 2).sum()'}
];

function labTable(cols, rows, max=200){
  if(!cols||!cols.length) return '<div class="g-empty">Query ran: no rows returned.</div>';
  const shown=rows.slice(0,max);
  return `<div class="scroll-x lab-res"><table class="tbl-simple"><tr>${cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr>${shown.map(r=>`<tr>${r.map(v=>`<td>${v===null?'<i class="null">NULL</i>':esc(typeof v==='number'&&!Number.isInteger(v)?+v.toFixed(4):v)}</td>`).join('')}</tr>`).join('')}</table></div><p class="muted small">${rows.length} row${rows.length===1?'':'s'}${rows.length>max?` · showing first ${max}`:''}</p>`;
}
function editorKeys(ta, run){ ta.addEventListener('keydown',e=>{ if(e.key==='Tab'){ e.preventDefault(); const s=ta.selectionStart; ta.value=ta.value.slice(0,s)+'  '+ta.value.slice(ta.selectionEnd); ta.selectionStart=ta.selectionEnd=s+2; } if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){ e.preventDefault(); run(); } }); }

/* ---------------- SQL LAB ---------------- */
let SQLDB=null;
async function getDB(status){
  if(SQLDB) return SQLDB;
  status('Loading the SQL engine (about 1 MB, first time only)…');
  await loadScript(SQLJS_URL+'sql-wasm.js');
  const SQL = await initSqlJs({locateFile:f=>SQLJS_URL+f});
  status('Loading the ShopSmart database…'); await needShop();
  const db = new SQL.Database();
  const add=(name,cols,rows)=>{
    const types=cols.map((c,i)=>rows.every(r=>r[i]===null||typeof r[i]==='number')?(rows.every(r=>r[i]===null||Number.isInteger(r[i]))?'INTEGER':'REAL'):'TEXT');
    db.run(`CREATE TABLE ${name} (${cols.map((c,i)=>c+' '+types[i]).join(', ')});`);
    db.run('BEGIN'); const st=db.prepare(`INSERT INTO ${name} VALUES (${cols.map(()=>'?').join(',')})`);
    rows.forEach(r=>st.run(r)); st.free(); db.run('COMMIT');
  };
  Object.entries(SHOP).forEach(([k,v])=>add(k,v.cols,v.rows));
  const conv=(d)=>d.rows.map(r=>r.map((v,i)=>v===''?null:(typeof v==='string'&&v.trim()!==''&&!isNaN(+v)&&!/^0\d/.test(v)?+v:v)));
  add('sales',DATASETS.sales.cols.map(c=>c[0]),conv(DATASETS.sales)); add('small_customers',DATASETS.customers.cols.map(c=>c[0]),conv(DATASETS.customers));
  SQLDB=db; return db;
}
function runSQL(db, q){ const res=db.exec(q); const last=res[res.length-1]; return last?{cols:last.columns,rows:last.values}:{cols:[],rows:[]}; }
function normRows(rows, ordered){ const n=rows.map(r=>JSON.stringify(r.map(v=>typeof v==='number'?Math.round(v*10)/10:v===null?null:String(v).trim()))); return ordered?n:n.sort(); }
function renderSQLLab(){
  const done=SQL_CH.filter(c=>P.sql&&P.sql[c.id]).length;
  app.innerHTML=`<div class="wrap wide"><div class="crumb">Practice lab</div><h1>SQL Lab: real queries, checked instantly</h1>
  <p class="lead">A real SQLite database runs inside your browser, with no installation and no sign-up. Solve ${SQL_CH.length} business challenges on <b>ShopSmart</b>, a realistic Indian electronics store (400 customers, 3,000 orders, 6,000 website sessions). Press <b>Check answer</b> and your result is compared with the correct one.</p>
  <div class="lab-top card"><div><b>${done}/${SQL_CH.length}</b><span>challenges solved</span></div><div class="lab-bar"><i style="width:${done/SQL_CH.length*100}%"></i></div></div>
  <div class="lab">
   <aside class="lab-list card">${[...new Set(SQL_CH.map(c=>c.lv))].map(lv=>`<div class="ll-h">${lv}</div>`+SQL_CH.filter(c=>c.lv===lv).map(c=>`<button class="ll${P.sql&&P.sql[c.id]?' ok':''}" data-c="${c.id}"><span>${P.sql&&P.sql[c.id]?'✓':SQL_CH.indexOf(c)+1}</span>${c.t}</button>`).join('')).join('')}<button class="ll" data-c="free"><span>∞</span>Free play (no checking)</button></aside>
   <section class="lab-main">
    <div class="card pad lab-q" id="labQ"></div>
    <div class="card lab-ed"><textarea id="sqlIn" spellcheck="false" aria-label="SQL editor"></textarea>
     <div class="controls lab-ctl"><button class="btn" id="runB">▶ Run <small>(Ctrl+Enter)</small></button><button class="btn ghost" id="chkB">✓ Check answer</button><button class="btn ghost sm" id="hintB">Hint</button><button class="btn ghost sm" id="solB">Show solution</button></div></div>
    <div id="labMsg" class="lab-msg" aria-live="polite"></div><div id="labOut"></div>
    <details class="card"><summary>Database tables & columns</summary><div class="det">${schemaHtml()}</div></details>
   </section></div>
  <p class="muted small">Tip: every challenge uses revenue = quantity × unit_price from <code>order_items</code>, usually for <b>Delivered</b> orders only. The small <code>sales</code> table from the modules is here too.</p></div>`;
  const ta=$('#sqlIn'), msg=$('#labMsg'), out=$('#labOut'); let cur=null;
  const status=t=>{ msg.className='lab-msg info'; msg.innerHTML=t; };
  function pick(id){
    cur=SQL_CH.find(c=>c.id===id)||null; $$('.ll',app).forEach(b=>b.classList.toggle('on',b.dataset.c===id));
    $('#labQ').innerHTML=cur?`<span class="tag">${cur.lv}</span> <span class="tag">${cur.ordered?'Order matters':'Any row order'}</span><h3>${SQL_CH.indexOf(cur)+1}. ${cur.t}</h3><p>${cur.q}</p>`:'<h3>Free play</h3><p>Write any query you like. Try: <code>SELECT * FROM orders LIMIT 10;</code></p>';
    ta.value=(P.sqlDraft&&P.sqlDraft[id])||(cur?'-- Write your query here\n':'SELECT * FROM orders LIMIT 10;'); msg.className='lab-msg'; msg.innerHTML=''; out.innerHTML='';
    $('#chkB').disabled=!cur; $('#hintB').disabled=!cur; $('#solB').disabled=!cur;
  }
  async function run(){ try{ const db=await getDB(status); P.sqlDraft=P.sqlDraft||{}; P.sqlDraft[cur?cur.id:'free']=ta.value; save(); const r=runSQL(db,ta.value); msg.className='lab-msg'; msg.innerHTML=''; out.innerHTML=labTable(r.cols,r.rows); return r; } catch(e){ msg.className='lab-msg bad'; msg.innerHTML='<b>Error:</b> '+esc(e.message); out.innerHTML=''; return null; } }
  async function check(){ const r=await run(); if(!r||!cur) return; const db=SQLDB; const exp=runSQL(db,cur.sol);
    const ok=r.cols.length===exp.cols.length && JSON.stringify(normRows(r.rows,cur.ordered))===JSON.stringify(normRows(exp.rows,cur.ordered));
    if(ok){ P.sql=P.sql||{}; P.sql[cur.id]=true; save(); msg.className='lab-msg good'; msg.innerHTML='<b>Correct!</b> Your result matches. '+(SQL_CH.indexOf(cur)<SQL_CH.length-1?'<button class="btn sm" id="nextC">Next challenge →</button>':''); const b=$(`.ll[data-c="${cur.id}"]`); b.classList.add('ok'); b.querySelector('span').textContent='✓'; const nb=$('#nextC'); if(nb) nb.onclick=()=>pick(SQL_CH[SQL_CH.indexOf(cur)+1].id); confetti(30); }
    else { msg.className='lab-msg bad'; msg.innerHTML=`<b>Not quite.</b> Expected ${exp.rows.length} row(s) × ${exp.cols.length} column(s); you returned ${r.rows.length} × ${r.cols.length}. ${cur.ordered?'Check the sort order too. ':''}Compare with the expected result:`+labTable(exp.cols,exp.rows,10); } }
  $$('.ll',app).forEach(b=>b.onclick=()=>pick(b.dataset.c));
  $('#runB').onclick=run; $('#chkB').onclick=check; editorKeys(ta,run);
  $('#hintB').onclick=()=>{ msg.className='lab-msg info'; msg.innerHTML='<b>Hint:</b> '+cur.hint; };
  $('#solB').onclick=()=>{ ta.value=cur.sol; msg.className='lab-msg info'; msg.innerHTML='Solution loaded. Read it line by line, then press Run. Try rewriting it from memory tomorrow.'; };
  pick((SQL_CH.find(c=>!(P.sql&&P.sql[c.id]))||SQL_CH[0]).id);
}
function schemaHtml(){
  const desc={customers:'400 customers',products:'24 products with cost and list price',orders:'3,000 orders, Jan 2024 – Jun 2025',order_items:'one row per product in an order',sessions:'6,000 website sessions (May–Jun 2025) with an A/B checkout test',sales:'the 60-order table from the modules',small_customers:'the 23-customer table from the modules'};
  const cols={customers:'customer_id 🔑, name, city, state, region, segment, signup_date, age_band',products:'product_id 🔑, product_name, category, brand, cost_price, list_price',orders:'order_id 🔑, customer_id → customers, order_date, channel, payment_method, status, discount_pct',order_items:'order_id → orders, product_id → products, quantity, unit_price',sessions:'session_id 🔑, session_date, device, source, variant (A/B), viewed_product, added_to_cart, purchased (0/1)',sales:'order_id, order_date, customer_id, region, product, category, units, unit_price, channel',small_customers:'customer_id, name, city, region, segment, signup_date'};
  return `<table class="tbl-simple">${Object.keys(cols).map(k=>`<tr><td>${k}</td><td>${cols[k]}<br><span class="muted small">${desc[k]}</span></td></tr>`).join('')}</table>`;
}

/* ---------------- PYTHON LAB ---------------- */
let PY=null;
const PY_SETUP = `
import json, ast, io, sys
import pandas as pd, numpy as np
_d = json.loads(SHOP_JSON)
customers, products, orders, order_items, sessions = [pd.DataFrame(_d[k]["rows"], columns=_d[k]["cols"]) for k in ["customers","products","orders","order_items","sessions"]]
pd.set_option("display.width", 120)
G = {"pd": pd, "np": np, "customers": customers, "products": products, "orders": orders, "order_items": order_items, "sessions": sessions}
def _fresh():
    return {"pd": pd, "np": np, "customers": customers.copy(), "products": products.copy(), "orders": orders.copy(), "order_items": order_items.copy(), "sessions": sessions.copy()}
def _run(src, ns):
    tree = ast.parse(src)
    last = None
    if tree.body and isinstance(tree.body[-1], ast.Expr):
        last = ast.Expression(tree.body.pop().value)
    exec(compile(tree, "<cell>", "exec"), ns)
    if last is not None:
        v = eval(compile(last, "<cell>", "eval"), ns)
        if v is not None:
            print(v.to_string(max_rows=30) if hasattr(v, "to_string") else repr(v))
def _norm(x):
    if isinstance(x, pd.DataFrame): return [_norm(list(r)) for r in x.itertuples(index=False)]
    if isinstance(x, pd.Series): return {str(k): _norm(v) for k, v in x.items()}
    if isinstance(x, dict): return {str(k): _norm(v) for k, v in x.items()}
    if isinstance(x, (list, tuple, np.ndarray)): return [_norm(v) for v in x]
    if isinstance(x, (bool, np.bool_)): return int(x)
    if isinstance(x, (int, float, np.integer, np.floating)): return round(float(x), 1)
    return str(x)
def _check(sol):
    ref = _fresh(); _run(sol, ref)
    if "answer" not in G: return "NOANSWER"
    a, b = _norm(G["answer"]), _norm(ref["answer"])
    return "OK" if a == b else "NO|" + repr(b)[:400]
`;
async function getPy(status){
  if(PY) return PY;
  status('Loading Python + pandas in your browser (about 20 MB, first time only; this can take 20–60 seconds)…');
  let py;
  try{ await loadScript(PYODIDE_URL+'pyodide.js'); py = await loadPyodide({indexURL:PYODIDE_URL}); await py.loadPackage('pandas'); }
  catch(e){ throw new Error('Python could not be downloaded here (no internet, or this preview blocks it). It works on your published GitHub Pages site; meanwhile, use Google Colab with the Practice datasets.'); }
  await needShop();
  py.globals.set('SHOP_JSON', JSON.stringify(SHOP));
  await py.runPythonAsync(PY_SETUP);
  PY=py; return py;
}
function renderPyLab(){
  const done=PY_CH.filter(c=>P.py&&P.py[c.id]).length;
  app.innerHTML=`<div class="wrap wide"><div class="crumb">Practice lab</div><h1>Python Lab: pandas in your browser</h1>
  <p class="lead">Real Python and pandas run on this page (no Colab, no install). The ShopSmart tables are already loaded as DataFrames: <code>customers</code>, <code>products</code>, <code>orders</code>, <code>order_items</code>, <code>sessions</code>. Put your final result in a variable called <code>answer</code> and press <b>Check answer</b>.</p>
  <div class="lab-top card"><div><b>${done}/${PY_CH.length}</b><span>challenges solved</span></div><div class="lab-bar"><i style="width:${done/PY_CH.length*100}%"></i></div></div>
  <div class="lab"><aside class="lab-list card"><div class="ll-h">Challenges</div>${PY_CH.map((c,i)=>`<button class="ll${P.py&&P.py[c.id]?' ok':''}" data-c="${c.id}"><span>${P.py&&P.py[c.id]?'✓':i+1}</span>${c.t}</button>`).join('')}<button class="ll" data-c="free"><span>∞</span>Free play</button></aside>
   <section class="lab-main"><div class="card pad lab-q" id="labQ"></div>
    <div class="card lab-ed"><textarea id="pyIn" spellcheck="false" aria-label="Python editor"></textarea>
     <div class="controls lab-ctl"><button class="btn" id="runB">▶ Run <small>(Ctrl+Enter)</small></button><button class="btn ghost" id="chkB">✓ Check answer</button><button class="btn ghost sm" id="hintB">Hint</button><button class="btn ghost sm" id="solB">Show solution</button></div></div>
    <div id="labMsg" class="lab-msg" aria-live="polite"></div><pre id="labOut" class="py-out"></pre>
    <details class="card"><summary>DataFrames & columns</summary><div class="det">${schemaHtml()}</div></details></section></div>
  <p class="muted small">Variables persist between runs, like a notebook. The first run downloads Python, so it needs a good connection; after that it’s fast.</p></div>`;
  const ta=$('#pyIn'), msg=$('#labMsg'), out=$('#labOut'); let cur=null;
  const status=t=>{ msg.className='lab-msg info'; msg.innerHTML='<i class="spin"></i> '+t; };
  function pick(id){ cur=PY_CH.find(c=>c.id===id)||null; $$('.ll',app).forEach(b=>b.classList.toggle('on',b.dataset.c===id));
    $('#labQ').innerHTML=cur?`<h3>${PY_CH.indexOf(cur)+1}. ${cur.t}</h3><p>${cur.q}</p>`:'<h3>Free play</h3><p>Explore freely, e.g. <code>orders.head()</code> or <code>orders["channel"].value_counts()</code>.</p>';
    ta.value=(P.pyDraft&&P.pyDraft[id])||(cur?'# Write your code. Store the result in answer\nanswer = ':'orders.head()'); msg.className='lab-msg'; msg.innerHTML=''; out.textContent=''; ['chkB','hintB','solB'].forEach(b=>$('#'+b).disabled=!cur); }
  async function run(){ try{ const py=await getPy(status); P.pyDraft=P.pyDraft||{}; P.pyDraft[cur?cur.id:'free']=ta.value; save();
      let buf=''; py.setStdout({batched:s=>buf+=s+'\n'}); py.setStderr({batched:s=>buf+=s+'\n'});
      py.globals.set('_SRC', ta.value); await py.runPythonAsync('_run(_SRC, G)'); msg.className='lab-msg'; msg.innerHTML=''; out.textContent=buf||'(ran with no output. Type a variable name on the last line to see it)'; return true; }
    catch(e){ const m=String(e.message||e).split('\n').filter(Boolean); msg.className='lab-msg bad'; msg.innerHTML='<b>Error:</b> '+esc(m.slice(-1)[0]||'error'); out.textContent=m.slice(-6).join('\n'); return false; } }
  async function check(){ if(!await run()||!cur) return; PY.globals.set('_SOL',cur.sol); const r=await PY.runPythonAsync('_check(_SOL)');
    if(r==='OK'){ P.py=P.py||{}; P.py[cur.id]=true; save(); msg.className='lab-msg good'; msg.innerHTML='<b>Correct!</b> '+(PY_CH.indexOf(cur)<PY_CH.length-1?'<button class="btn sm" id="nextC">Next challenge →</button>':''); const b=$(`.ll[data-c="${cur.id}"]`); b.classList.add('ok'); b.querySelector('span').textContent='✓'; const nb=$('#nextC'); if(nb) nb.onclick=()=>pick(PY_CH[PY_CH.indexOf(cur)+1].id); confetti(30); }
    else if(r==='NOANSWER'){ msg.className='lab-msg bad'; msg.innerHTML='Store your result in a variable named <code>answer</code>.'; }
    else { msg.className='lab-msg bad'; msg.innerHTML='<b>Not quite.</b> Expected (numbers rounded to 1 decimal): <code>'+esc(r.slice(3))+'</code>'; } }
  $$('.ll',app).forEach(b=>b.onclick=()=>pick(b.dataset.c));
  $('#runB').onclick=run; $('#chkB').onclick=check; editorKeys(ta,run);
  $('#hintB').onclick=()=>{ msg.className='lab-msg info'; msg.innerHTML='<b>Hint:</b> <code>'+esc(cur.hint)+'</code>'; };
  $('#solB').onclick=()=>{ ta.value=cur.sol; msg.className='lab-msg info'; msg.innerHTML='Solution loaded. Run it, then try again from memory later.'; };
  pick((PY_CH.find(c=>!(P.py&&P.py[c.id]))||PY_CH[0]).id);
}

/* ---------------- INTERVIEW PRACTICE ---------------- */
const IQ = [
 ['SQL','What is the difference between WHERE and HAVING?','WHERE filters individual rows before grouping; HAVING filters groups after aggregation, so it can use SUM/COUNT. Example: WHERE status = \'Delivered\' … GROUP BY region HAVING SUM(revenue) > 100000.'],
 ['SQL','Explain INNER JOIN vs LEFT JOIN with an example.','INNER keeps only matching rows in both tables. LEFT keeps every row of the left table and fills NULLs where there’s no match. Customers LEFT JOIN orders shows customers with zero orders; INNER would drop them.'],
 ['SQL','How do you find the second-highest salary?','SELECT MAX(salary) FROM emp WHERE salary < (SELECT MAX(salary) FROM emp); or DENSE_RANK() OVER (ORDER BY salary DESC) = 2 in a CTE. Mention how ties are handled.'],
 ['SQL','How would you find duplicate records?','GROUP BY the columns that define a duplicate, HAVING COUNT(*) > 1. To keep one copy, use ROW_NUMBER() OVER (PARTITION BY those columns ORDER BY id) and keep rn = 1.'],
 ['SQL','What is a window function? Give a use case.','A function computed across related rows without collapsing them: OVER (PARTITION BY … ORDER BY …). Uses: rank products within a category, running totals, month-over-month change with LAG.'],
 ['SQL','What’s the difference between RANK, DENSE_RANK and ROW_NUMBER?','With ties 100, 90, 90, 80: ROW_NUMBER = 1,2,3,4; RANK = 1,2,2,4; DENSE_RANK = 1,2,2,3.'],
 ['SQL','What is a CTE and why use one?','WITH name AS (SELECT …): a named temporary result. It makes complex queries readable and testable step by step, and can be referenced several times.'],
 ['SQL','Why can a query with a JOIN return more rows than expected?','One-to-many joins duplicate the “one” side for each match. Check join keys and row counts before and after, and aggregate the many side first if needed.'],
 ['SQL','How do you handle NULLs in SQL?','Test with IS NULL / IS NOT NULL, replace with COALESCE(col, default). Remember that aggregates ignore NULLs, COUNT(col) skips them, and any arithmetic with NULL gives NULL.'],
 ['SQL','How would you calculate month-over-month growth?','Aggregate revenue per month in a CTE, then (revenue − LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month) × 100.'],
 ['SQL','What makes a query slow, and how can you speed it up?','Scanning huge tables, SELECT *, functions on filtered columns, unnecessary joins or sorting. Fixes: filter early, select only needed columns, index or partition join/filter columns, pre-aggregate, check the query plan (EXPLAIN).'],
 ['Excel','VLOOKUP vs XLOOKUP vs INDEX/MATCH?','All find a value and return a related one. VLOOKUP needs the key in the first column and FALSE for exact match. XLOOKUP is simpler, exact by default, can look left and has an if-not-found argument. INDEX/MATCH works in every version and can look left.'],
 ['Excel','What does a pivot table do?','Groups rows and aggregates values by drag-and-drop (Rows, Columns, Values, Filters), e.g. revenue by region and month, without formulas.'],
 ['Excel','Relative vs absolute references?','A1 shifts when copied; $A$1 stays fixed; A$1 / $A1 lock only the row or column. Use $ for totals and rates every row needs.'],
 ['Excel','How would you clean a messy column of names?','=PROPER(TRIM(A2)) for spacing and case; SUBSTITUTE for known errors; a mapping table + XLOOKUP for variants; remove duplicates; check with UNIQUE/COUNTIF.'],
 ['Statistics','Mean vs median: when would you use each?','Mean for symmetric data without outliers; median for skewed data (income, order value) because extreme values don’t pull it.'],
 ['Statistics','What is a p-value?','The probability of seeing a result at least this extreme if there were truly no effect. Below the chosen threshold (often 0.05), we reject the “no difference” hypothesis. It isn’t the probability the hypothesis is true, and it isn’t the size of the effect.'],
 ['Statistics','How would you design an A/B test?','Define one metric and hypothesis, randomise users into A/B, decide sample size and duration in advance, change one thing, run the full period, test significance, check guardrail metrics, report effect size + confidence interval.'],
 ['Statistics','Correlation vs causation: give an example.','Ice-cream sales and drownings correlate because summer heat drives both (a confounder). Only a randomised experiment, or careful design, supports causal claims.'],
 ['Statistics','What is standard deviation?','The typical distance of values from the mean. Low SD means values cluster tightly; high SD means they’re spread out.'],
 ['Statistics','How do you detect outliers?','Business rules (age 0–110), the IQR rule (beyond 1.5×IQR from the quartiles), z-scores above 3, and simply looking: sorting and box plots. Investigate before removing anything.'],
 ['Power BI','What is the difference between a measure and a calculated column?','A calculated column is computed per row at refresh and stored (good for grouping/filtering). A measure is computed on the fly for the current filter context (good for totals, ratios, KPIs).'],
 ['Power BI','What does CALCULATE do?','Evaluates an expression under modified filters, e.g. CALCULATE([Revenue], sales[channel]="Online") or with time-intelligence functions like SAMEPERIODLASTYEAR.'],
 ['Power BI','What is a star schema and why use it?','A central fact table (events with numbers) linked to dimension tables (customer, product, date). It makes filters flow correctly, models simpler and reports faster.'],
 ['Power BI','How do you design a good dashboard?','Start from the audience and their 3–5 questions; KPIs with context on top; trend and breakdown charts below; detail last; consistent colours; clear filters; the 5-second test.'],
 ['Case','Revenue dropped 10% last month. How would you investigate?','Clarify the metric and period; check data quality; decompose revenue = orders × AOV and orders = traffic × conversion; segment by channel, region, device, product, new vs returning; form hypotheses; recommend and measure.'],
 ['Case','How would you measure the success of a new app feature?','Define the goal; choose a primary metric (e.g. feature adoption → retention) and guardrails (crashes, time); compare users with vs without, ideally via an A/B test; look at segments; report effect size.'],
 ['Case','Which KPIs would you track for an e-commerce business?','Revenue, orders, AOV, conversion rate, traffic by source, CAC, repeat-purchase rate, churn, return rate, gross margin, delivery time, NPS/ratings.'],
 ['Case','A dashboard shows different numbers from finance’s report. What do you do?','Compare definitions (gross vs net, cancellations, returns), date ranges and time zones, filters, data refresh times and joins; reconcile on a small sample; document the agreed definition.'],
 ['Case','How would you estimate the number of smartphone users in Pune?','State assumptions: population (~7 million in the metro area), share aged 12+, smartphone penetration by age group, then multiply and give a range. Interviewers judge the structure, not the exact number.'],
 ['Behavioural','Tell me about yourself.','Two minutes: present (what you do and your data skills), past (how you got here), proof (one project with a result), future (why this role). Practise it out loud.'],
 ['Behavioural','Tell me about a project you’re proud of.','STAR: the business question, your role, the data and tools, what you found (with numbers), the recommendation, and what you’d improve next time.'],
 ['Behavioural','Describe a time you made a mistake with data.','Pick a real but recoverable one: how you noticed, how you fixed and communicated it, and the check you now always do (e.g. row counts after joins).'],
 ['Behavioural','How do you explain technical results to non-technical people?','Lead with the answer and the decision, use one clear chart and plain words, use comparisons people know, skip methods unless asked, and check understanding.'],
 ['Behavioural','How do you prioritise multiple urgent requests?','Clarify deadlines and business impact, agree priorities with stakeholders, communicate trade-offs early, deliver quick wins, and automate recurring work.'],
 ['Behavioural','Why do you want to be a data analyst?','Connect genuine curiosity and problem solving to evidence: projects you built, what you enjoyed, and how this company’s problems interest you.'],
 ['Python','How do you handle missing values in pandas?','df.isna().sum() to find them; dropna() to remove; fillna(value / median / method="ffill") to fill; add a flag column when filling; decide based on why they’re missing.'],
 ['Python','groupby vs pivot_table?','groupby splits, applies and combines (returns a Series/DataFrame per group). pivot_table reshapes into a cross-tab with index and columns, like a spreadsheet pivot.'],
 ['Python','How do you join DataFrames?','pd.merge(a, b, on="key", how="inner|left|right|outer"); check row counts before and after and use indicator=True to see unmatched rows. Use pd.concat to stack tables.']
];
function renderInterview(){
  const cats=[...new Set(IQ.map(q=>q[0]))];
  app.innerHTML=`<div class="wrap"><div class="crumb">Interview practice</div><h1>Mock interview trainer</h1>
  <p class="lead">${IQ.length} real analyst interview questions with model answers. Pick a category, draw a question, answer <b>out loud</b> before the timer ends, then compare with the model answer and rate yourself.</p>
  <div class="card pad"><div class="iv-cats">${['All',...cats].map(c=>`<button class="tab${c==='All'?' on':''}" data-cat="${c}">${c}</button>`).join('')}</div>
   <div class="iv-card" id="ivCard"></div>
   <div class="controls"><button class="btn" id="ivNext">Next question</button><button class="btn ghost" id="ivShow">Show model answer</button><span class="iv-timer" id="ivT">2:00</span><button class="btn ghost sm" id="ivTimer">Start 2-min timer</button></div>
   <div class="iv-ans" id="ivAns" hidden></div>
   <div class="controls" id="ivRate" hidden><span class="hint">How did you do?</span><button class="btn sm" data-r="good">Nailed it</button><button class="btn sm ghost" data-r="work">Needs work</button></div></div>
  <div class="card pad mt"><h3 style="margin-top:0">Your weak spots</h3><div id="ivWeak"></div></div>
  <div class="callout info"><b>Make it real:</b> ask a friend to read questions to you, or record yourself on your phone and watch it back. Practise 5 questions a day during your job search.</div></div>`;
  let cat='All', cur=null, tm=null, left=120;
  P.iv=P.iv||{};
  const pool=()=>IQ.map((q,i)=>i).filter(i=>cat==='All'||IQ[i][0]===cat);
  function weak(){ const w=Object.entries(P.iv).filter(([i,v])=>v==='work').map(([i])=>IQ[i]); $('#ivWeak').innerHTML=w.length?'<ul>'+w.map(q=>`<li><span class="tag">${q[0]}</span> ${q[1]}</li>`).join('')+'</ul>':'<p class="muted">Questions you mark “Needs work” will appear here, so you can retry them.</p>'; }
  function next(){ const p=pool(); const pr=p.filter(i=>P.iv[i]!=='good'); const src=pr.length?pr:p; cur=src[Math.floor(Math.random()*src.length)];
    $('#ivCard').innerHTML=`<span class="tag">${IQ[cur][0]}</span><p class="iv-q">${IQ[cur][1]}</p>`; $('#ivAns').hidden=true; $('#ivRate').hidden=true; stopT(); }
  function stopT(){ if(tm){ clearInterval(tm); tm=null; } left=120; $('#ivT').textContent='2:00'; $('#ivT').classList.remove('over'); }
  $('#ivTimer').onclick=()=>{ stopT(); tm=setInterval(()=>{ left--; $('#ivT').textContent=(left<0?'-':'')+Math.floor(Math.abs(left)/60)+':'+String(Math.abs(left)%60).padStart(2,'0'); if(left<=0) $('#ivT').classList.add('over'); },1000); timers.push(()=>clearInterval(tm)); };
  $('#ivShow').onclick=()=>{ $('#ivAns').innerHTML='<b>Model answer:</b> '+IQ[cur][2]; $('#ivAns').hidden=false; $('#ivRate').hidden=false; };
  $$('[data-r]',app).forEach(b=>b.onclick=()=>{ P.iv[cur]=b.dataset.r; save(); weak(); next(); });
  $$('[data-cat]',app).forEach(b=>b.onclick=()=>{ cat=b.dataset.cat; $$('[data-cat]',app).forEach(x=>x.classList.toggle('on',x===b)); next(); });
  $('#ivNext').onclick=next; weak(); next();
}

/* ---------------- JOB READINESS ---------------- */
const READY = [
 ['Skills','I can write SQL with JOINs, GROUP BY/HAVING, CASE, CTEs and window functions without looking things up'],
 ['Skills','I solved all 25 SQL Lab challenges'],
 ['Skills','I can build a pivot table, use XLOOKUP and SUMIFS, and clean text/dates in Excel or Sheets'],
 ['Skills','I can load, clean, group, merge and chart data in pandas (Python Lab done)'],
 ['Skills','I built at least one full dashboard in Power BI, Tableau Public or Looker Studio'],
 ['Skills','I can explain mean vs median, standard deviation, correlation vs causation and an A/B test result'],
 ['Proof','I have 3 finished portfolio projects (SQL, Python, dashboard) on GitHub / Tableau Public'],
 ['Proof','Each project has a README with question, approach, findings and recommendation'],
 ['Proof','I earned at least 2 free certificates (e.g. HackerRank SQL, Kaggle, freeCodeCamp)'],
 ['Proof','I solved 100+ SQL practice problems (HackerRank, LeetCode SQL 50, DataLemur)'],
 ['Application','My one-page résumé uses Action + Tool + Result bullets and links to my projects'],
 ['Application','My LinkedIn has a clear headline, About section and featured projects'],
 ['Application','I analysed 10 job descriptions and my skills match the most common requirements'],
 ['Interview','I can tell a 3-minute story about my best project'],
 ['Interview','I have 5 STAR stories ready'],
 ['Interview','I practised 20+ questions in the Interview trainer and fixed my weak spots'],
 ['Interview','I did at least 2 mock interviews with another person'],
 ['Feedback','I got feedback on a project from a working analyst or an online community'],
 ['Feedback','I posted at least one project or learning update on LinkedIn']
];
const COMMUNITY = [
 {n:'Kaggle Discussions',u:'https://www.kaggle.com/discussions',d:'Ask questions, share notebooks and get comments from a huge data community.',cert:'Free'},
 {n:'DataTalks.Club',u:'https://datatalks.club',d:'Free community with a Slack workspace, events and free courses for data people.',cert:'Free'},
 {n:'r/dataanalysis and r/analytics',u:'https://www.reddit.com/r/dataanalysis/',d:'Ask for portfolio and résumé feedback; read what working analysts do.',cert:'Free'},
 {n:'Makeover Monday',u:'https://makeovermonday.co.uk',d:'Weekly chart challenge with public feedback on your visualisations.',cert:'Free'},
 {n:'Meetup.com',u:'https://www.meetup.com',d:'Find free local data, Power BI and Python meetups in your city.',cert:'Free'},
 {n:'LinkedIn',u:'https://www.linkedin.com',d:'Follow analysts, comment thoughtfully, share projects, ask for 15-minute advice chats.',cert:'Free'}
];
const FEEDBACK_MSG = `Hi [Name], I'm learning data analysis and just finished a project analysing [dataset] to answer "[question]". Would you be open to giving 2–3 minutes of feedback on the README? Link: [GitHub link]. Even one suggestion would help a lot. Thank you!`;
function renderReady(){
  P.ready=P.ready||{};
  const score=()=>READY.filter((_,i)=>P.ready[i]).length;
  const s=score(), pct=Math.round(s/READY.length*100);
  const verdict=pct>=85?'You look job-ready. Apply with confidence and keep practising.':pct>=60?'Close! Focus on the unchecked items, especially proof and interview practice.':pct>=30?'Good progress. Keep going through the modules, labs and projects.':'Just starting. Follow the Daily plan and come back here every two weeks.';
  app.innerHTML=`<div class="wrap"><div class="crumb">Job readiness</div><h1>Am I ready to apply?</h1>
  <p class="lead">Finishing a course isn’t the same as being hired. Employers look for <b>skills, proof, a strong application and interview practice</b>. Tick what’s honestly true today.</p>
  <div class="card pad ready-top">${ring(pct,74)}<div><b>${s} of ${READY.length}</b><p>${verdict}</p></div></div>
  ${[...new Set(READY.map(r=>r[0]))].map(g=>`<h3 class="mt">${g}</h3>`+READY.map((r,i)=>r[0]===g?`<label class="rd${P.ready[i]?' on':''}"><input type="checkbox" data-i="${i}" ${P.ready[i]?'checked':''}><span>${r[1]}</span></label>`:'').join('')).join('')}
  <h2 class="mt">Get feedback (the missing piece of self-study)</h2><p>A course can’t review your work. People can. These communities are free and welcoming to beginners:</p>
  <div class="res-list">${COMMUNITY.map(resItem).join('')}</div>
  <h3 class="mt">A message you can send to ask for feedback</h3>${codeBlock(FEEDBACK_MSG,'txt')}
  <div class="callout"><b>About certificates:</b> the DataPath certificate records that you finished this free course. It isn’t an accredited qualification. Your portfolio, free verified certificates (HackerRank, Kaggle, freeCodeCamp) and interview performance are what employers trust.</div></div>`;
  $$('.rd input',app).forEach(cb=>cb.onchange=()=>{ P.ready[cb.dataset.i]=cb.checked; save(); cb.closest('.rd').classList.toggle('on',cb.checked); const s2=score(), p2=Math.round(s2/READY.length*100); $('.ready-top',app).innerHTML=ring(p2,74)+`<div><b>${s2} of ${READY.length}</b><p>${p2>=85?'You look job-ready. Apply with confidence and keep practising.':p2>=60?'Close! Focus on the unchecked items, especially proof and interview practice.':p2>=30?'Good progress. Keep going through the modules, labs and projects.':'Just starting. Follow the Daily plan and come back here every two weeks.'}</p></div>`; });
  $$('[data-copy]',app).forEach(b=>b.onclick=()=>copyText(b, b.closest('.code-wrap').querySelector('pre').textContent));
}
