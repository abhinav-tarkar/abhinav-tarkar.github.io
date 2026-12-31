/* Module 7 — Data Visualisation */
MOD({id:7, short:'Data Visualisation', title:'Data Visualisation', weeks:'1 week',
tag:'Choosing charts, comparisons, trends, parts of a whole, distributions, colour and honesty.',
intro:'A good chart makes the insight obvious in five seconds; a bad one hides it or misleads. Here you’ll learn to pick the right chart for the question and design it so people understand it immediately, in any tool.',
outcomes:['Pick the right chart for any analytical question','Design clear bar and line charts (sorting, zero baselines, direct labels)','Know when pie/donut charts work, and when to avoid them','Show distributions and relationships with histograms, box plots and scatter plots','Use colour and highlighting with purpose, accessibly','Spot and avoid misleading charts'],
lab:demoCharts, labTitle:'Question → chart',
topics:[
{t:'Choosing the right chart', at:'Sort questions into chart types',
 plain:'Start from the question, not the chart menu. Comparing, showing change, showing parts, showing spread and showing relationships each have a best chart.',
 anim:{type:'sort',buckets:[{t:'Bar',s:'compare categories'},{t:'Line',s:'change over time'},{t:'Histogram / box',s:'distribution'},{t:'Scatter',s:'relationship'}],
  items:[{t:'Which region sells most?',b:0},{t:'How did sign-ups change this year?',b:1},{t:'How are delivery times spread?',b:2},{t:'Does ad spend relate to sales?',b:3},{t:'Top 10 products by revenue',b:0},{t:'Daily website visits',b:1},{t:'Are there outlier salaries?',b:2},{t:'Price vs rating of phones',b:3}],
  steps:[
   {say:'Eight real questions an analyst might get. Each belongs to one chart family. Let’s sort them.'},
   {move:[0,4],say:'Comparing amounts across categories (regions, products) → <b>bar chart</b>. The most useful chart there is.'},
   {move:[1,5],say:'Anything over time (days, months, years) → <b>line chart</b>. Time runs left to right.'},
   {move:[2,6],say:'How values are spread, and whether there are outliers → <b>histogram</b> or <b>box plot</b>.'},
   {move:[3,7],say:'Whether two numbers move together → <b>scatter plot</b>.'},
   {on:[0,1,2,3],keep:true,say:'Missing: “share of the whole” (donut/pie or stacked bar) and “where” (maps). If a table of exact numbers answers the question better, use a table. That’s fine too!'}]},
 theory:`<table class="tbl-simple"><tr><th>Question</th><th>Chart</th></tr><tr><td>Compare categories</td><td>Bar (horizontal if labels are long), dot plot</td></tr><tr><td>Change over time</td><td>Line; column for few periods</td></tr><tr><td>Part of a whole</td><td>Donut/pie (2–4 parts), stacked or 100% bar, treemap</td></tr><tr><td>Distribution</td><td>Histogram, box plot</td></tr><tr><td>Relationship</td><td>Scatter, bubble</td></tr><tr><td>Two categories at once</td><td>Heatmap, grouped bar</td></tr><tr><td>Geography</td><td>Filled map (choropleth), symbol map</td></tr><tr><td>Exact values to look up</td><td>Table (with conditional formatting)</td></tr><tr><td>Single key number</td><td>Big number / KPI card</td></tr></table>
<p>Useful free references: <a href="https://www.data-to-viz.com" target="_blank" rel="noopener">From Data to Viz</a> and the <a href="https://datavizcatalogue.com" target="_blank" rel="noopener">Data Viz Catalogue</a>.</p>`,
 remember:['Question first, chart second.','Compare → bar; time → line; spread → histogram/box; relationship → scatter.','A table is fine when people need exact numbers.']},

{t:'Bar charts done right', at:'Comparing products',
 plain:'Bar charts compare quantities by length. Sorting the bars, starting at zero and labelling directly make them instantly readable.',
 anim:{type:'chart',kind:'bar',cats:['Backpack','Headph.','Keyboard','Laptop','Monitor','Phone'],vals:[45,49,63,385,168,1166],yl:'₹ thousands',
  steps:[
   {say:'Revenue by product from our sales data, as the chart tool first draws it: alphabetical order. You have to hunt for the ranking.'},
   {cats:['Phone','Laptop','Monitor','Keyboard','Headph.','Backpack'],vals:[1166,385,168,63,49,45],say:'<b>Sort</b> by value, largest first. Now the ranking reads instantly left to right.'},
   {cats:['Phone','Laptop','Monitor','Keyboard','Headph.','Backpack'],vals:[1166,385,168,63,49,45],hl:[0],title:'Phones bring in 62% of revenue',say:'Highlight what matters in one strong colour, keep the rest soft, and use a <b>title that states the insight</b>.'},
   {cats:['Phone','Laptop','Monitor','Keyboard','Headph.','Backpack'],vals:[1166,385,168,63,49,45],hl:[0],gray:true,title:'Phones bring in 62% of revenue',say:'Even stronger: grey for context, colour only for the story. The eye goes exactly where you want it.'},
   {cats:['Phone','Laptop','Monitor','Keyboard','Headph.','Backpack'],vals:[1166,385,168,63,49,45],hl:[0],gray:true,title:'Phones bring in 62% of revenue',note:'Bars always start at 0',say:'Rules: bars start at <b>zero</b> (length is the value), use horizontal bars when labels are long, and skip 3D, shadows and heavy gridlines.'}]},
 theory:`<h4>Bar chart checklist</h4><ul><li>Sorted (unless categories have a natural order, like age bands or months)</li><li>Value axis starts at zero</li><li>Horizontal bars for long labels or many categories</li><li>Direct value labels instead of heavy gridlines</li><li>One highlight colour, grey for the rest</li><li>Title that states the takeaway</li></ul>
<h4>Variants</h4><ul><li><b>Grouped bar</b>: compare two series side by side (2024 vs 2025 per region)</li><li><b>Stacked bar</b>: totals and their parts (only the bottom segment is easy to compare)</li><li><b>Dot / lollipop plot</b>: a lighter look for many categories</li></ul>`,
 remember:['Sort bars by value.','Start at zero.','Grey for context, colour for the point.']},

{t:'Line charts for trends', at:'Online vs store revenue by month',
 plain:'Line charts show how something changes over time. They’re best for spotting trends, seasonality, spikes and turning points.',
 anim:{type:'chart',kind:'line',cats:['Jan','Feb','Mar','Apr','May','Jun'],vals:[217.4,202.6,314,51.8,507.2,30],yl:'₹ thousands',fmt:'1',
  steps:[
   {say:'Monthly <b>online</b> revenue from our practice data, in ₹ thousands. Time runs left to right.'},
   {hl:[4],note:'May spike',say:'Lines make spikes and dips obvious. Online revenue peaked in May, then collapsed in June.'},
   {vals2:[88.5,41,21,113.3,129.1,160.1],legend:[['Online','var(--accent)'],['Store','var(--teal)']],say:'Add a second series, <b>store</b> revenue, to compare. Two to four lines is fine; more becomes “spaghetti”.'},
   {vals2:[88.5,41,21,113.3,129.1,160.1],legend:[['Online','var(--accent)'],['Store','var(--teal)']],gray:true,title:'Store revenue grew three months in a row',say:'To tell the store story, grey out online and let the store line carry the message: up every month since March.'},
   {vals2:[88.5,41,21,113.3,129.1,160.1],legend:[['Online','var(--accent)'],['Store','var(--teal)']],title:'Store revenue grew three months in a row',mark:5,note:'June: store > online',say:'Annotate key moments directly on the chart. In June, stores out-earned online for the first time since April.'}]},
 theory:`<h4>Line chart tips</h4><ul><li>Use lines only for continuous time; for categories, use bars</li><li>Equal time intervals on the x-axis; don’t skip months silently</li><li>The y-axis doesn’t have to start at zero for lines (changes matter more than lengths), but be honest and label it</li><li>Label lines directly at their ends instead of using a legend</li><li>Highlight the one or two lines that matter</li></ul>
<h4>Time-series ideas</h4><ul><li><b>Moving average</b> (7-day, 3-month) smooths noise</li><li>Compare to the same period last year to remove seasonality</li><li>Show cumulative totals to track progress against a target</li></ul>`,
 remember:['Lines for time; bars for categories.','2–4 lines max; highlight the important one.','Annotate spikes and turning points.']},

{t:'Parts of a whole: pies, donuts and stacked bars', at:'When a pie works, and when it doesn’t',
 plain:'Pie and donut charts show shares of a total. They only work with a few clearly different slices; otherwise use a bar chart.',
 anim:{type:'chart',kind:'pie',cats:['Online','Store'],vals:[1323,553],
  steps:[
   {say:'Share of revenue by channel: two parts that add up to 100%. A donut is perfect here.'},
   {hl:[0],note:'71% online',say:'With 2–3 slices, people can judge “about three-quarters” instantly. Start the first slice at 12 o’clock.'},
   {cats:['Phone','Laptop','Monitor','Keyboard','Headph.','Backpack'],vals:[1166,385,168,63,49,45],hl:[],note:'Hard to compare small slices',say:'Six products: the small slices become slivers. Is Keyboard bigger than Headphones? Hard to tell. Humans are bad at comparing angles.'},
   {kind:'bar',cats:['Phone','Laptop','Monitor','Keyboard','Headph.','Backpack'],vals:[62.2,20.5,9,3.4,2.6,2.4],fmt:'1',yl:'% of revenue',note:'Same data, easy to compare',say:'The same shares as a sorted bar chart: every comparison is easy. Rule of thumb: <b>more than 4 slices → use bars</b>.'},
   {kind:'bar',cats:['Phone','Laptop','Monitor','Keyboard','Headph.','Backpack'],vals:[62.2,20.5,9,3.4,2.6,2.4],fmt:'1',yl:'% of revenue',hl:[0],title:'Phones are 62% of revenue',say:'And with highlighting, the part-to-whole message is still clear. Stacked 100% bars are another option when comparing shares across groups.'}]},
 theory:`<h4>Use a pie/donut when…</h4><ul><li>The parts add up to a meaningful 100%</li><li>There are 2–4 parts</li><li>The differences are large, or one part is the story</li></ul>
<h4>Avoid when…</h4><ul><li>There are many or similar-sized slices</li><li>You want to compare shares across several groups (use 100% stacked bars)</li><li>Values don’t add to a whole (never a pie of averages!)</li></ul>
<h4>Alternatives</h4><p>Sorted bar of percentages · 100% stacked bar · treemap (many parts in a hierarchy) · waffle chart (10×10 grid of squares).</p>`,
 remember:['Pie/donut: 2–4 parts of a real whole.','More slices → sorted bars.','Never pie averages or overlapping categories.']},

{t:'Showing distributions and relationships', at:'Histogram, box plot and scatter',
 plain:'Averages hide a lot. Distribution charts show the whole spread of values; scatter plots show how two measures relate.',
 anim:{type:'chart',kind:'hist',cats:['0','20k','40k','60k','80k','100k','120k','140k','160k'],vals:[34,9,4,4,4,3,0,0,2],labels:false,yl:'orders',
  steps:[
   {say:'All 60 order values grouped into ₹20k bins. The average order is ₹31k, but is that typical?'},
   {hl:[0],note:'34 of 60 orders under ₹20k',say:'The histogram says no: most orders are small and a long tail of big ones drags the average up. The median (₹12,000) is far more typical.'},
   {kind:'dots',vals:_SC.map(r=>r[4]),xMax:100,box:true,title:'',note:'Box plot: median 65, IQR 50.75–72.25',say:'A <b>box plot</b> summarises a distribution in one line, which is perfect for comparing several groups side by side.'},
   {kind:'scatter',pts:_SC.map(r=>[r[2],r[4]]),xMax:12,yMax:100,fmt:'1',xl:'hours studied →',yl:'score',note:'',say:'A <b>scatter plot</b> puts one measure on each axis. Each dot is one student: hours studied vs score.'},
   {kind:'scatter',trend:true,note:'Strong positive relationship',say:'Add a trend line to show the direction. Scatter plots are also the best way to spot clusters and odd points that a correlation number would hide.'}]},
 theory:`<h4>Which to use</h4><ul><li><b>Histogram</b>: the shape of one variable (skew, peaks, gaps)</li><li><b>Box plot</b>: compare distributions across groups; shows median, IQR and outliers</li><li><b>Violin / strip plot</b>: like a box plot but shows every point or the full shape</li><li><b>Scatter</b>: relationship between two numeric variables</li><li><b>Heatmap</b>: values across two categories (day × hour), or a correlation matrix</li></ul>
<h4>Overplotting</h4><p>With thousands of points, scatter plots turn into blobs. Use transparency, smaller dots, sampling, or a 2D density/hex-bin chart.</p>`,
 remember:['Show the distribution, not just the average.','Box plots compare groups.','Scatter plots show relationships and oddities.']},

{t:'Colour, attention and accessibility', at:'Guide the eye on purpose',
 plain:'Our eyes notice colour, size and position before we even start reading. Use those “pre-attentive” signals to point at the insight, and make sure everyone can see it.',
 anim:{type:'chart',kind:'bar',cats:['North','South','East','West'],vals:[360,548,448,520],colors:['var(--red)','var(--s1)','var(--amber)','var(--green)'],yl:'₹ thousands',
  steps:[
   {say:'Revenue by region with a different colour for every bar: a very common default. What should you look at? Nothing stands out because everything does.'},
   {colors:null,gray:true,say:'Strip the colour. Grey bars are calm and easy to compare.'},
   {gray:true,hl:[0],title:'North trails every other region by ₹85k+',say:'Now add colour to the <b>one</b> bar that carries the message. The eye goes there before you’ve read a word.'},
   {gray:true,hl:[0],title:'North trails every other region by ₹85k+',note:'Colour-blind safe: blue/orange',say:'About 1 in 12 men has some colour-vision deficiency, so avoid relying on red vs green. Blue + orange, or colour plus labels, works for everyone.'},
   {gray:true,hl:[0],title:'North trails every other region by ₹85k+',note:'Contrast + labels',say:'Accessibility checklist: enough contrast, text at least 12 px, direct labels rather than colour-only legends, and meaningful alt text when sharing charts.'}]},
 theory:`<h4>Pre-attentive attributes</h4><p>Colour, size, position, bold text and enclosure are processed in a fraction of a second. Use one of them to highlight; using all of them at once cancels them out.</p>
<h4>Colour rules</h4><ul><li><b>Sequential</b> palette (light → dark) for ordered values</li><li><b>Diverging</b> palette (red ← grey → blue) for above/below a midpoint</li><li><b>Categorical</b> palette (distinct hues) for up to ~6 categories</li><li>Be consistent: the same category should get the same colour in every chart</li><li>Mind cultural meaning: red often means bad or loss</li></ul>
<p>Free tools: <a href="https://colorbrewer2.org" target="_blank" rel="noopener">ColorBrewer</a> for tested palettes; simulators like Coblis to check colour-blind views.</p>`,
 remember:['Colour is a highlighter, not decoration.','Grey + one accent colour works almost always.','Don’t rely on red vs green alone.']},

{t:'Misleading charts and how to avoid them', at:'Same data, different stories',
 plain:'Charts can mislead by accident or on purpose: cut axes, cherry-picked dates, distorted areas. Knowing the tricks keeps you honest and helps you spot them in others’ work.',
 anim:{type:'chart',kind:'bar',cats:['2023','2024'],vals:[96,100],yl:'conversion %',
  steps:[
   {say:'Conversion rate rose from 96% to 100% of target. A modest 4% improvement, shown honestly.'},
   {yMin:95,note:'Axis starts at 95!',say:'Start the axis at 95 and the 2024 bar looks <b>five times</b> taller. Same numbers, wildly exaggerated story. A <b>truncated axis</b> on a bar chart is the most common chart lie.'},
   {yMin:0,kind:'line',cats:['Jan','Feb','Mar','Apr','May','Jun'],vals:[305.9,243.6,335,165.1,636.3,190.1],fmt:'1',hl:[3,4],note:'Cherry-picked: Apr → May',say:'<b>Cherry-picking</b>: show only April → May and revenue “grew 285%”. Show all six months and May was a one-off spike.'},
   {kind:'line',cats:['Jan','Feb','Mar','Apr','May','Jun'],vals:[305.9,243.6,335,165.1,636.3,190.1],fmt:'1',ref:[{v:312.6,t:'6-month average'}],note:'Context: compare to the average',say:'Honest version: show the full period with a reference line. Context such as an average, a target or last year turns a number into an insight.'},
   {kind:'bar',cats:['2023','2024'],vals:[96,100],yMin:0,fmt:'',yl:'conversion %',note:'Honest: start bars at 0',say:'Other traps: dual y-axes that fake correlations, 3D pies that distort slice sizes, and per-capita vs total confusion. When in doubt, ask: <i>would a fair-minded critic call this chart misleading?</i>'}]},
 theory:`<h4>Common tricks</h4><ul><li><b>Truncated bar axis</b>: exaggerates differences</li><li><b>Cherry-picked time window</b>: hides the bigger trend</li><li><b>Dual axes</b>: two scales can make any two lines look related</li><li><b>3D and area distortion</b>: doubling a circle’s width quadruples its area</li><li><b>Missing context</b>: totals without per-capita, numbers without a baseline</li><li><b>Inconsistent intervals</b>: uneven gaps on the time axis</li></ul>
<h4>Integrity checklist</h4><ol><li>Does the bar axis start at zero?</li><li>Is the time range fair and stated?</li><li>Are units, sources and dates labelled?</li><li>Would the conclusion survive a different reasonable chart?</li></ol>`,
 remember:['Bars must start at zero.','Show the full time range and context.','Label sources, units and dates.']},

{t:'Chart anatomy and decluttering', at:'From default chart to clear chart',
 plain:'Every chart element should earn its place. Remove what doesn’t help, label what does, and let the title tell the story.',
 anim:{type:'cards',cols:3,items:[
  {k:'1',h:'Title = takeaway',p:'“May was our best month”, not “Revenue by month”.'},
  {k:'2',h:'Subtitle = what & when',p:'“Revenue, ₹ thousands, Jan–Jun 2024”.'},
  {k:'3',h:'Axis labels & units',p:'₹, %, thousands; no mystery numbers.'},
  {k:'4',h:'Direct labels',p:'Name lines and bars where they are; drop the legend.'},
  {k:'5',h:'Light or no gridlines',p:'Faint guides at most; delete borders and backgrounds.'},
  {k:'6',h:'Source & notes',p:'“Source: sales system, exported 1 July 2024”.'},
  {k:'✕',h:'Remove',p:'3D, shadows, gradients, rainbow colours, tilted labels, extra decimals.'}],
  steps:[
   {say:'The anatomy of a clear chart. Each card is something to add, or remove, before you share any chart.'},
   {show:[0],on:[0],say:'The <b>title states the insight</b>. Busy people read titles and skip charts. Make sure they still get the message.'},
   {show:[1,2],on:[1,2],say:'A <b>subtitle</b> gives the what, units and time period, and <b>axis labels</b> leave nothing to guess.'},
   {show:[3,4],on:[3,4],say:'<b>Direct labels</b> beat legends (no eye ping-pong), and gridlines should whisper, not shout.'},
   {show:[5],on:[5],say:'Always show the <b>source</b> and date, so readers can trust and check it.'},
   {show:[6],bad:[6],say:'Finally <b>remove</b> everything decorative. The goal is maximum insight with minimum ink. Try the “declutter” animation in Module 8’s lab.'}]},
 theory:`<h4>The 5-second test</h4><p>Show your chart to someone for 5 seconds and ask what it says. If they can’t tell you, simplify.</p>
<h4>Before → after checklist</h4><table class="tbl-simple"><tr><td>Generic title</td><td>Insight title</td></tr><tr><td>Legend far away</td><td>Direct labels</td></tr><tr><td>Rainbow colours</td><td>Grey + one accent</td></tr><tr><td>Heavy gridlines/borders</td><td>Light or none</td></tr><tr><td>Tilted labels</td><td>Horizontal bars or shorter labels</td></tr><tr><td>12.34567%</td><td>12.3%</td></tr></table>
<p>For inspiration, browse the weekly redesigns in the free <a href="https://makeovermonday.co.uk" target="_blank" rel="noopener">Makeover Monday</a> community project.</p>`,
 remember:['Title = takeaway; subtitle = what/units/when.','Direct labels, light gridlines, one accent colour.','Pass the 5-second test.']}
],
ex:[
{t:'Pick the right chart', time:'30 min', tool:'Notebook', why:'Fast chart choice is a core analyst instinct.',
 tasks:['Choose a chart for each question and say why: (1) revenue by city for 12 cities; (2) daily orders for 90 days; (3) share of orders by payment method (UPI, card, cash); (4) delivery time spread for 2,000 orders; (5) discount % vs units sold; (6) sales by region and month; (7) the single number “orders today”; (8) satisfaction scores for 3 stores.'],
 sol:`<p>(1) Sorted horizontal bar. (2) Line (maybe with a 7-day moving average). (3) Donut or 100% bar: 3 parts of a whole. (4) Histogram or box plot. (5) Scatter. (6) Heatmap (region × month) or small-multiple lines. (7) KPI card / big number. (8) Box plots side by side, or a bar of medians with sample sizes.</p>`},
{t:'Build and improve a bar chart', time:'40 min', tool:'Google Sheets', data:'sales',
 tasks:['Make a pivot of revenue by product, then insert a column chart (the default).','Improve it: sort descending, switch to horizontal bars, one highlight colour for Phone, grey for the rest.','Write an insight title and a subtitle with units and dates.','Remove the legend and heavy gridlines; add data labels.','Screenshot before and after.'],
 sol:`<p>Title idea: “Phones bring in 62% of revenue”. Subtitle: “Revenue by product, ₹, Jan–Jun 2024”. Order: Phone 11.66 L, Laptop 3.85 L, Monitor 1.68 L, Keyboard 0.63 L, Headphones 0.49 L, Backpack 0.45 L. In Sheets: Customise → Series → format individual data point to colour just the Phone bar.</p>`},
{t:'Trends with line charts', time:'40 min', tool:'Google Sheets', data:'sales',
 tasks:['Pivot revenue by month (rows) and channel (columns).','Create a line chart with both channels.','Add an annotation or note explaining the May spike (look at the big orders that month).','Write a title telling the store-revenue story.'],
 sol:`<p>Online (₹k): 217.4, 202.6, 314.0, 51.8, 507.2, 30.0. Store (₹k): 88.5, 41.0, 21.0, 113.3, 129.1, 160.1. May’s spike came from five orders of ₹50k+ (phones, laptops and monitors). Title: “Store revenue grew three months in a row while online swung wildly”.</p>`},
{t:'Distributions and relationships', time:'45 min', tool:'Google Sheets or Colab', data:'scores',
 tasks:['Histogram of order revenue from Sales (bin size 20,000). Describe the shape.','Box plots of exam score by group (Colab: sns.boxplot).','Scatter of hours vs score with a trendline and R².','For each chart, write one insight sentence.'],
 sol:`<p>Order revenue is strongly right-skewed: 34 of 60 orders are under ₹20k, with two at ₹1.65 lakh. Group B has a higher median and a narrower box than A (more consistent). Hours vs score: strong positive trend, R² ≈ 0.75.</p>`},
{t:'Critique and redesign', time:'45 min', tool:'Any', why:'Spotting bad charts trains your eye fast.',
 tasks:['Find a chart in a news site, report or social media post that you think could be clearer (or misleading).','List what’s wrong using the integrity and declutter checklists.','Redesign it in Sheets or Python with the same data.','Write 3 sentences on what you changed and why.'],
 sol:`<p>There’s no single answer. Strong redesigns usually: pick a better chart type, sort, start bars at zero, remove 3D/rainbow colours, add an insight title, label directly, and state the source. Save your before/after: it makes a great LinkedIn or portfolio post.</p>`}
],
project:{title:'Chart makeover portfolio', time:'4–6 hours', level:'Beginner',
 brief:'Redesign three real-world charts in the style of the Makeover Monday community, showing before and after with a short explanation of each design decision.',
 data:['Makeover Monday’s free weekly datasets (makeovermonday.co.uk)','Or any chart from a news site plus its source data'],
 deliver:['3 before/after pairs','A short write-up per chart: the question, problems found, changes made','Published as a GitHub README, a blog post, or on Tableau Public'],
 steps:['Pick 3 charts with different problems (wrong type, clutter, misleading axis).','For each, write the question the chart should answer.','Rebuild with the right chart type and a clean design.','Add insight titles, subtitles and sources.','Publish and share on LinkedIn with #MakeoverMonday.'],
 stretch:'Build one of your redesigns as an interactive chart in Tableau Public or Looker Studio.'},
res:[
 {n:'Kaggle Learn: Data Visualization',u:'https://www.kaggle.com/learn/data-visualization',d:'Free seaborn course with hands-on notebooks.',cert:'Free certificate'},
 {n:'From Data to Viz',u:'https://www.data-to-viz.com',d:'Decision tree for choosing the right chart, with pitfalls for each.',cert:'Free'},
 {n:'Data Viz Catalogue',u:'https://datavizcatalogue.com',d:'Every chart type explained: what it shows and when to use it.',cert:'Free'},
 {n:'ColorBrewer',u:'https://colorbrewer2.org',d:'Tested colour palettes, including colour-blind-safe options.',cert:'Free'},
 {n:'Makeover Monday',u:'https://makeovermonday.co.uk',d:'Free weekly community challenge: redesign a chart and get feedback.',cert:'Free'},
 {n:'Tableau Public',u:'https://public.tableau.com',d:'Free tool to build and publish interactive charts for your portfolio.',cert:'Free tool'}],
quiz:[
 {q:'Best chart to show daily website visits over 3 months?',o:['Pie chart','Line chart','Histogram','Scatter plot'],a:1,why:'Line charts are built for change over time.'},
 {q:'A pie chart has 9 similar-sized slices. What should you use instead?',o:['A 3D pie','A sorted bar chart','A line chart','A bigger pie'],a:1,why:'Lengths are far easier to compare than angles; sorting shows the ranking.'},
 {q:'A bar chart’s value axis starts at 90 instead of 0. Why is that a problem?',o:['It looks old-fashioned','It exaggerates differences, because bar length no longer matches the value','It hides the title','Nothing is wrong'],a:1,why:'Bars encode value by length, so a cut axis distorts comparisons.'},
 {q:'Which title is best for a chart of revenue by product?',o:['Revenue by product','Chart 1','Phones bring in 62% of revenue','Data'],a:2,why:'An insight title tells the reader what to notice.'},
 {q:'You want one bar to stand out in a 6-bar chart. Best approach?',o:['Give every bar a different bright colour','Grey bars with one accent colour on the important bar','Make it 3D','Add a thick border to every bar'],a:1,why:'One accent colour on a grey background directs attention instantly.'}]
});
