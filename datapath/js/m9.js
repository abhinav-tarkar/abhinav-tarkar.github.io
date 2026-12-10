/* Module 9 — Career, Portfolio & Capstone */
MOD({id:9, short:'Portfolio & Career', title:'Career, Portfolio & Capstone', weeks:'1.5 weeks + capstone',
tag:'Roles, portfolio, GitHub, résumé, SQL and case interviews, job search, capstone.',
intro:'Skills get you interviews; proof gets you hired. This module turns everything you’ve learned into a portfolio, a résumé and interview answers, and walks you through a capstone project that pulls it all together.',
outcomes:['Understand entry-level analyst roles and what employers screen for','Build a portfolio of 3 strong projects on GitHub','Write a résumé and LinkedIn profile with impact-focused bullets','Solve classic SQL interview questions','Structure answers to case and behavioural questions','Plan a focused job search and keep learning for free'],
lab:demoRoadmap, labTitle:'Your learning roadmap',
topics:[
{t:'The data analyst job market', at:'Roles, titles and what employers screen for',
 plain:'Many job titles mean “analyst”. Employers mostly screen for SQL, Excel, a BI tool, some Python, and proof you can communicate and solve business problems.',
 anim:{type:'cards',cols:3,items:[
  {k:'1',h:'Data Analyst',p:'SQL, Excel, dashboards, ad-hoc analysis'},{k:'2',h:'Business / MIS Analyst',p:'Reporting, Excel-heavy, process and requirements'},{k:'3',h:'Product Analyst',p:'App/website metrics, funnels, A/B tests'},
  {k:'4',h:'Marketing Analyst',p:'Campaigns, web analytics, customer segments'},{k:'5',h:'Financial / Ops Analyst',p:'Budgets, forecasts, operations KPIs'},{k:'6',h:'BI Developer',p:'Power BI/Tableau, data models, DAX'}],
  steps:[
   {say:'“Data analyst” is a family of roles. The core skills overlap; the business area differs.'},
   {show:[0,1],on:[0],say:'<b>Data Analyst</b> and <b>Business/MIS Analyst</b> are the most common entry points: lots of SQL, Excel and recurring reports.'},
   {show:[2,3],on:[2,3],say:'<b>Product</b> and <b>Marketing</b> analysts focus on users and customers: funnels, experiments, campaigns. Statistics and A/B testing matter more here.'},
   {show:[4,5],on:[5],say:'<b>Financial/Ops</b> analysts focus on money and processes; <b>BI developers</b> specialise in dashboards and data models.'},
   {on:[0,1,2,3,4,5],say:'Read 10 job descriptions for roles you want and tally the skills. You’ll usually see SQL, Excel, a BI tool, communication and “problem solving” at the top, and this course covers all of them.'}]},
 theory:`<h4>What entry-level job ads usually ask for</h4><ul><li><b>SQL</b> (joins, aggregations, often window functions)</li><li><b>Excel / Google Sheets</b> (lookups, pivots)</li><li><b>A BI tool</b> (Power BI or Tableau most often)</li><li><b>Python or R</b> (often “nice to have” for entry roles)</li><li><b>Statistics basics</b>, especially for product/marketing roles</li><li><b>Communication</b>, stakeholder management, business sense</li></ul>
<h4>Ways in</h4><ul><li>Entry-level analyst jobs and graduate programmes</li><li>Internships (Internshala, LinkedIn, company career pages)</li><li>Internal moves: become “the data person” in your current team first</li><li>Freelance or volunteer analysis for NGOs and small businesses, which also builds your portfolio</li></ul>`,
 remember:['Analyst roles share a core: SQL, spreadsheets, BI, communication.','Tally skills from 10 real job ads.','Internal moves and internships are valid ways in.']},

{t:'Building a portfolio that gets interviews', at:'From project to interview',
 plain:'A portfolio is proof. Three finished, well-explained projects that answer real business questions beat ten half-done tutorials.',
 anim:{type:'flow',h:44,nodes:[
  {id:'q',t:'Real question',s:'business problem',x:10,y:50,w:17},{id:'w',t:'Analysis',s:'SQL / Python / BI',x:30,y:50,w:17},{id:'r',t:'README',s:'story + findings',x:50,y:50,w:17},{id:'g',t:'GitHub / Tableau',s:'public link',x:70,y:50,w:17,k:'db'},{id:'i',t:'Interview',s:'“walk me through…”',x:90,y:50,w:17,k:'dark'}],
  links:[['q','w'],['w','r'],['r','g'],['g','i']],
  steps:[
   {say:'Recruiters spend under a minute on a portfolio. Here’s the path from project to interview.'},
   {on:['q'],say:'Start with a <b>real question</b> (“Which Zomato cuisines are underserved in Pune?”), not just “analysis of dataset X”.'},
   {on:['w'],token:[['q','w']],say:'Do a <b>complete analysis</b>: clean, explore, answer the questions, visualise. Each project should show a different skill (SQL, Python, dashboard).'},
   {on:['r'],token:[['w','r']],say:'Write a <b>README</b> that tells the story: question, data, approach, key findings with a chart, recommendation. Most people skip this, so it’s your edge.'},
   {on:['g'],token:[['r','g']],say:'Publish it: <b>GitHub</b> for code/notebooks, <b>Tableau Public</b> or Looker Studio for dashboards. Pin the best three.'},
   {on:['i'],token:[['g','i']],done:['q','w','r','g'],say:'In interviews you’ll be asked “walk me through a project”. A well-documented project turns into a confident 3-minute story.'}]},
 theory:`<h4>A balanced 3-project portfolio</h4><ol><li><b>SQL project</b>: 10+ business questions answered with commented queries (Module 4)</li><li><b>Python EDA</b>: cleaning + exploration + charts in a notebook (Module 6)</li><li><b>Dashboard</b>: an interactive dashboard + short data story (Module 8)</li></ol>
<h4>Make projects stand out</h4><ul><li>Use a dataset that interests you or relates to the industry you want</li><li>India-specific data (IPL, Zomato, startup funding, census, data.gov.in) is memorable for Indian recruiters</li><li>Show business impact: “could save ~₹X” or “would focus marketing on Y”</li><li>Be honest about limitations</li><li>Quality over quantity: three polished projects</li></ul>
<p>See the <a href="#/projects">Projects page</a> for full briefs, a README template and the scoring rubric.</p>`,
 remember:['3 polished projects: SQL, Python, dashboard.','The README is the story recruiters actually read.','Start from a real business question.']},

{t:'Git and GitHub basics', at:'Repository → commit → push',
 plain:'GitHub is a free website that hosts your projects with their full history. A repository (repo) is a project folder; a commit is a saved snapshot of changes.',
 anim:{type:'flow',h:50,nodes:[
  {id:'l',t:'Your files',s:'notebook, .sql, charts',x:14,y:50,w:22},{id:'c',t:'Commit',s:'snapshot + message',x:42,y:24,w:22},{id:'h',t:'History',s:'every version kept',x:42,y:76,w:22,k:'soft'},{id:'g',t:'GitHub repo',s:'public link',x:72,y:50,w:22,k:'db'},{id:'p',t:'Profile',s:'pinned projects',x:92,y:50,w:14,k:'dark'}],
  links:[['l','c'],['c','h'],['c','g'],['g','p']],
  steps:[
   {say:'Git tracks changes to files; GitHub stores them online. You only need a few ideas to use it for a portfolio.'},
   {on:['l'],say:'Your <b>working files</b>: notebooks, SQL scripts, CSVs, chart images, a README.md.'},
   {on:['c'],token:[['l','c']],say:'A <b>commit</b> saves a snapshot with a short message, e.g. “Add cleaning step for dates”. Small, frequent commits are best.'},
   {on:['h'],token:[['c','h']],say:'Every commit is kept in the <b>history</b>, so you can see what changed and go back if you break something.'},
   {on:['g'],token:[['c','g']],say:'<b>Push</b> sends commits to your GitHub <b>repository</b>. No command line needed: you can upload files right in the browser (Add file → Upload files).'},
   {on:['p'],token:[['g','p']],done:['l','c','g'],say:'Pin your best 3 repos on your profile and link it from your résumé and LinkedIn. This very course is hosted the same way, on GitHub Pages, for free.'}]},
 theory:`<h4>Vocabulary</h4><table class="tbl-simple"><tr><td>Repository (repo)</td><td>A project folder with its history</td></tr><tr><td>Commit</td><td>A saved snapshot with a message</td></tr><tr><td>Push / pull</td><td>Send to / get from GitHub</td></tr><tr><td>Clone</td><td>Copy a repo to your computer</td></tr><tr><td>Branch</td><td>A parallel version for experiments</td></tr><tr><td>README.md</td><td>The front page of a repo, written in Markdown</td></tr><tr><td>.gitignore</td><td>Files Git should skip (big data, secrets)</td></tr></table>
<h4>Command-line basics (optional)</h4><pre class="code">git clone https://github.com/you/project.git
git add .
git commit -m "Add monthly revenue analysis"
git push</pre>
<p>Never commit passwords, API keys or private personal data. Check a dataset’s licence before re-uploading it; often it’s better to link to the source.</p>`,
 remember:['Repo = project; commit = snapshot; push = upload.','You can do everything in the GitHub website.','Never upload secrets or private personal data.']},

{t:'Résumé and LinkedIn', at:'From duties to impact',
 plain:'Recruiters (and applicant-tracking software) scan for skills and results. Each résumé bullet should show what you did, with what tool, and what changed.',
 anim:{type:'grid',tables:[{id:'r',name:'résumé bullets',cols:['Weak (duty)','Strong (impact)'],cw:'1fr 1.4fr',rows:[['Responsible for reports',''],['Used SQL',''],['Made a dashboard',''],['Cleaned data','']]}],
  steps:[
   {say:'Most beginner résumés list duties. Let’s rewrite four bullets with the formula <b>Action + Tool + Result</b>.'},
   {hl:['r.0.0'],set:{'r.0.1':'Automated a weekly sales report in Google Sheets, cutting prep time from 3 hours to 20 minutes'},hit:['r.0.1'],say:'Start with a strong verb, name the tool, and quantify the result: time saved, money, accuracy, people helped.'},
   {hl:['r.1.0'],set:{'r.1.1':'Wrote 15 SQL queries (JOINs, CTEs, window functions) to analyse 60k orders; found 3 regions with falling repeat purchases'},hit:['r.1.1'],say:'Specific skills (JOINs, window functions) match the keywords in job ads, which helps you get past applicant-tracking systems.'},
   {hl:['r.2.0'],set:{'r.2.1':'Built an interactive Power BI dashboard tracking 5 KPIs for a mock retail business; published with a data story'},hit:['r.2.1'],say:'Project work counts as experience: describe it exactly like job experience.'},
   {hl:['r.3.0'],set:{'r.3.1':'Cleaned a 15k-row customer file in Python (duplicates, dates, invalid values), raising usable records from 82% to 99%'},hit:['r.3.1'],say:'Numbers make bullets credible. Estimate honestly if you must, but never invent results.'},
   {hit:['r..1'],say:'One page, a skills section that matches the job ad, links to GitHub/Tableau/LinkedIn, and a simple format (no photos or fancy columns that confuse scanners).'}]},
 theory:`<h4>Résumé structure (one page)</h4><ol><li>Name, city, email, phone, LinkedIn, GitHub/portfolio links</li><li>Summary (2 lines): “Aspiring data analyst skilled in SQL, Excel and Power BI…”</li><li>Skills: Tools (SQL, Excel, Power BI, Python), Concepts (statistics, A/B testing, data cleaning)</li><li>Projects: 3 projects with impact bullets and links</li><li>Experience: any job, framed around data, problem solving or communication</li><li>Education and certificates (free ones count!)</li></ol>
<h4>LinkedIn checklist</h4><ul><li>Headline: “Data Analyst | SQL · Excel · Power BI · Python | Turning data into decisions”</li><li>About: 3–4 lines on what you do and what you’re looking for</li><li>Featured: your best project and dashboard</li><li>Post your projects and what you learned; it attracts recruiters</li><li>Turn on “Open to work” (visible to recruiters only if you prefer)</li></ul>`,
 remember:['Action + tool + result in every bullet.','Mirror the job ad’s keywords honestly.','Projects count as experience.']},

{t:'SQL and technical interviews', at:'A classic interview question',
 plain:'Most analyst interviews include a live SQL or Excel test. The same patterns come up again and again, so practise them until they’re automatic.',
 anim:{type:'grid',code:'sql',out:true,tables:[{id:'s',name:'sales',cols:['order_id','region','revenue'],rows:[[1017,'East',165000],[1046,'West',165000],[1001,'South',110000],[1038,'North',110000],[1043,'South',55000]]}],
  steps:[
   {say:'Classic question: <i>“Find the second-highest order value.”</i> Think out loud and clarify first: “Do ties count as one value?”'},
   {code:'SELECT MAX(revenue) FROM sales;',hl:['s..2'],hit:['s.0.2','s.1.2'],out:'165000',say:'Step 1: the highest is easy, 165,000 (two orders tie).'},
   {code:'SELECT MAX(revenue) AS second_highest\nFROM sales\nWHERE revenue < (SELECT MAX(revenue) FROM sales);',dim:['s.0','s.1'],hit:['s.2.2','s.3.2'],out:'110000',say:'Step 2: the max of everything <i>below</i> the max. Ties are handled correctly: 110,000.'},
   {code:'WITH r AS (\n  SELECT revenue,\n         DENSE_RANK() OVER (ORDER BY revenue DESC) AS rnk\n  FROM sales)\nSELECT DISTINCT revenue FROM r WHERE rnk = 2;',out:'110000',say:'Alternative with a window function: <code>DENSE_RANK</code> generalises to the Nth highest. Interviewers love seeing two approaches.'},
   {say:'Other favourites: duplicates (GROUP BY … HAVING COUNT(*) > 1), top N per group, month-over-month growth (LAG), customers with no orders (LEFT JOIN … IS NULL), running totals. All covered in Module 4. Practise them in the daily exercise.'}]},
 theory:`<h4>How to handle a live technical question</h4><ol><li><b>Clarify</b>: ties? NULLs? date range? expected output columns?</li><li><b>Plan out loud</b>: “First I’ll join…, then group by…”</li><li><b>Write simply</b>, then improve</li><li><b>Test</b> with a small example and edge cases</li><li><b>Explain</b> the result in business terms</li></ol>
<h4>Common technical topics</h4><ul><li>SQL: joins, GROUP BY/HAVING, CASE, subqueries/CTEs, window functions, NULLs, dates</li><li>Excel: XLOOKUP/VLOOKUP, SUMIFS, pivots, IF</li><li>Statistics: mean vs median, distributions, A/B testing, correlation vs causation</li><li>Take-home tasks: a dataset + “find insights and present in 3 slides”</li></ul>`,
 remember:['Clarify, plan aloud, write, test, explain.','Know two ways to solve classic problems.','Practise the patterns until they’re automatic.']},

{t:'Case and behavioural interviews', at:'Breaking down “revenue fell 10%”',
 plain:'Case questions test structured thinking: break a big problem into smaller measurable parts. Behavioural questions test how you work, so answer them with STAR stories.',
 anim:{type:'flow',h:60,nodes:[
  {id:'r',t:'Revenue −10%',x:50,y:10,w:24,k:'dark'},
  {id:'o',t:'Orders',x:28,y:40,w:20},{id:'a',t:'Avg order value',x:72,y:40,w:24},
  {id:'v',t:'Visitors',s:'traffic sources?',x:12,y:78,w:20,hid:true},{id:'c',t:'Conversion',s:'device? checkout?',x:38,y:78,w:22,hid:true},{id:'p',t:'Price / discounts',x:63,y:78,w:22,hid:true},{id:'m',t:'Product mix',x:88,y:78,w:20,hid:true}],
  links:[['r','o'],['r','a'],['o','v'],['o','c'],['a','p'],['a','m']],
  steps:[
   {on:['r'],say:'“Revenue dropped 10% last month. How would you investigate?” Don’t jump to guesses. First clarify: which revenue, compared with what, is it real (not a data error), one region or all?'},
   {on:['o','a'],link:[['r','o'],['r','a']],say:'Then <b>decompose</b>: Revenue = Orders × Average order value. Which of the two fell?'},
   {show:['v','c'],on:['v','c'],link:[['o','v'],['o','c']],say:'If orders fell: Orders = Visitors × Conversion rate. Did traffic drop (a campaign ended?) or did conversion drop (a broken checkout? a new app version)?'},
   {show:['p','m'],on:['p','m'],link:[['a','p'],['a','m']],say:'If order value fell: discounts, price changes, or customers buying cheaper products (product mix).'},
   {done:['o','c'],bad:['c'],say:'Then segment each branch (device, region, channel, new vs returning) until you find where the drop is concentrated, e.g. “conversion fell only on Android after the update”, and recommend a fix and a way to verify it.'}]},
 theory:`<h4>Case framework</h4><ol><li>Clarify the question and the metric</li><li>Check data quality (is the drop real?)</li><li>Decompose the metric into drivers</li><li>Segment: time, region, channel, device, customer type</li><li>Form hypotheses and say what data would test each</li><li>Recommend an action and how you’d measure its success</li></ol>
<h4>STAR for behavioural questions</h4><p><b>S</b>ituation, <b>T</b>ask, <b>A</b>ction (what <i>you</i> did), <b>R</b>esult (numbers if possible). Prepare 5 stories: a hard problem you solved, a mistake you fixed, a time you explained data to a non-technical person, a deadline under pressure, a disagreement handled well.</p>
<h4>Questions to ask them</h4><ul><li>“What does a typical week look like for this role?”</li><li>“What tools and data stack does the team use?”</li><li>“What would success look like in the first 90 days?”</li></ul>`,
 remember:['Clarify → decompose → segment → hypothesise → recommend.','Revenue = orders × AOV; orders = visitors × conversion.','Answer behavioural questions with STAR.']},

{t:'Job search strategy and continuous learning', at:'A weekly routine that works',
 plain:'Job hunting is a project: target roles, tailor applications, network, keep building skills, and track everything.',
 anim:{type:'cards',cols:3,items:[
  {k:'Mon',h:'Target',p:'Find 10 relevant roles; note required skills'},{k:'Tue',h:'Tailor',p:'Adjust résumé keywords; apply to 5 strong matches'},{k:'Wed',h:'Network',p:'Message 3 analysts; comment on posts; join communities'},
  {k:'Thu',h:'Practise',p:'5 SQL problems + 1 case question out loud'},{k:'Fri',h:'Build',p:'Improve a project or publish a short LinkedIn post'},{k:'Sat',h:'Learn',p:'Finish one free course module or certificate'},
  {k:'Sun',h:'Review',p:'Update your tracker: applications, replies, interviews'}],
  steps:[
   {say:'A sustainable weekly rhythm beats panic-applying to 200 jobs with the same résumé.'},
   {show:[0,1],on:[0,1],say:'<b>Target and tailor</b>: fewer, better applications. Match the job ad’s language honestly and lead with relevant projects.'},
   {show:[2],on:[2],say:'<b>Network</b>: many jobs are filled through referrals. Ask analysts specific questions about their work, not “give me a job”.'},
   {show:[3,4,5],on:[3,4],say:'<b>Keep your skills sharp</b> while searching: SQL drills, a project improvement, a free certificate. Each one gives you something new to talk about.'},
   {show:[6],on:[6],say:'<b>Track</b> everything in a sheet (company, role, date, status, contact). That’s your first personal dashboard!'},
   {on:[0,1,2,3,4,5,6],say:'Rejections are normal, even for great candidates. Treat each one as data: which stage are you dropping at? Fix that stage next.'}]},
 theory:`<h4>Where to look (free for job seekers)</h4><ul><li>LinkedIn Jobs, Naukri, Indeed, Internshala (internships), company career pages</li><li>Analytics communities, meetups and Discord/Slack groups</li><li>Freelance or volunteer: NGOs, college clubs and small businesses often need analysis</li></ul>
<h4>Keep learning after this course</h4><ul><li>Earn the free certificates on the <a href="#/free">Free certificates</a> page</li><li>Practise SQL weekly (HackerRank, LeetCode SQL 50, DataLemur free questions)</li><li>Learn one cloud data tool later (BigQuery’s free sandbox, Snowflake trials)</li><li>Follow Storytelling with Data and Makeover Monday to keep your design eye sharp</li></ul>`,
 remember:['Fewer, tailored applications beat mass applying.','Network with specific, respectful questions.','Track your search like a project.']}
],
ex:[
{t:'Analyse 10 job descriptions', time:'45 min', tool:'Google Sheets', why:'Let real demand drive what you practise next.',
 tasks:['Find 10 entry-level analyst jobs you’d apply for (LinkedIn, Naukri, Indeed).','In a sheet, list every skill/tool mentioned (one row per job, one column per skill, 1 if mentioned).','Use SUM/COUNTIF to rank skills by frequency, and chart the top 10.','Highlight skills you already have (green) and gaps (amber). Plan how to close the top 2 gaps.'],
 sol:`<p>Typical result: SQL and Excel appear in almost every ad, then Power BI or Tableau, communication, Python and statistics. Your analysis becomes a mini portfolio piece too: “I analysed 10 job ads to plan my learning.”</p>`},
{t:'Set up GitHub and publish a project', time:'60 min', tool:'GitHub (free)',
 tasks:['Create a GitHub account with a professional username.','Create a public repository for one of your module projects.','Upload your files (Add file → Upload files) and write a README using the template on the Projects page.','Add a chart image to the README.','Pin the repository on your profile.'],
 sol:`<p>Checklist: clear repo name (e.g. <code>ecommerce-sql-analysis</code>), README with question → data → approach → findings → recommendation → tools, at least one chart image, no private data or secrets, and a link to the live dashboard if you have one.</p>`},
{t:'Résumé and LinkedIn makeover', time:'60 min', tool:'Google Docs',
 tasks:['Write a one-page résumé using the structure in Topic 9.4.','Write 3 project bullets with Action + Tool + Result.','Write a LinkedIn headline and a 3-line About section.','Compare your skills section against your job-ad tally from Day 1.'],
 sol:`<p>Example bullet: “Analysed 60 orders across 4 regions with SQL (JOINs, CTEs, window functions); found that 14 large orders drove 71% of revenue and recommended a B2B sales focus.” Headline: “Aspiring Data Analyst | SQL · Excel · Power BI · Python | Turning data into decisions”.</p>`},
{t:'SQL interview drill', time:'60 min', tool:'sqliteonline.com', data:'sales',
 tasks:['Second-highest distinct order revenue.','Check for duplicate order_ids.','Top customer by revenue in each region.','Month-over-month revenue change.','Customers with no orders.','Time yourself: aim for under 10 minutes per question.'],
 sol:`<pre class="code">SELECT MAX(units*unit_price) FROM sales
WHERE units*unit_price < (SELECT MAX(units*unit_price) FROM sales);   -- 110000

SELECT order_id, COUNT(*) FROM sales GROUP BY order_id HAVING COUNT(*) > 1;  -- none</pre><p>Top customer per region, month-over-month change and customers with no orders: see the solutions to Module 4’s JOIN, CTE and window-function exercises. South: Diya Iyer; East: Kabir Khan; West: Meera Das; North: Neha Kapoor. No orders: C21, C22, C23.</p>`},
{t:'Case question practice', time:'45 min', tool:'Paper + timer',
 tasks:['Answer out loud in 10 minutes: “Our app’s daily active users fell 15% this week. How would you investigate?”','Draw the metric tree (DAU = new users + returning users…).','List 5 segments you’d check and the data you’d need.','Finish with a recommendation format: “If we find X, we should do Y, and measure Z.”'],
 sol:`<p>Strong answer: clarify (which platform, vs what baseline, any tracking change?) → check data quality → DAU = new + returning; new = installs × activation; returning = previous users × retention → segment by platform/version, country, acquisition channel, new vs returning, feature usage → hypotheses (bad release, ended campaign, seasonal effect, tracking bug) → recommend a fix plus a metric to confirm recovery.</p>`},
{t:'STAR stories and a mock interview', time:'60 min', tool:'Notes + a friend',
 tasks:['Write 5 STAR stories (problem solved, mistake fixed, explaining data simply, deadline pressure, teamwork).','Prepare a 3-minute walkthrough of your best project.','Ask a friend to interview you with 3 behavioural + 2 technical questions; record and review it.','Write 3 questions to ask the interviewer.'],
 sol:`<p>Each STAR story: 1–2 sentences of situation and task, most of the time on <i>your</i> actions, and a concrete result (“report time fell from 3 hours to 20 minutes”). Project walkthrough: question → data → approach → finding → recommendation → what you’d do next.</p>`}
],
project:{title:'Capstone: end-to-end analysis', time:'15–25 hours', level:'Capstone',
 brief:'Your flagship portfolio project: take a real public dataset from raw files to a recommendation, using SQL, Python and a dashboard, with a written story. Choose one brief from the Projects page or propose your own.',
 data:['India: data.gov.in, IPL ball-by-ball (Kaggle), Zomato/Swiggy restaurant data (Kaggle), Indian startup funding (Kaggle)','Global: Our World in Data, Olist e-commerce (Kaggle), NYC taxi samples, Maven Analytics Data Playground'],
 deliver:['GitHub repo: raw→clean pipeline (SQL or Python), analysis notebook, README','Interactive dashboard link','A 5-slide data story and a 150-word executive summary','A 3-minute recorded or written project walkthrough'],
 steps:['Week 1: choose the question and dataset; write 5–7 sub-questions; profile the data.','Week 1: clean and model the data; write the cleaning log.','Week 2: analyse with SQL and/or Python; include at least one statistical comparison.','Week 2: build the dashboard; apply design rules; run the 5-second test.','Week 3: write the story, executive summary and README; get feedback from 2 people.','Publish, share on LinkedIn, and add it to the top of your résumé.'],
 stretch:'Automate the refresh: re-run your notebook on new data, or schedule the dashboard to update from a Google Sheet.'},
res:[
 {n:'freeCodeCamp: Data Analysis with Python certification',u:'https://www.freecodecamp.org/learn/data-analysis-with-python/',d:'Free verified certification with 5 projects: a great portfolio boost.',cert:'Free certificate'},
 {n:'HackerRank SQL certifications',u:'https://www.hackerrank.com/skills-verification',d:'Free SQL (Basic/Intermediate/Advanced) tests you can add to LinkedIn.',cert:'Free certificate'},
 {n:'LeetCode: SQL 50 study plan',u:'https://leetcode.com/studyplan/top-sql-50/',d:'Interview-style SQL problems, free to practise.',cert:'Free'},
 {n:'DataLemur',u:'https://datalemur.com',d:'Real company SQL interview questions; many are free.',cert:'Free tier'},
 {n:'GitHub Docs: Get started',u:'https://docs.github.com/en/get-started',d:'Official free guide to repositories, commits and READMEs.',cert:'Free'},
 {n:'IBM SkillsBuild: Data Analyst path',u:'https://skillsbuild.org/adult-learners/explore-learning/data-analyst',d:'Free courses, badges and job-readiness resources.',cert:'Free badge'}],
quiz:[
 {q:'Which résumé bullet is strongest?',o:['Responsible for data analysis','Used Excel and SQL','Built a Power BI dashboard tracking 5 KPIs that cut weekly reporting time from 3 hours to 20 minutes','Hard-working team player'],a:2,why:'Action + tool + measurable result.'},
 {q:'An interviewer asks: “Revenue fell 10%. Why?” Your best first move is…',o:['Guess the most likely cause','Clarify the metric and timeframe, and check the data is right','Build a dashboard','Blame seasonality'],a:1,why:'Clarifying and validating the data comes before decomposing the problem.'},
 {q:'What does STAR stand for?',o:['Skills, Tools, Analysis, Results','Situation, Task, Action, Result','Start, Talk, Answer, Repeat','Summary, Timeline, Action, Review'],a:1,why:'STAR structures behavioural answers around what you did and achieved.'},
 {q:'A strong entry-level portfolio usually contains…',o:['20 tutorial notebooks','3 polished projects (SQL, Python, dashboard) with clear READMEs','Only certificates','One huge unfinished project'],a:1,why:'A few complete, well-explained projects show real skills.'},
 {q:'In Git, a commit is…',o:['A website','A saved snapshot of your changes with a message','A type of chart','A paid feature'],a:1,why:'Commits record versions of your project over time.'}]
});
