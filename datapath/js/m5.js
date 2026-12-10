/* Module 5 — Data Cleaning & Preparation */
MOD({id:5, short:'Data Cleaning', title:'Data Cleaning & Preparation', weeks:'1 week',
tag:'Profiling, duplicates, missing values, text, types, outliers, reshaping, validation.',
intro:'Analysts often say most of their time goes on cleaning. Messy data gives confident but wrong answers. This module teaches a repeatable cleaning routine you can apply in Sheets, SQL or Python.',
outcomes:['Profile a new dataset and list its quality problems','Remove exact and near-duplicate records safely','Choose whether to drop, fill or flag missing values','Standardise text, categories, data types and dates','Detect and handle outliers and impossible values','Reshape data (wide ↔ long), and validate and document every step'],
lab:demoClean, labTitle:'Clean a messy dataset',
topics:[
{t:'Data profiling: know your data first', at:'A five-minute health check',
 plain:'Before fixing anything, profile the data: count rows, blanks and distinct values, and check the min and max. That shows you what needs cleaning.',
 anim:{type:'grid',out:true,outLabel:'Profile',tables:[{id:'m',name:'messy_customers (sample)',min:480,cols:['id','name','city','signup','age'],cw:'44px 1.2fr 1fr 1fr 50px',rows:[['C01',' aarav sharma','Delhi','2023-02-14',28],['C02','Diya Iyer','bengaluru','14/03/2023',''],['C03','KABIR KHAN','Kolkata ','2023-04-02',35],['C03','KABIR KHAN','Kolkata ','2023-04-02',35],['C05','Rohan Patel','Bangalore','2023-05-21',-3],['C08','Isha Nair','Hyderabad','2023-08-05',212]]}],
  steps:[
   {say:'A new customer file has arrived. Resist the urge to start charting. First, a health check.'},
   {hl:['m..0'],out:'Rows: 6     Distinct ids: 5   → possible duplicates',say:'<b>Uniqueness</b>: 6 rows but only 5 distinct IDs. Something is repeated.'},
   {hl:['m..4'],bad:['m.1.4'],out:'Blank ages: 1 of 6 (17%)',say:'<b>Completeness</b>: count blanks per column. One age is missing.'},
   {hl:['m..4'],bad:['m.4.4','m.5.4'],out:'age  min: −3   max: 212   → impossible values',say:'<b>Validity</b>: min and max reveal impossible values instantly. Nobody is −3 or 212 years old.'},
   {hl:['m..2'],bad:['m.1.2','m.2.2','m.4.2'],out:'city distinct: Delhi, bengaluru, Kolkata␣, Bangalore, Hyderabad',say:'<b>Consistency</b>: list distinct values. “bengaluru” and “Bangalore” are the same city, and “Kolkata␣” has a hidden trailing space.'},
   {hl:['m..3'],bad:['m.1.3'],out:'signup formats: YYYY-MM-DD (5), DD/MM/YYYY (1)',say:'<b>Format</b>: dates arrive in mixed formats. Now we have a to-do list, which is the point of profiling.'}]},
 theory:`<h4>The six data-quality dimensions</h4><table class="tbl-simple"><tr><td>Accuracy</td><td>Values are correct (right price, right customer)</td></tr><tr><td>Completeness</td><td>Required values aren’t missing</td></tr><tr><td>Consistency</td><td>Same thing written the same way across rows and tables</td></tr><tr><td>Validity</td><td>Values follow rules (age 0–120, valid email format)</td></tr><tr><td>Uniqueness</td><td>No unwanted duplicates</td></tr><tr><td>Timeliness</td><td>Data is up to date enough for the question</td></tr></table>
<h4>Quick profiling toolkit</h4><ul><li><b>Sheets/Excel</b>: COUNTA, COUNTBLANK, MIN, MAX, a pivot of each category column, UNIQUE()</li><li><b>SQL</b>: <code>SELECT COUNT(*), COUNT(DISTINCT id), COUNT(age), MIN(age), MAX(age) FROM t;</code> and <code>SELECT city, COUNT(*) FROM t GROUP BY city;</code></li><li><b>Python</b>: <code>df.info()</code>, <code>df.describe()</code>, <code>df.isna().sum()</code>, <code>df['city'].value_counts()</code></li></ul>
<p>Golden rule: <b>never edit the raw file</b>. Keep it untouched and do all cleaning in a copy or in code.</p>`,
 remember:['Profile before you clean.','Check rows vs distinct IDs, blanks, min/max, distinct categories, formats.','Never overwrite raw data.']},

{t:'Removing duplicates', at:'Exact and near duplicates',
 plain:'Duplicates make totals too big. Exact duplicates are identical rows; near duplicates are the same record written slightly differently.',
 anim:{type:'grid',code:'sql',tables:[{id:'d',name:'orders',cols:['order_id','customer','product','amount'],rows:[[1003,'Chen','Phone',22000],[1004,'Dana','Keyboard',1800],[1004,'Dana','Keyboard',1800],[1005,'Eli','Laptop',55000],[1006,'Eli ','laptop',55000],[1007,'Gita','Monitor',14000]]}],
  steps:[
   {say:'An export glitch duplicated some orders. Total revenue looks like 1,49,600, but is it really?'},
   {hl:['d.1','d.2'],say:'Rows 2 and 3 are <b>exact duplicates</b>: every column is identical. Order 1004 was counted twice.'},
   {code:'SELECT DISTINCT * FROM orders;   -- or: Data → Remove duplicates',hide:['d.2'],hit:['d.1'],say:'Remove exact duplicates with Remove duplicates (Sheets/Excel), <code>SELECT DISTINCT</code> (SQL) or <code>drop_duplicates()</code> (pandas).'},
   {hl:['d.3','d.4'],keep:true,say:'Rows for Eli look different (“Eli␣”, “laptop”), but it’s the same purchase on consecutive order numbers. These are <b>near duplicates</b>.'},
   {bad:['d.4'],keep:true,say:'Decide using a <b>business key</b>: which columns define “the same record”? Here: customer + product + amount + date. Clean the text first (trim, case), then de-duplicate.'},
   {hide:['d.4'],hit:['d.3'],say:'After cleaning: 4 real orders. Always record how many rows you removed and why. Someone will ask!'}]},
 theory:`<h4>Before you delete</h4><ul><li>Are they really duplicates? Two identical ₹500 orders on the same day might both be real.</li><li>Decide which columns define a unique record (the business key).</li><li>Decide which copy to keep: the first, the latest, the most complete.</li></ul>
<h4>How, in each tool</h4><ul><li><b>Sheets</b>: Data → Data cleanup → Remove duplicates (pick the key columns). Or flag first: <code>=COUNTIFS($A$2:A2,A2)>1</code> marks 2nd+ copies.</li><li><b>SQL</b>: find them with <code>SELECT order_id, COUNT(*) FROM orders GROUP BY order_id HAVING COUNT(*) > 1;</code>. Keep one with ROW_NUMBER() in a CTE.</li><li><b>pandas</b>: <code>df.duplicated(subset=['customer','product','date']).sum()</code> then <code>df.drop_duplicates(subset=[…], keep='first')</code></li></ul>`,
 remember:['Exact duplicates: identical rows. Near duplicates: same record, different spelling.','Define the business key first.','Log how many rows you removed.']},

{t:'Handling missing values', at:'Drop, fill or flag?',
 plain:'Missing values are blanks where data should be. You can drop the row, fill in a sensible value, or flag it, and the right choice depends on why it’s missing.',
 anim:{type:'grid',tables:[{id:'t',name:'customers',cols:['id','city','age','spend','spend_missing'],rows:[['C01','Delhi',28,4200,''],['C02','Pune','',3900,''],['C03','Patna',35,'',''],['C04','Mumbai',41,9100,''],['C05','Chennai',29,'','']]}],
  steps:[
   {say:'Two spend values and one age are blank. What should we do?'},
   {bad:['t.1.2','t.2.3','t.4.3'],say:'First ask <b>why</b> they’re missing. A form bug? Customer skipped the question? Spend not yet recorded? The reason guides the fix.'},
   {dim:['t.2','t.4'],say:'<b>Option 1: drop rows.</b> Simple, but we’d lose 40% of customers, and the rest may not be representative. Use it only when few rows are affected.'},
   {set:{'t.2.3':'5,733','t.4.3':'5,733'},hl:['t.2.3','t.4.3'],say:'<b>Option 2: fill (impute).</b> Using the <b>mean</b> of known spend gives (4,200 + 3,900 + 9,100) ÷ 3 = 5,733, but the one big spender pulls it up.'},
   {set:{'t.2.3':'4,200','t.4.3':'4,200'},hit:['t.2.3','t.4.3'],say:'The <b>median</b> (4,200) isn’t pulled by extreme values, so it’s the safer fill for skewed data like spend. For categories, fill with the mode or “Unknown”.'},
   {set:{'t.2.4':'TRUE','t.4.4':'TRUE','t.0.4':'FALSE','t.1.4':'FALSE','t.3.4':'FALSE'},hl:['t..4'],say:'<b>Option 3: flag it.</b> Add a column marking filled values, so anyone can exclude or check them later. Filling + flagging is often the best combination.'},
   {hl:['t.1.2'],say:'And sometimes, <b>leave it blank</b>: age isn’t needed for a spend analysis, so C02 can stay as is. Only fix what your question needs.'}]},
 theory:`<h4>Why data goes missing</h4><ul><li><b>Missing completely at random</b>: a random glitch. Dropping or filling is usually fine.</li><li><b>Missing for a reason</b>: e.g. high earners skip the income question. Dropping or filling hides a real pattern, so flag and investigate.</li></ul>
<h4>Choosing a strategy</h4><table class="tbl-simple"><tr><td>Few rows, random</td><td>Drop</td></tr><tr><td>Numeric, skewed</td><td>Fill with median (+ flag)</td></tr><tr><td>Numeric, symmetric</td><td>Fill with mean (+ flag)</td></tr><tr><td>Category</td><td>Fill with mode or “Unknown”</td></tr><tr><td>Time series</td><td>Forward-fill (carry the last known value)</td></tr><tr><td>Can be looked up</td><td>Fetch the real value from another source</td></tr></table>
<h4>Watch out for disguised missing values</h4><p>0, −1, 999, “N/A”, “-”, “none” and empty strings often mean “missing”. Convert them to real blanks/NULLs before calculating averages.</p>`,
 remember:['Ask why data is missing before fixing it.','Median for skewed numbers; mode or “Unknown” for categories.','Flag every value you fill.']},

{t:'Standardising text and categories', at:'One spelling per thing',
 plain:'Computers treat “Delhi”, “delhi” and “Delhi␣” as three different cities. Standardising makes the same thing always look the same.',
 anim:{type:'grid',out:true,outLabel:'GROUP BY city',tables:[{id:'t',name:'customers',cols:['id','name','city'],rows:[['C01',' aarav sharma','Delhi'],['C02','Diya Iyer','bengaluru'],['C05','Rohan Patel','Bangalore'],['C07','vikram singh','delhi'],['C09','Arjun Bose','Calcutta'],['C03','KABIR KHAN','Kolkata ']]}],
  steps:[
   {out:{cols:['city','customers'],rows:[['Delhi',1],['bengaluru',1],['Bangalore',1],['delhi',1],['Calcutta',1],['Kolkata ',1]],note:'6 “cities”: wrong!'},say:'Count customers by city and you get six different cities. There are really three.'},
   {set:{'t.0.1':'Aarav Sharma','t.3.1':'Vikram Singh','t.5.1':'Kabir Khan'},hit:['t..1'],say:'Names: <b>trim</b> spaces and fix <b>case</b> with PROPER(TRIM()) in Sheets or <code>.str.strip().str.title()</code> in pandas.'},
   {set:{'t.3.2':'Delhi','t.1.2':'Bengaluru','t.5.2':'Kolkata'},hl:['t.1.2','t.3.2','t.5.2'],say:'Same treatment for city: trim and proper-case. “delhi” → Delhi, “Kolkata␣” → Kolkata.'},
   {set:{'t.2.2':'Bengaluru','t.4.2':'Kolkata'},hit:['t.2.2','t.4.2'],say:'Spelling variants and old names need a <b>mapping table</b>: Bangalore → Bengaluru, Calcutta → Kolkata. Keep the mapping in its own sheet so it’s reusable.'},
   {out:{cols:['city','customers'],rows:[['Delhi',2],['Bengaluru',2],['Kolkata',2]],note:'3 real cities'},hit:['t..2'],say:'Now the group-by is right. Imagine this mistake in a sales report by region: totals split across fake categories.'}]},
 theory:`<h4>Text-cleaning checklist</h4><ol><li>Trim leading/trailing spaces (and double spaces inside)</li><li>Standardise case (PROPER for names, UPPER for codes)</li><li>Fix known variants with a mapping/lookup table</li><li>Remove odd characters (non-breaking spaces from web copies, line breaks)</li><li>Split combined fields (“Delhi, India” → city + country)</li></ol>
<h4>In each tool</h4><ul><li><b>Sheets</b>: <code>=PROPER(TRIM(A2))</code>, <code>=SUBSTITUTE()</code>, Find & replace, XLOOKUP into a mapping table</li><li><b>SQL</b>: <code>TRIM()</code>, <code>UPPER()</code>, <code>REPLACE()</code>, <code>CASE WHEN city IN ('Bangalore','bengaluru') THEN 'Bengaluru' …</code></li><li><b>pandas</b>: <code>df['city'].str.strip().str.title().replace({'Bangalore':'Bengaluru','Calcutta':'Kolkata'})</code></li></ul>
<p>Prevent the problem at the source: dropdowns (data validation) instead of free-text boxes.</p>`,
 remember:['Trim + fix case first.','Use a mapping table for variants and old names.','Re-check distinct values after cleaning.']},

{t:'Fixing data types and dates', at:'Numbers stored as text, mixed date formats',
 plain:'Every column should have the right type: numbers as numbers, dates as dates. Wrong types break sums, sorting and charts silently.',
 anim:{type:'grid',out:true,outLabel:'Check',tables:[{id:'t',name:'orders',cols:['order','amount','signup_date'],rows:[[1,'1,200','2023-02-14'],[2,'₹950','14/03/2023'],[3,'2300','Apr 9 2023'],[4,'850 ','2023/06/30'],[5,'1,050','01-11-2023']]}],
  steps:[
   {say:'The amount column was exported as text, and dates came from different systems.'},
   {hl:['t..1'],out:'=SUM(B2:B6) → 0   (text can’t be added!)',say:'SUM returns 0 or ignores cells, because “1,200” and “₹950” are <b>text</b>, not numbers. Text-numbers are usually left-aligned: a good clue.'},
   {set:{'t.0.1':'1200','t.1.1':'950','t.2.1':'2300','t.3.1':'850','t.4.1':'1050'},hit:['t..1'],out:'=SUM(B2:B6) → 6,350 ✓',say:'Strip symbols, commas and spaces, then convert: <code>=VALUE(SUBSTITUTE(SUBSTITUTE(B2,",",""),"₹",""))</code>, <code>CAST(… AS REAL)</code> in SQL, or <code>pd.to_numeric()</code>.'},
   {hl:['t..2'],out:'Formats: ISO · DD/MM/YYYY · Mon D YYYY · YYYY/MM/DD · ??-??-YYYY',say:'Dates: five rows, four formats. Convert everything to <b>ISO format YYYY-MM-DD</b>: unambiguous and sorts correctly.'},
   {set:{'t.1.2':'2023-03-14','t.2.2':'2023-04-09','t.3.2':'2023-06-30'},hit:['t.1.2','t.2.2','t.3.2'],say:'“14/03/2023” must be day-first (there is no month 14). “Apr 9 2023” and “2023/06/30” are clear too.'},
   {bad:['t.4.2'],out:'01-11-2023 → 1 Nov or 11 Jan?',say:'“01-11-2023” is <b>ambiguous</b>. Never guess silently: check the source system’s format or other rows from it. If unsure, flag it.'}]},
 theory:`<h4>Type problems to look for</h4><ul><li>Numbers as text: commas, currency symbols, spaces, apostrophes</li><li>Dates as text, or Excel serial numbers (45123) showing instead of dates</li><li>IDs with leading zeros lost (“00123” became 123): store IDs as text</li><li>TRUE/FALSE stored as “yes”, “Y”, “1”</li></ul>
<h4>Date conversion</h4><ul><li><b>Sheets/Excel</b>: <code>=DATEVALUE()</code>, Data → Split text to columns, or <code>=DATE(RIGHT(A2,4), MID(A2,4,2), LEFT(A2,2))</code> for DD/MM/YYYY</li><li><b>SQL</b>: <code>CAST(x AS DATE)</code>, <code>STR_TO_DATE(x,'%d/%m/%Y')</code> (MySQL), <code>TO_DATE(x,'DD/MM/YYYY')</code> (PostgreSQL)</li><li><b>pandas</b>: <code>pd.to_datetime(df['d'], dayfirst=True)</code> or <code>format='mixed'</code></li></ul>
<p>India and most of the world write day-first (DD/MM); the US writes month-first (MM/DD). Mixed sources are the #1 cause of date bugs.</p>`,
 remember:['Numbers must be numbers, dates must be dates.','Convert all dates to YYYY-MM-DD.','Never guess ambiguous dates: check the source.']},

{t:'Outliers and invalid values', at:'Mistake or real extreme?',
 plain:'Outliers are values far from the rest. Some are errors (age 212); some are real and important (a huge corporate order). Your job is to tell the difference.',
 anim:{type:'chart',kind:'dots',xMax:220,vals:[28,35,41,29,52,33,27,38,31,45,34,30],
  steps:[
   {say:'Ages of 12 customers. They look sensible: all between 27 and 52.'},
   {vals:[28,35,41,29,52,33,27,38,31,45,212,-3].map(v=>Math.max(0,v)),hl:[10,11],say:'Two more arrive: <b>212</b> and <b>−3</b> (shown at 0). Neither is possible for a human age.'},
   {vals:[28,35,41,29,52,33,27,38,31,45,212,0],box:true,say:'A box plot flags values beyond 1.5 × IQR as outliers. But statistical rules only <i>find</i> candidates; you still need to judge them.'},
   {vals:[28,35,41,29,52,33,27,38,31,45,212,0],box:true,note:'Rule: valid ages 0–110',say:'Use <b>validity rules</b> from business knowledge: age must be between 0 and 110 (and probably 18+ for customers). 212 and −3 fail, so they’re errors.'},
   {vals:[28,35,41,29,52,33,27,38,31,45],box:true,note:'Invalid → blank + flag',say:'Fix: set invalid values to blank (missing), flag them, and if possible ask the source team for the true values. Then handle them like any missing value.'},
   {kind:'bar',cats:['Ord 1','Ord 2','Ord 3','Ord 4','Ord 5','Ord 6'],vals:[2.2,1.8,3.5,2.9,165,2.4],hl:[4],note:'Real extreme: keep it!',say:'But a ₹1,65,000 order among ₹2,000 orders may be a <b>real</b> bulk purchase. Don’t delete it. Report results with and without it, or use the median.'}]},
 theory:`<h4>Finding outliers</h4><ul><li><b>Rules</b> from the business: age 0–110, discount 0–100%, delivery date after order date</li><li><b>IQR rule</b>: below Q1 − 1.5×IQR or above Q3 + 1.5×IQR</li><li><b>z-score</b>: |z| > 3 for roughly normal data</li><li><b>Look</b>: sort ascending and descending; plot a box plot or histogram</li></ul>
<h4>Handling them</h4><table class="tbl-simple"><tr><td>Clear error (typo, impossible)</td><td>Fix from source, or set to missing + flag</td></tr><tr><td>Real but extreme</td><td>Keep; use median; analyse separately; mention it</td></tr><tr><td>Unsure</td><td>Run the analysis with and without it and report both</td></tr></table>
<p>Never delete outliers just because they’re inconvenient. That’s how analysts accidentally hide the most interesting part of the data.</p>`,
 remember:['Outlier ≠ error. Investigate first.','Validity rules come from business knowledge.','When unsure, show results with and without.']},

{t:'Reshaping data: wide vs long', at:'Unpivoting months into rows',
 plain:'Data can be “wide” (one column per month) or “long” (one row per month). Most analysis tools want long, tidy data.',
 anim:{type:'grid',out:true,outLabel:'Long (tidy) format',tables:[{id:'w',name:'wide format (as in many reports)',cols:['region','Jan','Feb','Mar'],rows:[['North',120,95,140],['South',80,110,130]]}],
  steps:[
   {say:'Reports often arrive <b>wide</b>: months spread across columns. Easy to read, hard to analyse (how do you filter “Feb” or chart a trend?).'},
   {hl:['w.h.1','w.h.2','w.h.3'],say:'The problem: <i>month</i> is a variable, but here it’s hiding in the column headers.'},
   {hl:['w.0'],out:{cols:['region','month','sales'],rows:[['North','Jan',120],['North','Feb',95],['North','Mar',140]]},say:'<b>Unpivot</b> (melt): each value becomes its own row, with the old header stored in a new “month” column.'},
   {hl:['w.1'],out:{cols:['region','month','sales'],rows:[['North','Jan',120],['North','Feb',95],['North','Mar',140],['South','Jan',80],['South','Feb',110],['South','Mar',130]]},say:'Now it’s <b>long / tidy</b>: one row per region per month. Filtering, pivoting, charting and joining all just work.'},
   {say:'Going the other way (long → wide) is a <b>pivot</b>, which you already know. Analysts move between the two shapes all the time: long for analysis, wide for presenting.'}]},
 theory:`<h4>Other reshaping jobs</h4><ul><li><b>Split</b> one column into several: “Delhi-North” → city, region (Split text to columns, <code>SPLIT()</code>, <code>.str.split()</code>)</li><li><b>Combine</b> columns: first + last name</li><li><b>Append</b> (stack) tables with the same columns: January file + February file (SQL <code>UNION ALL</code>, <code>pd.concat</code>)</li><li><b>Merge</b> tables side by side on a key (lookups/JOINs)</li></ul>
<h4>How to unpivot</h4><ul><li><b>Excel</b>: Power Query → select month columns → Transform → Unpivot Columns</li><li><b>Google Sheets</b>: build it with formulas, or a small Apps Script</li><li><b>pandas</b>: <code>df.melt(id_vars='region', var_name='month', value_name='sales')</code></li><li><b>SQL</b>: <code>UNION ALL</code> of one SELECT per month</li></ul>`,
 remember:['Wide = variables hidden in headers; long = one row per observation.','Unpivot/melt turns wide into long.','Analyse long, present wide.']},

{t:'Validation, documentation and the cleaning pipeline', at:'From raw to trusted, repeatably',
 plain:'Cleaning should be a repeatable pipeline with checks at the end, and a written log of every change so others can trust (and repeat) your work.',
 anim:{type:'flow',h:46,nodes:[
  {id:'r',t:'Raw data',s:'never edited',x:9,y:50,w:16,k:'db'},{id:'p',t:'Profile',s:'find issues',x:29,y:50,w:16},{id:'c',t:'Clean',s:'fix issues',x:49,y:50,w:16},{id:'v',t:'Validate',s:'run checks',x:69,y:50,w:16},{id:'a',t:'Analysis-ready',s:'+ cleaning log',x:90,y:50,w:17,k:'dark'}],
  links:[['r','p'],['p','c'],['c','v'],['v','a']],
  steps:[
   {say:'Professional cleaning follows a pipeline. In data teams this is part of <b>ETL</b>: Extract, Transform, Load.'},
   {on:['r'],badge:{r:'15 rows'},say:'<b>Raw</b>: keep the original exactly as received. If anything goes wrong, you can start again.'},
   {on:['p'],token:[['r','p']],badge:{p:'9 issues'},say:'<b>Profile</b>: list every issue found: duplicates, blanks, invalid ages, city variants, date formats.'},
   {on:['c'],token:[['p','c']],badge:{c:'13 rows'},say:'<b>Clean</b>: fix each issue with a formula, query or script, not by hand-typing over cells, so it can be re-run when new data arrives.'},
   {on:['v'],token:[['c','v']],badge:{v:'all checks ✓'},say:'<b>Validate</b>: re-run checks. IDs unique? No impossible ages? Row count = 15 − 2 duplicates = 13? Totals match the source system?'},
   {on:['a'],token:[['v','a']],done:['r','p','c','v'],say:'<b>Document</b>: a cleaning log listing each change, how many rows it affected and why. This is what makes your numbers trustworthy, and it impresses interviewers.'}]},
 theory:`<h4>A cleaning log template</h4><table class="tbl-simple"><tr><th>#</th><th>Issue</th><th>Action</th><th>Rows affected</th></tr><tr><td>1</td><td>Exact duplicate rows</td><td>Removed, kept first</td><td>2</td></tr><tr><td>2</td><td>City spelling variants</td><td>Mapped to standard names</td><td>4</td></tr><tr><td>3</td><td>Invalid ages (−3, 212)</td><td>Set to blank + flagged</td><td>2</td></tr></table>
<h4>Validation checks to always run</h4><ul><li>Row counts before and after each step</li><li>Primary key is unique and not blank</li><li>Totals (revenue, units) still match the source after joins</li><li>Values within valid ranges; categories from the allowed list</li><li>Spot-check 5 random rows against the original</li></ul>
<h4>Make it repeatable</h4><p>Data arrives again next month. A cleaning process written as formulas, SQL or Python runs again in seconds; manual edits have to be redone (and redone wrong). This is a big reason analysts learn SQL and Python.</p>`,
 remember:['Raw → profile → clean → validate → document.','Check row counts after every step.','Write a cleaning log; it builds trust.']}
],
ex:[
{t:'Profile the messy dataset', time:'40 min', tool:'Google Sheets', data:'messy', why:'Practise spotting problems before fixing anything.',
 tasks:['Load Messy customers into a new sheet (keep this tab as <b>raw</b>; duplicate it as <b>clean</b>).','Count rows and distinct customer_ids (=COUNTUNIQUE in Sheets).','Count blanks in every column (COUNTBLANK).','Find the min and max age.','List distinct cities with =UNIQUE(C2:C16). How many variants do you see?','Write a numbered issues list.'],
 sol:`<p>15 rows but <b>13 distinct IDs</b> (C03 and C11 are duplicated). Blanks: age 1 (C02), signup_date 1 (C10), email 1 (C06). Age min <b>−3</b>, max <b>212</b>. City variants include bengaluru/Bangalore, Kolkata␣/Calcutta, delhi/Delhi, Mumbai␣. Other issues: name casing and spacing, 5 different date formats, an invalid email (kabir@example).</p>`},
{t:'Duplicates and names', time:'35 min', tool:'Google Sheets', data:'messy',
 tasks:['In your clean tab, flag duplicates with =COUNTIF($A$2:A2,A2)>1 then remove them. How many rows remain?','Clean names with PROPER(TRIM()). Check “Nikhil  Joshi” (double space).','Record both steps in a cleaning log tab.'],
 sol:`<p>Remove 2 duplicates → <b>13 rows</b>. <code>=PROPER(TRIM(B2))</code> fixes “ aarav sharma”, “KABIR KHAN”, “vikram singh” and the double space in “Nikhil  Joshi”, because TRIM also collapses internal double spaces. Log: “Removed 2 exact duplicate rows (C03, C11)”; “Standardised name case and spacing (5 rows changed)”.</p>`},
{t:'Standardise cities', time:'35 min', tool:'Google Sheets', data:'messy',
 tasks:['Create a mapping tab with two columns: raw_value, clean_value (e.g. Bangalore → Bengaluru, Calcutta → Kolkata).','In the clean tab, first TRIM and PROPER the city, then use XLOOKUP into the mapping (keep the value if not found).','How many distinct cities are there after cleaning?'],
 hint:'=XLOOKUP(PROPER(TRIM(C2)), map!A:A, map!B:B, PROPER(TRIM(C2)))',
 sol:`<p>After trimming, proper-casing and mapping (Bangalore → Bengaluru, Calcutta → Kolkata): <b>9 cities</b>: Delhi, Bengaluru, Kolkata, Mumbai, Chennai, Hyderabad, Pune, Jaipur, Lucknow.</p>`},
{t:'Convert dates to ISO', time:'40 min', tool:'Google Sheets', data:'messy',
 tasks:['List each distinct signup_date format you see.','Convert every date to YYYY-MM-DD. Note which ones are ambiguous.','What will you do with the blank date for C10?','Add a log entry for each decision.'],
 sol:`<p>Formats: YYYY-MM-DD, DD/MM/YYYY (14/03/2023), “Apr 9 2023”, YYYY/MM/DD, and DD-MM-YYYY or MM-DD-YYYY (01-11-2023). Results: 14/03/2023 → <b>2023-03-14</b> (day-first: there’s no month 14), Apr 9 2023 → <b>2023-04-09</b>, 2023/06/30 → <b>2023-06-30</b>. 01-11-2023 is ambiguous: if the source is day-first like the other slash date, it’s <b>2023-11-01</b>, so flag it and confirm with the data owner. C10’s blank stays blank with a flag; don’t invent a date.</p>`},
{t:'Fix invalid and missing values', time:'45 min', tool:'Google Sheets', data:'messy',
 tasks:['Add a rule: valid age is 18–100. Which values fail?','Replace invalid ages with blanks and add an <b>age_flag</b> column (invalid / missing / ok).','Calculate the median of the valid ages and fill the blanks with it. Keep the flag.','Find invalid emails (no “@” or no “.” after the @).','Bonus: repeat the whole cleaning in pandas or SQL after Module 6.'],
 hint:'Valid emails: =AND(ISNUMBER(SEARCH("@",F2)), ISNUMBER(SEARCH(".",F2,SEARCH("@",F2))))',
 sol:`<p>Invalid ages: <b>−3 (C05)</b> and <b>212 (C08)</b>; missing: C02. Valid ages after removing duplicates: 27, 28, 29, 31, 33, 35, 38, 41, 45, 52 → median = <b>34</b>. Fill C02, C05 and C08 with 34 and flag them. Invalid email: <b>kabir@example</b> (no domain ending); missing email: C06.</p>`}
],
project:{title:'Clean and document a real messy dataset', time:'5–6 hours', level:'Beginner → Intermediate',
 brief:'Take a genuinely messy public dataset, clean it end to end, and publish the before/after with a clear cleaning log. Hiring managers love seeing this.',
 data:['Kaggle: search “data cleaning practice”, “dirty dataset” or “messy HR data”','Or India’s open data portal data.gov.in: many real files need cleaning','Warm-up: our Messy customers dataset'],
 deliver:['Raw file + cleaned file','A cleaning log (issue, action, rows affected)','A short README: what you found, what you fixed, what you couldn’t fix'],
 steps:['Profile: rows, columns, blanks, duplicates, min/max, distinct categories.','Write an issues list before fixing anything.','Clean step by step in Sheets, SQL or Python, never by hand-editing.','Validate: row counts, unique keys, ranges, spot checks.','Document every step in the log.','Publish raw, clean, log and README on GitHub.'],
 stretch:'Do the cleaning in Python (Module 6) so the whole pipeline re-runs with one click.'},
res:[
 {n:'Kaggle Learn: Data Cleaning',u:'https://www.kaggle.com/learn/data-cleaning',d:'Free hands-on course: missing values, scaling, dates, encodings, inconsistent data.',cert:'Free certificate'},
 {n:'Microsoft Learn: Get data with Power BI (Power Query)',u:'https://learn.microsoft.com/power-bi/learning-catalog/learning-catalog-data-analyst',d:'Free path on profiling, cleaning and loading data with Power Query.',cert:'Free training'},
 {n:'OpenRefine',u:'https://openrefine.org',d:'Free, open-source desktop tool built for cleaning messy data.',cert:'Free tool'},
 {n:'data.gov.in',u:'https://data.gov.in',d:'India’s Open Government Data platform: real files to practise cleaning on.',cert:'Free data'}],
quiz:[
 {q:'What should you do before cleaning a new dataset?',o:['Delete rows with blanks','Profile it and keep an untouched raw copy','Build a dashboard','Convert everything to text'],a:1,why:'Profiling shows what needs fixing; the raw copy lets you undo mistakes.'},
 {q:'A skewed income column has 3% missing values. A sensible approach is…',o:['Fill with the maximum','Fill with the median and add a flag column','Fill with 0','Delete the column'],a:1,why:'The median resists skew, and the flag keeps the analysis transparent.'},
 {q:'GROUP BY city returns “Mumbai” and “Mumbai ” as separate rows. Why?',o:['A bug in SQL','A trailing space makes them different text values','Too many rows','The column is numeric'],a:1,why:'Invisible spaces create different values. TRIM fixes it.'},
 {q:'An order of ₹1,65,000 sits among orders around ₹2,000. What should you do first?',o:['Delete it, since it’s an outlier','Investigate whether it’s a real order or an error','Replace it with the mean','Ignore it silently'],a:1,why:'Outliers can be real and important. Check before removing anything.'},
 {q:'Monthly sales arrive with one column per month. To analyse trends you should…',o:['Unpivot (melt) it into long format','Delete the extra columns','Merge the cells','Sort by region'],a:0,why:'Long/tidy format (one row per region-month) suits filtering, pivoting and charts.'}]
});
