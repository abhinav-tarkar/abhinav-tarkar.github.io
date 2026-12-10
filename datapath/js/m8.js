/* Module 8 — BI, Dashboards & Data Storytelling */
MOD({id:8, short:'Dashboards & Storytelling', title:'BI Tools, Dashboards & Data Storytelling', weeks:'1.5 weeks',
tag:'KPIs, star schemas, Power BI / Looker Studio, DAX, dashboard design, storytelling.',
intro:'Business-intelligence (BI) tools turn your analysis into dashboards people check every day. Storytelling turns your findings into decisions. You’ll learn both, using tools that are free: Looker Studio (browser), Power BI Desktop (Windows) and Tableau Public.',
outcomes:['Define good KPIs and calculate the common business metrics','Model data as a star schema with fact and dimension tables','Follow the BI workflow: connect → transform → model → visualise → share','Write basic calculated measures (DAX in Power BI, calculated fields in Looker Studio)','Design clear, interactive dashboards','Structure a data story and an executive summary that leads to action'],
lab:demoDash, labTitle:'KPIs and decluttering',
topics:[
{t:'Metrics and KPIs', at:'Actionable KPIs vs vanity metrics',
 plain:'A metric is anything you can measure. A KPI (key performance indicator) is one of the few metrics tied to a goal that people actually act on.',
 anim:{type:'sort',buckets:[{t:'Actionable KPI',s:'tied to a goal, drives decisions'},{t:'Vanity metric',s:'looks nice, changes nothing'}],
  items:[{t:'Conversion rate',b:0},{t:'Total app downloads (ever)',b:1},{t:'Average order value',b:0},{t:'Page views',b:1},{t:'Monthly churn rate',b:0},{t:'Social media followers',b:1},{t:'Repeat-purchase rate',b:0},{t:'Revenue vs target',b:0}],
  steps:[
   {say:'Not every number deserves a spot on a dashboard. Let’s separate KPIs from vanity metrics.'},
   {move:[0,2],say:'<b>Conversion rate</b> (orders ÷ visitors) and <b>average order value</b> (revenue ÷ orders) directly explain revenue, and teams can act to improve them.'},
   {move:[1,3,5],say:'Cumulative downloads, raw page views and follower counts only go up and rarely change a decision. They’re <b>vanity metrics</b>.'},
   {move:[4,6,7],say:'<b>Churn</b>, <b>repeat-purchase rate</b> and <b>revenue vs target</b> are KPIs: each is a rate or comparison that’s tied to a goal.'},
   {on:[0,2,4,6,7],keep:true,say:'Good KPIs are few (3–7 per dashboard), clearly defined, comparable over time, and owned by someone who can act on them.'}]},
 theory:`<h4>Common business metrics</h4><table class="tbl-simple"><tr><th>Metric</th><th>Formula</th></tr><tr><td>Revenue growth %</td><td>(this period − last period) ÷ last period</td></tr><tr><td>Average order value (AOV)</td><td>revenue ÷ number of orders</td></tr><tr><td>Conversion rate</td><td>orders ÷ visitors (or sessions)</td></tr><tr><td>Customer acquisition cost (CAC)</td><td>marketing spend ÷ new customers</td></tr><tr><td>Churn rate</td><td>customers lost ÷ customers at start of period</td></tr><tr><td>Retention / repeat rate</td><td>returning customers ÷ total customers</td></tr><tr><td>Gross margin %</td><td>(revenue − cost of goods) ÷ revenue</td></tr><tr><td>Customer lifetime value (CLV)</td><td>average revenue per customer × average lifespan</td></tr></table>
<h4>Define every KPI precisely</h4><p>“Active user” could mean logged in, made a purchase, or opened the app in 7, 28 or 30 days. Write the exact definition next to every KPI and use it everywhere, so different teams don’t report different numbers for the “same” metric.</p>`,
 remember:['KPI = metric tied to a goal that drives action.','Prefer rates and comparisons over raw totals.','Write down the exact definition of every KPI.']},

{t:'Data modelling: the star schema', at:'Fact and dimension tables',
 plain:'BI tools work best when data is shaped as a star: one central fact table of events (sales) surrounded by dimension tables that describe them (customers, products, dates).',
 anim:{type:'flow',h:58,nodes:[
  {id:'f',t:'fact_sales',s:'date · customer_id · product_id · units · revenue',x:50,y:50,w:32,k:'dark'},
  {id:'d',t:'dim_date',s:'date · month · quarter · year',x:16,y:18,w:26,hid:true,k:'db'},{id:'c',t:'dim_customer',s:'customer_id · name · city · segment',x:84,y:18,w:28,hid:true,k:'db'},
  {id:'p',t:'dim_product',s:'product_id · name · category · price',x:16,y:84,w:28,hid:true,k:'db'},{id:'s',t:'dim_store',s:'store_id · channel · region',x:84,y:84,w:26,hid:true,k:'db'}],
  links:[['d','f','1 : many'],['c','f','1 : many'],['p','f','1 : many'],['s','f','1 : many']],
  steps:[
   {on:['f'],say:'In the middle sits the <b>fact table</b>: one row per event (each sale), with numbers to add up (units, revenue) and keys pointing outward.'},
   {show:['d'],on:['d'],say:'<b>Dimension tables</b> describe the “who, what, when, where”. A date table lets you group by month, quarter or year, and handle fiscal years.'},
   {show:['c'],on:['c'],say:'Customer dimension: name, city, segment. Filter the whole dashboard by segment with one click.'},
   {show:['p','s'],on:['p','s'],say:'Product and store dimensions complete the star. Each dimension links to the fact table with a <b>one-to-many</b> relationship.'},
   {link:[['d','f'],['c','f'],['p','f'],['s','f']],done:['d','c','p','s'],say:'Filters flow from dimensions into the fact table: pick “Business” customers and every revenue number updates. That’s how Power BI, Tableau and Looker Studio think.'}]},
 theory:`<h4>Facts vs dimensions</h4><table class="tbl-simple"><tr><th></th><th>Fact table</th><th>Dimension table</th></tr><tr><td>Contains</td><td>Events/transactions</td><td>Descriptions/attributes</td></tr><tr><td>Rows</td><td>Many (millions)</td><td>Fewer</td></tr><tr><td>Columns</td><td>Keys + numbers (measures)</td><td>Key + text/categories</td></tr><tr><td>Examples</td><td>sales, website sessions</td><td>customer, product, date</td></tr></table>
<h4>Tips</h4><ul><li>Always build a proper date table (one row per day) and mark it as the date table in Power BI.</li><li>Avoid many-to-many relationships and bidirectional filters until you really need them.</li><li>Keep only the columns you need: smaller models are faster.</li></ul>`,
 remember:['Fact = events with numbers; dimension = descriptions.','Star schema: dimensions around one fact table.','Filters flow from dimensions to facts.']},

{t:'The BI workflow and free tools', at:'Connect → transform → model → visualise → share',
 plain:'Every BI tool follows the same flow: connect to data, clean it, model it, build visuals, then publish so others can use it.',
 anim:{type:'flow',h:46,nodes:[
  {id:'a',t:'Connect',s:'Sheets, CSV, SQL',x:10,y:50,w:17,k:'db'},{id:'b',t:'Transform',s:'Power Query',x:30,y:50,w:17},{id:'c',t:'Model',s:'relationships',x:50,y:50,w:17},{id:'d',t:'Visualise',s:'charts, KPIs',x:70,y:50,w:17},{id:'e',t:'Share',s:'link, schedule',x:90,y:50,w:17,k:'dark'}],
  links:[['a','b'],['b','c'],['c','d'],['d','e']],
  steps:[
   {say:'Whichever tool you use, building a dashboard follows these five steps.'},
   {on:['a'],say:'<b>Connect</b>: Google Sheets, Excel, CSV, a SQL database or a web API. Free option: Looker Studio connects to Google Sheets in two clicks.'},
   {on:['b'],token:[['a','b']],say:'<b>Transform</b>: clean and shape the data. In Power BI this is <b>Power Query</b>: remove columns, change types, unpivot, merge. Every step is recorded and repeats on refresh.'},
   {on:['c'],token:[['b','c']],say:'<b>Model</b>: link tables (star schema) and create measures like total revenue and AOV.'},
   {on:['d'],token:[['c','d']],say:'<b>Visualise</b>: KPI cards, charts, tables, filters. Module 7’s design rules all apply here.'},
   {on:['e'],token:[['d','e']],done:['a','b','c','d'],say:'<b>Share</b>: publish a link, set data to refresh automatically, control who can see it. Free options: Looker Studio links, Tableau Public, or Power BI screenshots/PBIX on GitHub.'}]},
 theory:`<table class="tbl-simple"><tr><th>Tool</th><th>Cost to learn</th><th>Notes</th></tr><tr><td>Power BI Desktop</td><td>Free download (Windows)</td><td>Most common in Indian and global job ads; publishing to the web/organisation needs a paid or work licence</td></tr><tr><td>Looker Studio</td><td>Free (browser, any OS)</td><td>Great with Google Sheets; easy sharing by link</td></tr><tr><td>Tableau Public</td><td>Free (desktop app or web)</td><td>Everything you publish is public: perfect for portfolios, never for private data</td></tr><tr><td>Excel / Sheets</td><td>Free (Sheets)</td><td>Pivot charts + slicers make simple dashboards</td></tr></table>
<p>Mac users: Power BI Desktop is Windows-only, so use Looker Studio or Tableau Public. The concepts are the same across all of them.</p>`,
 remember:['Connect → transform → model → visualise → share.','Power Query = repeatable cleaning in Power BI/Excel.','Use free tools: Looker Studio, Tableau Public, Power BI Desktop.']},

{t:'Calculated measures and DAX basics', at:'Measures that respond to filters',
 plain:'A measure is a calculation (like total revenue or AOV) that automatically recalculates for whatever the user has filtered. In Power BI they’re written in DAX.',
 anim:{type:'grid',code:'txt',codeLabel:'DAX measure',out:true,outLabel:'Visual',tables:[{id:'s',name:'sales (simplified)',cols:['region','channel','revenue'],rows:[['South','Online',110000],['West','Store',66000],['South','Store',9000],['North','Online',44000],['South','Online',22000],['West','Online',55000]]}],
  steps:[
   {say:'In BI tools you don’t write a formula in every row. You define a <b>measure</b> once and it adapts to every chart and filter.'},
   {code:'Total Revenue = SUM(sales[revenue])',hl:['s..2'],out:{cols:['Card'],rows:[['₹3,06,000']]},say:'The simplest measure: sum the revenue column. On a KPI card with no filters, it shows the grand total.'},
   {code:'Total Revenue = SUM(sales[revenue])     -- same measure, in a table by region',hl:['s..0'],out:{cols:['region','Total Revenue'],rows:[['South',141000],['West',121000],['North',44000]]},say:'Drop the same measure into a table by region: it recalculates for each row. This is <b>filter context</b>, the key idea in DAX.'},
   {code:'Orders = COUNTROWS(sales)\nAOV = DIVIDE([Total Revenue], [Orders])',out:{cols:['region','Orders','AOV'],rows:[['South',3,47000],['West',2,60500],['North',1,44000]]},say:'Measures can use other measures. <code>DIVIDE</code> is a safe division that returns blank instead of an error when dividing by zero.'},
   {code:'Online Revenue = CALCULATE([Total Revenue], sales[channel] = "Online")',hit:['s.0','s.3','s.4','s.5'],dim:['s.1','s.2'],out:{cols:['region','Online Revenue'],rows:[['South',132000],['West',55000],['North',44000]]},say:'<code>CALCULATE</code> changes the filter context: here it always adds “channel = Online”. It’s the most important DAX function.'},
   {code:'Online Share = DIVIDE([Online Revenue], [Total Revenue])',out:{cols:['region','Online Share'],rows:[['South','94%'],['West','45%'],['North','100%']]},say:'Build up complex logic from small, well-named measures. Looker Studio does the same with <b>calculated fields</b>, e.g. <code>SUM(revenue)/COUNT(order_id)</code>.'}]},
 theory:`<h4>Measures vs calculated columns</h4><ul><li><b>Calculated column</b>: computed once per row when data loads (like a spreadsheet column). Use for categories you’ll filter or group by.</li><li><b>Measure</b>: computed on the fly for the current filters. Use for numbers you aggregate: totals, averages, ratios, % change.</li></ul>
<h4>DAX starter kit</h4><pre class="code">Total Revenue = SUM(sales[revenue])
Orders        = COUNTROWS(sales)
Customers     = DISTINCTCOUNT(sales[customer_id])
AOV           = DIVIDE([Total Revenue], [Orders])
Online Rev    = CALCULATE([Total Revenue], sales[channel] = "Online")
Rev LY        = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR('Date'[Date]))
Growth %      = DIVIDE([Total Revenue] - [Rev LY], [Rev LY])</pre>`,
 remember:['Measures recalculate for every filter.','Use DIVIDE for safe ratios.','CALCULATE changes the filter context.']},

{t:'Dashboard design principles', at:'Layout in reading order',
 plain:'A dashboard should answer its audience’s main questions at a glance: the most important numbers top-left, detail lower down, filters easy to find.',
 anim:{type:'flow',h:62,nodes:[
  {id:'t',t:'Title + date range + filters',x:50,y:9,w:94,k:'soft'},
  {id:'k1',t:'Revenue',s:'₹18.8L ▲',x:14,y:28,w:22},{id:'k2',t:'Orders',s:'60',x:38,y:28,w:22},{id:'k3',t:'AOV',s:'₹31.3k',x:62,y:28,w:22},{id:'k4',t:'Online share',s:'71%',x:86,y:28,w:22},
  {id:'c1',t:'Revenue trend',s:'line, by month',x:30,y:58,w:54},{id:'c2',t:'By region',s:'sorted bars',x:80,y:58,w:34},
  {id:'tb',t:'Detail table',s:'top customers & orders',x:50,y:87,w:94}],
  steps:[
   {say:'A wireframe of a one-page sales dashboard. People read screens in a “Z” or “F” pattern, starting top-left.'},
   {on:['t'],say:'A clear title, the date range and the main filters across the top, so everyone knows what they’re looking at.'},
   {on:['k1','k2','k3','k4'],say:'<b>KPI cards</b> next: 3–5 key numbers, each with context (▲/▼ vs last period or target). Many people read only this row.'},
   {on:['c1','c2'],say:'Then the charts that explain the KPIs: <b>how it’s trending</b> (line) and <b>where it comes from</b> (sorted bars).'},
   {on:['tb'],say:'Detail at the bottom: a table for people who need exact rows. Overview first, details on demand.'},
   {done:['t','k1','k2','k3','k4','c1','c2','tb'],say:'Test it: can a new person answer “are we on track, and why?” within 5 seconds? Keep it to one screen and use consistent colours and number formats.'}]},
 theory:`<h4>Before you build: ask</h4><ol><li>Who uses it, and how often (daily operations vs monthly strategy)?</li><li>What 3–5 questions must it answer?</li><li>What decisions will people make from it?</li><li>What data and refresh frequency are needed?</li></ol>
<h4>Design rules</h4><ul><li>KPIs top-left, with comparisons (vs target, vs last period)</li><li>One screen, no scrolling for the main story</li><li>Consistent colours: same colour = same meaning everywhere</li><li>Align charts on a grid; leave white space</li><li>Number formats that fit the audience (₹18.8 L, not 1876000.00)</li><li>Label data freshness: “Updated daily at 8 am”</li></ul>
<h4>Operational vs strategic vs analytical dashboards</h4><p>Operational: real-time, detailed (today’s orders). Strategic: high-level trends for leaders (monthly KPIs). Analytical: lets analysts explore with many filters.</p>`,
 remember:['Audience and questions first.','KPI row on top, explanation charts below, detail last.','The 5-second test.']},

{t:'Interactivity: filters, slicers and drill-down', at:'From overview to detail',
 plain:'Filters and drill-downs let users explore without needing a new report: start with the big picture, then click into what interests them.',
 anim:{type:'chart',kind:'bar',cats:['South','West','East','North'],vals:[547.5,519.9,448.2,360.4],yl:'₹ thousands',fmt:'1',
  steps:[
   {title:'Revenue by region (all channels)',say:'The overview: revenue by region from our sales data.'},
   {title:'Revenue by region (all channels)',hl:[0],note:'Click South',say:'A user clicks the South bar. In Power BI and Tableau, this <b>cross-filters</b> every other visual on the page.'},
   {cats:['Phone','Laptop','Monitor','Headph.'],vals:[396,55,42,31.5],title:'South: revenue by product',hl:[0],note:'Drill-down: region → product',say:'<b>Drill-down</b> moves one level deeper in a hierarchy: region → product. South’s revenue is mostly phones.'},
   {kind:'bar',cats:['South','West','East','North'],vals:[456.1,283.5,273,310.4],title:'Slicer: channel = Online',note:'Slicer applied',say:'A <b>slicer</b> (filter control) for channel = Online updates the whole page. North jumps from last place to second online.'},
   {cats:['South','West','East','North'],vals:[547.5,519.9,448.2,360.4],title:'Revenue by region (all channels)',note:'Reset filters',say:'Always make it obvious which filters are on, and give users a way to reset. Hidden filters are a top cause of “the dashboard is wrong!” complaints.'}]},
 theory:`<h4>Interactive features</h4><ul><li><b>Filter controls / slicers</b>: date range, region, channel, segment</li><li><b>Cross-filtering</b>: clicking one chart filters the others</li><li><b>Drill-down</b>: year → quarter → month; region → city → store</li><li><b>Tooltips</b>: extra detail on hover</li><li><b>Drill-through</b>: jump to a detail page for one item (e.g. a customer)</li></ul>
<p>Don’t overdo it: every filter is a decision you’re asking the user to make. Provide sensible defaults (e.g. last 30 days) so the dashboard is useful before anyone clicks.</p>`,
 remember:['Overview first, then filter and drill for detail.','Show which filters are active.','Set useful default filters.']},

{t:'Data storytelling', at:'Context → conflict → resolution',
 plain:'A data story moves people from “what the data shows” to “what we should do”. It has a clear audience, one big idea and a logical flow.',
 anim:{type:'cards',cols:4,items:[
  {k:'1',h:'Context',p:'Who is listening, and what do they already know? “Online drives most of our revenue.”'},
  {k:'2',h:'Conflict',p:'What changed or is at risk? “Online revenue fell 94% from May to June.”'},
  {k:'3',h:'Insight',p:'Why? Evidence from the data. “May’s spike came from 5 large orders (₹50k+), 4 of them online; June had just one, in a store.”'},
  {k:'4',h:'Resolution',p:'What should we do? “Build a B2B sales process to make bulk orders repeatable; track weekly.”'}],
  steps:[
   {say:'Good data stories follow a simple arc, the same one used in films and news articles.'},
   {show:[0],on:[0],say:'<b>Context</b>: set the scene for <i>this</i> audience. Executives need less background than new team members.'},
   {show:[1],on:[1],say:'<b>Conflict</b>: the tension. A problem, a risk, an opportunity, something surprising. Without it there’s no reason to listen.'},
   {show:[2],on:[2],say:'<b>Insight</b>: the evidence, using the one or two charts that prove the point. Everything else goes in the appendix.'},
   {show:[3],on:[3],say:'<b>Resolution</b>: a specific recommendation with an owner and a way to measure success. “So what?” and “Now what?” answered.'},
   {on:[1,3],say:'Write your <b>Big Idea</b> in one sentence before making any slides: “Because May’s growth came from a few large orders, we should build a B2B process to make them repeatable.”'}]},
 theory:`<h4>The Big Idea (from <i>Storytelling with Data</i>)</h4><p>One sentence that (1) states your point of view and (2) says what’s at stake. If you can’t write it, you’re not ready to present.</p>
<h4>Know your audience</h4><table class="tbl-simple"><tr><td>Executives</td><td>Answer first, 1–3 numbers, decision needed</td></tr><tr><td>Managers</td><td>Answer + drivers + what their team should do</td></tr><tr><td>Analysts</td><td>Method, assumptions, caveats, detail</td></tr></table>
<h4>Storytelling techniques</h4><ul><li>Use titles as sentences, so that reading only the titles tells the story</li><li>Reveal complexity step by step (build a chart gradually)</li><li>Use concrete comparisons: “₹4.5 lakh, about 5 months of store revenue”</li><li>Be honest about uncertainty and limitations</li></ul>`,
 remember:['Context → conflict → insight → resolution.','Write the Big Idea in one sentence first.','Tailor depth to the audience.']},

{t:'Presenting findings and executive summaries', at:'Answer first: the pyramid principle',
 plain:'Busy people want the answer first. Lead with your main conclusion, then give the supporting reasons, then the data behind them.',
 anim:{type:'flow',h:56,nodes:[
  {id:'a',t:'Answer / recommendation',s:'“Rebalance marketing to stores in Q3”',x:50,y:14,w:56,k:'dark'},
  {id:'r1',t:'Reason 1',s:'Store revenue up 3 months running',x:18,y:50,w:30,hid:true},{id:'r2',t:'Reason 2',s:'Online fell 94% after May',x:50,y:50,w:30,hid:true},{id:'r3',t:'Reason 3',s:'May spike = a few large orders',x:82,y:50,w:30,hid:true},
  {id:'d1',t:'Data',s:'monthly by channel',x:18,y:86,w:26,hid:true,k:'soft'},{id:'d2',t:'Data',s:'MoM change',x:50,y:86,w:26,hid:true,k:'soft'},{id:'d3',t:'Data',s:'order list',x:82,y:86,w:26,hid:true,k:'soft'}],
  links:[['a','r1'],['a','r2'],['a','r3'],['r1','d1'],['r2','d2'],['r3','d3']],
  steps:[
   {on:['a'],say:'The <b>pyramid principle</b>: start at the top with your answer. If your manager reads only one line, this is it.'},
   {show:['r1','r2','r3'],on:['r1','r2','r3'],say:'Then 2–4 supporting reasons, each one a clear statement, not a chart title like “Revenue by month”.'},
   {show:['d1','d2','d3'],on:['d1','d2','d3'],say:'Under each reason, the data that proves it: a chart, a number, a table. Detail lives in the appendix.'},
   {done:['a','r1','r2','r3'],say:'This works for emails, slides and meetings. Compare it with the usual habit of walking through every chart in the order you made them, and saving the conclusion for the last slide.'},
   {on:['a'],say:'Finish with a clear <b>ask</b>: the decision you need, by when, from whom. Then stop talking and take questions.'}]},
 theory:`<h4>An executive-summary email template</h4><pre class="code">Subject: Q2 sales: recommend shifting Q3 spend toward stores

Recommendation: Move 20% of Q3 online ad budget to in-store promotions.

Why:
• Store revenue grew three months in a row (₹1.13L → ₹1.60L, Apr–Jun).
• Online revenue fell 94% from May to June.
• May’s spike came from 5 large orders (₹50k+), not a lasting trend.

Next step: approve by Friday; I’ll track weekly store revenue and report on 15 Aug.
Dashboard: [link]</pre>
<h4>Presenting tips</h4><ul><li>One message per slide, with an insight title</li><li>Rehearse a 2-minute version and a 10-minute version</li><li>Anticipate questions: data source, definitions, “what about…?”</li><li>Say “I don’t know, I’ll check and come back” instead of guessing</li></ul>`,
 remember:['Answer first, then reasons, then data.','Titles are statements, not labels.','End with a clear ask.']},
{t:'DAX time intelligence', at:'Last year, YoY growth and year-to-date',
 plain:'Managers constantly ask “how are we doing versus last year?” and “where are we year-to-date?”. DAX time-intelligence functions answer these with short measures, using a proper date table.',
 anim:{type:'grid',code:'txt',codeLabel:'DAX measure',tables:[{id:'t',name:'matrix: 2025 by month (₹ lakh)',cols:['Month','Revenue','Revenue LY','YoY %','Revenue YTD'],rows:[['Jan',34.5,'','',''],['Feb',29.1,'','',''],['Mar',39.7,'','',''],['Apr',26.5,'','',''],['May',33.2,'','',''],['Jun',34.7,'','','']]}],
  steps:[
   {say:'ShopSmart’s 2025 revenue by month (₹ lakh, delivered orders). The question: are we growing?'},
   {code:"Revenue LY = CALCULATE([Revenue], SAMEPERIODLASTYEAR('Date'[Date]))",set:{'t.0.2':'17.6','t.1.2':'22.9','t.2.2':'31.6','t.3.2':'24.5','t.4.2':'29.7','t.5.2':'30.3'},hl:['t..2'],say:'<code>SAMEPERIODLASTYEAR</code> shifts the date filter back one year, so each row shows the same month in 2024. CALCULATE applies the shifted filter.'},
   {code:'YoY % = DIVIDE([Revenue] - [Revenue LY], [Revenue LY])',set:{'t.0.3':'+96.1%','t.1.3':'+27.3%','t.2.3':'+25.7%','t.3.3':'+8.2%','t.4.3':'+11.8%','t.5.3':'+14.5%'},hit:['t..3'],say:'Year-over-year growth: every month is up, but growth is <b>slowing</b>, from +96% in January (a weak January 2024) to around +10–15%. That’s the real insight.'},
   {code:"Revenue YTD = TOTALYTD([Revenue], 'Date'[Date])",set:{'t.0.4':'34.5','t.1.4':'63.7','t.2.4':'103.4','t.3.4':'129.9','t.4.4':'163.1','t.5.4':'197.8'},hl:['t..4'],say:'<code>TOTALYTD</code> gives a running total from 1 January: ₹197.8 lakh by end of June. Compare it with a target line to show whether you’re on track.'},
   {code:"-- These only work with a proper date table:\nDate = CALENDAR(DATE(2024,1,1), DATE(2025,12,31))\n-- Mark as date table, then relate Date[Date] → orders[order_date]",say:'Time intelligence needs a <b>date table</b> with one row per day and no gaps, marked as the date table and related to your fact table. This is the most common Power BI setup mistake.'}]},
 theory:`<h4>Most-used time-intelligence measures</h4><pre class="code">Revenue LY   = CALCULATE([Revenue], SAMEPERIODLASTYEAR('Date'[Date]))
YoY %        = DIVIDE([Revenue] - [Revenue LY], [Revenue LY])
Revenue YTD  = TOTALYTD([Revenue], 'Date'[Date])
Revenue MTD  = TOTALMTD([Revenue], 'Date'[Date])
Revenue PM   = CALCULATE([Revenue], DATEADD('Date'[Date], -1, MONTH))
Rolling 3M   = CALCULATE([Revenue], DATESINPERIOD('Date'[Date], MAX('Date'[Date]), -3, MONTH))</pre>
<h4>Fiscal years</h4><p>Indian companies usually report April–March. Use <code>TOTALYTD([Revenue], 'Date'[Date], "31/3")</code> to end the year on 31 March.</p>
<h4>In Looker Studio and Tableau</h4><p>Looker Studio: set a scorecard’s “Comparison date range” to <i>Previous year</i>. Tableau: quick table calculations (Year over Year Growth, Running Total).</p>`,
 remember:['Always build and mark a date table.','SAMEPERIODLASTYEAR → last year; TOTALYTD → year-to-date.','Report growth trends, not just this month’s number.']},
{t:'Product analytics: funnels, cohorts and retention', at:'Where do users drop off?',
 plain:'Product and marketing analysts track how users move through steps (a funnel), how well groups of customers come back over time (cohorts and retention), and whether experiments work.',
 anim:{type:'chart',kind:'bar',cats:['Sessions','Viewed product','Added to cart','Purchased'],vals:[6000,3707,924,428],
  steps:[
   {say:'ShopSmart’s website funnel for May–June 2025, from the <code>sessions</code> table in the SQL Lab.'},
   {hl:[1],note:'62% view a product',say:'62% of sessions view a product. The rest leave from the home or category page.'},
   {hl:[2],note:'Only 25% of viewers add to cart',say:'The <b>biggest drop</b>: only 25% of product viewers add to cart. That’s where to look first: prices, photos, delivery info, reviews.'},
   {hl:[3],note:'46% of carts → purchase · 7.1% overall',say:'46% of carts become purchases; overall conversion is 428 ÷ 6,000 = <b>7.1%</b>. Every step’s rate is a KPI the product team can work on.'},
   {cats:['Mobile','Desktop'],vals:[6.25,9.0],fmt:'1',yl:'conversion %',hl:[0],note:'Mobile converts worse',say:'Segment the funnel: mobile converts at 6.3% vs 9.0% on desktop, with most of the gap at add-to-cart. Mobile is 68% of traffic, so fixing it matters most.'},
   {cats:['Variant A','Variant B'],vals:[6.95,7.31],fmt:'1',yl:'conversion %',note:'p ≈ 0.6: not significant',say:'The checkout A/B test: B converts 7.31% vs A 6.95%. With about 3,000 sessions each, that gap could easily be chance (p ≈ 0.6). Keep the test running or test a bolder change.'}]},
 theory:`<h4>Funnel analysis</h4><p>List the steps users must take (visit → view → cart → checkout → purchase), count users at each, and calculate step-to-step conversion. Then segment by device, source, new vs returning to find where the leak is worst.</p>
<h4>Cohorts and retention</h4><p>A <b>cohort</b> is a group that started in the same period (e.g. customers whose first order was in January). A retention table shows what % of each cohort is still active in later months:</p>
<table class="tbl-simple"><tr><th>Cohort</th><th>Month 0</th><th>Month 1</th><th>Month 2</th><th>Month 3</th></tr><tr><td>Jan</td><td>100%</td><td>38%</td><td>29%</td><td>25%</td></tr><tr><td>Feb</td><td>100%</td><td>41%</td><td>31%</td><td>…</td></tr><tr><td>Mar</td><td>100%</td><td>45%</td><td>…</td><td>…</td></tr></table>
<p class="muted small">Illustrative numbers. Read rows to see how one cohort decays, and columns to see whether newer cohorts retain better (here, improving month-1 retention).</p>
<h4>Key product metrics</h4><ul><li><b>DAU/MAU</b>: daily/monthly active users; DAU ÷ MAU = stickiness</li><li><b>Activation</b>: % of new users who reach the “aha” action</li><li><b>Retention / churn</b>: % who return or leave in a period</li><li><b>Conversion rate</b> at each funnel step</li><li><b>ARPU</b>: average revenue per user</li></ul>
<p>Build a cohort table in SQL: find each customer’s first-order month (MIN), then count distinct customers ordering N months later; or in pandas with groupby + pivot_table.</p>`,
 remember:['Funnel: count users at each step and find the biggest drop.','Cohort = users who started together; retention = % still active later.','Segment (device, source) before concluding.']}
],
ex:[
{t:'Calculate the business KPIs', time:'40 min', tool:'Google Sheets', data:'sales', why:'Every dashboard starts with correctly defined KPIs.',
 tasks:['From the sales data calculate: total revenue, number of orders, AOV, units per order, online share of revenue, revenue per buying customer.','Month-over-month revenue growth for each month.','How many of the 20 buying customers ordered more than once (repeat rate)?','Write a one-line definition for each KPI.'],
 sol:`<p>Revenue <b>₹18,76,000</b> · orders <b>60</b> · AOV <b>₹31,267</b> · units per order <b>2.32</b> · online share <b>70.5%</b> · revenue per buying customer <b>₹93,800</b>. Growth: Feb −20.4%, Mar +37.5%, Apr −50.7%, May +285.4%, Jun −70.1%. Repeat rate: <b>19 of 20</b> buyers (95%) ordered at least twice.</p>`},
{t:'Design a star schema', time:'35 min', tool:'Paper or diagrams.net', data:'sales',
 tasks:['Using Sales orders and Customers, decide which is the fact table and which are dimensions.','Design dim_product, dim_date and dim_customer: list their columns and keys.','Draw the star with relationships (1 : many).','Which measures would live on the fact table?'],
 sol:`<p>Fact: <b>sales</b> (order_id, order_date, customer_id, product, units, unit_price, channel → revenue). Dimensions: <b>dim_customer</b> (customer_id, name, city, region, segment, signup_date), <b>dim_product</b> (product, category, list price), <b>dim_date</b> (date, month, month name, quarter, year, weekday), optionally <b>dim_channel</b>. Each dimension → fact is one-to-many. Measures: Total Revenue, Orders, Units, AOV, Online Share.</p>`},
{t:'Build a Looker Studio dashboard', time:'75 min', tool:'Looker Studio (free)', data:'sales',
 tasks:['Put Sales orders (with a revenue column) in a Google Sheet.','Open lookerstudio.google.com → Blank report → add Google Sheets as the data source.','Add scorecards: Revenue, Orders, AOV (calculated field: SUM(revenue)/COUNT(order_id)).','Add a time-series chart of revenue by order_date (month) and a bar chart by region.','Add drop-down filter controls for region and channel.','Apply Module 7 design rules, then share as “Anyone with the link can view”.'],
 hint:'If dates aren’t recognised, set the field type to Date (YYYY-MM-DD) in the data source editor.',
 sol:`<p>Your scorecards should show ₹18,76,000, 60 and ₹31,267 with no filters. Filtering channel = Online should give ₹13,23,000 and 34 orders. Layout: title + filters on top, KPI row, trend + region bars, then a table of top customers.</p>`},
{t:'Measures in Power BI (or Looker)', time:'60 min', tool:'Power BI Desktop (Windows) or Looker Studio', data:'sales',
 tasks:['Load sales and customers; create the relationship on customer_id.','Create measures: Total Revenue, Orders, AOV (DIVIDE), Online Revenue (CALCULATE), Online Share.','Build a matrix: rows = region, values = your measures.','Add a slicer for segment. Check that Business revenue = ₹4,61,800.','Mac users: build the same as calculated fields in Looker Studio.'],
 sol:`<pre class="code">Total Revenue = SUMX(sales, sales[units] * sales[unit_price])
Orders        = COUNTROWS(sales)
AOV           = DIVIDE([Total Revenue], [Orders])
Online Revenue= CALCULATE([Total Revenue], sales[channel] = "Online")
Online Share  = DIVIDE([Online Revenue], [Total Revenue])</pre><p>By region: South ₹5,47,500 (online share 83%), West ₹5,19,900 (55%), East ₹4,48,200 (61%), North ₹3,60,400 (86%).</p>`},
{t:'Write a data story', time:'45 min', tool:'Google Slides', data:'sales',
 tasks:['Write your Big Idea in one sentence based on the sales analysis.','Create 3–4 slides: context, conflict, insight (1–2 charts), recommendation.','Every slide title must be a full-sentence takeaway.','Read only the titles aloud: do they tell the whole story?'],
 sol:`<p>Example Big Idea: “Because May’s spike came from a few large orders while store sales rose three months in a row, we should invest in a B2B sales process and in-store promotions for Q3.” Titles: (1) “Online drives 71% of our revenue.” (2) “But online revenue swings wildly: down 94% from May to June.” (3) “May’s spike came from five large orders.” (4) “Recommendation: make bulk orders repeatable and boost stores.”</p>`},
{t:'Executive summary email', time:'30 min', tool:'Email draft', data:'sales',
 tasks:['Write a 120–150 word email to a manager summarising your sales findings using the pyramid principle.','First line = recommendation. Then 3 bullet reasons with numbers. Then the next step and a dashboard link.','Swap with a friend (or read it the next day): can someone understand it in 30 seconds?'],
 sol:`<p>Use the template in Topic 8.8. Check: recommendation in the first line, numbers in every bullet, a clear ask with a date, no jargon (“AOV” → “average order value”).</p>`},
{t:'Funnel and A/B test analysis', time:'50 min', tool:'SQL Lab + Google Sheets', why:'Product-analytics questions are common in analyst interviews.',
 tasks:['In the <a href="#/sql">SQL Lab</a> (Free play), build the funnel: sessions, viewed, carted, purchased, overall and by device.','Calculate step conversion rates (viewed→cart, cart→purchase) for mobile and desktop. Where is the biggest gap?','Get conversions per variant (challenge 23). Use a free online A/B significance calculator, or a two-proportion z-test in Sheets, to check significance.','Write a 3-bullet recommendation for the product manager.'],
 sol:`<pre class="code">SELECT device, COUNT(*) AS sessions, SUM(viewed_product) AS viewed,
       SUM(added_to_cart) AS carted, SUM(purchased) AS purchased,
       ROUND(100.0*SUM(added_to_cart)/SUM(viewed_product),1) AS view_to_cart,
       ROUND(100.0*SUM(purchased)/SUM(added_to_cart),1) AS cart_to_buy
FROM sessions GROUP BY device;</pre><p>Overall: 6,000 → 3,707 → 924 → 428 (7.1%). View→cart: desktop ≈ 31.7%, mobile ≈ 21.8%, so the biggest gap is mobile add-to-cart. A/B: 6.95% vs 7.31%, z ≈ 0.54, p ≈ 0.59, <b>not significant</b>. Recommendation: prioritise mobile product-page fixes; keep the checkout test running or test a bigger change; track view→cart weekly by device.</p>`}
],
project:{title:'Interactive sales dashboard', time:'8–10 hours', level:'Intermediate',
 brief:'Build a one-page interactive dashboard for a store manager, then present it as a short data story. This is the most requested portfolio piece for analyst jobs.',
 data:['Practice datasets: Sales orders + Customers','Bigger: Kaggle “Superstore sales”, “Adventure Works”, or Maven Analytics’ free Data Playground'],
 deliver:['A live dashboard link (Looker Studio or Tableau Public) or a Power BI file + screenshots','KPI row, trend, breakdowns, filters','A 4-slide story and a 150-word executive summary','A README explaining the questions, KPI definitions and design choices'],
 steps:['Interview a “stakeholder” (friend/family) about what they’d want to know, and write 5 questions.','Define 4–5 KPIs precisely.','Model the data (star schema) and create measures.','Sketch the layout on paper first, then build.','Test with someone new: the 5-second test; fix what confuses them.','Publish, write the story and summary, add to GitHub and LinkedIn.'],
 stretch:'Add a “vs target” or “vs last period” comparison to every KPI, and a drill-through page per region.'},
res:[
 {n:'Microsoft Learn: Power BI Data Analyst learning paths',u:'https://learn.microsoft.com/power-bi/learning-catalog/learning-catalog-data-analyst',d:'Free official training: get, model and visualise data, DAX. (The PL-300 exam itself is paid and optional.)',cert:'Free training'},
 {n:'Power BI Desktop',u:'https://powerbi.microsoft.com/desktop/',d:'Free download for Windows. Build full dashboards locally.',cert:'Free tool'},
 {n:'Looker Studio',u:'https://lookerstudio.google.com',d:'Free browser-based dashboards that connect to Google Sheets.',cert:'Free tool'},
 {n:'Tableau Public',u:'https://public.tableau.com',d:'Free; publish interactive dashboards to your public portfolio.',cert:'Free tool'},
 {n:'Google Analytics certification (Skillshop)',u:'https://skillshop.withgoogle.com',d:'Google’s Analytics Academy courses and the Analytics certification exam are free, which is useful for marketing and web-analytics roles.',cert:'Free certificate'},
 {n:'Storytelling with Data blog',u:'https://www.storytellingwithdata.com/blog',d:'Free articles and monthly challenges on clear charts and data stories.',cert:'Free'}],
quiz:[
 {q:'Which is a vanity metric rather than an actionable KPI?',o:['Conversion rate','Total all-time app downloads','Monthly churn rate','Revenue vs target'],a:1,why:'Cumulative downloads only grow and rarely guide a decision.'},
 {q:'In a star schema, the sales transactions belong in…',o:['A dimension table','The fact table','The date table','A slicer'],a:1,why:'Events with numeric measures go in the central fact table.'},
 {q:'In Power BI, which DAX function changes the filter context of a calculation?',o:['SUM','DIVIDE','CALCULATE','COUNTROWS'],a:2,why:'CALCULATE evaluates an expression under modified filters.'},
 {q:'Where should a dashboard’s most important KPIs go?',o:['Bottom-right','Top-left / top row','A hidden page','The footer'],a:1,why:'People scan from the top-left, so put the key numbers there.'},
 {q:'Using the pyramid principle, an email to an executive should start with…',o:['The data sources','Your methodology','Your main recommendation','A list of every chart'],a:2,why:'Lead with the answer; support it with reasons and data after.'}]
});
