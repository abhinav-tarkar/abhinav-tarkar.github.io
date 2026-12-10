/* Module 2 — Spreadsheets for Analysis */
MOD({id:2, short:'Spreadsheets', title:'Spreadsheets for Analysis', weeks:'1.5 weeks',
tag:'Formulas, references, logic, lookups, text & dates, pivots and charts.',
intro:'Spreadsheets are the analyst’s everyday tool. Everything here works in both Google Sheets (free) and Microsoft Excel, and the thinking carries straight over to SQL and Python.',
outcomes:['Write formulas with relative and absolute references','Summarise data with SUM, AVERAGE, COUNT, MIN and MAX','Use IF, AND, OR and IFS to label data','Answer “how many / how much where…” with COUNTIFS and SUMIFS','Combine tables with XLOOKUP, VLOOKUP and INDEX/MATCH','Clean text and dates, sort, filter, highlight, pivot and chart your data'],
lab:demoSheet, labTitle:'Watch formulas work',
topics:[
{t:'Spreadsheet basics', at:'Cells, ranges and the formula bar',
 plain:'A spreadsheet is a grid. Every box (cell) has an address like B3, and a group of cells (a range) is written like B2:B5.',
 anim:{type:'grid',code:'xl',tables:[{id:'s',xl:true,cols:['Product','Units','Price'],rows:[['Phone',5,22000],['Laptop',1,55000],['Keyboard',3,1800],['Monitor',2,14000]]}],
  steps:[
   {say:'This is a sheet with a header row (row 1) and four rows of data. Columns are letters, rows are numbers.'},
   {hl:['s.1.1'],code:'B3',say:'Each cell has an address: column letter + row number. The highlighted cell is <b>B3</b>: column B, row 3. It holds 1.'},
   {hl:['s.0.1','s.1.1','s.2.1','s.3.1'],code:'B2:B5',say:'A <b>range</b> is a block of cells written <code>first:last</code>. <code>B2:B5</code> means every cell from B2 down to B5.'},
   {hl:['s.0.0','s.0.1','s.0.2','s.1.0','s.1.1','s.1.2'],code:'A2:C3',say:'Ranges can be rectangles too: <code>A2:C3</code> covers two rows and three columns.'},
   {hl:['s.h.0','s.h.1','s.h.2'],code:'=B2*C2',say:'Anything starting with <b>=</b> is a formula. The formula bar shows what’s really inside a cell, which may be different from what the cell displays.'},
   {hit:['s.h.0','s.h.1','s.h.2'],say:'Good habits: one header row, no blank rows, no merged cells, and use Freeze (View → Freeze → 1 row) so headers stay visible as you scroll.'}]},
 theory:`<h4>Key vocabulary</h4><ul><li><b>Workbook</b> = the file; <b>sheet/tab</b> = one grid inside it.</li><li><b>Cell</b> = one box (B3); <b>range</b> = a block (B2:B5); whole column = <code>B:B</code>.</li><li><b>Formula</b> starts with <code>=</code>; a <b>function</b> is a named formula like <code>SUM()</code>.</li></ul>
<h4>Shortcuts that save hours</h4><table class="tbl-simple"><tr><th>Shortcut</th><th>Action</th></tr><tr><td>Ctrl + Arrow</td><td>Jump to the edge of the data</td></tr><tr><td>Ctrl + Shift + Arrow</td><td>Select to the edge</td></tr><tr><td>Ctrl + Z / Ctrl + Y</td><td>Undo / redo</td></tr><tr><td>Ctrl + D</td><td>Fill down (copy the cell above)</td></tr><tr><td>F2</td><td>Edit cell (Excel)</td></tr><tr><td>Ctrl + Shift + L</td><td>Turn filters on/off (Excel)</td></tr></table><p>On a Mac, use Cmd instead of Ctrl.</p>
<h4>Formatting vs values</h4><p>Formatting changes how a number looks (₹22,000 or 22000.00), not the value itself. Store numbers as numbers, not as text. Text-numbers are left-aligned and won’t add up.</p>`,
 remember:['B3 = column B, row 3. B2:B5 = a range.','Formulas start with =.','Formatting changes appearance, not the stored value.']},

{t:'Formulas and cell references', at:'Relative vs absolute references',
 plain:'When you copy a formula, its references move with it (relative). Add $ signs to lock a reference so it always points to the same cell (absolute).',
 anim:{type:'grid',code:'xl',tables:[{id:'s',xl:true,cols:['Product','Units','Price','Revenue','Share'],rows:[['Phone',5,22000,'',''],['Laptop',1,55000,'',''],['Keyboard',3,1800,'',''],['Total','','','','']]}],
  steps:[
   {say:'We want each product’s revenue (units × price) and its share of the total.'},
   {code:'=B2*C2',hl:['s.0.1','s.0.2'],set:{'s.0.3':'110,000'},say:'In D2 we type <code>=B2*C2</code>. It multiplies 5 × 22,000 = 110,000.'},
   {code:'D3: =B3*C3    D4: =B4*C4',hl:['s.1.1','s.1.2','s.2.1','s.2.2'],set:{'s.1.3':'55,000','s.2.3':'5,400'},say:'Drag the formula down (or Ctrl+D). The references <b>shift</b> automatically: row 3 uses B3*C3. That’s a <b>relative reference</b>.'},
   {code:'=SUM(D2:D4)',hl:['s.0.3','s.1.3','s.2.3'],set:{'s.3.3':'170,400'},say:'D5 adds them up: <code>=SUM(D2:D4)</code> = 170,400.'},
   {code:'=D2/D5   copied down becomes   =D3/D6',hl:['s.3.3'],set:{'s.0.4':'64.6%','s.1.4':'#DIV/0!','s.2.4':'#DIV/0!'},bad:['s.1.4','s.2.4'],say:'Share = revenue ÷ total. But copying <code>=D2/D5</code> down gives <code>=D3/D6</code>, and D6 is empty, so you get <b>#DIV/0!</b>'},
   {code:'=D2/$D$5',hit:['s.3.3'],set:{'s.0.4':'64.6%','s.1.4':'32.3%','s.2.4':'3.2%'},say:'Fix it with <b>$</b>: <code>=D2/$D$5</code>. The $ locks column D and row 5, so every row divides by the same total. That’s an <b>absolute reference</b>.'},
   {hit:['s.0.4','s.1.4','s.2.4'],say:'Tip: press <b>F4</b> (Excel) while the cursor is on a reference to cycle through D5 → $D$5 → D$5 → $D5. Mixed references lock just the row or just the column.'}]},
 theory:`<table class="tbl-simple"><tr><th>Reference</th><th>When copied</th><th>Use for</th></tr><tr><td>A1</td><td>Column and row both move</td><td>Row-by-row calculations</td></tr><tr><td>$A$1</td><td>Nothing moves</td><td>A total, a tax rate, a target</td></tr><tr><td>A$1</td><td>Column moves, row locked</td><td>Header values in tables</td></tr><tr><td>$A1</td><td>Row moves, column locked</td><td>Multiplication grids</td></tr></table>
<h4>Operators</h4><p><code>+ - * /</code> for maths, <code>^</code> for powers, <code>&</code> to join text, and comparisons <code>= &lt;&gt; &gt; &lt; &gt;= &lt;=</code>. Brackets work like school maths: <code>=(B2+C2)*D2</code>.</p>
<h4>Common errors</h4><ul><li><b>#DIV/0!</b>: dividing by zero or an empty cell</li><li><b>#N/A</b>: a lookup didn’t find a match</li><li><b>#VALUE!</b>: maths on text</li><li><b>#REF!</b>: the formula points to a deleted cell</li><li><b>#NAME?</b>: a misspelled function name</li></ul>`,
 remember:['Relative references shift when copied; $ locks them.','Use $ for single cells that every row needs (totals, rates).','Read error codes: they tell you exactly what went wrong.']},

{t:'Core functions: SUM, AVERAGE, COUNT, MIN, MAX', at:'The five summary functions',
 plain:'Five functions answer most “give me the number” questions: total, average, how many, smallest and largest.',
 anim:{type:'grid',code:'xl',out:true,outLabel:'Answer',tables:[{id:'s',xl:true,cols:['Rep','Region','Sales'],rows:[['Asha','North',420],['Ben','South',310],['Chen','North',560],['Dana','East',290],['Eli','South',380],['Fatima','North',470]]}],
  steps:[
   {say:'Six sales reps and their monthly sales. Let’s summarise them with one function at a time.'},
   {code:'=SUM(C2:C7)',hl:['s..2'],out:'SUM → 2,430   (420+310+560+290+380+470)',say:'<b>SUM</b> adds every number in the range.'},
   {code:'=AVERAGE(C2:C7)',hl:['s..2'],out:'AVERAGE → 405   (2,430 ÷ 6)',say:'<b>AVERAGE</b> is the mean: total ÷ count.'},
   {code:'=COUNT(C2:C7)   vs   =COUNTA(A2:A7)',hl:['s..2'],out:'COUNT → 6 numbers      COUNTA → 6 non-empty cells',say:'<b>COUNT</b> counts cells with numbers; <b>COUNTA</b> counts any non-empty cell, so it’s handy for text columns.'},
   {code:'=MAX(C2:C7)',hit:['s.2.2'],out:'MAX → 560 (Chen)',say:'<b>MAX</b> finds the largest value…'},
   {code:'=MIN(C2:C7)',hit:['s.3.2'],out:'MIN → 290 (Dana)',say:'…and <b>MIN</b> the smallest. Together they give the range: 560 − 290 = 270.'},
   {code:'=ROUND(AVERAGE(C2:C7), 0)',out:'ROUND → 405',say:'Functions can be <b>nested</b>: the result of one becomes the input of another. Work inside-out when reading them.'}]},
 theory:`<p>Also useful: <code>MEDIAN</code> (middle value), <code>MODE</code> (most common), <code>LARGE(range,2)</code> (2nd largest), <code>SMALL</code>, <code>COUNTBLANK</code>, <code>ROUND(x,2)</code>, <code>SUMPRODUCT</code> (multiply then add, e.g. units × price in one go).</p>
<h4>Status bar trick</h4><p>Just select a range: the bottom-right of Excel or Sheets shows its sum, average and count instantly. Perfect for quick checks.</p>
<h4>Blank vs zero</h4><p>AVERAGE ignores blank cells but includes zeros. If a missing value is stored as 0, your average will be wrong. You’ll fix this in the Data Cleaning module.</p>`,
 remember:['SUM, AVERAGE, COUNT, MIN, MAX cover most summaries.','COUNT = numbers only; COUNTA = anything non-empty.','Blanks are ignored by AVERAGE; zeros are not.']},

{t:'Logical functions: IF, AND, OR, IFS', at:'Labelling rows with conditions',
 plain:'IF lets a formula make a decision: if a condition is true, return one thing, otherwise another. AND/OR combine conditions.',
 anim:{type:'grid',code:'xl',tables:[{id:'s',xl:true,cols:['Order','Amount','Channel','Size','Shipping'],rows:[[1001,110000,'Online','',''],[1002,88000,'Online','',''],[1003,66000,'Store','',''],[1004,5400,'Online','',''],[1005,9000,'Store','','']]}],
  steps:[
   {say:'Five orders. We want to label each order’s size and decide which ones get priority shipping.'},
   {code:'=IF(B2>=50000, "Large", "Small")',hl:['s..1'],set:{'s.0.3':'Large','s.1.3':'Large','s.2.3':'Large','s.3.3':'Small','s.4.3':'Small'},say:'<code>IF(test, value_if_true, value_if_false)</code>. If the amount is at least 50,000 → “Large”, otherwise “Small”.'},
   {code:'=IF(AND(B2>=50000, C2="Online"), "Priority", "Standard")',hl:['s..1','s..2'],set:{'s.0.4':'Priority','s.1.4':'Priority','s.2.4':'Standard','s.3.4':'Standard','s.4.4':'Standard'},say:'<b>AND</b> is true only when <i>all</i> conditions are true: large <i>and</i> online. Order 1003 is large but in-store, so it’s Standard.'},
   {code:'=IF(OR(B2>=100000, C2="Store"), "Check", "OK")',hl:['s..1','s..2'],out:null,set:{'s.0.4':'Check','s.1.4':'OK','s.2.4':'Check','s.3.4':'OK','s.4.4':'Check'},say:'<b>OR</b> is true when <i>any</i> condition is true: very large <i>or</i> in-store orders get checked.'},
   {code:'=IFS(B2>=80000,"High", B2>=20000,"Medium", TRUE,"Low")',hl:['s..1'],set:{'s.0.3':'High','s.1.3':'High','s.2.3':'Medium','s.3.3':'Low','s.4.3':'Low'},say:'<b>IFS</b> checks conditions in order and returns the first match. It’s cleaner than nesting IF inside IF. <code>TRUE</code> at the end catches everything else.'},
   {hit:['s..3'],say:'Order matters: always test the strictest condition first. If you checked ≥20,000 first, the 110,000 order would wrongly be “Medium”.'}]},
 theory:`<h4>Syntax</h4><ul><li><code>=IF(condition, if_true, if_false)</code></li><li><code>=AND(c1, c2, …)</code> TRUE if all are true</li><li><code>=OR(c1, c2, …)</code> TRUE if any is true</li><li><code>=NOT(c)</code> flips TRUE/FALSE</li><li><code>=IFS(c1,v1, c2,v2, …)</code> first true wins (Excel 2019+/365, Google Sheets)</li><li><code>=IFERROR(formula, fallback)</code> replaces errors with something friendly</li></ul>
<h4>Text in conditions</h4><p>Text goes in double quotes: <code>C2="Online"</code>. Comparisons aren’t case-sensitive in Excel/Sheets.</p>
<h4>Don’t hard-code thresholds</h4><p>Put 50,000 in a cell (say H1) and write <code>=IF(B2>=$H$1,…)</code>. When the business changes the threshold, you change one cell.</p>`,
 remember:['IF(test, yes, no).','AND = all true; OR = any true.','In IFS, put the strictest condition first.']},

{t:'Conditional counting and summing', at:'COUNTIF, SUMIF, SUMIFS, AVERAGEIF',
 plain:'COUNTIF and SUMIF answer “how many” and “how much” for rows that match a condition. The -IFS versions accept several conditions.',
 anim:{type:'grid',code:'xl',out:true,outLabel:'Answer',tables:[{id:'s',xl:true,cols:['Region','Channel','Revenue'],rows:[['South','Online',110000],['West','Store',66000],['South','Store',9000],['North','Online',44000],['South','Online',22000],['West','Online',55000],['North','Store',5400],['South','Online',3500]]}],
  steps:[
   {say:'Eight orders. Managers constantly ask questions like “how much did the South sell online?” Let’s answer them.'},
   {code:'=COUNTIF(A2:A9, "South")',hl:['s..0'],hit:['s.0.0','s.2.0','s.4.0','s.7.0'],out:'COUNTIF → 4 orders from South',say:'<b>COUNTIF(range, criteria)</b> counts cells that match. Four rows say South.'},
   {code:'=SUMIF(A2:A9, "South", C2:C9)',hit:['s.0','s.2','s.4','s.7'],out:'SUMIF → 144,500  (110,000 + 9,000 + 22,000 + 3,500)',say:'<b>SUMIF(criteria_range, criteria, sum_range)</b> adds revenue only on matching rows.'},
   {code:'=SUMIFS(C2:C9, A2:A9, "South", B2:B9, "Online")',hit:['s.0','s.4','s.7'],dim:['s.1','s.2','s.3','s.5','s.6'],out:'SUMIFS → 135,500  (South AND Online)',say:'<b>SUMIFS</b> takes several conditions, all of which must match. Note: the <b>sum range comes first</b> in SUMIFS.'},
   {code:'=AVERAGEIF(B2:B9, "Online", C2:C9)',hit:['s.0','s.3','s.4','s.5','s.7'],out:'AVERAGEIF → 46,900 average online order',say:'<b>AVERAGEIF</b> averages the matching rows: 234,500 ÷ 5 online orders = 46,900.'},
   {code:'=COUNTIFS(C2:C9, ">=50000")',hit:['s.0.2','s.1.2','s.5.2'],out:'COUNTIFS → 3 orders of 50,000 or more',say:'Criteria can be comparisons in quotes: <code>">=50000"</code>, <code>"<>Store"</code>, or wildcards like <code>"Lap*"</code>.'}]},
 theory:`<table class="tbl-simple"><tr><th>Function</th><th>Pattern</th></tr><tr><td>COUNTIF</td><td>=COUNTIF(range, criteria)</td></tr><tr><td>COUNTIFS</td><td>=COUNTIFS(range1, crit1, range2, crit2, …)</td></tr><tr><td>SUMIF</td><td>=SUMIF(range, criteria, sum_range)</td></tr><tr><td>SUMIFS</td><td>=SUMIFS(sum_range, range1, crit1, …)</td></tr><tr><td>AVERAGEIF(S)</td><td>same shape as SUMIF(S)</td></tr><tr><td>MAXIFS / MINIFS</td><td>=MAXIFS(max_range, range1, crit1, …)</td></tr></table>
<h4>Criteria cheat sheet</h4><ul><li>Exact: <code>"South"</code> · Not equal: <code>"&lt;&gt;South"</code></li><li>Numbers: <code>"&gt;100"</code>, <code>"&lt;=50"</code></li><li>From a cell: <code>"&gt;"&amp;H1</code></li><li>Wildcards: <code>"*phone*"</code> contains, <code>"A?"</code> one character</li></ul>
<p>These functions are the spreadsheet version of SQL’s <code>WHERE</code> + <code>COUNT/SUM</code>, which you’ll meet in Module 4.</p>`,
 remember:['COUNTIF/SUMIF = one condition; COUNTIFS/SUMIFS = many.','SUMIFS puts the sum range first.','Use quotes for comparisons: ">=50000".']},

{t:'Lookups: XLOOKUP, VLOOKUP, INDEX/MATCH', at:'Bringing data from another table',
 plain:'A lookup finds a value in one table and brings back related information, e.g. finding a customer’s name from their ID.',
 anim:{type:'grid',code:'xl',tables:[{id:'o',name:'orders',cols:['Order','Cust_ID','Amount','Name'],rows:[[1001,'C02',110000,''],[1003,'C20',66000,''],[1004,'C19',5400,''],[1009,'C99',1800,'']]},{id:'c',name:'customers',cols:['Cust_ID','Name'],rows:[['C02','Diya Iyer'],['C07','Vikram Singh'],['C19','Kavya Ghosh'],['C20','Imran Shah']]}],
  steps:[
   {say:'Orders only store a customer ID. The names live in a separate customers table. Let’s bring them across.'},
   {code:'=XLOOKUP(B2, customers!A:A, customers!B:B, "Not found")',hl:['o.0.1'],say:'<code>XLOOKUP(lookup_value, lookup_range, return_range, if_not_found)</code>: look for C02 in the customers’ ID column…'},
   {scan:['c.0.0'],hit:['c.0.0','c.0.1'],set:{'o.0.3':'Diya Iyer'},keep:false,say:'…found in the first row, so it returns the matching name from the Name column: <b>Diya Iyer</b>.'},
   {hl:['o.1.1'],scan:['c.0.0','c.1.0','c.2.0','c.3.0'],hit:['c.3.0','c.3.1'],set:{'o.1.3':'Imran Shah'},say:'Copied down, row 3 searches for C20. The lookup scans down the ID column until it matches.'},
   {hl:['o.2.1'],hit:['c.2.0','c.2.1'],set:{'o.2.3':'Kavya Ghosh'},say:'C19 → Kavya Ghosh.'},
   {hl:['o.3.1'],bad:['o.3.3'],set:{'o.3.3':'Not found'},say:'C99 isn’t in the customers table, so XLOOKUP returns our fallback “Not found”. Without it you’d see <b>#N/A</b>.'},
   {code:'=VLOOKUP(B2, customers!A:B, 2, FALSE)',hit:['o..3'],say:'Older <b>VLOOKUP</b> does the same: search the first column of a range and return column 2. Always use <b>FALSE</b> (exact match); the default can silently return wrong answers.'},
   {code:'=INDEX(customers!B:B, MATCH(B2, customers!A:A, 0))',hit:['o..3'],say:'<b>INDEX/MATCH</b> works in every version: MATCH finds the row number, INDEX returns the value from that row. Unlike VLOOKUP, it can look left.'}]},
 theory:`<table class="tbl-simple"><tr><th>Function</th><th>Pros</th><th>Cons</th></tr><tr><td>XLOOKUP</td><td>Simple, exact match by default, built-in “not found”, can look left</td><td>Not in Excel 2016/2019</td></tr><tr><td>VLOOKUP</td><td>Works everywhere, very common in jobs</td><td>Lookup column must be first; breaks if columns are inserted; needs FALSE</td></tr><tr><td>INDEX/MATCH</td><td>Flexible, works everywhere</td><td>Two functions to learn</td></tr></table>
<h4>Lookup checklist</h4><ul><li>IDs must match exactly: “C02” ≠ “C02 ” (trailing space) ≠ “c02”. Clean with TRIM first.</li><li>Numbers stored as text won’t match real numbers.</li><li>Duplicates in the lookup column: only the first match is returned.</li><li>Wrap with <code>IFERROR()</code> to handle missing values gracefully.</li></ul>
<p>Lookups are the spreadsheet version of SQL JOINs (Module 4).</p>`,
 remember:['XLOOKUP(value, where_to_look, what_to_return, if_not_found).','VLOOKUP needs FALSE for exact match.','#N/A means “not found”: check spaces and data types.']},

{t:'Text and date functions', at:'Cleaning text and extracting date parts',
 plain:'Text functions tidy messy names and codes; date functions pull out the year, month or weekday so you can group by them.',
 anim:{type:'grid',code:'xl',tables:[{id:'s',xl:true,min:520,cols:['Raw name','Clean name','Order date','Month','Store code','City'],rows:[[' aarav SHARMA ','','2024-05-18','','MUM-0042',''],['diya  iyer','','2024-01-09','','CHE-0107',''],['KABIR khan ','','2024-02-28','','PAT-0013','']]}],
  steps:[
   {say:'Real data arrives messy: extra spaces, random capitals, codes with several pieces of information squashed together.'},
   {code:'=TRIM(A2)',hl:['s..0'],say:'<b>TRIM</b> removes spaces at the start and end, and turns double spaces into single ones.'},
   {code:'=PROPER(TRIM(A2))',set:{'s.0.1':'Aarav Sharma','s.1.1':'Diya Iyer','s.2.1':'Kabir Khan'},hit:['s..1'],say:'<b>PROPER</b> capitalises each word. Nested with TRIM, it fixes all three names. (UPPER and LOWER also exist.)'},
   {code:'=TEXT(C2, "mmm")',hl:['s..2'],set:{'s.0.3':'May','s.1.3':'Jan','s.2.3':'Feb'},say:'<b>TEXT(date, format)</b> shows a date in any format: "mmm" = short month, "yyyy" = year, "ddd" = weekday.'},
   {code:'=LEFT(E2, 3)',hl:['s..4'],set:{'s.0.5':'MUM','s.1.5':'CHE','s.2.5':'PAT'},say:'<b>LEFT(text, n)</b> takes the first n characters, so the city code is extracted. RIGHT and MID work the same way from other positions.'},
   {code:'=B2 & " (" & F2 & ")"',hit:['s..1','s..5'],say:'<b>&</b> (or CONCAT/TEXTJOIN) joins text: “Aarav Sharma (MUM)”. Useful for labels and unique keys.'},
   {code:'=YEAR(C2)   =MONTH(C2)   =WEEKDAY(C2)   =C2+30   =TODAY()-C2',hit:['s..2'],say:'Dates are really numbers (days since 1900), so you can add days or subtract dates to get the number of days between them.'}]},
 theory:`<h4>Text functions</h4><table class="tbl-simple"><tr><td>TRIM</td><td>Remove extra spaces</td></tr><tr><td>PROPER / UPPER / LOWER</td><td>Fix capitalisation</td></tr><tr><td>LEFT / RIGHT / MID</td><td>Extract part of the text</td></tr><tr><td>LEN</td><td>Number of characters</td></tr><tr><td>FIND / SEARCH</td><td>Position of a character (e.g. the “-”)</td></tr><tr><td>SUBSTITUTE</td><td>Replace text: =SUBSTITUTE(A2,"NYC","New York")</td></tr><tr><td>TEXTJOIN / CONCAT / &</td><td>Combine text</td></tr><tr><td>SPLIT (Sheets) / Text to Columns</td><td>Split one column into several</td></tr></table>
<h4>Date functions</h4><table class="tbl-simple"><tr><td>TODAY() / NOW()</td><td>Current date / date-time</td></tr><tr><td>YEAR / MONTH / DAY / WEEKDAY</td><td>Parts of a date</td></tr><tr><td>EOMONTH(date,0)</td><td>Last day of that month (great for monthly grouping)</td></tr><tr><td>DATEDIF(start,end,"d"/"m"/"y")</td><td>Difference in days, months or years</td></tr><tr><td>NETWORKDAYS</td><td>Working days between dates</td></tr><tr><td>DATE(y,m,d)</td><td>Build a date from parts</td></tr></table>
<p>If a date is left-aligned, it’s probably text, not a real date. Convert it with DATEVALUE or by fixing the format.</p>`,
 remember:['=PROPER(TRIM(A2)) fixes most messy names.','TEXT(date,"mmm") gives a month label.','Dates are numbers: subtract them to get days between.']},

{t:'Sort, filter, conditional formatting and validation', at:'Finding what matters fast',
 plain:'Sorting puts rows in order, filters hide what you don’t need, and conditional formatting colours cells that meet a rule, so patterns jump out.',
 anim:{type:'grid',tables:[{id:'s',name:'sales',cols:['Product','Region','Revenue'],rows:[['Phone','South',110000],['Keyboard','East',9000],['Laptop','West',165000],['Monitor','South',70000],['Backpack','North',7500],['Phone','North',88000]]}],
  steps:[
   {say:'Six products in no particular order. Which matter most?'},
   {order:{s:[2,0,5,3,1,4]},hl:['s..2'],say:'<b>Sort</b> by Revenue, largest to smallest (Data → Sort range). Always select the whole table so rows stay together.'},
   {keep:true,dim:['s.1','s.2','s.4','s.5'],hit:['s.0.1','s.3.1'],say:'<b>Filter</b> Region = South: other rows are hidden, not deleted. Clear the filter and they come back.'},
   {hit:['s.0.2','s.2.2','s.3.2','s.5.2'],say:'<b>Conditional formatting</b>: highlight Revenue ≥ 50,000. Your eye goes straight to the big orders.'},
   {bad:['s.1.2','s.4.2'],say:'Add a second rule for the small ones (< 10,000) in red. Colour scales and data bars also work well for quick comparisons.'},
   {hl:['s..1'],say:'<b>Data validation</b> (Data → Data validation) limits a column to a dropdown list like North/South/East/West, preventing typos at the source.'}]},
 theory:`<h4>Sorting tips</h4><ul><li>Sort by several levels: Region A→Z, then Revenue largest→smallest.</li><li>Sort a copy if the original order matters (e.g. entry order).</li></ul>
<h4>Filters vs views</h4><p>Filters hide rows for everyone looking at the sheet. In Google Sheets, <b>Filter views</b> let each person filter without disturbing others.</p>
<h4>Conditional formatting ideas</h4><ul><li>Highlight duplicates (custom formula <code>=COUNTIF($A:$A,A2)>1</code>)</li><li>Colour scale from red (low) to green (high)</li><li>Highlight a whole row: custom formula <code>=$C2>=50000</code> applied to A2:C100</li><li>Flag blanks: <code>=ISBLANK(B2)</code></li></ul>
<h4>Remove duplicates</h4><p>Data → Data cleanup → Remove duplicates (Sheets) or Data → Remove Duplicates (Excel). Always do it on a copy and note how many rows were removed.</p>`,
 remember:['Select the whole table before sorting.','Filters hide; they don’t delete.','Validation prevents bad data from being typed in.']},

{t:'Pivot tables', at:'Summaries in seconds',
 plain:'A pivot table groups rows and summarises them (sum, count, average) by drag-and-drop, with no formulas needed.',
 anim:{type:'grid',out:true,outLabel:'Pivot table',tables:[{id:'s',name:'source data',cols:['Region','Channel','Revenue'],rows:[['South','Online',110000],['West','Store',66000],['South','Store',9000],['North','Online',44000],['South','Online',22000],['West','Online',55000],['North','Store',5400],['South','Online',3500]]}],
  steps:[
   {say:'The same eight orders. A manager asks: “What’s revenue by region?” A pivot table answers it in seconds.'},
   {hl:['s..0'],say:'Insert → Pivot table. Drag <b>Region</b> into <b>Rows</b>: the pivot makes one row for each unique region.'},
   {hl:['s..2'],out:{cols:['Region','SUM of Revenue'],rows:[['South',144500],['West',121000],['North',49400],['Grand total',314900]]},say:'Drag <b>Revenue</b> into <b>Values</b> (summarised by SUM). Done: totals per region plus a grand total.'},
   {hl:['s..1'],out:{cols:['Region','Online','Store','Total'],rows:[['South',135500,9000,144500],['West',55000,66000,121000],['North',44000,5400,49400],['Total',234500,80400,314900]]},say:'Drag <b>Channel</b> into <b>Columns</b> to get a cross-tab: West is the only region selling more in-store than online.'},
   {out:{cols:['Region','Orders','Avg revenue'],rows:[['South',4,36125],['West',2,60500],['North',2,24700]]},say:'Change “Summarise by” to COUNT or AVERAGE for different questions. Same data, new answer, no formulas.'},
   {say:'Pivots are the spreadsheet version of SQL’s <code>GROUP BY</code>. Remember to <b>refresh</b> the pivot (Excel) when the source data changes.'}]},
 theory:`<h4>The four areas</h4><table class="tbl-simple"><tr><td>Rows</td><td>Categories down the side (Region)</td></tr><tr><td>Columns</td><td>Categories across the top (Channel)</td></tr><tr><td>Values</td><td>What to calculate (SUM of Revenue, COUNT of Orders)</td></tr><tr><td>Filters</td><td>Limit the data (only 2024, only Electronics)</td></tr></table>
<h4>Pivot best practices</h4><ul><li>Source data must be tidy: one header row, no blank rows or merged cells.</li><li>Group dates by month or quarter (right-click → Group in Excel; “Create pivot date group” in Sheets).</li><li>Show values as “% of grand total” to compare shares.</li><li>Add <b>slicers</b> (Excel) for clickable filters, a mini-dashboard.</li><li>Use a <b>calculated field</b> for metrics like average order value.</li></ul>`,
 remember:['Rows = groups, Values = calculation, Columns = split, Filters = limit.','Pivot = GROUP BY without code.','Refresh pivots when data changes.']},

{t:'Charts in spreadsheets', at:'From pivot to picture',
 plain:'Select your summary, insert a chart, then tidy it: sort the bars, add a clear title, remove clutter.',
 anim:{type:'chart',kind:'bar',cats:['South','West','North'],vals:[144500,121000,49400],fmt:'k',
  steps:[
   {say:'Select the pivot’s Region and Revenue columns, then Insert → Chart. Sheets and Excel suggest a column chart.'},
   {hl:[0],say:'Bar and column charts compare categories. South is clearly the biggest region.'},
   {title:'South brings in nearly half of revenue',hl:[0],note:'46% of total',say:'Replace the default title (“SUM of Revenue”) with the <b>insight</b>. A good title tells the reader what to see.'},
   {kind:'line',cats:['Jan','Feb','Mar','Apr','May','Jun'],vals:[305.9,243.6,335,165.1,636.3,190.1],title:'Monthly revenue (₹ thousands)',fmt:'1',hl:[4],say:'For trends over time, use a <b>line chart</b>. This is our practice sales data by month: May was a big spike.'},
   {title:'May’s spike came from a few large electronics orders',hl:[4],note:'5 orders ≥ ₹50k',say:'Charts raise questions as well as answering them. A spike like this is your cue to dig into the rows behind it (diagnostic analysis).'}]},
 theory:`<h4>Quick chart guide</h4><table class="tbl-simple"><tr><td>Compare categories</td><td>Bar / column (sorted)</td></tr><tr><td>Change over time</td><td>Line</td></tr><tr><td>Part of a whole (2–4 parts)</td><td>Pie / donut, or 100% stacked bar</td></tr><tr><td>Relationship between two numbers</td><td>Scatter</td></tr><tr><td>Distribution of values</td><td>Histogram</td></tr></table>
<h4>Tidy every chart</h4><ul><li>Title that states the takeaway</li><li>Label axes and units (₹, %, thousands)</li><li>Delete unneeded legends, gridlines and 3D effects</li><li>Use one highlight colour; grey for the rest</li></ul>
<p>Module 7 covers visualisation in depth; this is enough to build your first workbook.</p>`,
 remember:['Bars compare, lines show trends.','Titles should state the insight.','Less clutter = clearer message.']},
{t:'Dynamic arrays and Power Query', at:'UNIQUE, FILTER, SORT and repeatable cleaning',
 plain:'Modern Excel and Google Sheets formulas can return whole lists that “spill” into neighbouring cells. Power Query records cleaning steps so you can repeat them with one click.',
 anim:{type:'grid',code:'xl',out:true,outLabel:'Spilled result',tables:[{id:'s',xl:true,cols:['Region','Product','Revenue'],rows:[['South','Phone',110000],['West','Laptop',165000],['South','Keyboard',9000],['North','Phone',88000],['East','Monitor',70000],['West','Backpack',7500]]}],
  steps:[
   {say:'Six orders. Older formulas return one value per cell. Dynamic-array formulas return a whole table from a single formula.'},
   {code:'=UNIQUE(A2:A7)',hl:['s..0'],out:{cols:['Region'],rows:[['South'],['West'],['North'],['East']]},say:'<b>UNIQUE</b> lists each value once. The result “spills” down automatically: no dragging, and it updates when data changes.'},
   {code:'=FILTER(A2:C7, C2:C7 > 50000)',hit:['s.0','s.1','s.3','s.4'],dim:['s.2','s.5'],out:{cols:['Region','Product','Revenue'],rows:[['South','Phone',110000],['West','Laptop',165000],['North','Phone',88000],['East','Monitor',70000]]},say:'<b>FILTER</b> returns every row that meets a condition: a live, formula-based filter (like SQL WHERE).'},
   {code:'=SORT(FILTER(A2:C7, C2:C7 > 50000), 3, -1)',out:{cols:['Region','Product','Revenue'],rows:[['West','Laptop',165000],['South','Phone',110000],['North','Phone',88000],['East','Monitor',70000]]},say:'Nest them: <b>SORT</b>(…, column 3, −1 = descending) ranks the filtered rows. Add <code>TAKE(…, 3)</code> in Excel 365 for a top 3.'},
   {code:'Power Query → Applied steps:\n1 Source: monthly_sales.csv   2 Trim text   3 Change type → Date\n4 Remove duplicates   5 Unpivot months   6 Close & Load',out:'Next month: drop the new file in the folder → Data → Refresh All → done.',say:'<b>Power Query</b> (Data → Get Data in Excel; also built into Power BI) records every cleaning step. When new data arrives, <b>Refresh</b> re-runs them all, which turns hours of monthly copy-paste into seconds.'}]},
 theory:`<h4>Dynamic-array functions</h4><table class="tbl-simple"><tr><td>UNIQUE(range)</td><td>Distinct values</td></tr><tr><td>FILTER(range, condition)</td><td>Rows meeting a condition (combine with * for AND, + for OR)</td></tr><tr><td>SORT / SORTBY</td><td>Sorted copy of a range</td></tr><tr><td>SEQUENCE</td><td>A list of numbers (e.g. day numbers)</td></tr><tr><td>XLOOKUP</td><td>Can return several columns at once</td></tr><tr><td>TAKE / DROP / CHOOSECOLS (Excel 365)</td><td>Top N rows, remove rows, pick columns</td></tr><tr><td>QUERY (Google Sheets)</td><td>SQL-like: =QUERY(A1:C100,"select A, sum(C) group by A")</td></tr></table>
<p>Available in Excel 365/2021+ and Google Sheets. A <b>#SPILL!</b> error means something is blocking the cells the result needs.</p>
<h4>Power Query essentials</h4><ul><li>Get data from files, folders (combine 12 monthly files at once), databases and the web</li><li>Every action becomes an “applied step” you can edit or delete</li><li>Common steps: remove columns, change types, trim/clean, split columns, fill down, unpivot, merge queries (joins), append queries (stack)</li><li>Load the result to a sheet, or to the Data Model for pivots</li></ul>
<p>Power Query is in Excel for Windows (and newer Mac versions) and inside Power BI Desktop, which is free on Windows. The skill transfers directly to Power BI.</p>`,
 remember:['UNIQUE, FILTER and SORT return whole live tables.','QUERY in Google Sheets is SQL inside a spreadsheet.','Power Query = recorded, repeatable cleaning: Refresh instead of redo.']}
],
ex:[
{t:'Formulas and references', time:'45 min', tool:'Google Sheets', data:'sales', why:'Build the habit of calculated columns and locking totals with $.',
 tasks:['Load Sales orders into a new sheet.','In J1 type <b>revenue</b>. In J2 write a formula for units × unit_price and fill it down to row 61.','In L1 type “Total revenue” and in M1 calculate the total of column J.','In K1 type <b>share</b>. In K2 calculate each order’s share of the total using an absolute reference, fill down, and format as %.','Check: do the shares add up to 100%?'],
 hint:'Revenue: =G2*H2. Share: divide by $M$1 so it doesn’t move when copied.',
 sol:`<p><code>J2: =G2*H2</code> → fill down. <code>M1: =SUM(J2:J61)</code> → <b>1,876,000</b>. <code>K2: =J2/$M$1</code> → fill down, Format → Number → Percent. <code>=SUM(K2:K61)</code> = 100%.</p>`},
{t:'Summary statistics with functions', time:'40 min', tool:'Google Sheets', data:'sales',
 tasks:['Using your revenue column, calculate: total revenue, number of orders, average order value, largest and smallest order.','Find the total units sold and the average units per order (round to 2 decimals).','Use MEDIAN on revenue. Is it higher or lower than the average? What does that suggest?','Use LARGE to find the 2nd and 3rd largest orders.'],
 hint:'COUNT(A2:A61) counts orders; ROUND(AVERAGE(G2:G61),2) for average units.',
 sol:`<p>Total revenue <b>1,876,000</b> · orders <b>60</b> · average order value <b>31,266.67</b> · largest <b>165,000</b> (order 1017, 3 laptops) · total units <b>139</b> · average units <b>2.32</b>. The median is well below the average, because a few very large orders pull the mean up (right-skewed data, covered in Module 3).</p>`},
{t:'Label orders with IF, AND, OR', time:'40 min', tool:'Google Sheets', data:'sales',
 tasks:['Add a column <b>size</b>: “Large” if revenue ≥ 50,000, else “Small”. How many Large orders are there?','Add <b>priority</b>: “Yes” if the order is Online AND Electronics.','Add <b>tier</b> with IFS: High (≥ 50,000), Medium (≥ 10,000), Low (otherwise).','Put the 50,000 threshold in its own cell and reference it with $.'],
 hint:'Count labels with =COUNTIF(L2:L61,"Large").',
 sol:`<p><code>=IF(J2>=50000,"Large","Small")</code> → <b>14 Large</b> orders. <code>=IF(AND(I2="Online",F2="Electronics"),"Yes","No")</code> → <b>20</b> Yes. <code>=IFS(J2>=50000,"High",J2>=10000,"Medium",TRUE,"Low")</code>. With the threshold in a cell (e.g. P1): <code>=IF(J2>=$P$1,"Large","Small")</code>.</p>`},
{t:'COUNTIFS and SUMIFS reports', time:'45 min', tool:'Google Sheets', data:'sales',
 tasks:['Build a small report table: one row per region (North, South, East, West).','For each region calculate number of orders (COUNTIF) and revenue (SUMIF).','Add two columns: Online revenue and Store revenue (SUMIFS).','Which region relies most on in-store sales?'],
 hint:'=SUMIFS($J$2:$J$61,$D$2:$D$61,P2,$I$2:$I$61,"Online"), where P2 holds the region name.',
 sol:`<table class="tbl-simple"><tr><th>Region</th><th>Orders</th><th>Revenue</th><th>Online</th><th>Store</th></tr><tr><td>South</td><td>18</td><td>547,500</td><td>456,100</td><td>91,400</td></tr><tr><td>West</td><td>15</td><td>519,900</td><td>283,500</td><td>236,400</td></tr><tr><td>East</td><td>16</td><td>448,200</td><td>273,000</td><td>175,200</td></tr><tr><td>North</td><td>11</td><td>360,400</td><td>310,400</td><td>50,000</td></tr></table><p><b>West</b> relies most on stores (about 45% of its revenue).</p>`},
{t:'Join two tables with lookups', time:'45 min', tool:'Google Sheets', data:'customers',
 tasks:['Load Customers into a second tab named <b>customers</b>.','In the sales tab, add <b>customer_name</b> using XLOOKUP (or VLOOKUP with FALSE).','Add <b>segment</b> the same way.','Use SUMIF to find total revenue for Business vs Consumer customers.','Bonus: try INDEX/MATCH for the name column and confirm you get the same result.'],
 hint:'=XLOOKUP(C2, customers!A:A, customers!B:B, "Not found")',
 sol:`<p><code>=XLOOKUP(C2,customers!A:A,customers!B:B,"Not found")</code>, or <code>=VLOOKUP(C2,customers!A:F,2,FALSE)</code>. Segment: return column E (5th). Revenue: Consumer <b>1,414,200</b>, Business <b>461,800</b>. INDEX/MATCH: <code>=INDEX(customers!B:B,MATCH(C2,customers!A:A,0))</code>.</p>`},
{t:'Text and date practice', time:'40 min', tool:'Google Sheets', data:'sales',
 tasks:['Add a <b>month</b> column with =TEXT(B2,"mmm") and a <b>month_num</b> column with =MONTH(B2).','Add a <b>weekday</b> column with =TEXT(B2,"ddd"). Which weekday has the most orders?','Build a unique label: product & " – " & region (e.g. “Phone – South”).','Load Messy customers into another tab and clean the name column with PROPER(TRIM()).'],
 hint:'If TEXT returns the same date, the cell is text, not a date: use DATEVALUE(B2) first.',
 sol:`<p><code>=TEXT(B2,"mmm")</code>, <code>=MONTH(B2)</code>, <code>=TEXT(B2,"ddd")</code>, then COUNTIF on the weekday column to compare. Label: <code>=E2&" – "&D2</code>. Names: <code>=PROPER(TRIM(B2))</code> turns “ aarav sharma” into “Aarav Sharma” and “Nikhil  Joshi” into “Nikhil Joshi”.</p>`},
{t:'Pivot tables and your first chart', time:'60 min', tool:'Google Sheets', data:'sales',
 tasks:['Insert a pivot table: Rows = region, Values = SUM of revenue. Sort descending.','Make a second pivot: Rows = month (use your month_num column), Values = SUM of revenue.','Add Columns = channel to the region pivot.','Create a bar chart from the region pivot and a line chart from the month pivot.','Give each chart a title that states the insight.'],
 sol:`<p>Region: South 547,500 · West 519,900 · East 448,200 · North 360,400. Month: Jan 305,900 · Feb 243,600 · Mar 335,000 · Apr 165,100 · May 636,300 · Jun 190,100. Example titles: “South and West lead revenue”, “May was our best month by far”.</p>`},
{t:'Dynamic arrays practice', time:'40 min', tool:'Google Sheets', data:'sales',
 tasks:['In a new tab, list the distinct products with =UNIQUE().','Use FILTER to show every order with revenue ≥ 50,000 (add your revenue column first). How many rows spill?','Wrap it in SORT to rank those orders by revenue, highest first.','Google Sheets: use =QUERY() to get revenue by region in one formula.'],
 hint:'=QUERY(A1:J61, "select D, sum(J) group by D order by sum(J) desc", 1)',
 sol:`<p><code>=UNIQUE(E2:E61)</code> → 6 products. <code>=FILTER(A2:J61, J2:J61>=50000)</code> → <b>14 rows</b>. <code>=SORT(FILTER(A2:J61, J2:J61>=50000), 10, FALSE)</code> ranks them (two laptop orders of ₹1,65,000 on top). QUERY gives South 547,500 · West 519,900 · East 448,200 · North 360,400.</p>`}
],
project:{title:'Sales performance workbook', time:'4–6 hours', level:'Beginner',
 brief:'Turn the raw sales and customer data into a clean, well-organised workbook that a store manager could use every week.',
 data:['Practice datasets: <b>Sales orders</b> + <b>Customers</b>','Optional: any retail dataset from Kaggle'],
 deliver:['A Google Sheet with tabs: raw data, clean data, analysis, dashboard','3 pivot tables and 3 charts with insight titles','A “Summary” box with 5 key findings in plain English'],
 steps:['Copy raw data into a “raw” tab and never edit it.','Build a “clean” tab with revenue, month, size label and customer name (lookup).','Answer: revenue by region, by month, by product; top 5 customers; online vs store.','Create a one-screen “dashboard” tab: KPIs at top (total revenue, orders, average order value), charts below.','Write 5 findings and one recommendation.','Share the sheet as “view only” and add the link to your portfolio.'],
 stretch:'Add a dropdown (data validation) to pick a region, and make the KPIs update with SUMIFS.'},
res:[
 {n:'Google Sheets function list',u:'https://support.google.com/docs/table/25273',d:'Official list of every Sheets function, with examples.',cert:'Free'},
 {n:'Microsoft Excel help & learning',u:'https://support.microsoft.com/excel',d:'Free official Excel training videos and guides.',cert:'Free'},
 {n:'GCFGlobal: Excel tutorials',u:'https://edu.gcfglobal.org/en/excel/',d:'Very beginner-friendly free lessons from basics to pivots.'},
 {n:'Exceljet formula library',u:'https://exceljet.net/formulas',d:'Hundreds of clearly explained formula examples.'},
 {n:'Great Learning Academy: Excel & pivot courses',u:'https://www.mygreatlearning.com/academy',d:'Free video courses. Note: many certificates here now cost money; the learning is free.',cert:'Free learning · paid cert'}],
quiz:[
 {q:'You copy =B2*$C$1 from row 2 to row 3. What does it become?',o:['=B3*$C$2','=B3*$C$1','=B2*$C$1','=C3*$C$1'],a:1,why:'B2 is relative so it shifts to B3; $C$1 is absolute and stays fixed.'},
 {q:'Which formula adds revenue (column C) only where region (A) is “South” and channel (B) is “Online”?',o:['=SUMIF(A:A,"South",C:C)','=SUMIFS(C:C,A:A,"South",B:B,"Online")','=COUNTIFS(A:A,"South",B:B,"Online")','=SUM(C:C,"South","Online")'],a:1,why:'SUMIFS takes the sum range first, then pairs of criteria ranges and criteria.'},
 {q:'A VLOOKUP returns a wrong but plausible value. What’s the most likely cause?',o:['The 4th argument was left out or TRUE (approximate match)','The sheet is too large','You used $ signs','The column is sorted'],a:0,why:'Without FALSE, VLOOKUP uses approximate match and can return a nearby, wrong row.'},
 {q:'What does =PROPER(TRIM(" riya  SEN ")) return?',o:['RIYA SEN','Riya  Sen','Riya Sen','riya sen'],a:2,why:'TRIM removes outer spaces and doubles; PROPER capitalises each word.'},
 {q:'Which tool groups data and summarises it without writing formulas?',o:['Conditional formatting','Pivot table','Data validation','Freeze panes'],a:1,why:'Pivot tables group rows and aggregate values by drag-and-drop.'}]
});
