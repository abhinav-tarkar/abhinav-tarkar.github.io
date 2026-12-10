/* Module 1 — Foundations of Data Analysis */
MOD({id:1, short:'Data Foundations', title:'Foundations of Data Analysis', weeks:'1 week',
tag:'What analysts do, types of analytics and data, the process, ethics.',
intro:'Before touching any tool, learn how analysts think: what data is, the kinds of questions analytics can answer, the six-step process every project follows, and how to handle data responsibly.',
outcomes:['Explain what a data analyst does and how the role differs from data scientists and engineers','Tell descriptive, diagnostic, predictive and prescriptive analytics apart','Follow the six-step analysis process from question to action','Classify any column as nominal, ordinal, discrete or continuous','Spot personal data and bias, and know how to protect people’s privacy'],
lab:demoPipeline, labTitle:'The analysis workflow',
topics:[
{t:'What is data analysis?', at:'From raw data to a decision',
 plain:'Data analysis means turning raw facts (numbers, text, clicks) into answers that help someone make a better decision.',
 anim:{type:'flow',h:44,nodes:[
  {id:'d',t:'Data',s:'raw facts',x:12,y:50,w:19},{id:'i',t:'Information',s:'organised',x:37,y:50,w:20},{id:'k',t:'Insight',s:'the “why”',x:62,y:50,w:19},{id:'a',t:'Decision',s:'action',x:87,y:50,w:19,k:'dark'}],
  links:[['d','i'],['i','k'],['k','a']],
  steps:[
   {say:'Every analysis follows the same journey: <b>data → information → insight → decision</b>. Let’s follow one example from a café.'},
   {on:['d'],badge:{d:'12,480 receipts'},say:'<b>Data</b> is raw facts with no context: 12,480 till receipts, each with a time, item and price. On its own it tells you nothing.'},
   {on:['i'],token:[['d','i']],badge:{i:'sales by hour'},say:'<b>Information</b> is data that’s been organised. Grouping receipts by hour shows sales are lowest between 2 pm and 4 pm.'},
   {on:['k'],token:[['i','k']],badge:{k:'quiet afternoons'},say:'<b>Insight</b> explains why it matters: nearby offices are busy then, so few people walk in. Insight answers “so what?”.'},
   {on:['a'],token:[['k','a']],badge:{a:'2–4 pm offer'},say:'<b>Decision</b>: launch a 2–4 pm coffee-and-snack offer, then measure whether afternoon sales rise. That last step is what makes analysis valuable.'},
   {done:['d','i','k','a'],link:[['d','i'],['i','k'],['k','a']],say:'That’s the whole job in one picture. Tools like Excel, SQL and Python just make each arrow faster.'}]},
 theory:`<p>Organisations collect huge amounts of data: sales, website visits, app usage, survey answers, sensor readings. Most of it sits unused. A <b>data analyst</b> is the person who turns that data into clear answers that people can act on.</p>
<h4>What analysts actually do</h4><ul><li>Clarify the real question behind a request (“Why are sales down?”)</li><li>Find, collect and clean the right data</li><li>Summarise, compare and look for patterns</li><li>Show results with charts and dashboards</li><li>Recommend what to do next, and track whether it worked</li></ul>
<h4>Where analysts work</h4><p>Everywhere: e-commerce, banking, hospitals, cricket teams, government, start-ups. Job titles include Data Analyst, Business Analyst, MIS Analyst, Reporting Analyst, Marketing/Product/Financial Analyst.</p>`,
 remember:['Data → information → insight → decision.','Analysis is only valuable when it changes a decision.','Tools change; the thinking stays the same.']},

{t:'The four types of analytics', at:'Descriptive → diagnostic → predictive → prescriptive',
 plain:'Analytics answers four kinds of question: what happened, why it happened, what will happen, and what we should do about it.',
 anim:{type:'cards',cols:4,items:[
  {k:'1',h:'Descriptive',p:'What happened? “Sales fell 12% in March.”'},
  {k:'2',h:'Diagnostic',p:'Why did it happen? “A competitor opened nearby; repeat visits dropped.”'},
  {k:'3',h:'Predictive',p:'What will happen? “At this rate, Q2 sales fall another 8%.”'},
  {k:'4',h:'Prescriptive',p:'What should we do? “Launch a loyalty card for regulars.”'}],
  steps:[
   {say:'Analytics questions get harder, and more valuable, as you move from left to right. Watch them appear.'},
   {show:[0],on:[0],say:'<b>Descriptive</b> analytics summarises the past: totals, averages, trends. Most analyst work starts here: reports and dashboards.'},
   {show:[1],on:[1],say:'<b>Diagnostic</b> analytics digs into causes: comparing groups, slicing by region or customer type, looking for what changed.'},
   {show:[2],on:[2],say:'<b>Predictive</b> analytics uses patterns to forecast: next month’s demand, which customers might leave.'},
   {show:[3],on:[3],say:'<b>Prescriptive</b> analytics recommends an action and estimates its effect. It builds on all three before it.'},
   {done:[0,1],on:[0,1],say:'As a beginner analyst you’ll spend most of your time on <b>descriptive</b> and <b>diagnostic</b> work, and that’s exactly what this course trains.'}]},
 theory:`<table class="tbl-simple"><tr><th>Type</th><th>Question</th><th>Typical tools</th></tr>
<tr><td>Descriptive</td><td>What happened?</td><td>Spreadsheets, SQL, dashboards</td></tr><tr><td>Diagnostic</td><td>Why did it happen?</td><td>Drill-downs, comparisons, correlation</td></tr><tr><td>Predictive</td><td>What will happen?</td><td>Trends, forecasting, regression</td></tr><tr><td>Prescriptive</td><td>What should we do?</td><td>Scenarios, experiments (A/B tests), optimisation</td></tr></table>
<p>A useful habit: when someone asks for “a report”, ask which of these four questions they’re really trying to answer. It changes what you build.</p>`,
 remember:['Descriptive = what; Diagnostic = why; Predictive = what next; Prescriptive = what to do.','Each level builds on the one before.']},

{t:'The data analysis process', at:'Ask → Prepare → Process → Analyze → Share → Act',
 plain:'Every project, big or small, follows six steps. Knowing them stops you from jumping straight to charts before you understand the question.',
 anim:{type:'flow',h:58,nodes:[
  {id:'a',t:'1 Ask',s:'define the problem',x:15,y:24,w:24},{id:'p',t:'2 Prepare',s:'find the data',x:50,y:24,w:24},{id:'r',t:'3 Process',s:'clean it',x:85,y:24,w:24},
  {id:'z',t:'4 Analyze',s:'find patterns',x:85,y:76,w:24},{id:'s',t:'5 Share',s:'visualise & tell',x:50,y:76,w:24},{id:'c',t:'6 Act',s:'decide & measure',x:15,y:76,w:24,k:'dark'}],
  links:[['a','p'],['p','r'],['r','z'],['z','s'],['s','c'],['c','a']],
  steps:[
   {say:'Here are the six steps. We’ll follow a real question: <i>“Why did our online orders drop last month?”</i>'},
   {on:['a'],say:'<b>Ask</b>: agree the exact question, who needs the answer, and what decision it supports. “Did orders drop for all regions or one?” “By how much is a problem?”'},
   {on:['p'],token:[['a','p']],say:'<b>Prepare</b>: find the data you need (orders table, website visits, marketing calendar) and check you’re allowed to use it.'},
   {on:['r'],token:[['p','r']],say:'<b>Process</b>: clean it. Remove duplicate orders, fix date formats, handle missing values. This is often the longest step.'},
   {on:['z'],token:[['r','z']],say:'<b>Analyze</b>: summarise and compare. You find orders fell only on mobile, right after an app update.'},
   {on:['s'],token:[['z','s']],say:'<b>Share</b>: show it simply. One chart of mobile vs desktop orders, with a title that states the finding.'},
   {on:['c'],token:[['s','c']],say:'<b>Act</b>: the team fixes the checkout bug. You track orders for two weeks to confirm they recover.'},
   {token:[['c','a']],done:['a','p','r','z','s','c'],link:[['c','a']],say:'Then it loops: each answer sparks the next question. Real projects often go back a step or two, and that’s normal.'}]},
 theory:`<p>This six-step model (popularised by Google’s analytics curriculum) is a checklist, not a rigid rule. Use it to make sure you never skip the boring-but-vital steps.</p>
<h4>Good questions are SMART</h4><p><b>S</b>pecific, <b>M</b>easurable, <b>A</b>ction-oriented, <b>R</b>elevant and <b>T</b>ime-bound. Compare:</p><ul><li>Vague: “How are sales?”</li><li>SMART: “Which product category lost the most revenue in Q2 2024 compared with Q1, and in which regions?”</li></ul>
<h4>Know your stakeholders</h4><p>Stakeholders are the people who asked for, or will use, your analysis. Find out what they already believe, how they’ll use the answer, and when they need it.</p>`,
 remember:['Ask → Prepare → Process → Analyze → Share → Act.','Turn vague requests into SMART questions before starting.','Expect to loop back. Analysis is iterative.']},

{t:'Types of data', at:'Sorting columns by data type',
 plain:'Data is either numbers you can measure (quantitative) or labels and categories (qualitative). Knowing which you have decides which calculations and charts make sense.',
 anim:{type:'sort',buckets:[{t:'Nominal',s:'categories, no order'},{t:'Ordinal',s:'categories with order'},{t:'Discrete',s:'counts (whole numbers)'},{t:'Continuous',s:'measurements'}],
  items:[{t:'City',b:0},{t:'Payment method',b:0},{t:'T-shirt size S/M/L',b:1},{t:'Rating ★1–5',b:1},{t:'Units bought',b:2},{t:'Number of visits',b:2},{t:'Height (cm)',b:3},{t:'Delivery time',b:3},{t:'Product colour',b:0},{t:'Education level',b:1}],
  steps:[
   {say:'Ten columns from real datasets are waiting in the tray. Let’s sort them into the four data types.'},
   {move:[0,1,8],say:'<b>Nominal</b> (qualitative): names or labels with no natural order. You can count them, but “average city” makes no sense.'},
   {move:[2,3,9],say:'<b>Ordinal</b> (qualitative): categories with a meaningful order: small < medium < large. But the gaps between them aren’t equal.'},
   {move:[4,5],say:'<b>Discrete</b> (quantitative): whole-number counts. You can buy 2 or 3 units, never 2.7.'},
   {move:[6,7],say:'<b>Continuous</b> (quantitative): measurements that can take any value in a range: 172.4 cm, 31.5 minutes.'},
   {on:[3],keep:true,say:'Tricky one: a 1–5 star rating looks like numbers but is really <b>ordinal</b>. Averaging it is common but be careful: “4.2 stars” hides how many 1s and 5s there were.'}]},
 theory:`<h4>Quantitative vs qualitative</h4><ul><li><b>Quantitative</b> (numerical): you can do maths with it: sum, average. Split into <b>discrete</b> (counts) and <b>continuous</b> (measurements).</li><li><b>Qualitative</b> (categorical): labels or descriptions. Split into <b>nominal</b> (no order) and <b>ordinal</b> (ordered).</li></ul>
<h4>Structured vs unstructured</h4><p><b>Structured</b> data fits neatly into rows and columns (a sales table). <b>Unstructured</b> data doesn’t: emails, photos, voice notes, social media posts. <b>Semi-structured</b> data such as JSON or XML has tags but no fixed table shape. Analysts mostly work with structured data.</p>
<h4>Why it matters</h4><table class="tbl-simple"><tr><th>Type</th><th>Good summaries</th><th>Good charts</th></tr><tr><td>Nominal</td><td>Count, %, mode</td><td>Bar chart</td></tr><tr><td>Ordinal</td><td>Count, median</td><td>Ordered bar chart</td></tr><tr><td>Discrete / continuous</td><td>Mean, median, range, std dev</td><td>Histogram, line, box plot</td></tr></table>
<p>Watch out: some numbers are really labels. A PIN code or phone number is <b>nominal</b>: you’d never add two PIN codes together.</p>`,
 remember:['Nominal = labels, ordinal = ordered labels.','Discrete = counts, continuous = measurements.','ID numbers, PIN codes and phone numbers are categories, not quantities.']},

{t:'Data sources and collection', at:'Where data comes from',
 plain:'Data comes from inside your organisation or outside it. It’s either collected by you for this purpose (primary) or by someone else (secondary).',
 anim:{type:'flow',h:56,nodes:[
  {id:'you',t:'Your analysis',x:50,y:50,w:22,k:'dark'},
  {id:'f',t:'First-party',s:'your own systems',x:16,y:16,w:26,hid:true},{id:'s',t:'Second-party',s:'a partner’s data',x:84,y:16,w:26,hid:true},
  {id:'t',t:'Third-party',s:'bought / public',x:84,y:84,w:26,hid:true},{id:'p',t:'Primary research',s:'surveys, interviews',x:16,y:84,w:26,hid:true}],
  links:[['f','you'],['s','you'],['t','you'],['p','you']],
  steps:[
   {say:'Your analysis sits in the middle. Let’s see the four main places data can come from.'},
   {show:['f'],on:['f'],token:[['f','you']],say:'<b>First-party data</b> is collected by your own organisation: sales systems, website analytics, CRM, app logs. Usually the most reliable and relevant.'},
   {show:['s'],on:['s'],token:[['s','you']],say:'<b>Second-party data</b> is another organisation’s first-party data, shared with you directly, e.g. a delivery partner sharing delivery times.'},
   {show:['t'],on:['t'],token:[['t','you']],say:'<b>Third-party data</b> comes from outside providers or public sources: government open data, market research, weather data. Check how it was collected.'},
   {show:['p'],on:['p'],token:[['p','you']],say:'<b>Primary research</b>: when the data doesn’t exist, you collect it yourself with surveys, interviews, experiments or observation.'},
   {done:['f','s','t','p'],link:[['f','you'],['s','you'],['t','you'],['p','you']],say:'Good analysts combine sources, but always ask: is it <b>reliable, original, comprehensive, current and cited</b>? (Remember: ROCCC.)'}]},
 theory:`<h4>Primary vs secondary data</h4><ul><li><b>Primary</b>: collected first-hand for your exact question (a customer survey you design).</li><li><b>Secondary</b>: collected by someone else for another purpose (census data, an industry report).</li></ul>
<h4>Common collection methods</h4><ul><li>Transactional systems (point-of-sale, banking, e-commerce)</li><li>Web and app analytics (clicks, page views, sessions)</li><li>Surveys and forms (Google Forms, feedback emails)</li><li>Sensors and devices (GPS, smart meters)</li><li>APIs and open-data portals (for India: data.gov.in; global: World Bank, Our World in Data)</li></ul>
<h4>Is this data any good? Use ROCCC</h4><p><b>R</b>eliable, <b>O</b>riginal, <b>C</b>omprehensive, <b>C</b>urrent, <b>C</b>ited. If a source fails several of these, find another or clearly state the limitation.</p>
<h4>Sampling</h4><p>You rarely get data on everyone (the <b>population</b>). You usually get a <b>sample</b>. A sample is useful only if it represents the population: surveying only your Instagram followers won’t represent all customers.</p>`,
 remember:['First-, second- and third-party describe who collected it.','Primary = you collected it; secondary = someone else did.','Judge sources with ROCCC.']},

{t:'How data is stored: tables and tidy data', at:'Rows, columns, cells and keys',
 plain:'Most analysis data lives in tables. Each row is one record, each column one attribute, and a key column gives every row a unique ID.',
 anim:{type:'grid',tables:[{id:'t',name:'orders',cols:['order_id','date','customer','product','units'],rows:[[1001,'2024-01-01','C02','Phone',5],[1002,'2024-01-09','C02','Phone',4],[1003,'2024-01-12','C20','Phone',3],[1004,'2024-01-15','C07','Keyboard',1]]}],
  steps:[
   {say:'Here’s a small table of orders, the most common shape of data you’ll meet.'},
   {hl:['t.1'],say:'A <b>row</b> (also called a record or observation) is one thing: here, one order.'},
   {hl:['t..3'],say:'A <b>column</b> (field, variable or attribute) is one property measured for every row: here, which product was bought.'},
   {hl:['t.2.4'],say:'A <b>cell</b> is one value: order 1003 had 3 units.'},
   {hit:['t..0'],say:'<b>order_id</b> is the <b>primary key</b>: every row has a different value, so each order can be identified exactly.'},
   {hl:['t..2'],say:'<b>customer</b> is a <b>foreign key</b>: it points to a row in another table (customers). Keys are how tables connect, which you’ll use in SQL JOINs.'},
   {hit:['t.h.0','t.h.1','t.h.2','t.h.3','t.h.4'],say:'This table is <b>tidy</b>: one header row, one row per order, one value per cell. Tidy data works in every tool, from Excel to Python.'}]},
 theory:`<h4>Where data lives</h4><ul><li><b>Files</b>: CSV (plain text, comma-separated), Excel (.xlsx), JSON</li><li><b>Databases</b>: many related tables managed by software such as MySQL, PostgreSQL, SQL Server or SQLite</li><li><b>Data warehouses</b>: big databases built for analysis (BigQuery, Snowflake, Redshift)</li></ul>
<h4>The rules of tidy data</h4><ol><li>Each variable has its own column.</li><li>Each observation has its own row.</li><li>Each value has its own cell.</li></ol>
<p>Untidy signs: merged cells, totals mixed into data rows, several values in one cell (“Delhi, Mumbai”), colour used to store information, months spread across columns when you need them in rows.</p>
<h4>CSV in one line</h4><p>A CSV file is just text: <code>order_id,date,product</code> on the first line, then one row per line. Every tool can read it, which is why it’s the universal exchange format.</p>`,
 remember:['Row = record, column = attribute, cell = one value.','A primary key is unique for every row; a foreign key links to another table.','Keep data tidy: one row per record, one value per cell.']},

{t:'Data ethics, privacy and bias', at:'Protecting people in your data',
 plain:'Data is often about people. Analysts must protect personal information, use data only for fair purposes, and watch for bias that leads to unfair conclusions.',
 anim:{type:'grid',tables:[{id:'t',name:'customers',cols:['name','phone','email','city','age','spend'],rows:[['Aarav Sharma','98xxxx1023','aarav@mail.com','Delhi',28,4200],['Diya Iyer','98xxxx5531','diya@mail.com','Bengaluru',34,9100],['Kabir Khan','99xxxx7720','kabir@mail.com','Kolkata',41,2600]]}],
  steps:[
   {say:'A customer table like this is ordinary, and it contains sensitive information. Let’s make it safe to analyse.'},
   {bad:['t..0','t..1','t..2'],say:'<b>Personally identifiable information (PII)</b> can identify a real person: names, phone numbers, emails, addresses, ID numbers.'},
   {set:{'t.0.0':'Cust-01','t.1.0':'Cust-02','t.2.0':'Cust-03'},hit:['t..0'],say:'<b>Pseudonymise</b>: replace names with codes. The analysis still works, because you rarely need someone’s name to count or average.'},
   {set:{'t.0.1':'•••','t.1.1':'•••','t.2.1':'•••','t.0.2':'•••','t.1.2':'•••','t.2.2':'•••'},keep:true,say:'<b>Remove what you don’t need</b> (data minimisation). Phone and email add nothing to a spending analysis, so drop or mask them.'},
   {set:{'t.0.4':'25–34','t.1.4':'25–34','t.2.4':'35–44'},hl:['t..4'],say:'<b>Generalise</b> precise values into bands. Age 28 becomes 25–34, which is harder to trace back to a person.'},
   {hit:['t..3','t..4','t..5'],say:'Now the table answers business questions (spend by city and age band) without exposing anyone. That’s responsible analysis.'}]},
 theory:`<h4>Core principles</h4><ul><li><b>Consent and purpose</b>: use data only for what people agreed to.</li><li><b>Minimisation</b>: collect and keep only what you need.</li><li><b>Security</b>: don’t email raw customer files or upload them to random websites.</li><li><b>Transparency</b>: be honest about limitations and uncertainty.</li></ul>
<h4>Laws you may hear about</h4><p>India’s Digital Personal Data Protection Act (2023), Europe’s GDPR and similar laws give people rights over their personal data. You don’t need to be a lawyer, but follow your company’s data policies and ask when unsure.</p>
<h4>Common types of bias</h4><ul><li><b>Sampling bias</b>: the sample doesn’t represent the population (only surveying app users).</li><li><b>Confirmation bias</b>: looking only for evidence that supports what you already believe.</li><li><b>Survivorship bias</b>: studying only the “survivors” (successful start-ups) and ignoring failures.</li><li><b>Historical bias</b>: past data reflects past unfairness, e.g. old hiring data.</li></ul>`,
 remember:['PII: name, phone, email, address, ID numbers.','Remove, mask or band personal details you don’t need.','Actively look for evidence against your own idea.']},

{t:'The analyst role and toolkit', at:'Skills you’ll build in this course',
 plain:'Analysts mix technical skills (spreadsheets, SQL, Python, BI tools) with soft skills (curiosity, communication, business sense). This course builds both.',
 anim:{type:'cards',cols:3,items:[
  {k:'M2',h:'Spreadsheets',p:'Excel / Google Sheets: formulas, lookups, pivots, charts'},{k:'M3',h:'Statistics',p:'Averages, spread, distributions, testing'},{k:'M4',h:'SQL',p:'Getting data out of databases'},
  {k:'M5',h:'Data cleaning',p:'Turning messy data into trustworthy data'},{k:'M6',h:'Python',p:'pandas for repeatable, bigger analysis'},{k:'M7',h:'Visualisation',p:'Choosing and designing the right chart'},
  {k:'M8',h:'BI & storytelling',p:'Dashboards in Power BI / Looker Studio; presenting insights'},{k:'M9',h:'Career',p:'Portfolio, résumé, interviews'},{k:'★',h:'Soft skills',p:'Curiosity, clear writing, business understanding'}],
  steps:[
   {say:'Here’s the full analyst skill map, and where each skill is taught in this course.'},
   {show:[0,1,2],on:[0,2],say:'The <b>core technical trio</b>: spreadsheets, statistics and SQL. SQL appears in the large majority of data-analyst job descriptions.'},
   {show:[3,4,5],on:[3],say:'Then you’ll learn to <b>clean</b> data, automate with <b>Python</b>, and <b>visualise</b> results so others understand them.'},
   {show:[6,7,8],on:[6,8],say:'Finally <b>BI tools and storytelling</b>, plus career skills. Communication is what turns your analysis into impact.'},
   {on:[8],keep:true,say:'Analyst vs scientist vs engineer: <b>analysts</b> explain what happened and why; <b>data scientists</b> build predictive models; <b>data engineers</b> build the pipelines that move data. Many analysts later grow into either.'}]},
 theory:`<table class="tbl-simple"><tr><th>Role</th><th>Main focus</th><th>Typical tools</th></tr><tr><td>Data analyst</td><td>What happened and why; reports, dashboards, recommendations</td><td>Excel, SQL, Power BI/Tableau, some Python</td></tr><tr><td>Data scientist</td><td>Predictions, experiments, machine learning</td><td>Python/R, statistics, ML libraries</td></tr><tr><td>Data engineer</td><td>Pipelines, databases, data quality at scale</td><td>SQL, Python, cloud platforms</td></tr><tr><td>Business analyst</td><td>Processes and requirements; bridges business and tech</td><td>Excel, documentation, some SQL</td></tr></table>
<h4>Soft skills that get analysts promoted</h4><ul><li><b>Curiosity</b>: always asking “why?” one more time</li><li><b>Structured thinking</b>: breaking a big problem into smaller questions</li><li><b>Communication</b>: plain language, clear charts, short summaries</li><li><b>Business sense</b>: knowing how the company makes money and what matters to it</li><li><b>Attention to detail</b>: double-checking numbers before sharing</li></ul>`,
 remember:['Core trio: spreadsheets, statistics, SQL.','Analysts explain; scientists predict; engineers build pipelines.','Communication turns analysis into impact.']}
],
ex:[
{t:'Turn vague requests into SMART questions', time:'30 min', tool:'Notebook or Google Docs', why:'The most common beginner mistake is answering the wrong question. Practise sharpening requests.',
 tasks:['Rewrite each request as a SMART question: (a) “How’s the website doing?” (b) “Are customers happy?” (c) “Which products should we stock?” (d) “Is the new app feature working?” (e) “How are our stores performing?”','For each, write who the stakeholder probably is and what decision they’ll make.','For each, name one dataset you would need.'],
 hint:'Add a metric (what you’ll measure), a comparison (vs what?) and a time frame (when?).',
 sol:`<p>Example answers (yours can differ):</p><ul><li>(a) “How did weekly website visits and the visit-to-purchase rate change in the last 8 weeks compared with the previous 8?” Stakeholder: marketing lead. Data: web analytics.</li><li>(b) “What share of customers rated us 4–5 stars in Q2, and which complaint topics grew most since Q1?” Stakeholder: customer service head. Data: survey + support tickets.</li><li>(c) “Which 10 products had the highest profit per shelf space in the last 6 months, by store?” Stakeholder: category manager. Data: sales + inventory.</li><li>(d) “Did users who used the new feature in May return more often in June than similar users who didn’t?” Stakeholder: product manager. Data: app event logs.</li><li>(e) “Which stores missed their monthly sales target in each of the last 3 months, and by how much?” Stakeholder: regional manager. Data: sales + targets.</li></ul>`},
{t:'Classify every column', time:'30 min', tool:'This site', data:'sales',
 tasks:['Open the <a href="#/data">Practice datasets</a> page and look at the <b>Sales orders</b> and <b>Customers</b> column guides.','For each of the 15 columns, write its type: nominal, ordinal, discrete or continuous.','Mark the primary key of each table and the foreign key that connects them.','Which columns contain personal data?'],
 hint:'Ask: can I do maths on it? Is there a natural order? Is it a count or a measurement? IDs are labels, even when they look like numbers.',
 sol:`<p><b>Sales</b>: order_id nominal (ID, primary key) · order_date ordered time (treat as date/continuous) · customer_id nominal (foreign key → customers) · region nominal · product nominal · category nominal · units discrete · unit_price continuous · channel nominal.</p><p><b>Customers</b>: customer_id nominal (primary key) · name nominal (PII) · city nominal (personal when combined with name) · region nominal · segment nominal · signup_date date.</p><p>Personal data: <b>name</b> definitely; city and signup_date are less sensitive but can identify someone when combined.</p>`},
{t:'Explore a real dataset', time:'45 min', tool:'Google Sheets', data:'sales',
 tasks:['Copy the Sales orders data into a new Google Sheet (Practice datasets → Copy for Sheets → paste in A1).','Count how many rows and columns there are. What does one row represent?','Scroll through. Write down 3 things you notice (patterns, odd values, questions).','Write 5 business questions this data could answer, and label each as descriptive or diagnostic.'],
 hint:'Press Ctrl+↓ (Cmd+↓ on Mac) to jump to the last row. The row number minus 1 (the header) is the record count.',
 sol:`<p>60 rows of data (61 including the header) and 9 columns. One row = one order. Example questions: Which region has the highest revenue? (descriptive) · Which product sells the most units? (descriptive) · Do online orders have a higher value than store orders? (diagnostic) · Why was May the strongest month? (diagnostic) · Which customers order most often? (descriptive)</p>`},
{t:'Privacy and bias check', time:'30 min', tool:'Google Sheets', data:'messy',
 tasks:['Load the Messy customers dataset. List every column that contains personal data.','Describe how you would make it safe to share with a marketing team that only needs counts by city and age group.','Name the bias in each case: (a) a survey only sent to customers who bought this month; (b) studying only top-rated apps to learn what makes apps succeed; (c) an analyst who keeps looking until they find data that supports the boss’s idea.'],
 sol:`<p>Personal data: name, email (directly identifying); age and city are quasi-identifiers. Safe version: drop name and email, replace customer_id with a random code, band age (e.g. 25–34), keep city. Biases: (a) sampling bias, (b) survivorship bias, (c) confirmation bias.</p>`}
],
project:{title:'Analysis plan for a real business', time:'2–3 hours', level:'Beginner',
 brief:'Choose a business you know (a café, college canteen, local gym, online shop) and write a one-page analysis plan, the document real analysts write before touching data.',
 data:['No dataset needed; this is a planning project.','Optional: browse Kaggle or data.gov.in for a dataset that could answer your question.'],
 deliver:['A one-page plan (Google Doc or PDF)','A simple diagram of your six-step process'],
 steps:['Describe the business and one real problem it might face.','Write one SMART question and the stakeholder who cares.','List the data you’d need, its source (first-, second-, third-party) and its type.','Note privacy risks and how you’d reduce them.','List 3 metrics you’d calculate and one chart you’d show.','Say what decision your answer would support.'],
 stretch:'Find a public dataset that could partly answer your question and add its link to your plan.'},
res:[
 {n:'Microsoft Learn: Get started with Microsoft data analytics',u:'https://learn.microsoft.com/training/paths/data-analytics-microsoft',d:'Free self-paced path on the data analyst role and journey.',cert:'Free training'},
 {n:'IBM SkillsBuild: Data Analyst learning path',u:'https://skillsbuild.org/adult-learners/explore-learning/data-analyst',d:'Free beginner courses with digital badges from IBM.',cert:'Free badge'},
 {n:'Kaggle Learn',u:'https://www.kaggle.com/learn',d:'Short, free, hands-on courses with free certificates (used in later modules).',cert:'Free certificate'},
 {n:'Our World in Data',u:'https://ourworldindata.org',d:'Explore well-documented public datasets to train your “analyst eye”.'}],
quiz:[
 {q:'A manager asks “Why did repeat customers drop in March?” Which type of analytics is this?',o:['Descriptive','Diagnostic','Predictive','Prescriptive'],a:1,why:'“Why did it happen?” is a diagnostic question.'},
 {q:'Which step of the analysis process involves fixing duplicates and date formats?',o:['Ask','Prepare','Process','Share'],a:2,why:'Process is where data gets cleaned and transformed.'},
 {q:'Customer satisfaction rated Poor / Fair / Good / Excellent is…',o:['Nominal','Ordinal','Discrete','Continuous'],a:1,why:'They are categories with a natural order but unequal gaps: ordinal.'},
 {q:'Which of these is personally identifiable information?',o:['Average order value','A customer’s phone number','Number of orders per region','Product category'],a:1,why:'A phone number can identify a specific person.'},
 {q:'In a customers table, which column is the best primary key?',o:['city','name','customer_id','signup_date'],a:2,why:'A primary key must be unique for every row; names and cities repeat.'}]
});
