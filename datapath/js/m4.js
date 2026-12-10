/* Module 4 — SQL for Data Analysis */
const _O = {id:'o',name:'orders',cols:['id','customer','region','amount'],cw:'40px 1fr 1fr 74px',rows:[[1,'Asha','North',120],[2,'Ben','South',80],[3,'Chen','North',200],[4,'Dana','East',60],[5,'Eli','South',150],[6,'Fatima','North',90],[7,'Gita','East',175],[8,'Hugo','South',40]]};
const _O2 = (extra)=>Object.assign({},_O,extra||{});
MOD({id:4, short:'SQL', title:'SQL for Data Analysis', weeks:'2 weeks',
tag:'Query databases: filter, sort, group, join, CASE, subqueries, CTEs and window functions.',
intro:'SQL is the most requested skill in data-analyst job ads. It’s how you ask a database questions. Each animation runs a query on a small table so you can see exactly what every clause does. Then you practise on real data in your browser for free.',
outcomes:['Explain tables, primary keys and foreign keys','Select, filter, sort and limit rows','Summarise with COUNT, SUM, AVG and GROUP BY, and filter groups with HAVING','Combine tables with INNER and LEFT JOIN','Label rows with CASE WHEN and handle NULLs, text and dates','Write subqueries, CTEs and window functions (ROW_NUMBER, RANK, running totals)'],
lab:demoSQL, labTitle:'Watch a query run',
topics:[
{t:'Databases, tables and keys', at:'How tables connect',
 plain:'A relational database stores data in several tables that are linked by key columns, so each fact is stored only once.',
 anim:{type:'flow',h:54,nodes:[
  {id:'c',t:'customers',s:'customer_id 🔑 · name · city',x:18,y:26,w:30,k:'db'},{id:'o',t:'orders',s:'order_id 🔑 · customer_id · date',x:52,y:74,w:32,k:'db'},{id:'p',t:'products',s:'product_id 🔑 · name · price',x:86,y:26,w:28,k:'db'}],
  links:[['c','o','1 → many'],['p','o','1 → many']],
  steps:[
   {say:'A small shop database has three tables: customers, orders and products. Each is about one kind of thing.'},
   {on:['c'],say:'Each table has a <b>primary key</b> (🔑): a column whose value is unique for every row, like <code>customer_id</code>.'},
   {on:['o'],link:[['c','o']],say:'<code>orders.customer_id</code> is a <b>foreign key</b>: it points to a customer’s primary key. One customer can have <b>many</b> orders: a one-to-many relationship.'},
   {on:['o','p'],link:[['p','o']],say:'Orders also point to products. Instead of copying a product’s name and price into every order, we store a reference.'},
   {done:['c','o','p'],link:[['c','o'],['p','o']],say:'This is called <b>normalisation</b>: store each fact once, link with keys. When a customer changes city, you update one row, not hundreds. SQL JOINs reconnect the tables when you query.'}]},
 theory:`<h4>Vocabulary</h4><ul><li><b>Database</b>: a collection of related tables. <b>Schema</b>: the design (tables, columns, types, keys).</li><li><b>Primary key (PK)</b>: uniquely identifies each row, never NULL.</li><li><b>Foreign key (FK)</b>: a column that refers to another table’s PK.</li><li><b>Relationships</b>: one-to-one, one-to-many (most common), many-to-many (needs a linking table).</li></ul>
<h4>Common data types</h4><table class="tbl-simple"><tr><td>INTEGER / BIGINT</td><td>Whole numbers</td></tr><tr><td>DECIMAL / NUMERIC / REAL</td><td>Numbers with decimals (DECIMAL for money)</td></tr><tr><td>VARCHAR / TEXT</td><td>Text</td></tr><tr><td>DATE / TIMESTAMP</td><td>Dates and date-times</td></tr><tr><td>BOOLEAN</td><td>True/false</td></tr></table>
<h4>SQL dialects</h4><p>MySQL, PostgreSQL, SQL Server, SQLite, BigQuery and Snowflake all speak SQL with small differences (mainly in date and text functions). Learn one well, and the rest take a day. This course uses SQLite in the browser: free, nothing to install.</p>`,
 remember:['Primary key = unique row ID.','Foreign key = pointer to another table’s primary key.','Normalised = each fact stored once, linked by keys.']},

{t:'SELECT and FROM', at:'Choosing columns',
 plain:'SELECT says which columns you want; FROM says which table they come from. That’s the smallest possible query.',
 anim:{type:'grid',code:'sql',out:true,tables:[_O2()],
  steps:[
   {say:'Our <code>orders</code> table has 8 rows. Let’s ask it for data.'},
   {code:'SELECT *\nFROM orders;',hl:['o..0','o..1','o..2','o..3'],out:{cols:['id','customer','region','amount'],rows:_O.rows.slice(0,3),note:'…8 rows'},say:'<code>SELECT *</code> means “all columns”. Handy for a first look, but in real work list only the columns you need: it’s faster and clearer.'},
   {code:'SELECT customer, amount\nFROM orders;',dim:['o..0','o..2'],out:{cols:['customer','amount'],rows:_O.rows.slice(0,4).map(r=>[r[1],r[3]]),note:'…8 rows'},say:'List columns separated by commas. Only <code>customer</code> and <code>amount</code> come back.'},
   {code:'SELECT customer,\n       amount * 1.18 AS amount_with_gst\nFROM orders;',hl:['o..3'],out:{cols:['customer','amount_with_gst'],rows:[['Asha',141.6],['Ben',94.4],['Chen',236],['Dana',70.8]],note:'…8 rows'},say:'You can calculate new columns. <code>AS</code> gives them a name (an <b>alias</b>). Here: amount plus 18% GST.'},
   {code:'SELECT DISTINCT region\nFROM orders;',hl:['o..2'],out:{cols:['region'],rows:[['North'],['South'],['East']],note:'3 rows'},say:'<code>DISTINCT</code> removes duplicate rows, giving you the unique regions. Great for exploring what values a column holds.'},
   {code:'SELECT COUNT(*) AS total_orders\nFROM orders;',out:{cols:['total_orders'],rows:[[8]]},say:'And <code>COUNT(*)</code> counts rows. Your first aggregate function, more on these soon. End statements with <code>;</code> and write keywords in CAPITALS for readability.'}]},
 theory:`<pre class="code"><span class="kw">SELECT</span> column1, column2 <span class="kw">AS</span> nice_name
<span class="kw">FROM</span> table_name;</pre>
<ul><li>SQL keywords aren’t case-sensitive, but CAPITALS for keywords is the common style.</li><li>Text values go in single quotes: <code>'South'</code>.</li><li>Comments: <code>-- like this</code>.</li><li>Arithmetic works in SELECT: <code>units * unit_price AS revenue</code>.</li></ul>
<h4>Practise now, free</h4><p>Go to <a href="#/data">Practice datasets</a> → Sales orders → <b>Copy as SQL</b>. Open <a href="https://sqliteonline.com" target="_blank" rel="noopener">sqliteonline.com</a>, paste, press Run: the <code>sales</code> table now exists. Then run <code>SELECT * FROM sales LIMIT 5;</code></p>`,
 remember:['SELECT columns FROM table;','AS renames; DISTINCT de-duplicates.','Avoid SELECT * in final queries.']},

{t:'WHERE: filtering rows', at:'Comparison, AND/OR, IN, BETWEEN, LIKE',
 plain:'WHERE keeps only the rows that meet a condition, like a filter in a spreadsheet.',
 anim:{type:'grid',code:'sql',out:true,tables:[_O2()],
  steps:[
   {say:'The database checks the WHERE condition for every row, one by one.'},
   {code:'SELECT * FROM orders\nWHERE amount > 100;',scan:['o.0.3','o.1.3','o.2.3','o.3.3','o.4.3','o.5.3','o.6.3','o.7.3'],hit:['o.0','o.2','o.4','o.6'],dim:['o.1','o.3','o.5','o.7'],out:{cols:['id','customer','amount'],rows:[[1,'Asha',120],[3,'Chen',200],[5,'Eli',150],[7,'Gita',175]],note:'4 rows'},say:'<code>amount > 100</code> is tested on each row. True → kept (teal); false → dropped (faded).'},
   {code:"SELECT * FROM orders\nWHERE region = 'South' AND amount >= 80;",hit:['o.1','o.4'],dim:['o.0','o.2','o.3','o.5','o.6','o.7'],out:{cols:['id','customer','amount'],rows:[[2,'Ben',80],[5,'Eli',150]],note:'2 rows'},say:'<code>AND</code>: both conditions must be true. South <i>and</i> at least 80, so Hugo (40) is out.'},
   {code:"SELECT * FROM orders\nWHERE region IN ('North', 'East');",hit:['o.0','o.2','o.3','o.5','o.6'],dim:['o.1','o.4','o.7'],out:{cols:['customer','region'],rows:[['Asha','North'],['Chen','North'],['Dana','East'],['Fatima','North'],['Gita','East']],note:'5 rows'},say:'<code>IN (…)</code> is a neat shortcut for several ORs: region is North <i>or</i> East.'},
   {code:'SELECT * FROM orders\nWHERE amount BETWEEN 60 AND 120;',hit:['o.0','o.1','o.3','o.5'],dim:['o.2','o.4','o.6','o.7'],out:{cols:['customer','amount'],rows:[['Asha',120],['Ben',80],['Dana',60],['Fatima',90]],note:'4 rows'},say:'<code>BETWEEN</code> includes both ends: 60 ≤ amount ≤ 120.'},
   {code:"SELECT * FROM orders\nWHERE customer LIKE '%a';",hit:['o.0','o.5','o.6'],dim:['o.1','o.2','o.3','o.4','o.7'],out:{cols:['customer'],rows:[['Asha'],['Fatima'],['Gita']],note:'3 rows'},say:'<code>LIKE</code> matches patterns: <code>%</code> = any characters, <code>_</code> = exactly one. <code>%a</code> = ends with “a”.'}]},
 theory:`<table class="tbl-simple"><tr><th>Operator</th><th>Example</th></tr><tr><td>= , <> (or !=)</td><td>region = 'South' · region <> 'South'</td></tr><tr><td>> , < , >= , <=</td><td>amount >= 100</td></tr><tr><td>AND / OR / NOT</td><td>a > 1 AND (b = 2 OR c = 3)</td></tr><tr><td>IN</td><td>product IN ('Laptop','Phone')</td></tr><tr><td>BETWEEN</td><td>order_date BETWEEN '2024-03-01' AND '2024-03-31'</td></tr><tr><td>LIKE</td><td>name LIKE 'A%' (starts with A)</td></tr><tr><td>IS NULL / IS NOT NULL</td><td>coupon IS NULL</td></tr></table>
<h4>Watch the brackets</h4><p><code>WHERE region = 'South' OR region = 'West' AND amount > 100</code> means South (any amount) OR (West and > 100), because AND binds tighter. Use brackets to say what you mean.</p>`,
 remember:['WHERE filters rows before anything else is calculated.','IN = many ORs; BETWEEN includes both ends.','Use brackets when mixing AND and OR.']},

{t:'ORDER BY and LIMIT', at:'Sorting and top-N',
 plain:'ORDER BY sorts the result; LIMIT keeps only the first few rows. Together they answer “top 3”-style questions.',
 anim:{type:'grid',code:'sql',out:true,tables:[_O2()],
  steps:[
   {say:'Which are our three biggest orders?'},
   {code:'SELECT customer, amount\nFROM orders\nORDER BY amount DESC;',order:{o:[2,6,4,0,5,1,3,7]},hl:['o..3'],say:'<code>ORDER BY amount DESC</code> sorts from largest to smallest. <code>ASC</code> (the default) is smallest first.'},
   {code:'SELECT customer, amount\nFROM orders\nORDER BY amount DESC\nLIMIT 3;',keep:true,hit:['o.2','o.6','o.4'],dim:['o.0','o.5','o.1','o.3','o.7'],out:{cols:['customer','amount'],rows:[['Chen',200],['Gita',175],['Eli',150]],note:'3 rows'},say:'<code>LIMIT 3</code> keeps the first three rows <i>after</i> sorting: the top 3. (SQL Server writes <code>SELECT TOP 3</code> instead.)'},
   {code:'SELECT region, customer, amount\nFROM orders\nORDER BY region, amount DESC;',order:{o:[6,3,2,0,5,4,1,7]},hl:['o..2'],out:null,say:'Sort by several columns: first by region (A→Z), then within each region by amount (high→low).'},
   {hl:['o..2','o..3'],say:'Without ORDER BY, the database may return rows in <b>any order</b>, which can even change between runs. Always sort when order matters.'}]},
 theory:`<pre class="code"><span class="kw">SELECT</span> product, revenue
<span class="kw">FROM</span> sales
<span class="kw">ORDER BY</span> revenue <span class="kw">DESC</span>
<span class="kw">LIMIT</span> <span class="num">5</span>;  <span class="cm">-- top 5</span></pre>
<ul><li>You can sort by an alias or a calculation: <code>ORDER BY units * unit_price DESC</code>.</li><li>Ties: if two orders have the same amount, LIMIT may cut one arbitrarily. Add a tiebreaker such as <code>ORDER BY amount DESC, id</code>.</li><li><code>LIMIT 5 OFFSET 5</code> gives rows 6–10 (paging).</li></ul>`,
 remember:['DESC = high→low; ASC = low→high (default).','ORDER BY + LIMIT = top-N.','No ORDER BY = no guaranteed order.']},

{t:'Aggregates and GROUP BY', at:'One row per group',
 plain:'Aggregate functions (COUNT, SUM, AVG, MIN, MAX) squash many rows into one number. GROUP BY does that separately for each group.',
 anim:{type:'grid',code:'sql',out:true,tables:[_O2()],
  steps:[
   {say:'“What are total sales per region?” is probably the most common question in analytics.'},
   {code:'SELECT SUM(amount) AS total\nFROM orders;',hl:['o..3'],out:{cols:['total'],rows:[[915]]},say:'Without GROUP BY, an aggregate squashes the <i>whole</i> table into one row: total = 915.'},
   {code:'SELECT region, SUM(amount) AS total\nFROM orders\nGROUP BY region;',hl:['o.0','o.2','o.5'],hit:['o.1','o.4','o.7'],say:'<code>GROUP BY region</code> first sorts rows into buckets, one per region (North in purple, South in teal, East plain)…'},
   {keep:true,order:{o:[0,2,5,1,4,7,3,6]},say:'…think of it as gathering each region’s rows together…'},
   {keep:true,out:{cols:['region','total'],rows:[['North',410],['South',270],['East',235]],note:'3 rows: one per group'},say:'…then the aggregate runs inside each bucket: North = 120 + 200 + 90 = <b>410</b>. Eight rows become three.'},
   {code:'SELECT region,\n       COUNT(*)    AS orders,\n       SUM(amount) AS total,\n       AVG(amount) AS avg_order\nFROM orders\nGROUP BY region\nORDER BY total DESC;',out:{cols:['region','orders','total','avg_order'],rows:[['North',3,410,136.7],['South',3,270,90],['East',2,235,117.5]]},say:'Use several aggregates at once. Rule: every column in SELECT must either be in GROUP BY or inside an aggregate.'}]},
 theory:`<table class="tbl-simple"><tr><td>COUNT(*)</td><td>Number of rows</td></tr><tr><td>COUNT(col)</td><td>Number of non-NULL values</td></tr><tr><td>COUNT(DISTINCT col)</td><td>Number of unique values</td></tr><tr><td>SUM / AVG</td><td>Total / mean (NULLs ignored)</td></tr><tr><td>MIN / MAX</td><td>Smallest / largest (works on dates and text too)</td></tr></table>
<h4>Group by several columns</h4><pre class="code"><span class="kw">SELECT</span> region, channel, <span class="kw">SUM</span>(units * unit_price) <span class="kw">AS</span> revenue
<span class="kw">FROM</span> sales
<span class="kw">GROUP BY</span> region, channel;</pre><p>One row per unique combination of region and channel, just like a pivot table with two row fields.</p>`,
 remember:['Aggregates turn many rows into one.','GROUP BY = one result row per group.','Non-aggregated SELECT columns must be in GROUP BY.']},

{t:'HAVING: filtering groups', at:'WHERE vs HAVING',
 plain:'WHERE filters rows before grouping. HAVING filters the groups after the aggregates are calculated.',
 anim:{type:'grid',code:'sql',out:true,tables:[_O2()],
  steps:[
   {say:'Question: which regions have total sales above 250?'},
   {code:'SELECT region, SUM(amount) AS total\nFROM orders\nGROUP BY region;',out:{cols:['region','total'],rows:[['North',410],['South',270],['East',235]]},say:'First, the totals per region.'},
   {code:'SELECT region, SUM(amount) AS total\nFROM orders\nWHERE SUM(amount) > 250   -- ❌ error\nGROUP BY region;',bad:['o..3'],out:'Error: misuse of aggregate function SUM()',say:'You can’t use WHERE here: WHERE runs <i>before</i> grouping, when the totals don’t exist yet.'},
   {code:'SELECT region, SUM(amount) AS total\nFROM orders\nGROUP BY region\nHAVING SUM(amount) > 250;',out:{cols:['region','total'],rows:[['North',410],['South',270]],note:'East (235) removed'},say:'<code>HAVING</code> runs <i>after</i> grouping, so it can test the totals. East is removed.'},
   {code:"SELECT region, SUM(amount) AS total\nFROM orders\nWHERE customer <> 'Chen'\nGROUP BY region\nHAVING SUM(amount) > 250;",dim:['o.2'],out:{cols:['region','total'],rows:[['South',270]],note:'North drops to 210'},say:'Both together: WHERE removes Chen’s row <i>first</i>, so North falls to 210 and then fails the HAVING test.'},
   {say:'The order SQL actually runs: <b>FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT</b>. Learn it and half of SQL’s errors make sense.'}]},
 theory:`<table class="tbl-simple"><tr><th></th><th>WHERE</th><th>HAVING</th></tr><tr><td>Filters</td><td>Rows</td><td>Groups</td></tr><tr><td>Runs</td><td>Before GROUP BY</td><td>After GROUP BY</td></tr><tr><td>Can use aggregates?</td><td>No</td><td>Yes</td></tr></table>
<h4>Logical order of a query</h4><ol><li>FROM / JOIN: get the tables</li><li>WHERE: filter rows</li><li>GROUP BY: make groups</li><li>HAVING: filter groups</li><li>SELECT: calculate the output columns</li><li>ORDER BY: sort</li><li>LIMIT: cut</li></ol>`,
 remember:['WHERE = rows (before grouping).','HAVING = groups (after grouping).','FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.']},

{t:'JOINs: combining tables', at:'INNER JOIN and LEFT JOIN',
 plain:'A JOIN puts columns from two tables side by side, matching rows on a key, just like XLOOKUP but for whole tables.',
 anim:{type:'grid',code:'sql',out:true,tables:[{id:'c',name:'customers',cols:['id','name','city'],cw:'40px 1fr 1fr',rows:[[1,'Asha','Delhi'],[2,'Ben','Chennai'],[3,'Chen','Patna'],[4,'Dana','Pune']]},{id:'r',name:'orders',cols:['order_id','cust_id','amount'],rows:[[101,1,120],[102,3,200],[103,1,90],[104,5,60]]}],
  steps:[
   {say:'Customers in one table, orders in another. <code>orders.cust_id</code> refers to <code>customers.id</code>.'},
   {code:'SELECT c.name, o.order_id, o.amount\nFROM customers AS c\nINNER JOIN orders AS o\n  ON o.cust_id = c.id;',hl:['c..0','r..1'],say:'<code>ON o.cust_id = c.id</code> is the matching rule. <code>c</code> and <code>o</code> are short table aliases.'},
   {hit:['c.0','r.0','r.2'],say:'Asha (id 1) matches orders 101 and 103, so she’ll appear twice.'},
   {keep:true,hit:['c.2','r.1'],bad:['r.3'],dim:['c.1','c.3'],out:{cols:['name','order_id','amount'],rows:[['Asha',101,120],['Asha',103,90],['Chen',102,200]],note:'INNER JOIN: only matches (3 rows)'},say:'<b>INNER JOIN</b> keeps only rows that match in both tables. Ben and Dana (no orders) disappear, and so does order 104 (customer 5 doesn’t exist).'},
   {code:'SELECT c.name, o.order_id, o.amount\nFROM customers AS c\nLEFT JOIN orders AS o\n  ON o.cust_id = c.id;',hit:['c.0','c.1','c.2','c.3'],out:{cols:['name','order_id','amount'],rows:[['Asha',101,120],['Asha',103,90],['Ben',null,null],['Chen',102,200],['Dana',null,null]],note:'LEFT JOIN: every customer (5 rows)'},say:'<b>LEFT JOIN</b> keeps <i>every</i> row from the left table. Customers without orders get <b>NULL</b> in the order columns.'},
   {code:'SELECT c.name\nFROM customers AS c\nLEFT JOIN orders AS o ON o.cust_id = c.id\nWHERE o.order_id IS NULL;',hit:['c.1','c.3'],out:{cols:['name'],rows:[['Ben'],['Dana']],note:'customers who never ordered'},say:'A classic trick: LEFT JOIN then keep rows where the right side IS NULL, giving you “customers who never ordered”. Perfect for re-engagement campaigns.'}]},
 theory:`<table class="tbl-simple"><tr><th>JOIN</th><th>Keeps</th></tr><tr><td>INNER JOIN</td><td>Only rows with a match in both tables</td></tr><tr><td>LEFT JOIN</td><td>All rows from the left table + matches (NULL where none)</td></tr><tr><td>RIGHT JOIN</td><td>All rows from the right table (rarely used; swap the tables and use LEFT)</td></tr><tr><td>FULL OUTER JOIN</td><td>All rows from both tables</td></tr><tr><td>CROSS JOIN</td><td>Every combination (use carefully!)</td></tr></table>
<h4>JOIN pitfalls</h4><ul><li><b>Row explosion</b>: joining one-to-many multiplies rows. Asha appears twice, so a SUM of customer columns would double-count.</li><li>Always check row counts before and after a join.</li><li>Join on keys with matching types and clean values (no stray spaces).</li><li>Filtering the right table in WHERE turns a LEFT JOIN into an INNER JOIN. Put that condition in the ON clause instead.</li></ul>`,
 remember:['INNER = matches only; LEFT = all of the left table.','LEFT JOIN … WHERE right.id IS NULL = “has none”.','Check row counts after every join.']},

{t:'CASE WHEN: if-then logic', at:'Creating categories in SQL',
 plain:'CASE WHEN is SQL’s IF: it checks conditions in order and returns a value for the first one that’s true.',
 anim:{type:'grid',code:'sql',out:true,tables:[_O2()],
  steps:[
   {say:'Marketing wants each order labelled High, Medium or Low value.'},
   {code:"SELECT customer, amount,\n  CASE\n    WHEN amount >= 150 THEN 'High'\n    WHEN amount >= 80  THEN 'Medium'\n    ELSE 'Low'\n  END AS tier\nFROM orders;",hl:['o..3'],say:'CASE checks each WHEN in order and stops at the first true one. ELSE catches everything else. END closes it, then AS names the column.'},
   {hit:['o.2','o.4','o.6'],say:'≥ 150 → <b>High</b>: Chen 200, Eli 150, Gita 175.'},
   {keep:true,hl:['o.0','o.1','o.5'],say:'≥ 80 (but not ≥ 150) → <b>Medium</b>: Asha 120, Ben 80, Fatima 90.'},
   {keep:true,bad:['o.3','o.7'],out:{cols:['customer','amount','tier'],rows:[['Asha',120,'Medium'],['Ben',80,'Medium'],['Chen',200,'High'],['Dana',60,'Low'],['Eli',150,'High']],note:'…8 rows'},say:'Everything else → <b>Low</b>: Dana 60, Hugo 40.'},
   {code:"SELECT\n  CASE WHEN amount >= 150 THEN 'High'\n       WHEN amount >= 80 THEN 'Medium'\n       ELSE 'Low' END AS tier,\n  COUNT(*) AS orders\nFROM orders\nGROUP BY tier;",out:{cols:['tier','orders'],rows:[['High',3],['Medium',3],['Low',2]]},say:'Combine CASE with GROUP BY to count each category. (Some databases need you to repeat the CASE in GROUP BY instead of the alias.)'}]},
 theory:`<pre class="code"><span class="kw">CASE</span>
  <span class="kw">WHEN</span> condition1 <span class="kw">THEN</span> result1
  <span class="kw">WHEN</span> condition2 <span class="kw">THEN</span> result2
  <span class="kw">ELSE</span> fallback
<span class="kw">END</span></pre>
<h4>Conditional aggregation (very useful!)</h4><pre class="code"><span class="kw">SELECT</span> region,
  <span class="kw">SUM</span>(<span class="kw">CASE WHEN</span> channel = <span class="str">'Online'</span> <span class="kw">THEN</span> units * unit_price <span class="kw">ELSE</span> <span class="num">0</span> <span class="kw">END</span>) <span class="kw">AS</span> online_rev,
  <span class="kw">SUM</span>(<span class="kw">CASE WHEN</span> channel = <span class="str">'Store'</span>  <span class="kw">THEN</span> units * unit_price <span class="kw">ELSE</span> <span class="num">0</span> <span class="kw">END</span>) <span class="kw">AS</span> store_rev
<span class="kw">FROM</span> sales <span class="kw">GROUP BY</span> region;</pre><p>This builds a pivot table (one column per channel) in pure SQL.</p>`,
 remember:['CASE WHEN … THEN … ELSE … END.','First true condition wins: strictest first.','SUM(CASE WHEN …) builds pivot-style columns.']},

{t:'Subqueries and CTEs', at:'Queries inside queries',
 plain:'A subquery is a query inside another query. A CTE (WITH …) gives that inner query a name so complex logic reads like steps.',
 anim:{type:'grid',code:'sql',out:true,tables:[_O2()],
  steps:[
   {say:'Question: which orders are bigger than the average order?'},
   {code:'SELECT AVG(amount) FROM orders;',hl:['o..3'],out:'114.375',say:'Step 1, on its own: the average is 114.375.'},
   {code:'SELECT customer, amount\nFROM orders\nWHERE amount > (SELECT AVG(amount) FROM orders);',hit:['o.0','o.2','o.4','o.6'],dim:['o.1','o.3','o.5','o.7'],out:{cols:['customer','amount'],rows:[['Asha',120],['Chen',200],['Eli',150],['Gita',175]]},say:'Put that query in brackets inside WHERE: a <b>subquery</b>. The inner query runs first and its result (114.375) is plugged in.'},
   {code:'WITH region_totals AS (\n  SELECT region, SUM(amount) AS total\n  FROM orders\n  GROUP BY region\n)\nSELECT region, total\nFROM region_totals\nWHERE total > 300;',out:{cols:['region','total'],rows:[['North',410]]},say:'A <b>CTE</b> (Common Table Expression) starts with <code>WITH name AS (…)</code>. Then you query it like a normal table. Same power, much easier to read.'},
   {code:'WITH region_totals AS (\n  SELECT region, SUM(amount) AS total\n  FROM orders GROUP BY region\n)\nSELECT region, total,\n       ROUND(100.0 * total / (SELECT SUM(total) FROM region_totals), 1) AS pct\nFROM region_totals;',out:{cols:['region','total','pct'],rows:[['North',410,44.8],['South',270,29.5],['East',235,25.7]]},say:'CTEs and subqueries combine: each region’s share of the grand total. Note <code>100.0</code>: using a decimal avoids integer division in some databases.'}]},
 theory:`<h4>Where subqueries can go</h4><ul><li>In <b>WHERE</b>: <code>WHERE amount > (SELECT AVG(amount) FROM orders)</code></li><li>With <b>IN</b>: <code>WHERE customer_id IN (SELECT customer_id FROM vip_list)</code></li><li>In <b>FROM</b>, as a temporary table: <code>FROM (SELECT …) AS t</code></li></ul>
<h4>Why analysts love CTEs</h4><ul><li>Break a hard question into named steps</li><li>Easy to test each step on its own</li><li>Chain several: <code>WITH a AS (…), b AS (SELECT … FROM a) SELECT … FROM b</code></li></ul>`,
 remember:['Subquery = query in brackets; it runs first.','CTE = WITH name AS (…): named, readable steps.','Build complex queries one CTE at a time.']},

{t:'Window functions', at:'Ranking and running totals',
 plain:'Window functions calculate across related rows without collapsing them, so you can rank orders within each region or keep a running total next to every row.',
 anim:{type:'grid',code:'sql',tables:[{id:'o',name:'orders',min:470,cols:['id','customer','region','amount','rank_in_region','running_total'],cw:'36px 1fr 0.9fr 70px 1fr 1fr',rows:[[1,'Asha','North',120,'',''],[2,'Ben','South',80,'',''],[3,'Chen','North',200,'',''],[4,'Dana','East',60,'',''],[5,'Eli','South',150,'',''],[6,'Fatima','North',90,'',''],[7,'Gita','East',175,'',''],[8,'Hugo','South',40,'','']]}],
  steps:[
   {say:'GROUP BY collapses rows. Window functions <b>keep every row</b> and add a calculated column next to it.'},
   {code:'ROW_NUMBER() OVER (\n  PARTITION BY region\n  ORDER BY amount DESC\n) AS rank_in_region',order:{o:[6,3,2,0,5,4,1,7]},hl:['o.6','o.3'],hit:['o.4','o.1','o.7'],say:'<code>PARTITION BY region</code> splits rows into windows (like groups, but rows aren’t squashed). <code>ORDER BY amount DESC</code> sorts inside each window.'},
   {keep:true,set:{'o.6.4':'1','o.3.4':'2','o.2.4':'1','o.0.4':'2','o.5.4':'3','o.4.4':'1','o.1.4':'2','o.7.4':'3'},say:'<code>ROW_NUMBER()</code> numbers the rows 1, 2, 3… inside each window, restarting for every region.'},
   {hit:['o.6','o.2','o.4'],say:'To get the <b>top order in each region</b>, wrap this in a CTE and keep <code>WHERE rank_in_region = 1</code>: Gita, Chen and Eli.'},
   {code:'SUM(amount) OVER (ORDER BY id) AS running_total',order:{o:[0,1,2,3,4,5,6,7]},set:{'o.0.5':'120','o.1.5':'200','o.2.5':'400','o.3.5':'460','o.4.5':'610','o.5.5':'700','o.6.5':'875','o.7.5':'915'},hl:['o..5'],say:'An aggregate with <code>OVER (ORDER BY …)</code> becomes a <b>running total</b>: each row adds its amount to everything before it.'},
   {code:'RANK()  DENSE_RANK()  LAG(amount)  LEAD(amount)\nAVG(amount) OVER (PARTITION BY region)',say:'Other favourites: <b>RANK</b> (ties share a rank and leave gaps), <b>DENSE_RANK</b> (no gaps), <b>LAG/LEAD</b> (previous/next row, great for month-over-month change).'}]},
 theory:`<pre class="code">function() <span class="kw">OVER</span> (
  <span class="kw">PARTITION BY</span> group_column   <span class="cm">-- optional: restart per group</span>
  <span class="kw">ORDER BY</span> sort_column        <span class="cm">-- optional: order inside the window</span>
)</pre>
<table class="tbl-simple"><tr><td>ROW_NUMBER()</td><td>1, 2, 3… (no ties)</td></tr><tr><td>RANK()</td><td>1, 2, 2, 4 (gaps after ties)</td></tr><tr><td>DENSE_RANK()</td><td>1, 2, 2, 3 (no gaps)</td></tr><tr><td>SUM() OVER (ORDER BY …)</td><td>Running total</td></tr><tr><td>AVG() OVER (PARTITION BY …)</td><td>Group average next to every row</td></tr><tr><td>LAG(col) / LEAD(col)</td><td>Value from previous / next row</td></tr></table>
<p>Window functions are a favourite interview topic: “top N per group” and “month-over-month growth” come up constantly.</p>`,
 remember:['Window functions keep all rows.','PARTITION BY = restart per group.','Top-N per group = ROW_NUMBER in a CTE + WHERE rn <= N.']},

{t:'Dates, text and NULLs', at:'Everyday functions and missing values',
 plain:'Real queries constantly reshape dates (by month), tidy text, and deal with NULL: the database’s word for “missing”.',
 anim:{type:'grid',code:'sql',out:true,tables:[{id:'o',name:'orders',cols:['id','customer','order_date','coupon'],cw:'36px 1fr 1.1fr 1fr',rows:[[1,'asha','2024-01-05','NEW10'],[2,'ben','2024-02-09',null],[3,'chen','2024-02-20','FEST'],[4,'dana','2024-03-14',null]]}],
  steps:[
   {say:'Four orders with lowercase names, dates, and a coupon column with some missing values.'},
   {code:"SELECT order_date,\n       strftime('%Y-%m', order_date) AS month\nFROM orders;",hl:['o..2'],out:{cols:['order_date','month'],rows:[['2024-01-05','2024-01'],['2024-02-09','2024-02'],['2024-02-20','2024-02'],['2024-03-14','2024-03']]},say:'Extract the month so you can GROUP BY it. SQLite uses <code>strftime</code>; MySQL <code>DATE_FORMAT</code>; PostgreSQL <code>DATE_TRUNC(\'month\', …)</code>.'},
   {code:'SELECT UPPER(customer) AS name_upper,\n       LENGTH(customer) AS chars\nFROM orders;',hl:['o..1'],out:{cols:['name_upper','chars'],rows:[['ASHA',4],['BEN',3],['CHEN',4],['DANA',4]]},say:'Text functions: <code>UPPER</code>, <code>LOWER</code>, <code>TRIM</code>, <code>LENGTH</code>, <code>SUBSTR</code>, <code>REPLACE</code>, and <code>||</code> (or CONCAT) to join text.'},
   {code:'SELECT * FROM orders\nWHERE coupon = NULL;   -- ❌ returns nothing',bad:['o.1.3','o.3.3'],out:{cols:['id'],rows:[],note:'0 rows!'},say:'<b>NULL means unknown</b>, so <code>= NULL</code> is never true, not even for NULLs. This catches out everyone once.'},
   {code:'SELECT * FROM orders\nWHERE coupon IS NULL;',hit:['o.1','o.3'],out:{cols:['id','customer'],rows:[[2,'ben'],[4,'dana']]},say:'Use <code>IS NULL</code> / <code>IS NOT NULL</code> instead.'},
   {code:"SELECT customer,\n       COALESCE(coupon, 'none') AS coupon\nFROM orders;",set:{'o.1.3':'none','o.3.3':'none'},hit:['o..3'],out:{cols:['customer','coupon'],rows:[['asha','NEW10'],['ben','none'],['chen','FEST'],['dana','none']]},say:'<code>COALESCE(a, b)</code> returns the first non-NULL value, the standard way to fill missing values in a query.'}]},
 theory:`<h4>NULL rules</h4><ul><li>Any maths with NULL gives NULL: <code>5 + NULL = NULL</code>.</li><li>COUNT(*) counts all rows; COUNT(col) skips NULLs; SUM/AVG ignore NULLs.</li><li>NULL ≠ 0 ≠ '' (empty text). Decide what “missing” means for your question.</li></ul>
<h4>Dates by dialect</h4><table class="tbl-simple"><tr><th>Task</th><th>SQLite</th><th>MySQL</th><th>PostgreSQL</th></tr><tr><td>Month label</td><td>strftime('%Y-%m', d)</td><td>DATE_FORMAT(d,'%Y-%m')</td><td>TO_CHAR(d,'YYYY-MM')</td></tr><tr><td>Year</td><td>strftime('%Y', d)</td><td>YEAR(d)</td><td>EXTRACT(YEAR FROM d)</td></tr><tr><td>Days between</td><td>julianday(a) − julianday(b)</td><td>DATEDIFF(a,b)</td><td>a − b</td></tr></table>
<p>Tip: store dates in ISO format (YYYY-MM-DD). It sorts correctly even as text.</p>`,
 remember:['Use IS NULL, never = NULL.','COALESCE(col, default) fills NULLs.','Date functions differ by database: check the docs.']},
{t:'Set operations and self-joins', at:'UNION, INTERSECT, EXCEPT',
 plain:'Set operations combine the results of two queries: stack them (UNION), keep what’s in both (INTERSECT), or keep what’s only in the first (EXCEPT). A self-join joins a table to itself.',
 anim:{type:'grid',code:'sql',out:true,tables:[{id:'a',name:'buyers_2024',cols:['customer'],rows:[['Asha'],['Ben'],['Chen']]},{id:'b',name:'buyers_2025',cols:['customer'],rows:[['Ben'],['Chen'],['Dana']]}],
  steps:[
   {say:'Two lists: customers who bought in 2024 and in 2025. Retention questions are all about comparing lists like these.'},
   {code:'SELECT customer FROM buyers_2024\nUNION ALL\nSELECT customer FROM buyers_2025;',hl:['a..0','b..0'],out:{cols:['customer'],rows:[['Asha'],['Ben'],['Chen'],['Ben'],['Chen'],['Dana']],note:'6 rows: duplicates kept'},say:'<b>UNION ALL</b> stacks the results, keeping duplicates. Use it to combine monthly tables with the same columns.'},
   {code:'SELECT customer FROM buyers_2024\nUNION\nSELECT customer FROM buyers_2025;',out:{cols:['customer'],rows:[['Asha'],['Ben'],['Chen'],['Dana']],note:'4 unique customers'},say:'<b>UNION</b> stacks and removes duplicates: every customer who bought in either year.'},
   {code:'SELECT customer FROM buyers_2024\nINTERSECT\nSELECT customer FROM buyers_2025;',hit:['a.1','a.2','b.0','b.1'],out:{cols:['customer'],rows:[['Ben'],['Chen']],note:'retained customers'},say:'<b>INTERSECT</b> keeps rows in both results: customers <b>retained</b> from 2024 into 2025.'},
   {code:'SELECT customer FROM buyers_2024\nEXCEPT\nSELECT customer FROM buyers_2025;',bad:['a.0'],out:{cols:['customer'],rows:[['Asha']],note:'churned customers'},say:'<b>EXCEPT</b> (MINUS in Oracle) keeps rows in the first but not the second: Asha <b>churned</b>. Swap the order to find new 2025 customers (Dana).'},
   {code:'SELECT e.name AS employee, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON m.id = e.manager_id;',out:{cols:['employee','manager'],rows:[['Riya','Kabir'],['Dev','Kabir'],['Kabir',null]]},say:'A <b>self-join</b> joins a table to itself using two aliases, e.g. an employees table where manager_id points to another employee. Also used to compare each row with an earlier row.'}]},
 theory:`<h4>Rules for set operations</h4><ul><li>Both queries must return the same number of columns with compatible types</li><li>Column names come from the first query</li><li>UNION removes duplicates (slower); UNION ALL keeps them (faster). Use UNION ALL unless you need de-duplication</li><li>ORDER BY goes once, at the very end</li></ul>
<h4>Classic interview uses</h4><ul><li>Retention: INTERSECT of this period’s and last period’s customers</li><li>Churn: EXCEPT (customers last period not seen this period)</li><li>Hierarchies: self-join employees to managers</li><li>Comparing a row to the previous one: self-join on date − 1 (or, better, LAG)</li></ul>`,
 remember:['UNION ALL stacks; UNION also de-duplicates.','INTERSECT = in both (retained); EXCEPT = only in first (churned).','Self-join = same table, two aliases.']},
{t:'Query performance and cloud data warehouses', at:'Why some queries take 1 second and others 10 minutes',
 plain:'At work, tables can have billions of rows in cloud warehouses like BigQuery or Snowflake. Writing efficient queries saves time, and money, since many warehouses charge by data scanned.',
 anim:{type:'flow',h:56,nodes:[
  {id:'q',t:'Your query',s:'WHERE order_date = today',x:12,y:50,w:22,k:'dark'},
  {id:'f',t:'Full table scan',s:'reads all 2 billion rows',x:46,y:20,w:28,hid:true},{id:'i',t:'Partition / index',s:'reads only today’s rows',x:46,y:80,w:28,hid:true},
  {id:'fr',t:'10 min · high cost',x:84,y:20,w:24,hid:true},{id:'ir',t:'2 sec · tiny cost',x:84,y:80,w:24,hid:true}],
  links:[['q','f'],['q','i'],['f','fr'],['i','ir']],
  steps:[
   {say:'You need today’s orders from a table with 2 billion rows. How the database finds them matters enormously.'},
   {show:['f'],on:['f'],token:[['q','f']],say:'Without help, the database does a <b>full table scan</b>: it reads every row to check the date.'},
   {show:['fr'],bad:['fr'],token:[['f','fr']],say:'Slow, and in pay-per-query warehouses like BigQuery, you pay for every byte scanned.'},
   {show:['i'],on:['i'],token:[['q','i']],say:'An <b>index</b> (traditional databases) or <b>partitioning</b> by date (cloud warehouses) lets it jump straight to today’s rows, like a book’s index.'},
   {show:['ir'],done:['i','ir'],token:[['i','ir']],say:'Same answer, thousands of times less work. Habits that help: select only needed columns, filter early on partitioned/indexed columns, aggregate before joining, avoid SELECT *.'},
   {done:['i','ir'],say:'Cloud warehouses you’ll meet in jobs: <b>Google BigQuery</b> (has a free sandbox), <b>Snowflake</b>, <b>Amazon Redshift</b>, <b>Azure Synapse/Fabric</b>, <b>Databricks</b>. They all use SQL: your skills transfer directly.'}]},
 theory:`<h4>Query performance checklist</h4><ol><li>Select only the columns you need (column-store warehouses charge per column scanned)</li><li>Filter early, ideally on partitioned or indexed columns (dates, IDs)</li><li>Don’t wrap filtered columns in functions: <code>WHERE order_date >= '2025-01-01'</code> can use an index; <code>WHERE YEAR(order_date) = 2025</code> often can’t</li><li>Aggregate or filter before big joins; check join keys for duplicates</li><li>Use LIMIT while exploring; preview tables instead of SELECT *</li><li>Read the query plan: <code>EXPLAIN</code> / <code>EXPLAIN QUERY PLAN</code> shows scans vs index use</li></ol>
<h4>Indexes in one paragraph</h4><p>An index is a sorted lookup structure on one or more columns, like a book’s index. It makes filters and joins on those columns fast, but slows down inserts and uses storage, so databases index the columns that are queried most.</p>
<h4>Try a cloud warehouse for free</h4><p><a href="https://cloud.google.com/bigquery/docs/sandbox" target="_blank" rel="noopener">BigQuery sandbox</a> lets you query Google’s public datasets with a Google account and no credit card, within free monthly limits. Kaggle’s free SQL courses also run on BigQuery data.</p>`,
 remember:['Full scans are slow and costly at scale.','Indexes/partitions let the database skip rows.','Select fewer columns, filter early, avoid functions on filtered columns.']}
],
ex:[
{t:'Load data and SELECT', time:'40 min', tool:'sqliteonline.com', data:'sales', why:'Set up your free SQL playground and write your first queries.',
 tasks:['Practice datasets → Sales orders → <b>Copy as SQL</b>. Paste into sqliteonline.com and press Run.','Do the same for <b>Customers</b>.','Show the first 5 orders. Then show only order_id, product and units.','Add a column revenue = units × unit_price with an alias.','List the distinct products, sorted A→Z.','How many orders are there in total?'],
 hint:'SELECT DISTINCT product FROM sales ORDER BY product;',
 sol:`${'<pre class="code">'}SELECT order_id, product, units * unit_price AS revenue
FROM sales LIMIT 5;

SELECT DISTINCT product FROM sales ORDER BY product;
SELECT COUNT(*) FROM sales;</pre><p>6 products: Backpack, Headphones, Keyboard, Laptop, Monitor, Phone. <b>60</b> orders.</p>`},
{t:'Filtering with WHERE', time:'40 min', tool:'sqliteonline.com', data:'sales',
 tasks:['How many orders came from the South region <i>in stores</i>?','How many orders had 3 or more units?','How many orders were for a Laptop or Monitor (use IN)?','How many orders were placed in March 2024 (use BETWEEN on order_date)?','List orders where the product name starts with “Head”.'],
 sol:`<pre class="code">SELECT COUNT(*) FROM sales WHERE region = 'South' AND channel = 'Store';   -- 8
SELECT COUNT(*) FROM sales WHERE units >= 3;                               -- 21
SELECT COUNT(*) FROM sales WHERE product IN ('Laptop','Monitor');          -- 9
SELECT COUNT(*) FROM sales
WHERE order_date BETWEEN '2024-03-01' AND '2024-03-31';                    -- 8
SELECT * FROM sales WHERE product LIKE 'Head%';</pre>`},
{t:'Sorting and top-N', time:'30 min', tool:'sqliteonline.com', data:'sales',
 tasks:['Show the 5 largest orders by revenue (order_id, product, revenue).','Show the 3 most recent orders.','Sort all orders by region, then by revenue high→low.','What happens to ties in the top 5? Add a tiebreaker.'],
 sol:`<pre class="code">SELECT order_id, product, units * unit_price AS revenue
FROM sales ORDER BY revenue DESC, order_id LIMIT 5;</pre><p>Top 5: 1017 Laptop 165,000 · 1046 Laptop 165,000 · 1001 Phone 110,000 · 1038 Phone 110,000 · 1060 Phone 110,000. Several orders tie at 110,000, so <code>order_id</code> makes the result stable. Most recent: 1060 (2024-06-27), 1059 (06-25), 1058 (06-21).</p>`},
{t:'GROUP BY reports', time:'45 min', tool:'sqliteonline.com', data:'sales',
 tasks:['Revenue, number of orders and average order value per region, sorted by revenue.','Total units and revenue per product.','Revenue per region <i>and</i> channel.','Which product sells the most units but isn’t in the top 3 by revenue?'],
 sol:`<pre class="code">SELECT region, COUNT(*) AS orders,
       SUM(units*unit_price) AS revenue,
       ROUND(AVG(units*unit_price)) AS aov
FROM sales GROUP BY region ORDER BY revenue DESC;</pre><p>South 18 / 547,500 / 30,417 · West 15 / 519,900 / 34,660 · East 16 / 448,200 / 28,013 · North 11 / 360,400 / 32,764. By product: Phone 53 units / 1,166,000 · Laptop 7 / 385,000 · Monitor 12 / 168,000 · Keyboard 35 / 63,000 · Headphones 14 / 49,000 · Backpack 18 / 45,000. <b>Keyboard</b> is 2nd by units but 4th by revenue.</p>`},
{t:'HAVING and query order', time:'30 min', tool:'sqliteonline.com', data:'sales',
 tasks:['Which products have revenue above 1,00,000 (100000)?','Which regions have at least 15 orders?','Which regions have more than 3 Laptop or Monitor orders combined? (WHERE + GROUP BY + HAVING)','Write out the logical order in which your last query runs.'],
 sol:`<pre class="code">SELECT product, SUM(units*unit_price) AS revenue
FROM sales GROUP BY product HAVING revenue > 100000;   -- Phone, Laptop, Monitor

SELECT region, COUNT(*) FROM sales
GROUP BY region HAVING COUNT(*) >= 15;                 -- East 16, South 18, West 15</pre><p>Order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.</p>`},
{t:'JOIN sales to customers', time:'50 min', tool:'sqliteonline.com', data:'customers',
 tasks:['Join sales to customers and show order_id, customer name, city and revenue.','Revenue and number of orders by customer segment.','Top 3 customers by revenue, with their city.','Which customers have never ordered? (LEFT JOIN + IS NULL)','Check: does your INNER JOIN return 60 rows?'],
 sol:`<pre class="code">SELECT c.segment, COUNT(*) AS orders, SUM(s.units*s.unit_price) AS revenue
FROM sales s JOIN customers c ON s.customer_id = c.customer_id
GROUP BY c.segment;          -- Business 14 / 461,800 · Consumer 46 / 1,414,200

SELECT c.customer_id, c.name
FROM customers c LEFT JOIN sales s ON s.customer_id = c.customer_id
WHERE s.order_id IS NULL;    -- C21, C22, C23</pre><p>Top 3: Diya Iyer (Chennai) 215,600 · Kabir Khan (Patna) 184,800 · Meera Das (Mumbai) 175,400. The INNER JOIN returns 60 rows: every order has a valid customer.</p>`},
{t:'CASE WHEN segments', time:'35 min', tool:'sqliteonline.com', data:'sales',
 tasks:['Label each order Large (≥ 50,000), Medium (≥ 10,000) or Small.','Count orders and total revenue per size.','Build online_rev and store_rev columns per region with SUM(CASE WHEN …).','What share of revenue comes from Large orders?'],
 sol:`<pre class="code">SELECT CASE WHEN units*unit_price >= 50000 THEN 'Large'
            WHEN units*unit_price >= 10000 THEN 'Medium'
            ELSE 'Small' END AS size,
       COUNT(*) AS orders, SUM(units*unit_price) AS revenue
FROM sales GROUP BY size ORDER BY revenue DESC;</pre><p>Large 14 / 1,335,000 · Medium 17 / 411,500 · Small 29 / 129,500. Large orders are 23% of orders but <b>71%</b> of revenue.</p>`},
{t:'Subqueries and CTEs', time:'45 min', tool:'sqliteonline.com', data:'sales',
 tasks:['How many orders are above the average order revenue? (subquery)','With a CTE, calculate revenue per customer, then list customers above 1,00,000.','With two CTEs, find the top customer (by revenue) in each region.'],
 hint:'CTE 1: revenue per region + customer. CTE 2: add ROW_NUMBER() OVER (PARTITION BY region ORDER BY revenue DESC). Then WHERE rn = 1.',
 sol:`<pre class="code">SELECT COUNT(*) FROM sales
WHERE units*unit_price > (SELECT AVG(units*unit_price) FROM sales);   -- 17

WITH cust AS (
  SELECT s.region, c.name, SUM(s.units*s.unit_price) AS revenue
  FROM sales s JOIN customers c ON c.customer_id = s.customer_id
  GROUP BY s.region, c.name),
ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY region ORDER BY revenue DESC) AS rn
  FROM cust)
SELECT region, name, revenue FROM ranked WHERE rn = 1;</pre><p>South: Diya Iyer 215,600 · East: Kabir Khan 184,800 · West: Meera Das 175,400 · North: Neha Kapoor 135,500.</p>`},
{t:'Window functions: running totals and growth', time:'50 min', tool:'sqliteonline.com', data:'sales',
 tasks:['Monthly revenue with a running total (SUM … OVER).','Month-over-month change using LAG.','Which month had the biggest increase, and which the biggest drop?','Rank products by revenue within each region using RANK().'],
 sol:`<pre class="code">WITH m AS (
  SELECT strftime('%Y-%m', order_date) AS month,
         SUM(units*unit_price) AS revenue
  FROM sales GROUP BY month)
SELECT month, revenue,
       SUM(revenue) OVER (ORDER BY month) AS running_total,
       revenue - LAG(revenue) OVER (ORDER BY month) AS change
FROM m;</pre><p>Jan 305,900 · Feb 243,600 (−62,300) · Mar 335,000 (+91,400) · Apr 165,100 (−169,900) · May 636,300 (<b>+471,200</b>, biggest increase) · Jun 190,100 (<b>−446,200</b>, biggest drop). Running total ends at 1,876,000. Phone ranks #1 in every region.</p>`},
{t:'SQL Lab: challenges 1–12', time:'60–90 min', tool:'SQL Lab (this site)', why:'Real queries on a realistic 5-table database, checked automatically.',
 tasks:['Open the <a href="#/sql">SQL Lab</a> and read the table list.','Solve challenges 1–12 (Basics, Aggregation, Joins). Use Run to explore, then Check answer.','Use Hint before Solution. If you use a solution, rewrite it from memory the next day.','Note which challenge took longest: that’s your next focus.'],
 sol:'<p>Each challenge has a built-in checker and model solution in the lab. Answers to look for: 211 cancelled orders, 25 orders with no payment method, 25 customers who never ordered, Phones as the top category, total delivered revenue ₹5,90,79,749.</p>'},
{t:'SQL Lab: challenges 13–25', time:'90 min', tool:'SQL Lab (this site)',
 tasks:['Solve challenges 13–25: CASE, subqueries, window functions and product analytics.','For challenge 19, find the month with the biggest jump in revenue and explain why (hint: festive season).','For challenge 23, note the conversion rates of A and B. Is the difference big? (See Module 3: is it significant?)','Write a one-line business insight for each of challenges 19, 22 and 23.'],
 sol:'<p>October 2024 shows the biggest jump (+87% vs September, Diwali season), with November the peak month. Funnel: 6,000 sessions → 3,707 viewed (62%) → 924 carted (25% of viewers) → 428 purchased (46% of carts). Variant A converts at 6.95% and B at 7.31%: a 0.36-point difference that is <b>not</b> statistically significant (p ≈ 0.6). Don’t declare B the winner yet.</p>'}
],
project:{title:'E-commerce SQL analysis', time:'6–8 hours', level:'Beginner → Intermediate',
 brief:'Answer 10 real business questions with SQL and publish your queries and findings on GitHub, a classic analyst portfolio piece.',
 data:['Practice datasets: <b>Sales orders</b> + <b>Customers</b>','Bigger option: search Kaggle for “Brazilian e-commerce Olist” or “superstore sales”'],
 deliver:['A .sql file with 10 commented queries','A README with each question, the query result and a one-line insight','2–3 charts made from the results (Sheets or Python)'],
 steps:['Write 10 questions: revenue by month/region/product, top customers, average order value, online vs store, customers with no orders, month-over-month growth, top product per region, order size segments.','Answer each with a query; comment what it does.','Check results: row counts, totals that match across queries.','Export key results to Sheets and chart them.','Write a summary: 3 insights + 2 recommendations.','Publish on GitHub (see the Projects page).'],
 stretch:'Repeat on the larger Olist dataset, which has multiple tables to JOIN.'},
res:[
 {n:'SQLBolt',u:'https://sqlbolt.com',d:'Short interactive lessons with exercises right in the browser.',cert:'Free'},
 {n:'Kaggle Learn: Intro to SQL & Advanced SQL',u:'https://www.kaggle.com/learn',d:'Hands-on SQL on real BigQuery datasets.',cert:'Free certificate'},
 {n:'HackerRank SQL practice + skills certificate',u:'https://www.hackerrank.com/domains/sql',d:'Hundreds of graded SQL problems, plus free Basic/Intermediate/Advanced certification tests.',cert:'Free certificate'},
 {n:'SQLZoo',u:'https://sqlzoo.net',d:'Classic free interactive SQL tutorials and quizzes.',cert:'Free'},
 {n:'CS50’s Introduction to Databases with SQL',u:'https://cs50.harvard.edu/sql/',d:'Harvard’s full SQL course. Free certificate via OpenCourseWare (edX verified certificate is paid; skip it).',cert:'Free certificate'},
 {n:'LearnSQL.com free SQL assessment',u:'https://learnsql.com/sql-skill-assessment/',d:'Free skills test with a certificate to check your level.',cert:'Free certificate'}],
quiz:[
 {q:'Which query returns regions whose total revenue is over 1,000?',o:['SELECT region FROM sales WHERE SUM(revenue) > 1000 GROUP BY region','SELECT region, SUM(revenue) FROM sales GROUP BY region HAVING SUM(revenue) > 1000','SELECT region FROM sales HAVING revenue > 1000','SELECT region, revenue FROM sales WHERE revenue > 1000'],a:1,why:'Aggregate conditions go in HAVING, after GROUP BY.'},
 {q:'customers LEFT JOIN orders. A customer has no orders. What do the order columns show?',o:['0','The row is removed','NULL','An error'],a:2,why:'LEFT JOIN keeps all left rows and fills missing right-side values with NULL.'},
 {q:'Which finds orders with no coupon?',o:['WHERE coupon = NULL','WHERE coupon IS NULL','WHERE coupon = \'\'','WHERE NOT coupon'],a:1,why:'NULL is never equal to anything; use IS NULL.'},
 {q:'You need the top 2 products by revenue in each region. Best tool?',o:['GROUP BY with LIMIT 2','ROW_NUMBER() OVER (PARTITION BY region ORDER BY revenue DESC) in a CTE, then WHERE rn <= 2','DISTINCT','A CROSS JOIN'],a:1,why:'Top-N per group is the classic use of a window function in a CTE.'},
 {q:'In what logical order does SQL process these clauses?',o:['SELECT → FROM → WHERE → GROUP BY','FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY','WHERE → FROM → SELECT → ORDER BY','FROM → SELECT → WHERE → HAVING'],a:1,why:'FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.'}]
});
