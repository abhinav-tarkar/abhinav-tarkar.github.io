/* Module 6 — Python & pandas */
const _DF = {id:'d',name:'df',cols:['','region','product','units','price'],cw:'28px 1fr 1fr 60px 64px',rows:[[0,'North','Laptop',3,900],[1,'South','Phone',5,500],[2,'North','Phone',4,500],[3,'East','Laptop',1,900],[4,'South','Tablet',4,300],[5,'East','Phone',3,500]]};
MOD({id:6, short:'Python & pandas', title:'Python & pandas for Analysis', weeks:'2 weeks',
tag:'Python basics, DataFrames, filtering, cleaning, groupby, merging and charts.',
intro:'Python lets you analyse millions of rows and re-run an entire analysis with one click. You’ll use Google Colab, a free notebook in your browser, so there’s nothing to install. No coding experience needed: we start from the very first line.',
outcomes:['Run Python in a free Colab notebook','Use variables, data types, lists, dictionaries, loops, conditions and functions','Load and inspect data with pandas','Select, filter, create and clean columns','Summarise with groupby and pivot_table; combine with merge','Draw bar, line and histogram charts with matplotlib/seaborn'],
lab:demoNotebook, labTitle:'Run a notebook',
topics:[
{t:'Notebooks and why analysts use Python', at:'How a notebook runs',
 plain:'A notebook is a document made of cells. You write a little code, run it, see the result right underneath, and repeat. Google Colab gives you one free in the browser.',
 anim:{type:'flow',h:50,nodes:[
  {id:'c1',t:'Cell 1',s:'import pandas',x:14,y:28,w:22},{id:'c2',t:'Cell 2',s:'load the CSV',x:14,y:72,w:22},{id:'k',t:'Python kernel',s:'memory: pd, df',x:50,y:50,w:24,k:'dark'},{id:'o1',t:'Output',s:'table preview',x:86,y:28,w:22,hid:true},{id:'o2',t:'Output',s:'chart',x:86,y:72,w:22,hid:true}],
  links:[['c1','k'],['c2','k'],['k','o1'],['k','o2']],
  steps:[
   {say:'A notebook has <b>cells</b> on the left. Behind the scenes, a Python <b>kernel</b> runs them and remembers what you’ve created.'},
   {on:['c1'],token:[['c1','k']],badge:{k:'knows: pd'},say:'Run cell 1 (Shift + Enter): <code>import pandas as pd</code> loads the pandas library. The kernel now remembers <code>pd</code>.'},
   {on:['c2'],token:[['c2','k']],badge:{k:'knows: pd, df'},say:'Cell 2 loads data into a variable called <code>df</code>. It stays in memory, so later cells can use it.'},
   {show:['o1'],on:['o1'],token:[['k','o1']],say:'Results appear under each cell: tables, numbers, charts. Code, results and your notes sit together in one shareable document.'},
   {show:['o2'],on:['o2'],token:[['k','o2']],say:'Change one line and re-run, and every number and chart updates. That <b>repeatability</b> is why analysts move from spreadsheets to Python.'},
   {bad:['k'],say:'Gotcha: if you run cells out of order or restart the kernel, variables may be missing (“NameError: name ’df’ is not defined”). Fix: Runtime → Run all.'}]},
 theory:`<h4>Why Python for analysis?</h4><ul><li><b>Scale</b>: millions of rows without freezing</li><li><b>Repeatability</b>: re-run next month’s report in seconds</li><li><b>Reach</b>: read Excel, CSV, databases, APIs and web data</li><li><b>Libraries</b>: pandas (tables), NumPy (maths), matplotlib/seaborn (charts), scikit-learn (machine learning)</li></ul>
<h4>Get started in 2 minutes (free)</h4><ol><li>Go to <a href="https://colab.research.google.com" target="_blank" rel="noopener">colab.research.google.com</a> and sign in with Google.</li><li>File → New notebook.</li><li>Type <code>print("Hello, data!")</code> and press Shift + Enter.</li></ol>
<p>Text cells (Markdown) let you write notes and headings between code: use them to explain your analysis.</p>`,
 remember:['Shift + Enter runs a cell.','Variables live in the kernel’s memory.','When confused: Runtime → Restart and run all.']},

{t:'Python basics: variables and data types', at:'Storing and using values',
 plain:'A variable is a name that stores a value. Python has a few basic types: numbers, text (strings) and True/False (booleans).',
 anim:{type:'grid',code:'py',out:true,outLabel:'Output',
  steps:[
   {say:'Let’s write Python line by line. The output appears below, just like in Colab.'},
   {code:'price = 22000\nunits = 3\nrevenue = price * units\nprint(revenue)',out:'66000',say:'<code>=</code> <b>assigns</b> a value to a name. <code>revenue</code> stores the result of the calculation. <code>print()</code> shows it.'},
   {code:'gst = revenue * 0.18\ntotal = revenue + gst\nprint(total)',out:'77880.0',say:'Maths uses <code>+ - * /</code>, plus <code>**</code> (power), <code>//</code> (whole division) and <code>%</code> (remainder). Using a decimal turns the result into a <b>float</b>.'},
   {code:'product = "Phone"\nprint(type(price), type(total), type(product))',out:"<class 'int'> <class 'float'> <class 'str'>",say:'Every value has a <b>type</b>: <code>int</code> (whole number), <code>float</code> (decimal), <code>str</code> (text, in quotes).'},
   {code:'is_large = total > 50000\nprint(is_large)',out:'True',say:'Comparisons give a <b>bool</b>: <code>True</code> or <code>False</code>. They drive filters and decisions.'},
   {code:'print(f"{units} x {product} = ₹{total:,.0f}")',out:'3 x Phone = ₹77,880',say:'<b>f-strings</b> put variables inside text: <code>{total:,.0f}</code> formats with commas and no decimals. Perfect for readable reports.'}]},
 theory:`<table class="tbl-simple"><tr><th>Type</th><th>Example</th><th>Notes</th></tr><tr><td>int</td><td>42</td><td>Whole numbers</td></tr><tr><td>float</td><td>3.14</td><td>Decimals</td></tr><tr><td>str</td><td>"Delhi"</td><td>Text; single or double quotes</td></tr><tr><td>bool</td><td>True / False</td><td>Capitalised</td></tr><tr><td>None</td><td>None</td><td>“No value” (like NULL)</td></tr></table>
<h4>Rules for names</h4><p>Letters, numbers and underscores; can’t start with a number; case-sensitive (<code>Sales</code> ≠ <code>sales</code>). Use clear snake_case names like <code>total_revenue</code>.</p>
<h4>Converting types</h4><p><code>int("42")</code>, <code>float("3.5")</code>, <code>str(100)</code>. <code>"5" + 5</code> is an error: Python won’t guess what you meant.</p>`,
 remember:['name = value assigns.','int, float, str, bool are the basic types.','f"…{var}…" builds readable text.']},

{t:'Lists, dictionaries and loops', at:'Working with many values',
 plain:'A list holds many values in order; a dictionary stores labelled values (key → value). A loop repeats an action for every item.',
 anim:{type:'grid',code:'py',out:true,outLabel:'Output',
  steps:[
   {say:'Real data has many values. Python’s two workhorse containers are lists and dictionaries.'},
   {code:'sales = [420, 310, 560, 290, 380]\nprint(len(sales), sum(sales), max(sales))',out:'5 1960 560',say:'A <b>list</b> uses square brackets. Built-in functions work on it: <code>len</code>, <code>sum</code>, <code>max</code>, <code>min</code>, <code>sorted</code>.'},
   {code:'print(sales[0], sales[-1], sales[1:3])',out:'420 380 [310, 560]',say:'<b>Indexing starts at 0</b>: <code>sales[0]</code> is the first item, <code>[-1]</code> the last. <code>[1:3]</code> is a slice: positions 1 and 2.'},
   {code:'for s in sales:\n    if s >= 400:\n        print(s, "hit target")',out:'420 hit target\n560 hit target',say:'A <b>for loop</b> runs the indented block once for each item. Indentation (4 spaces) is part of Python’s grammar.'},
   {code:'prices = {"Phone": 22000, "Laptop": 55000}\nprices["Monitor"] = 14000\nprint(prices["Laptop"], len(prices))',out:'55000 3',say:'A <b>dictionary</b> maps keys to values with <code>{key: value}</code>. Look values up by key, add new pairs by assigning.'},
   {code:'for product, price in prices.items():\n    print(f"{product}: ₹{price:,}")',out:'Phone: ₹22,000\nLaptop: ₹55,000\nMonitor: ₹14,000',say:'Loop over a dictionary with <code>.items()</code> to get both key and value. Good news: in pandas you’ll rarely need loops, because it works on whole columns at once.'}]},
 theory:`<h4>List essentials</h4><ul><li>Create: <code>nums = [3, 1, 2]</code> · Add: <code>nums.append(5)</code></li><li>Sort: <code>sorted(nums)</code> · Reverse: <code>sorted(nums, reverse=True)</code></li><li>Check membership: <code>3 in nums</code> → True</li><li>List comprehension: <code>[x * 1.18 for x in nums]</code> builds a new list in one line</li></ul>
<h4>Dictionary essentials</h4><ul><li><code>d.get("key", default)</code> avoids errors for missing keys</li><li><code>d.keys()</code>, <code>d.values()</code>, <code>d.items()</code></li><li>Dictionaries are how pandas renames columns: <code>df.rename(columns={"amt": "amount"})</code></li></ul>
<p>Also useful: <b>tuples</b> <code>(1, 2)</code> (like lists but fixed) and <b>sets</b> <code>{1, 2}</code> (unique values).</p>`,
 remember:['Lists [ ] are ordered; indexing starts at 0.','Dictionaries { } map key → value.','Indentation matters in loops and ifs.']},

{t:'Conditions and functions', at:'Making decisions and reusing code',
 plain:'if/elif/else lets code make decisions. A function packages code under a name so you can reuse it with different inputs.',
 anim:{type:'grid',code:'py',out:true,outLabel:'Output',
  steps:[
   {say:'Let’s write a reusable rule that labels orders by size.'},
   {code:'amount = 66000\nif amount >= 50000:\n    print("Large")\nelif amount >= 10000:\n    print("Medium")\nelse:\n    print("Small")',out:'Large',say:'<code>if</code> → <code>elif</code> → <code>else</code>, checked top to bottom; the first true branch runs. Same logic as IFS and CASE WHEN.'},
   {code:'def order_size(amount):\n    if amount >= 50000:\n        return "Large"\n    elif amount >= 10000:\n        return "Medium"\n    return "Small"',out:'(function defined; nothing printed yet)',say:'<code>def</code> defines a <b>function</b>. <code>amount</code> is its input (parameter); <code>return</code> sends back the answer.'},
   {code:'print(order_size(66000), order_size(1800), order_size(22000))',out:'Large Small Medium',say:'Now call it as often as you like. Write the logic once, use it everywhere: fewer mistakes.'},
   {code:'def with_gst(amount, rate=0.18):\n    return round(amount * (1 + rate), 2)\n\nprint(with_gst(1000), with_gst(1000, rate=0.05))',out:'1180.0 1050.0',say:'Parameters can have <b>defaults</b> (<code>rate=0.18</code>) that you override when needed.'},
   {code:'df["size"] = df["revenue"].apply(order_size)',out:'(applies your function to every row of a column)',say:'In pandas you can <code>.apply()</code> your function to a whole column. But for simple rules, vectorised tools like <code>pd.cut</code> or <code>np.where</code> are faster.'}]},
 theory:`<h4>Comparison and logic</h4><p><code>== != > < >= <=</code>, combined with <code>and</code>, <code>or</code>, <code>not</code>. Note: <code>=</code> assigns, <code>==</code> compares.</p>
<h4>Errors are normal</h4><table class="tbl-simple"><tr><td>SyntaxError</td><td>Typo: missing colon, bracket or quote</td></tr><tr><td>IndentationError</td><td>Spaces don’t line up</td></tr><tr><td>NameError</td><td>Variable not defined (or cell not run)</td></tr><tr><td>TypeError</td><td>Mixing types, e.g. "5" + 5</td></tr><tr><td>KeyError</td><td>Column or key doesn’t exist (check spelling/case)</td></tr></table><p>Read the <b>last line</b> of the error first: it says what went wrong. Then paste the error into a search engine; someone has had it before.</p>`,
 remember:['if / elif / else: first true branch wins.','def name(params): … return result.','Read the last line of an error message first.']},

{t:'pandas: loading and inspecting data', at:'Your first DataFrame',
 plain:'pandas is Python’s spreadsheet. A DataFrame is a table with named columns and a row index, and five commands tell you almost everything about a new one.',
 anim:{type:'grid',code:'py',out:true,outLabel:'Output',tables:[_DF],
  steps:[
   {code:'import pandas as pd\ndf = pd.read_csv("sales.csv")',say:'<code>pd.read_csv()</code> loads a CSV file (or a URL) into a <b>DataFrame</b>. Also: <code>pd.read_excel()</code>, <code>pd.read_sql()</code>.'},
   {code:'df.head(3)',hl:['d.0','d.1','d.2'],out:{cols:['','region','product','units','price'],rows:_DF.rows.slice(0,3)},say:'<code>head()</code> shows the first rows (5 by default). The left column is the <b>index</b>: pandas’ row labels, starting at 0.'},
   {code:'df.shape',out:'(6, 4)',say:'<code>shape</code> = (rows, columns). Always check it after loading, filtering or merging.'},
   {code:'df.info()',hl:['d..3','d..4'],out:"RangeIndex: 6 entries, 0 to 5\n #  Column   Non-Null Count  Dtype\n 0  region   6 non-null      object\n 1  product  6 non-null      object\n 2  units    6 non-null      int64\n 3  price    6 non-null      int64",say:'<code>info()</code> lists columns, how many values are non-missing, and each <b>dtype</b>. <code>object</code> usually means text.'},
   {code:'df.describe()',hl:['d..3'],out:'        units   price\ncount    6.00    6.00\nmean     3.33  600.00\nstd      1.37  244.95\nmin      1.00  300.00\n50%      3.50  500.00\nmax      5.00  900.00',say:'<code>describe()</code> gives summary statistics for every numeric column in one go: your Module 3 skills, instantly.'},
   {code:'df["region"].value_counts()',hl:['d..1'],out:'region\nNorth    2\nSouth    2\nEast     2',say:'<code>value_counts()</code> counts each category. Use it on every text column to spot typos and odd values.'}]},
 theory:`<h4>The first-look checklist</h4><pre class="code">df.head()            <span class="cm"># first rows</span>
df.shape             <span class="cm"># (rows, columns)</span>
df.info()            <span class="cm"># columns, types, missing values</span>
df.describe()        <span class="cm"># numeric summary</span>
df.isna().sum()      <span class="cm"># missing values per column</span>
df["col"].value_counts()   <span class="cm"># categories and counts</span>
df.columns           <span class="cm"># list of column names</span></pre>
<h4>Loading our practice data in Colab</h4><p>Either use <a href="#/data">Practice datasets</a> → <b>Copy Python</b> (loads straight from this site once it’s published), or download the CSV and drag it into Colab’s Files panel (folder icon), then <code>pd.read_csv("sales.csv")</code>.</p>`,
 remember:['DataFrame = table; Series = one column.','head, shape, info, describe, value_counts.','Check shape after every big step.']},

{t:'Selecting and filtering', at:'Columns, rows and conditions',
 plain:'Pick columns with df["col"], and filter rows with a True/False condition inside df[ ]. It’s SQL’s SELECT and WHERE in Python.',
 anim:{type:'grid',code:'py',out:true,outLabel:'Output',tables:[_DF],
  steps:[
   {say:'Same DataFrame. Let’s pick out pieces of it.'},
   {code:'df["product"]',hl:['d..2'],out:'0    Laptop\n1     Phone\n2     Phone\n…  (a Series)',say:'One column name in brackets returns a <b>Series</b> (a single column).'},
   {code:'df[["region", "units"]]',hl:['d..1','d..3'],out:{cols:['','region','units'],rows:_DF.rows.slice(0,3).map(r=>[r[0],r[1],r[3]]),note:'…6 rows'},say:'A <i>list</i> of names (double brackets) returns a smaller DataFrame.'},
   {code:'df["units"] >= 4',hl:['d..3'],out:'0    False\n1     True\n2     True\n3    False\n4     True\n5    False',say:'A condition on a column gives a True/False Series called a <b>boolean mask</b>…'},
   {code:'df[df["units"] >= 4]',hit:['d.1','d.2','d.4'],dim:['d.0','d.3','d.5'],out:{cols:['','region','product','units'],rows:[[1,'South','Phone',5],[2,'North','Phone',4],[4,'South','Tablet',4]]},say:'…and putting the mask inside <code>df[ ]</code> keeps only the True rows. That’s filtering.'},
   {code:'df[(df["region"] == "South") & (df["product"] == "Phone")]',hit:['d.1'],dim:['d.0','d.2','d.3','d.4','d.5'],out:{cols:['','region','product','units'],rows:[[1,'South','Phone',5]]},say:'Combine conditions with <code>&</code> (and), <code>|</code> (or), <code>~</code> (not). <b>Each condition needs its own brackets.</b>'},
   {code:'df[df["product"].isin(["Laptop", "Tablet"])]\ndf.loc[df["units"] > 3, ["region", "units"]]',hit:['d.0','d.3','d.4'],out:{cols:['','region','product'],rows:[[0,'North','Laptop'],[3,'East','Laptop'],[4,'South','Tablet']]},say:'<code>.isin()</code> is SQL’s IN. <code>.loc[rows, columns]</code> filters rows and picks columns in one step.'}]},
 theory:`<table class="tbl-simple"><tr><th>SQL</th><th>pandas</th></tr><tr><td>SELECT a, b</td><td>df[["a", "b"]]</td></tr><tr><td>WHERE x > 5</td><td>df[df["x"] > 5]</td></tr><tr><td>WHERE a = 1 AND b = 2</td><td>df[(df.a == 1) & (df.b == 2)]</td></tr><tr><td>WHERE x IN (…)</td><td>df[df["x"].isin([…])]</td></tr><tr><td>WHERE name LIKE '%ph%'</td><td>df[df["name"].str.contains("ph", case=False)]</td></tr><tr><td>WHERE x IS NULL</td><td>df[df["x"].isna()]</td></tr><tr><td>LIMIT 5</td><td>df.head(5)</td></tr></table>
<p><code>.loc[]</code> selects by label; <code>.iloc[]</code> by position (<code>df.iloc[0:3, 0:2]</code> = first 3 rows, first 2 columns). <code>df.query("units >= 4 and region == 'South'")</code> is a readable alternative.</p>`,
 remember:['df["col"] → Series; df[["a","b"]] → DataFrame.','Filter: df[condition].','Use & and | with brackets around each condition.']},

{t:'Creating columns and cleaning in pandas', at:'Vectorised calculations',
 plain:'New columns are calculated for every row at once, with no loop needed. pandas also has ready-made tools for fixing text, types, dates and missing values.',
 anim:{type:'grid',code:'py',tables:[{id:'d',name:'df',min:440,cols:['','region','product','units','price','revenue','size'],cw:'26px 1fr 1fr 52px 58px 70px 70px',rows:[[0,'North','Laptop',3,900,'',''],[1,'south ','Phone',5,500,'',''],[2,'North','Phone',null,500,'',''],[3,'East','Laptop',1,900,'',''],[4,'South','Tablet',4,300,'',''],[5,'East','Phone',3,500,'','']]}],
  steps:[
   {say:'A slightly messier version of our DataFrame: one bad region label and one missing value.'},
   {code:'df["region"] = df["region"].str.strip().str.title()',set:{'d.1.1':'South'},hit:['d..1'],say:'<code>.str</code> methods clean a whole text column at once: strip spaces, then Title Case.'},
   {code:'df["units"] = df["units"].fillna(df["units"].median())',set:{'d.2.3':'3'},hit:['d.2.3'],say:'<code>fillna()</code> fills missing values, here with the column’s median (3). <code>dropna()</code> would remove the row instead.'},
   {code:'df["revenue"] = df["units"] * df["price"]',set:{'d.0.5':'2700','d.1.5':'2500','d.2.5':'1500','d.3.5':'900','d.4.5':'1200','d.5.5':'1500'},hit:['d..5'],say:'Column maths is <b>vectorised</b>: pandas multiplies every row in one go, much faster than a loop.'},
   {code:'import numpy as np\ndf["size"] = np.where(df["revenue"] >= 2000, "Large", "Small")',set:{'d.0.6':'Large','d.1.6':'Large','d.2.6':'Small','d.3.6':'Small','d.4.6':'Small','d.5.6':'Small'},hit:['d..6'],say:'<code>np.where(condition, yes, no)</code> is Excel’s IF for whole columns. For several bins, use <code>pd.cut()</code>.'},
   {code:'df = df.drop_duplicates()\ndf["order_date"] = pd.to_datetime(df["order_date"], dayfirst=True)\ndf["month"] = df["order_date"].dt.month',hit:['d..5','d..6'],say:'More cleaning tools: <code>drop_duplicates()</code>, <code>pd.to_datetime()</code> then <code>.dt.month</code>/<code>.dt.year</code>, <code>astype()</code> for types, <code>rename()</code> for column names.'}]},
 theory:`<h4>Cleaning cheat sheet</h4><pre class="code">df.isna().sum()                              <span class="cm"># missing per column</span>
df = df.drop_duplicates()                    <span class="cm"># remove duplicate rows</span>
df["col"] = df["col"].fillna(0)              <span class="cm"># fill missing</span>
df = df.dropna(subset=["col"])               <span class="cm"># drop rows missing col</span>
df["name"] = df["name"].str.strip().str.title()
df["city"] = df["city"].replace({"Bangalore": "Bengaluru"})
df["amount"] = pd.to_numeric(df["amount"], errors="coerce")
df["date"] = pd.to_datetime(df["date"], dayfirst=True)
df = df.rename(columns={"amt": "amount"})
df = df.drop(columns=["unused"])</pre>
<h4>NumPy in one minute</h4><p>pandas is built on <b>NumPy</b>, Python’s fast maths library. You’ll mostly use it for <code>np.where</code>, <code>np.nan</code> (missing value), <code>np.round</code> and quick maths on whole columns.</p>`,
 remember:['New column: df["new"] = calculation.','.str for text, .dt for dates.','np.where = IF for a whole column.']},

{t:'groupby and pivot tables', at:'Split → apply → combine',
 plain:'groupby splits the rows into groups, applies a calculation to each, and combines the results: the pandas version of GROUP BY and pivot tables.',
 anim:{type:'grid',code:'py',out:true,outLabel:'Output',tables:[{id:'d',name:'df',cols:['','region','product','revenue'],cw:'28px 1fr 1fr 76px',rows:[[0,'North','Laptop',2700],[1,'South','Phone',2500],[2,'North','Phone',2000],[3,'East','Laptop',900],[4,'South','Tablet',1200],[5,'East','Phone',1500]]}],
  steps:[
   {say:'Question: total revenue per region.'},
   {code:'df.groupby("region")["revenue"].sum()',hl:['d.0','d.2'],hit:['d.1','d.4'],say:'<b>Split</b>: rows are grouped by region (North purple, South teal, East plain)…'},
   {keep:true,order:{d:[3,5,0,2,1,4]},say:'…<b>apply</b>: sum the revenue within each group…'},
   {keep:true,out:'region\nEast     2400\nNorth    4700\nSouth    3700\nName: revenue, dtype: int64',say:'…<b>combine</b>: one result per group. Note pandas sorts groups alphabetically by default.'},
   {code:'(df.groupby("region")\n   .agg(orders=("revenue", "size"),\n        revenue=("revenue", "sum"),\n        avg=("revenue", "mean"))\n   .sort_values("revenue", ascending=False))',out:{cols:['region','orders','revenue','avg'],rows:[['North',2,4700,2350],['South',2,3700,1850],['East',2,2400,1200]]},say:'<code>.agg()</code> computes several named summaries at once, then <code>sort_values</code> ranks them. Wrapping in brackets lets you split a long chain over lines.'},
   {code:'pd.pivot_table(df, index="region", columns="product",\n               values="revenue", aggfunc="sum", fill_value=0)',out:{cols:['region','Laptop','Phone','Tablet'],rows:[['East',900,1500,0],['North',2700,2000,0],['South',0,2500,1200]]},say:'<code>pivot_table</code> is a spreadsheet pivot in one line: rows = region, columns = product.'}]},
 theory:`<pre class="code">df.groupby("region")["revenue"].sum()
df.groupby(["region", "channel"])["revenue"].sum()          <span class="cm"># two levels</span>
df.groupby("region").agg(total=("revenue","sum"), n=("order_id","count"))
df.groupby("month")["revenue"].sum().reset_index()           <span class="cm"># back to a normal table</span>
df["share"] = df["revenue"] / df["revenue"].sum()</pre>
<p>Useful aggregations: <code>sum, mean, median, count, size, nunique, min, max, std</code>. <code>.reset_index()</code> turns group labels back into an ordinary column, which you need before merging or charting.</p>`,
 remember:['groupby = split → apply → combine.','.agg() for several named summaries.','pivot_table for cross-tabs.']},

{t:'Merging and combining DataFrames', at:'merge = SQL JOIN',
 plain:'merge joins two DataFrames on a key column, exactly like SQL JOIN. concat stacks tables on top of each other.',
 anim:{type:'grid',code:'py',out:true,outLabel:'Output',tables:[{id:'a',name:'totals',cols:['region','revenue'],rows:[['North',4700],['South',3700],['East',2400]]},{id:'b',name:'targets',cols:['region','target'],rows:[['North',4000],['South',4000],['West',3000]]}],
  steps:[
   {say:'Two small tables: actual revenue per region and each region’s target.'},
   {code:'pd.merge(totals, targets, on="region", how="inner")',hit:['a.0','a.1','b.0','b.1'],dim:['a.2','b.2'],out:{cols:['region','revenue','target'],rows:[['North',4700,4000],['South',3700,4000]]},say:'<code>how="inner"</code> keeps only regions in both tables. East (no target) and West (no sales) drop out.'},
   {code:'pd.merge(totals, targets, on="region", how="left")',hit:['a.0','a.1','a.2'],out:{cols:['region','revenue','target'],rows:[['North',4700,4000],['South',3700,4000],['East',2400,'NaN']]},say:'<code>how="left"</code> keeps every row of the left table. East gets <b>NaN</b> (pandas’ missing value) for target.'},
   {code:'m = pd.merge(totals, targets, on="region", how="outer", indicator=True)',hit:['a..0','b..0'],out:{cols:['region','revenue','target','_merge'],rows:[['East',2400,'NaN','left_only'],['North',4700,4000,'both'],['South',3700,4000,'both'],['West','NaN',3000,'right_only']]},say:'<code>how="outer"</code> keeps everything. <code>indicator=True</code> adds a column showing where each row came from, which is great for checking a join.'},
   {code:'m["vs_target"] = m["revenue"] - m["target"]\nm.sort_values("vs_target", ascending=False)',out:{cols:['region','revenue','target','vs_target'],rows:[['North',4700,4000,700],['South',3700,4000,-300],['East',2400,'NaN','NaN'],['West','NaN',3000,'NaN']]},say:'Now the merged table answers the real question: North beat its target by 700; South missed by 300.'},
   {code:'all_months = pd.concat([jan, feb, mar], ignore_index=True)',say:'<code>pd.concat</code> stacks tables with the same columns, e.g. one file per month into a single table (SQL’s UNION ALL).'}]},
 theory:`<table class="tbl-simple"><tr><th>how=</th><th>SQL equivalent</th></tr><tr><td>"inner"</td><td>INNER JOIN</td></tr><tr><td>"left"</td><td>LEFT JOIN</td></tr><tr><td>"right"</td><td>RIGHT JOIN</td></tr><tr><td>"outer"</td><td>FULL OUTER JOIN</td></tr></table>
<ul><li>Different key names: <code>pd.merge(a, b, left_on="cust_id", right_on="id")</code></li><li>Check row counts before and after: <code>len(df)</code></li><li>Clean the keys first (same type, trimmed, same case)</li><li>Find unmatched rows: <code>m[m["_merge"] != "both"]</code></li></ul>`,
 remember:['merge(on=key, how=…) = JOIN.','NaN = missing after a left/outer merge.','indicator=True shows which rows matched.']},

{t:'Charts with matplotlib and seaborn', at:'From DataFrame to chart',
 plain:'One line of code turns a pandas result into a chart. matplotlib draws it; seaborn makes statistical charts prettier and easier.',
 anim:{type:'chart',kind:'bar',cats:['North','South','East'],vals:[4700,3700,2400],
  steps:[
   {say:'<code>df.groupby("region")["revenue"].sum().sort_values(ascending=False).plot(kind="bar")</code>: one chain, one chart.'},
   {title:'North leads revenue',hl:[0],say:'Then tidy it: <code>plt.title("North leads revenue")</code>, <code>plt.ylabel("Revenue (₹)")</code>, <code>plt.xticks(rotation=0)</code>.'},
   {kind:'line',cats:['Jan','Feb','Mar','Apr','May','Jun'],vals:[305.9,243.6,335,165.1,636.3,190.1],title:'Monthly revenue (₹ thousands)',fmt:'1',say:'<code>monthly.plot(kind="line", marker="o")</code> for trends over time. Group by month first.'},
   {kind:'hist',cats:['0','20k','40k','60k','80k','100k','120k','140k','160k'],vals:[34,9,4,4,4,3,0,0,2],title:'Order value distribution',labels:false,fmt:'',say:'<code>sns.histplot(df["revenue"], bins=9)</code> shows the distribution. Our order values are strongly right-skewed: many small orders, a few huge ones.'},
   {kind:'scatter',pts:_SC.map(r=>[r[2],r[4]]),xMax:12,yMax:100,trend:true,title:'Study hours vs score',fmt:'1',say:'<code>sns.regplot(data=scores, x="hours_studied", y="score")</code> draws a scatter plot with a trend line in one call.'},
   {title:'Save it: plt.savefig("chart.png", dpi=200, bbox_inches="tight")',kind:'scatter',trend:true,say:'Save charts as PNG for reports and your GitHub README. Then Module 7 teaches you how to make them <i>good</i>, not just correct.'}]},
 theory:`<pre class="code">import matplotlib.pyplot as plt
import seaborn as sns

by_region = df.groupby("region")["revenue"].sum().sort_values()
by_region.plot(kind="barh", color="#5b54e8")
plt.title("South and West lead revenue")
plt.xlabel("Revenue (₹)")
plt.tight_layout()
plt.show()</pre>
<table class="tbl-simple"><tr><td>Bar</td><td>series.plot(kind="bar") / sns.barplot</td></tr><tr><td>Line</td><td>series.plot(kind="line") / sns.lineplot</td></tr><tr><td>Histogram</td><td>sns.histplot(df["x"])</td></tr><tr><td>Box plot</td><td>sns.boxplot(data=df, x="group", y="score")</td></tr><tr><td>Scatter</td><td>sns.scatterplot / sns.regplot</td></tr><tr><td>Heatmap</td><td>sns.heatmap(pivot, annot=True)</td></tr></table>`,
 remember:['Aggregate first, then .plot().','Always set a title and axis labels.','savefig() to use charts in reports.']}
],
ex:[
{t:'Colab setup and Python basics', time:'40 min', tool:'Google Colab', why:'Get comfortable writing and running code.',
 tasks:['Create a new Colab notebook named “DataPath Python practice”.','Store price = 14000 and units = 3. Calculate revenue, 18% GST and the total.','Print the result with an f-string formatted with commas: “3 x Monitor = ₹49,560”.','Check the type of each variable.','Add a text cell explaining what you did, in your own words.'],
 sol:`<pre class="code">price = 14000
units = 3
revenue = price * units          # 42000
gst = revenue * 0.18             # 7560.0
total = revenue + gst            # 49560.0
print(f"{units} x Monitor = ₹{total:,.0f}")   # 3 x Monitor = ₹49,560
print(type(price), type(total))</pre>`},
{t:'Lists, loops and functions', time:'45 min', tool:'Google Colab',
 tasks:['Create a list of order values: [110000, 22000, 5400, 165000, 1800, 9000].','Print the count, total, average (round to 2 decimals), max and min.','Loop through the list and print each value with its size label (Large ≥ 50,000, Medium ≥ 10,000, Small).','Write a function <code>order_size(amount)</code> and use it in a list comprehension to build a list of labels.','Create a dictionary of product → price and print each pair.'],
 sol:`<pre class="code">orders = [110000, 22000, 5400, 165000, 1800, 9000]
print(len(orders), sum(orders), round(sum(orders)/len(orders), 2), max(orders), min(orders))
# 6 313200 52200.0 165000 1800

def order_size(amount):
    if amount >= 50000: return "Large"
    elif amount >= 10000: return "Medium"
    return "Small"

labels = [order_size(x) for x in orders]
# ['Large', 'Medium', 'Small', 'Large', 'Small', 'Small']</pre>`},
{t:'Load and inspect the sales data', time:'40 min', tool:'Google Colab', data:'sales',
 tasks:['Load Sales orders into a DataFrame called <code>sales</code> (Practice datasets → Copy Python, or upload the CSV).','Run head(), shape, info() and describe().','How many orders and columns? Which columns are text (object)?','Use value_counts() on region, product and channel.','Check for missing values with isna().sum().'],
 sol:`<pre class="code">import pandas as pd
sales = pd.read_csv("sales.csv")   # or the URL from Copy Python
sales.shape                         # (60, 9)
sales.info()
sales["region"].value_counts()      # South 18, East 16, West 15, North 11
sales["channel"].value_counts()     # Online 34, Store 26
sales.isna().sum()                  # all zeros</pre><p>Text columns: order_date (until converted), customer_id, region, product, category, channel.</p>`},
{t:'Selecting and filtering', time:'40 min', tool:'Google Colab', data:'sales',
 tasks:['Show only order_id, product and units.','How many Online orders are there?','How many South orders were in a Store?','How many orders were for a Laptop or Monitor (use isin)?','How many orders had 3 or more units?'],
 sol:`<pre class="code">sales[["order_id", "product", "units"]]
(sales["channel"] == "Online").sum()                                   # 34
len(sales[(sales["region"] == "South") & (sales["channel"] == "Store")]) # 8
sales["product"].isin(["Laptop", "Monitor"]).sum()                     # 9
(sales["units"] >= 3).sum()                                            # 21</pre><p>Tip: summing a True/False column counts the Trues.</p>`},
{t:'New columns and cleaning in pandas', time:'50 min', tool:'Google Colab', data:'messy',
 tasks:['In sales: add revenue (units × unit_price) and a month column using pd.to_datetime(…).dt.to_period("M").','Add a size column with np.where (Large if revenue ≥ 50,000).','Load Messy customers. Remove duplicates, clean names with .str.strip().str.title(), and standardise city with .str.strip().str.title().replace({...}).','Convert signup_date with pd.to_datetime(…, dayfirst=True, format="mixed", errors="coerce"). What happens to the blank?','Set ages outside 18–100 to NaN, then count missing ages.'],
 sol:`<pre class="code">import numpy as np
sales["revenue"] = sales["units"] * sales["unit_price"]
sales["month"] = pd.to_datetime(sales["order_date"]).dt.to_period("M")
sales["size"] = np.where(sales["revenue"] >= 50000, "Large", "Small")   # 14 Large

m = pd.read_csv("messy_customers.csv").drop_duplicates()                # 13 rows
m["name"] = m["name"].str.strip().str.title()
m["city"] = (m["city"].str.strip().str.title()
               .replace({"Bangalore": "Bengaluru", "Calcutta": "Kolkata"}))
m["signup_date"] = pd.to_datetime(m["signup_date"], dayfirst=True,
                                  format="mixed", errors="coerce")       # blank → NaT
m.loc[(m["age"] < 18) | (m["age"] > 100), "age"] = np.nan
m["age"].isna().sum()                                                    # 3</pre><p>Note: <code>.str.title()</code> keeps the double space in “Nikhil  Joshi”. Add <code>.str.replace(r"\\s+", " ", regex=True)</code> to collapse it.</p>`},
{t:'groupby and pivot tables', time:'45 min', tool:'Google Colab', data:'sales',
 tasks:['Revenue by region, sorted high→low.','Orders, revenue and average order value per product with .agg().','Revenue per month.','A pivot_table of region × channel revenue.','Each region’s share of total revenue (%).'],
 sol:`<pre class="code">sales.groupby("region")["revenue"].sum().sort_values(ascending=False)
# South 547500, West 519900, East 448200, North 360400

sales.groupby("product").agg(orders=("order_id","count"),
                             revenue=("revenue","sum"),
                             aov=("revenue","mean")).sort_values("revenue", ascending=False)

sales.groupby("month")["revenue"].sum()      # May 2024 is highest: 636300
pd.pivot_table(sales, index="region", columns="channel", values="revenue", aggfunc="sum")
(sales.groupby("region")["revenue"].sum() / sales["revenue"].sum() * 100).round(1)
# South 29.2, West 27.7, East 23.9, North 19.2</pre>`},
{t:'Merge sales with customers', time:'45 min', tool:'Google Colab', data:'customers',
 tasks:['Load Customers. Merge it into sales on customer_id (inner). Check the row count.','Revenue by segment.','Top 5 customers by revenue with name and city.','Use a left merge from customers with indicator=True to find customers with no orders.'],
 sol:`<pre class="code">customers = pd.read_csv("customers.csv")
df = sales.merge(customers[["customer_id","name","city","segment"]], on="customer_id", how="inner")
len(df)                                           # 60
df.groupby("segment")["revenue"].sum()            # Business 461800, Consumer 1414200
df.groupby(["name","city"])["revenue"].sum().nlargest(5)
# Diya Iyer (Chennai) 215600, Kabir Khan (Patna) 184800, Meera Das (Mumbai) 175400 …

chk = customers.merge(sales[["customer_id"]].drop_duplicates(), on="customer_id",
                      how="left", indicator=True)
chk[chk["_merge"] == "left_only"]                 # C21, C22, C23</pre>`},
{t:'Charts in Python', time:'50 min', tool:'Google Colab', data:'sales',
 tasks:['Horizontal bar chart of revenue by region (sorted), with an insight title.','Line chart of monthly revenue with markers.','Histogram of order revenue. Describe its shape.','Box plot of revenue by channel with seaborn.','Save one chart as a PNG.'],
 sol:`<pre class="code">import matplotlib.pyplot as plt, seaborn as sns
sales.groupby("region")["revenue"].sum().sort_values().plot(kind="barh")
plt.title("South and West lead revenue"); plt.xlabel("Revenue (₹)"); plt.show()

sales.groupby(sales["month"].astype(str))["revenue"].sum().plot(marker="o")
plt.title("May was the standout month"); plt.show()

sns.histplot(sales["revenue"], bins=10); plt.show()      # strongly right-skewed
sns.boxplot(data=sales, x="channel", y="revenue"); plt.show()
plt.savefig("revenue_by_region.png", dpi=200, bbox_inches="tight")</pre>`},
{t:'Python Lab: 10 pandas challenges', time:'60–90 min', tool:'Python Lab (this site) or Colab', why:'Real pandas in your browser, checked automatically.',
 tasks:['Open the <a href="#/python">Python Lab</a>. The first load downloads Python (about 20 MB), so use Wi-Fi.','Solve all 10 challenges. Store each result in <code>answer</code> and press Check answer.','Re-solve challenges 4, 6 and 7 in Google Colab with the ShopSmart CSVs (Practice datasets page) and add a chart for each.'],
 sol:'<p>Model solutions are inside the lab. Checks: 3,000 orders, 211 cancelled, delivered revenue ₹5,90,79,749, top brands Samsung then Apple, UPI share 51.8%, 360 customers with 2+ delivered orders.</p>'}
],
project:{title:'Python exploratory data analysis (EDA)', time:'8–10 hours', level:'Intermediate',
 brief:'Do a full exploratory analysis of a real dataset in a Colab notebook: load, clean, explore, visualise and conclude. This is the most common take-home task in analyst interviews.',
 data:['Kaggle datasets: “Netflix movies and TV shows”, “Indian startup funding”, “IPL matches”, “Zomato restaurants” or “Superstore sales”','Or Our World in Data CSVs'],
 deliver:['A Colab/Jupyter notebook with text cells explaining each step','6+ charts with insight titles','A “Key findings” section at the top','Published on GitHub (notebook + README)'],
 steps:['Pick a dataset and write 5 questions.','Load and inspect: shape, info, describe, missing values.','Clean: duplicates, types, dates, missing values, text. Log each step.','Explore: groupby summaries, distributions, relationships.','Visualise the answers to your 5 questions.','Write key findings and recommendations at the top of the notebook.'],
 stretch:'Turn your cleaning steps into a function so the notebook works on next year’s data unchanged.'},
res:[
 {n:'Kaggle Learn: Python, Pandas & Data Visualization',u:'https://www.kaggle.com/learn',d:'Three short courses that match this module, done in free browser notebooks.',cert:'Free certificate'},
 {n:'freeCodeCamp: Data Analysis with Python',u:'https://www.freecodecamp.org/learn/data-analysis-with-python/',d:'Free certification: NumPy, pandas, matplotlib and seaborn, with 5 projects.',cert:'Free certificate'},
 {n:'CS50’s Introduction to Programming with Python',u:'https://cs50.harvard.edu/python/',d:'Harvard’s excellent Python course. Free certificate via OpenCourseWare (edX verified certificate is paid; skip it).',cert:'Free certificate'},
 {n:'IBM Cognitive Class: Python for Data Science',u:'https://cognitiveclass.ai/courses/python-for-data-science',d:'Free course with an IBM digital badge.',cert:'Free badge'},
 {n:'HackerRank Python (Basic) certification',u:'https://www.hackerrank.com/skills-verification',d:'Free timed test with a shareable certificate.',cert:'Free certificate'},
 {n:'pandas “10 minutes to pandas”',u:'https://pandas.pydata.org/docs/user_guide/10min.html',d:'The official quick tour, worth bookmarking.',cert:'Free'}],
quiz:[
 {q:'What does df.shape return?',o:['Column names','(rows, columns)','The first 5 rows','Data types'],a:1,why:'shape is a tuple of (number of rows, number of columns).'},
 {q:'Which line keeps rows where region is South AND units > 2?',o:['df[df.region == "South" and df.units > 2]','df[(df["region"] == "South") & (df["units"] > 2)]','df.where(region="South", units>2)','df["South"]["units"] > 2'],a:1,why:'Use & with brackets around each condition; Python’s “and” doesn’t work on whole columns.'},
 {q:'pd.merge(a, b, on="id", how="left") is equivalent to…',o:['INNER JOIN','LEFT JOIN','UNION','GROUP BY'],a:1,why:'how="left" keeps all rows from a, like SQL LEFT JOIN.'},
 {q:'df.groupby("region")["revenue"].sum() returns…',o:['One total for the whole table','Total revenue per region','Revenue sorted by region','The number of regions'],a:1,why:'groupby splits by region and sums revenue within each group.'},
 {q:'You get “NameError: name ’df’ is not defined”. Most likely cause?',o:['pandas isn’t installed','The cell that creates df hasn’t been run (or the kernel restarted)','The CSV is too big','A typo in a column name'],a:1,why:'Variables only exist after their cell runs in the current kernel session.'}]
});
