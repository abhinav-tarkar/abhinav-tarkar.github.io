/* Shared content: portfolio projects, GitHub guide, free resources, glossary */
const PORTFOLIO = [
{title:'IPL cricket performance analysis', time:'10–15 hours', level:'Intermediate',
 brief:'Which teams and players perform best under pressure? Analyse ball-by-ball IPL data to find what wins matches. Memorable for Indian recruiters and fun to present.',
 data:['Kaggle: search “IPL complete dataset” (matches + ball-by-ball deliveries)'],
 deliver:['SQL or pandas analysis of 6–8 questions','Dashboard: team and player KPIs with season filter','README with findings and a short story'],
 steps:['Questions: does winning the toss help? Best death-over bowlers? Highest strike rates by phase (powerplay, middle, death)? Home advantage?','Load matches and deliveries; join on match id.','Clean team name changes (e.g. renamed franchises) with a mapping table.','Compute KPIs: strike rate, economy, win % batting first vs chasing.','Visualise and write insights with numbers.'],
 stretch:'Test whether toss-winners win significantly more often (proportion test or chi-square).'},
{title:'E-commerce customer and sales analysis', time:'12–18 hours', level:'Intermediate',
 brief:'Act as the analyst for an online marketplace: revenue trends, delivery performance, customer satisfaction and repeat purchases across several related tables.',
 data:['Kaggle: “Brazilian E-Commerce Public Dataset by Olist” (9 linked tables)'],
 deliver:['SQL queries joining orders, items, customers, payments and reviews','Python notebook with cohort/repeat-purchase analysis','Dashboard + 5-slide story'],
 steps:['Map the schema (which keys link which tables).','Monthly revenue and order trends; top categories.','Delivery delay vs review score (correlation, box plots).','Repeat-purchase rate and customer segments (RFM: recency, frequency, monetary).','Recommendations for logistics and retention.'],
 stretch:'Build an RFM segmentation and show revenue by segment.'},
{title:'Restaurant market analysis', time:'8–12 hours', level:'Beginner → Intermediate',
 brief:'If you were opening a restaurant in Bengaluru, where and what should it be? Use restaurant listing data to find underserved cuisines and locations.',
 data:['Kaggle: search “Zomato Bangalore restaurants”','Or any city restaurant-listing dataset'],
 deliver:['Cleaned dataset + cleaning log','Analysis: ratings, cost for two, cuisines by area, online ordering','Recommendation memo with 3 charts'],
 steps:['Clean ratings (“4.1/5”, “NEW”, “-”) and cost columns (“1,200”).','Split multi-value cuisine fields into rows.','Compare areas by number of restaurants, average rating and price.','Find cuisine–area pairs with high ratings but few competitors.','Write a one-page recommendation.'],
 stretch:'Map restaurants by area in Tableau Public or Looker Studio.'},
{title:'HR attrition analysis', time:'8–12 hours', level:'Intermediate',
 brief:'Why do employees leave? Analyse an HR dataset to find the factors linked to attrition and suggest retention actions.',
 data:['Kaggle: “IBM HR Analytics Employee Attrition & Performance” (a fictional dataset created for practice)'],
 deliver:['EDA notebook','Attrition dashboard by department, role, overtime, tenure','Executive summary with 3 recommendations'],
 steps:['Attrition rate overall and by segment.','Compare leavers vs stayers: income, overtime, satisfaction, tenure.','Test one difference statistically.','Visualise drivers clearly (sorted bars of attrition rate).','Recommend actions and how HR would measure their effect.'],
 stretch:'Note ethical limits: correlation isn’t causation, and models shouldn’t be used to target individuals.'},
{title:'Public data story: air quality in Indian cities', time:'8–12 hours', level:'Beginner → Intermediate',
 brief:'Tell a clear, honest story with public data: how has air quality changed across major Indian cities, and when is it worst?',
 data:['Kaggle: search “Air Quality Data in India” (city-day AQI)','Or data.gov.in / Our World in Data'],
 deliver:['Clean daily/monthly dataset','Line charts with seasonality, city comparison, worst months','A short article-style write-up (blog, LinkedIn or GitHub README)'],
 steps:['Profile missing days per city; decide how to handle gaps.','Monthly averages; compare cities.','Seasonality: which months are worst everywhere?','Before/after comparisons (e.g. lockdown period).','Write the story with careful wording about causes.'],
 stretch:'Add a reference line for the national air-quality standard and show the % of days above it.'}
];
const GH_STEPS = [
 'Create a free account at github.com with a professional username (e.g. firstname-lastname).',
 'Click <b>New repository</b>, name it clearly (e.g. <code>ipl-performance-analysis</code>), make it Public, and tick “Add a README file”.',
 'Click <b>Add file → Upload files</b>. Drag in your notebook (.ipynb), SQL files, small cleaned CSVs (or a link to the source), and chart images. Write a commit message and commit.',
 'Edit README.md using the template below. Add your best chart with <code>![Revenue by month](charts/revenue.png)</code>.',
 'On your profile, click <b>Customize your pins</b> and pin your best 3 projects.',
 'Optional: publish a dashboard on Tableau Public or Looker Studio and link it from the README.',
 'Bonus: host a personal portfolio page with GitHub Pages (Settings → Pages), exactly how this course is hosted, for free.'];
const README_TPL = `# Project title: the question in plain words
One-line summary of the main finding.

## Business question
What decision does this analysis support? Who is the stakeholder?

## Data
Source (with link), time period, rows/columns, licence. Any limitations.

## Approach
1. Cleaning: key steps (see cleaning_log.md)
2. Analysis: SQL / Python / statistics used
3. Visualisation: tools used

## Key findings
- Finding 1 with a number
- Finding 2 with a number
- Finding 3 with a number
![Main chart](charts/main.png)

## Recommendations
What should the business do, and how would we measure success?

## Tools
SQL (SQLite) · Python (pandas, seaborn) · Power BI / Looker Studio

## Files
- analysis.ipynb · queries.sql · cleaning_log.md · dashboard link`;
const RUBRIC = [
 ['Clear question','States a real business question and who it’s for'],
 ['Clean, documented data','Data source linked; cleaning steps logged; checks done'],
 ['Correct analysis','Right methods; numbers verified; no obvious errors'],
 ['Clear visuals','Right chart types; insight titles; uncluttered'],
 ['Insight & recommendation','Findings with numbers; a specific, actionable recommendation'],
 ['Communication','Readable README; a 3-minute story you can tell in an interview'],
 ['Honesty','Limitations and assumptions stated; no overclaiming']];

const FREE = [
{h:'Free certificates and badges', p:'Learning and the certificate or badge are both free (account required).',
 items:[
 {n:'Kaggle Learn',u:'https://www.kaggle.com/learn',d:'Short hands-on courses: Python, Pandas, Intro to SQL, Advanced SQL, Data Visualization, Data Cleaning. Each gives a free certificate.',cert:'Free certificate'},
 {n:'freeCodeCamp: Data Analysis with Python',u:'https://www.freecodecamp.org/learn/data-analysis-with-python/',d:'Free verified certification: NumPy, pandas, matplotlib, seaborn and 5 projects.',cert:'Free certificate'},
 {n:'HackerRank skills certifications',u:'https://www.hackerrank.com/skills-verification',d:'Free timed tests: SQL (Basic, Intermediate, Advanced) and Python (Basic). Scores stay private if you fail.',cert:'Free certificate'},
 {n:'CS50’s Introduction to Programming with Python',u:'https://cs50.harvard.edu/python/',d:'Harvard’s Python course via OpenCourseWare. The free CS50 certificate is issued on completion; edX’s verified certificate is paid and optional.',cert:'Free certificate'},
 {n:'CS50’s Introduction to Databases with SQL',u:'https://cs50.harvard.edu/sql/',d:'Harvard’s full SQL course, with the same free-certificate option.',cert:'Free certificate'},
 {n:'IBM SkillsBuild: Data Analyst path',u:'https://skillsbuild.org/adult-learners/explore-learning/data-analyst',d:'Free beginner courses with IBM digital badges.',cert:'Free badge'},
 {n:'IBM Cognitive Class',u:'https://cognitiveclass.ai',d:'Free courses such as Python for Data Science and Data Analysis with Python, with IBM badges.',cert:'Free badge'},
 {n:'LearnSQL.com SQL assessment',u:'https://learnsql.com/sql-skill-assessment/',d:'Free SQL skills test with a certificate showing your level.',cert:'Free certificate'},
 {n:'Google Analytics certification (Skillshop)',u:'https://skillshop.withgoogle.com',d:'Analytics Academy courses and the Analytics certification exam are free, which is useful for marketing and web-analytics roles.',cert:'Free certificate'}]},
{h:'Free learning (no certificate, or optional paid exam)',
 items:[
 {n:'Microsoft Learn: Power BI',u:'https://learn.microsoft.com/training/powerplatform/power-bi',d:'Official free self-paced Power BI paths. The PL-300 certification exam costs money; the training does not.',cert:'Free training'},
 {n:'Khan Academy: Statistics & probability',u:'https://www.khanacademy.org/math/statistics-probability',d:'Gentle videos and practice for every statistics topic.',cert:'Free'},
 {n:'SQLBolt',u:'https://sqlbolt.com',d:'Interactive SQL lessons in the browser.',cert:'Free'},
 {n:'SQLZoo',u:'https://sqlzoo.net',d:'Classic SQL tutorials and quizzes.',cert:'Free'},
 {n:'GCFGlobal: Excel',u:'https://edu.gcfglobal.org/en/excel/',d:'Beginner-friendly spreadsheet lessons.',cert:'Free'},
 {n:'Microsoft Excel help & learning',u:'https://support.microsoft.com/excel',d:'Official Excel training videos.',cert:'Free'},
 {n:'Seeing Theory',u:'https://seeing-theory.brown.edu',d:'Interactive visual introduction to probability and statistics.',cert:'Free'},
 {n:'freeCodeCamp YouTube channel',u:'https://www.youtube.com/@freecodecamp',d:'Full-length free courses on SQL, Python, Excel, Power BI and more.',cert:'Free'},
 {n:'Storytelling with Data blog',u:'https://www.storytellingwithdata.com/blog',d:'Free articles on clear charts and presenting data.',cert:'Free'}]},
{h:'Practice problems and real datasets',
 items:[
 {n:'Kaggle Datasets',u:'https://www.kaggle.com/datasets',d:'Thousands of datasets with community notebooks.',cert:'Free'},
 {n:'data.gov.in',u:'https://data.gov.in',d:'Open Government Data Platform India.',cert:'Free'},
 {n:'Our World in Data',u:'https://ourworldindata.org',d:'Clean, well-documented global datasets.',cert:'Free'},
 {n:'Google Dataset Search',u:'https://datasetsearch.research.google.com',d:'Search engine for datasets.',cert:'Free'},
 {n:'Maven Analytics Data Playground',u:'https://mavenanalytics.io/data-playground',d:'Free business-style practice datasets.',cert:'Free'},
 {n:'LeetCode SQL 50',u:'https://leetcode.com/studyplan/top-sql-50/',d:'Interview-style SQL problems.',cert:'Free'},
 {n:'DataLemur',u:'https://datalemur.com',d:'Real company SQL interview questions (many free).',cert:'Free tier'},
 {n:'Makeover Monday',u:'https://makeovermonday.co.uk',d:'Weekly chart-redesign challenge with community feedback.',cert:'Free'}]},
{h:'Free to learn, but the certificate costs money (optional, skip if you like)', p:'These have good free content, but their certificates are paid. You don’t need them: the free certificates above carry the same skills.',
 items:[
 {n:'Great Learning Academy',u:'https://www.mygreatlearning.com/academy',d:'Many free video courses (Excel, SQL, Power BI). Most certificates now require payment.',cert:'Paid certificate'},
 {n:'Coursera (audit)',u:'https://www.coursera.org',d:'Some courses can be audited for free; professional certificates (e.g. Google Data Analytics) need a paid subscription. Financial aid may be available.',cert:'Paid certificate'},
 {n:'edX (audit)',u:'https://www.edx.org',d:'Audit many courses free for a limited time; verified certificates are paid.',cert:'Paid certificate'}]}
];
FREE.forEach(g=>g.items.forEach(i=>{ if(i.cert==='Paid certificate') i.cert='Paid cert'; }));
const FREE_ORDER = [
 'While doing Modules 2–4: <b>Kaggle Learn Intro to SQL</b>, then the <b>HackerRank SQL (Basic)</b> test.',
 'After Module 4: <b>Kaggle Advanced SQL</b> and <b>HackerRank SQL (Intermediate)</b>.',
 'With Module 6: <b>Kaggle Python + Pandas + Data Visualization</b>, then the <b>freeCodeCamp Data Analysis with Python</b> certification (its projects double as portfolio pieces).',
 'With Module 8: <b>Microsoft Learn Power BI</b> paths (free training) and publish a dashboard on Tableau Public or Looker Studio.',
 'Optional extras: <b>CS50 Python or SQL</b> for depth, <b>IBM SkillsBuild</b> badges, and the <b>Google Analytics certification</b> if you’re aiming for marketing analytics.',
 'Add every certificate to LinkedIn’s “Licenses & certifications” section, and mention the projects you built along the way.'];

const GLOSSARY = [
['A/B test','An experiment comparing two versions (A and B) with randomly assigned users to see which performs better.',3],
['Aggregate function','A function that turns many values into one: SUM, COUNT, AVG, MIN, MAX.',4],
['Alias','A temporary name for a column or table in SQL, written with AS.',4],
['Average order value (AOV)','Revenue divided by number of orders.',8],
['Bias','A systematic error that pushes results in one direction, e.g. sampling or confirmation bias.',1],
['BI (business intelligence)','Tools and practices for turning data into dashboards and reports, e.g. Power BI, Tableau, Looker Studio.',8],
['Box plot','A chart showing the median, quartiles and outliers of a distribution.',3],
['CASE WHEN','SQL’s if-then logic for creating categories.',4],
['Categorical data','Labels or groups rather than measurements (city, product).',1],
['Churn rate','Share of customers lost during a period.',8],
['Commit','A saved snapshot of changes in Git, with a message.',9],
['Conditional formatting','Spreadsheet rules that colour cells meeting a condition.',2],
['Confidence interval','A range of plausible values for a true effect, e.g. 95% CI.',3],
['Confounder','A hidden third factor that influences both variables in a correlation.',3],
['Conversion rate','Share of visitors (or users) who complete a goal, such as a purchase.',8],
['Correlation (r)','A number from −1 to +1 showing how strongly two variables move together in a straight line.',3],
['CSV','Comma-separated values: a plain-text table format every tool can read.',1],
['CTE','Common Table Expression: a named subquery written with WITH … AS (…).',4],
['Dashboard','A one-screen visual display of the key metrics people need to monitor.',8],
['DataFrame','A table in pandas with named columns and a row index.',6],
['Data cleaning','Fixing errors, duplicates, missing values and inconsistencies so data can be trusted.',5],
['Data model','The structure of tables and their relationships, e.g. a star schema.',8],
['Data validation','Rules that limit what can be entered in a cell, such as a dropdown list.',2],
['DAX','Data Analysis Expressions: the formula language of Power BI.',8],
['Descriptive analytics','Analysis of what happened: totals, averages, trends.',1],
['Diagnostic analytics','Analysis of why something happened.',1],
['Dimension table','A table describing entities (customer, product, date) in a star schema.',8],
['Distribution','The pattern of how often each value occurs in a dataset.',3],
['Drill-down','Moving from a summary to a more detailed level (region → city).',8],
['Duplicate','A record that appears more than once.',5],
['ETL','Extract, Transform, Load: the process of moving and cleaning data into a destination.',5],
['Fact table','The central table of events (e.g. sales) with numeric measures and keys.',8],
['Filter context','In Power BI, the set of filters that determines what a measure calculates.',8],
['Foreign key','A column that refers to the primary key of another table.',4],
['GROUP BY','SQL clause that creates one result row per group for aggregation.',4],
['groupby','The pandas method to split rows into groups and aggregate them.',6],
['HAVING','SQL clause that filters groups after aggregation.',4],
['Histogram','A chart of counts of values falling into ranges (bins).',3],
['Hypothesis test','A method to judge whether an observed difference is likely due to chance.',3],
['Imputation','Filling in missing values with an estimate such as the median.',5],
['INNER JOIN','A join keeping only rows that match in both tables.',4],
['IQR','Interquartile range: Q3 − Q1, the spread of the middle 50% of values.',3],
['KPI','Key performance indicator: a metric tied to a goal that drives decisions.',8],
['LEFT JOIN','A join keeping all rows of the left table, with NULLs where there’s no match.',4],
['Mean','The average: sum divided by count.',3],
['Measure','A calculation in a BI tool that recalculates for the current filters.',8],
['Median','The middle value of sorted data; robust to outliers.',3],
['merge','The pandas function for joining DataFrames on a key (like SQL JOIN).',6],
['Metric','Any quantity you measure, such as revenue or sessions.',8],
['Mode','The most frequent value.',3],
['Nominal data','Categories with no natural order.',1],
['Normal distribution','A symmetric bell-shaped distribution described by its mean and standard deviation.',3],
['NULL','SQL’s marker for a missing or unknown value; test with IS NULL.',4],
['Ordinal data','Categories with a meaningful order but unequal gaps (small, medium, large).',1],
['Outlier','A value far from most others. It could be an error or a real extreme.',5],
['p-value','The probability of seeing a result at least this extreme if there were truly no difference.',3],
['Percentile','The value below which a given percentage of observations fall.',3],
['PII','Personally identifiable information: data that can identify a person.',1],
['Pivot table','A tool that groups and summarises data by drag-and-drop.',2],
['Population','The full group you want to learn about.',3],
['Power Query','The data-cleaning and transformation tool in Excel and Power BI.',8],
['Predictive analytics','Analysis that forecasts what is likely to happen.',1],
['Prescriptive analytics','Analysis that recommends what to do.',1],
['Primary key','A column that uniquely identifies each row in a table.',4],
['Random sample','A sample where every member of the population has an equal chance of selection.',3],
['Regression','A method that fits a line (or model) to predict one variable from others.',3],
['Relative / absolute reference','Cell references that shift when copied (A1) or stay fixed ($A$1).',2],
['Repository','A project folder with its history, hosted on GitHub.',9],
['Sample','A subset of the population that you actually measure.',3],
['Skew','Asymmetry in a distribution; right-skewed data has a long tail of high values.',3],
['Slicer','A clickable filter control on a dashboard.',8],
['SMART question','Specific, Measurable, Action-oriented, Relevant, Time-bound.',1],
['SQL','Structured Query Language: the language for querying relational databases.',4],
['Standard deviation','The typical distance of values from the mean.',3],
['Star schema','A data model with a central fact table linked to dimension tables.',8],
['Statistical significance','When a result is unlikely to be due to chance (commonly p < 0.05).',3],
['Storytelling','Structuring data findings as context → conflict → insight → resolution.',8],
['Subquery','A query nested inside another query.',4],
['Tidy data','One row per observation, one column per variable, one value per cell.',1],
['Unpivot (melt)','Reshaping wide data (one column per period) into long format.',5],
['Vanity metric','A number that looks impressive but doesn’t guide decisions.',8],
['WHERE','SQL clause that filters rows before grouping.',4],
['Window function','A SQL function that calculates across related rows without collapsing them (ROW_NUMBER, RANK, running totals).',4],
['XLOOKUP','Spreadsheet function that finds a value in one range and returns the matching value from another.',2],
['z-score','How many standard deviations a value is from the mean.',3]
];
