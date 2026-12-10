/* Module 3 — Statistics for Analysts */
const _SC = DATASETS.scores.rows;
MOD({id:3, short:'Statistics', title:'Statistics for Analysts', weeks:'1.5 weeks',
tag:'Averages, spread, distributions, probability, correlation and A/B tests.',
intro:'Statistics tells you what your numbers really mean, and when they’re lying. You only need school-level maths: every idea here is shown visually first, then calculated in a spreadsheet.',
outcomes:['Choose between mean, median and mode for a “typical” value','Measure spread with range, standard deviation and IQR','Read histograms and box plots, and spot skew and outliers','Use the normal distribution and z-scores','Calculate simple and conditional probabilities','Interpret correlation, regression, p-values and A/B test results without being fooled'],
lab:demoStats, labTitle:'Mean vs median vs outliers',
topics:[
{t:'Mean, median and mode', at:'Three ways to describe a “typical” value',
 plain:'The mean is the average, the median is the middle value, and the mode is the most common value. Which one is “right” depends on your data.',
 anim:{type:'chart',kind:'dots',xMax:160,vals:[22,25,25,28,30,32,35],
  steps:[
   {say:'Seven employees at a small firm, with monthly salaries in ₹ thousands. Each dot is one person.'},
   {ref:[{v:28.1,t:'Mean 28.1',c:'var(--accent)'}],say:'<b>Mean</b> = add them all and divide by the count: 197 ÷ 7 = <b>28.1</b>.'},
   {ref:[{v:28.1,t:'Mean 28.1',c:'var(--accent)'},{v:28,t:'Median 28',c:'var(--teal)'}],say:'<b>Median</b> = sort the values and take the middle one: 22, 25, 25, <b>28</b>, 30, 32, 35. Here mean and median almost agree.'},
   {hl:[1,2],say:'<b>Mode</b> = the most frequent value. Two people earn 25, so the mode is 25. Mode is most useful for categories (“most popular product”).'},
   {vals:[22,25,25,28,30,32,35,150],hl:[7],ref:[{v:43.4,t:'Mean 43.4',c:'var(--accent)'},{v:29,t:'Median 29',c:'var(--teal)'}],say:'Now the owner (₹150k) joins the list. The mean jumps to <b>43.4</b>, higher than 7 of the 8 salaries! The median barely moves, to 29.'},
   {ref:[{v:43.4,t:'Mean 43.4',c:'var(--accent)'},{v:29,t:'Median 29',c:'var(--teal)'}],note:'Use the median for skewed data',say:'That’s why reports on salaries, house prices and order values usually quote the <b>median</b>: it isn’t dragged around by a few extreme values.'}]},
 theory:`<table class="tbl-simple"><tr><th>Measure</th><th>How</th><th>Best for</th><th>Excel / Sheets</th></tr><tr><td>Mean</td><td>Sum ÷ count</td><td>Symmetric data without outliers</td><td>=AVERAGE()</td></tr><tr><td>Median</td><td>Middle of sorted values (average of the two middles if the count is even)</td><td>Skewed data, outliers</td><td>=MEDIAN()</td></tr><tr><td>Mode</td><td>Most frequent value</td><td>Categories, repeated values</td><td>=MODE() / =MODE.MULT()</td></tr></table>
<h4>Weighted average</h4><p>When items count differently, weight them: average price per unit = total revenue ÷ total units, not the average of prices. In a sheet: <code>=SUMPRODUCT(units, price)/SUM(units)</code>.</p>
<h4>Report both</h4><p>If the mean and median are far apart, say so. That gap is itself an insight: it means a few large values dominate.</p>`,
 remember:['Mean = average; median = middle; mode = most common.','Outliers pull the mean, not the median.','A big mean–median gap signals skew.']},

{t:'Measuring spread: range, variance, standard deviation', at:'Same average, very different data',
 plain:'Two groups can have the same average but behave very differently. Spread measures how far values sit from the average.',
 anim:{type:'chart',kind:'dots',xMax:100,vals:[55,57,58,60,60,62,63,65],
  steps:[
   {ref:[{v:60,t:'Mean 60',c:'var(--accent)'}],say:'Class A’s test scores. The mean is <b>60</b>, and everyone scored close to it.'},
   {ref:[{v:60,t:'Mean 60',c:'var(--accent)'},{v:56.7,t:'−1 SD',c:'var(--teal)'},{v:63.3,t:'+1 SD',c:'var(--teal)'}],say:'The <b>standard deviation (SD)</b> is roughly the typical distance from the mean. For Class A it’s just <b>3.3</b> marks.'},
   {vals:[30,40,48,60,62,70,80,90],ref:[{v:60,t:'Mean 60',c:'var(--accent)'}],say:'Class B has the <b>same mean, 60</b>, but watch the dots spread out. Some students are struggling and others are excelling.'},
   {ref:[{v:60,t:'Mean 60',c:'var(--accent)'},{v:39.8,t:'−1 SD',c:'var(--teal)'},{v:80.2,t:'+1 SD',c:'var(--teal)'}],say:'Class B’s SD is <b>20.2</b>, six times larger. Same average, completely different story for the teacher.'},
   {note:'Range: A = 10, B = 60',ref:[{v:30,t:'min',c:'var(--red)'},{v:90,t:'max',c:'var(--red)'}],say:'<b>Range</b> = max − min. It’s simple but uses only two values, so one outlier can blow it up. SD uses every value.'}]},
 theory:`<h4>Step by step: standard deviation</h4><ol><li>Find the mean.</li><li>Subtract the mean from each value (the deviations).</li><li>Square each deviation (so negatives don’t cancel positives).</li><li>Average the squares: that’s the <b>variance</b>. Divide by n−1 for a sample, n for a whole population.</li><li>Take the square root: that’s the <b>standard deviation</b>, back in the original units.</li></ol>
<p>Excel/Sheets: <code>=STDEV.S(range)</code> for a sample (most common), <code>=STDEV.P(range)</code> for a full population, <code>=VAR.S()</code> for variance.</p>
<h4>Coefficient of variation</h4><p>To compare spread between things of different sizes, use CV = SD ÷ mean. A ₹500 SD is huge for ₹1,000 orders but tiny for ₹1,00,000 orders.</p>`,
 remember:['Same mean ≠ same data. Always check spread.','SD ≈ typical distance from the mean.','Use STDEV.S for samples.']},

{t:'Percentiles, quartiles and box plots', at:'Summarising 40 exam scores in one picture',
 plain:'Quartiles cut sorted data into four equal parts. A box plot draws them, so you can see the middle half of your data and any outliers at a glance.',
 anim:{type:'chart',kind:'dots',xMax:100,vals:_SC.map(r=>r[4]),
  steps:[
   {say:'All 40 exam scores from our practice dataset. It’s hard to summarise 40 dots by eye.'},
   {box:true,say:'A <b>box plot</b> summarises them. The box spans the middle 50% of students; the line inside is the median.'},
   {box:true,ref:[{v:50.75,t:'Q1 50.75',c:'var(--teal)'},{v:72.25,t:'Q3 72.25',c:'var(--teal)'}],say:'<b>Q1</b> (25th percentile) = 50.75: a quarter scored below this. <b>Q3</b> (75th percentile) = 72.25: a quarter scored above.'},
   {box:true,ref:[{v:65,t:'Median 65',c:'var(--ink)'}],say:'The median (Q2) is 65. <b>IQR</b> = Q3 − Q1 = 21.5 marks. The middle half of the class is within that band.'},
   {box:true,vals:[..._SC.map(r=>r[4]),4],say:'One more student scored 4 (they missed most of the paper). Outliers are values beyond <b>1.5 × IQR</b> from the box. This one is shown in red.'},
   {box:true,note:'Whiskers stop at the last non-outlier',say:'The whiskers reach the furthest values that aren’t outliers. Box plots are perfect for comparing groups side by side, e.g. teaching method A vs B.'}]},
 theory:`<h4>Percentiles</h4><p>The <i>p</i>th percentile is the value below which p% of the data falls. Scoring in the 90th percentile means you did better than 90% of test-takers. <code>=PERCENTILE.INC(range, 0.9)</code></p>
<h4>Quartiles and IQR</h4><ul><li>Q1 = 25th percentile, Q2 = median, Q3 = 75th: <code>=QUARTILE.INC(range, 1)</code></li><li>IQR = Q3 − Q1</li><li>Outlier fences: below Q1 − 1.5×IQR or above Q3 + 1.5×IQR</li></ul>
<h4>The five-number summary</h4><p>Min, Q1, median, Q3, max: five numbers that describe any distribution. A box plot is that summary drawn as a picture.</p>
<p>Different tools use slightly different quartile formulas, so tiny differences between Excel and Python are normal.</p>`,
 remember:['Q1, median, Q3 split data into quarters.','IQR = middle 50%.','Outliers: beyond 1.5 × IQR from the box.']},

{t:'Distributions and skew', at:'Symmetric, right-skewed and left-skewed',
 plain:'A distribution is the shape your data makes when you count how often each value occurs. Its shape tells you which summary to trust.',
 anim:{type:'chart',kind:'hist',cats:['10','20','30','40','50','60','70','80','90'],vals:[1,3,7,12,15,12,7,3,1],labels:false,
  steps:[
   {say:'A <b>histogram</b> groups values into bins and counts how many fall in each. Here: heights of 61 adults, in arbitrary bins.'},
   {note:'Symmetric: mean ≈ median',hl:[4],say:'This shape is <b>symmetric</b>: a single peak in the middle, mirror-image tails. Mean and median are about the same.'},
   {vals:[6,14,15,11,8,5,3,2,1],note:'Right-skewed: mean > median',hl:[1,2],say:'Now order values. Most orders are small, a few are huge. The long tail on the <b>right</b> makes it <b>right-skewed</b> (positive skew). The mean is pulled above the median.'},
   {vals:[1,2,3,5,8,11,15,14,6],note:'Left-skewed: mean < median',hl:[6,7],say:'Scores on an easy test: most people score high, a few score low. The tail is on the <b>left</b>, so it’s <b>left-skewed</b>.'},
   {vals:[2,9,12,6,3,5,12,9,2],note:'Bimodal: two peaks',say:'Two peaks (<b>bimodal</b>) usually means two different groups mixed together, like weekday vs weekend sales. Split them before analysing!'}]},
 theory:`<h4>Shapes to recognise</h4><ul><li><b>Symmetric / bell-shaped</b>: heights, measurement errors. Mean ≈ median.</li><li><b>Right-skewed</b>: income, order values, waiting times, website visits. Mean > median.</li><li><b>Left-skewed</b>: easy exam scores, age at retirement. Mean < median.</li><li><b>Uniform</b>: every value equally likely (a fair die).</li><li><b>Bimodal</b>: two groups mixed together.</li></ul>
<h4>Making a histogram</h4><p>Sheets: Insert → Chart → Histogram. Excel: Insert → Statistic chart → Histogram. Try a few bin widths: too few bins hide the shape, too many make it noisy.</p>`,
 remember:['Histogram = counts per bin.','Tail on the right = right-skewed = mean > median.','Two peaks? Look for two groups.']},

{t:'The normal distribution and z-scores', at:'The 68–95–99.7 rule',
 plain:'Many natural measurements follow a bell-shaped “normal” curve. If you know its mean and SD, you know where almost all values fall.',
 anim:{type:'chart',kind:'bell',mu:65,sd:10,
  steps:[
   {say:'A <b>normal distribution</b>: symmetric, bell-shaped, described completely by its mean (μ) and standard deviation (σ). Say exam scores average 65 with SD 10.'},
   {shade:[-1,1],say:'About <b>68%</b> of values fall within 1 SD of the mean: between 55 and 75.'},
   {shade:[-2,2],say:'About <b>95%</b> fall within 2 SDs: between 45 and 85.'},
   {shade:[-3,3],say:'About <b>99.7%</b> fall within 3 SDs: between 35 and 95. Values beyond that are extremely rare.'},
   {ref:[{v:85,t:'Riya: 85'}],say:'A <b>z-score</b> says how many SDs a value is from the mean: z = (value − mean) ÷ SD. Riya scored 85: z = (85 − 65) ÷ 10 = <b>+2</b>.'},
   {ref:[{v:85,t:'z = +2'}],shade:[-2,2],say:'z = +2 puts Riya at the edge of the 95% band, better than about 97.5% of students. z-scores let you compare across tests with different scales.'}]},
 theory:`<h4>z-score</h4><p><code>z = (x − mean) / SD</code>. In Excel/Sheets: <code>=STANDARDIZE(x, mean, sd)</code>. Positive = above average, negative = below.</p>
<h4>Why it matters</h4><ul><li>Compare apples with oranges: a 78 on a hard test may beat a 90 on an easy one.</li><li>Flag unusual values: |z| > 3 is a common outlier rule for roughly normal data.</li><li>Many statistical tests (including A/B tests) are built on the normal curve.</li></ul>
<h4>Be careful</h4><p>Not everything is normal. Skewed data like incomes or order values isn’t, so check the histogram before using the 68–95–99.7 rule.</p>`,
 remember:['68% within 1 SD, 95% within 2, 99.7% within 3.','z = (value − mean) ÷ SD.','Check the histogram before assuming normality.']},

{t:'Probability basics', at:'From counts to chances',
 plain:'Probability is how likely something is, from 0 (impossible) to 1 (certain). In analysis you usually calculate it from counts: matching cases ÷ all cases.',
 anim:{type:'grid',out:true,outLabel:'Probability',tables:[{id:'t',name:'500 website visitors',cols:['Device','Bought','Didn’t buy','Total'],rows:[['Mobile',30,270,300],['Desktop',40,160,200],['Total',70,430,500]]}],
  steps:[
   {say:'500 visitors to an online shop, split by device and whether they bought something. This is a <b>contingency table</b>.'},
   {hit:['t.2.1'],hl:['t.2.3'],out:'P(bought) = 70 ÷ 500 = 0.14 = 14%',say:'<b>Probability</b> = favourable cases ÷ total cases. 70 of 500 visitors bought: the overall conversion rate is <b>14%</b>.'},
   {hl:['t.0.3','t.2.3'],out:'P(mobile) = 300 ÷ 500 = 60%     P(not mobile) = 1 − 0.6 = 40%',say:'60% of visitors use mobile. The <b>complement</b>, “not mobile”, is 1 − 0.6 = 40%.'},
   {hit:['t.0.1'],hl:['t.2.3'],out:'P(mobile AND bought) = 30 ÷ 500 = 6%',say:'<b>Joint probability</b>: both things true at once. 30 visitors were on mobile <i>and</i> bought: 6% of everyone.'},
   {hit:['t.0.1'],hl:['t.0.3'],dim:['t.1','t.2'],out:'P(bought | mobile) = 30 ÷ 300 = 10%',say:'<b>Conditional probability</b>, “given that”: among mobile users only, 30 of 300 bought, which is <b>10%</b>. The “|” means “given”.'},
   {hit:['t.1.1'],hl:['t.1.3'],dim:['t.0','t.2'],out:'P(bought | desktop) = 40 ÷ 200 = 20%',say:'Desktop users convert at <b>20%</b>, twice the mobile rate. That’s a real business insight: maybe the mobile checkout needs work.'}]},
 theory:`<h4>Rules you’ll use</h4><ul><li>0 ≤ P ≤ 1 (or 0–100%)</li><li>Complement: P(not A) = 1 − P(A)</li><li>Conditional: P(A | B) = P(A and B) ÷ P(B)</li><li>Independent events: P(A and B) = P(A) × P(B), e.g. two coin flips</li></ul>
<h4>In a spreadsheet</h4><p><code>=COUNTIFS(device,"Mobile",bought,"Yes")/COUNTIF(device,"Mobile")</code> gives P(bought | mobile). Conversion rates, churn rates and click-through rates are all probabilities.</p>
<h4>Expected value</h4><p>Average outcome = Σ(probability × value). If 14% of 1,000 visitors buy and each order is worth ₹2,000, expected revenue ≈ 0.14 × 1,000 × 2,000 = ₹2,80,000.</p>`,
 remember:['Probability = matching ÷ total.','P(A | B): restrict to B first, then count A.','Rates (conversion, churn) are probabilities.']},

{t:'Populations, samples and sampling bias', at:'Who is in your data?',
 plain:'You usually study a sample to learn about a larger population. The sample must be chosen fairly, or your conclusions will be wrong however good your maths is.',
 anim:{type:'flow',h:56,nodes:[
  {id:'p',t:'Population',s:'all 50,000 customers',x:16,y:50,w:24,k:'dark'},
  {id:'r',t:'Random sample',s:'500 picked at random',x:52,y:22,w:26,hid:true},{id:'b',t:'Biased sample',s:'500 app reviewers',x:52,y:78,w:26,hid:true},
  {id:'ro',t:'Satisfaction 72%',s:'close to the truth',x:86,y:22,w:24,hid:true},{id:'bo',t:'Satisfaction 41%',s:'misleading',x:86,y:78,w:24,hid:true}],
  links:[['p','r'],['p','b'],['r','ro'],['b','bo']],
  steps:[
   {say:'A company wants to know how satisfied its <b>population</b> of 50,000 customers is. Asking everyone is too slow and expensive.'},
   {show:['r'],on:['r'],token:[['p','r']],say:'A <b>random sample</b> gives every customer an equal chance of being picked. 500 random customers is plenty.'},
   {show:['ro'],on:['ro'],token:[['r','ro']],say:'The sample says 72% are satisfied. With a fair sample, this estimate is close to the true population value (within a few percent).'},
   {show:['b'],on:['b'],token:[['p','b']],say:'Now a shortcut: survey 500 people who left app-store reviews. Easy to collect, but who writes reviews? Mostly people who are angry (or delighted).'},
   {show:['bo'],bad:['b','bo'],token:[['b','bo']],say:'The biased sample says only 41% are satisfied. Same size, very wrong answer. <b>A bigger biased sample doesn’t fix bias</b>.'},
   {done:['r','ro'],bad:['b','bo'],say:'Always ask: how were these rows selected, and who is missing? That one question catches more analysis mistakes than any formula.'}]},
 theory:`<h4>Sampling methods</h4><table class="tbl-simple"><tr><td>Simple random</td><td>Everyone has an equal chance (=RAND() then sort)</td></tr><tr><td>Stratified</td><td>Sample from each group (region, age) in proportion, so every group is represented</td></tr><tr><td>Systematic</td><td>Every 10th record</td></tr><tr><td>Cluster</td><td>Pick whole groups at random (a few stores), then study everyone in them</td></tr><tr><td>Convenience ⚠</td><td>Whoever is easy to reach. Quick but often biased</td></tr></table>
<h4>Sample size and margin of error</h4><p>Bigger random samples give more precise estimates, with diminishing returns: going from 100 to 400 people roughly halves the margin of error. For a yes/no question, about 400 random people gives roughly ±5%; about 1,000 gives roughly ±3%.</p>
<h4>Biases to watch</h4><ul><li><b>Selection bias</b>: the way people enter the data isn’t random</li><li><b>Non-response bias</b>: those who don’t answer differ from those who do</li><li><b>Survivorship bias</b>: only “survivors” are visible</li></ul>`,
 remember:['Sample = a subset used to learn about the population.','Random selection beats size.','Ask: who is missing from this data?']},

{t:'Correlation vs causation', at:'Do study hours relate to scores?',
 plain:'Correlation measures how strongly two numbers move together, from −1 to +1. It never proves that one causes the other.',
 anim:{type:'chart',kind:'scatter',xMax:12,yMax:100,pts:_SC.map(r=>[r[2],r[4]]),xl:'hours studied →',yl:'score',fmt:'1',
  steps:[
   {say:'Each dot is one student from our practice data: hours studied (across) vs exam score (up).'},
   {trend:true,say:'The dots rise from left to right: more study, higher scores. A <b>trend line</b> shows the overall direction.'},
   {trend:true,note:'r = 0.87 (strong positive)',say:'The <b>correlation coefficient r = 0.87</b>. Near +1 means a strong positive relationship; near 0 means none; near −1 means strong negative.'},
   {pts:_SC.map(r=>[r[3],r[4]]),xMax:100,trend:true,xl:'attendance % →',note:'r = 0.05 (no relationship)',say:'Now attendance vs score for the same students. The dots form a cloud and the trend line is almost flat: <b>r = 0.05</b>, no real relationship in this data.'},
   {note:'Correlation ≠ causation',trend:true,say:'Even a strong correlation doesn’t prove cause. Ice-cream sales correlate with drownings because hot weather drives both. That hidden driver is a <b>confounder</b>.'}]},
 theory:`<h4>Reading r</h4><table class="tbl-simple"><tr><td>±0.7 to ±1</td><td>Strong</td></tr><tr><td>±0.4 to ±0.7</td><td>Moderate</td></tr><tr><td>±0.1 to ±0.4</td><td>Weak</td></tr><tr><td>about 0</td><td>No linear relationship</td></tr></table><p>Excel/Sheets: <code>=CORREL(range1, range2)</code>. Always look at the scatter plot too: r only measures <i>straight-line</i> relationships, and one outlier can change it a lot.</p>
<h4>Before claiming cause, check</h4><ul><li><b>Confounders</b>: a third factor driving both</li><li><b>Reverse causation</b>: maybe Y causes X</li><li><b>Coincidence</b>: with enough variables, some will correlate by chance</li><li><b>Experiment</b>: a randomised A/B test is the strongest evidence of cause</li></ul>`,
 remember:['r ranges from −1 to +1.','Plot it: r only sees straight lines.','Correlation ≠ causation. Look for confounders.']},

{t:'Hypothesis testing and A/B tests', at:'Is the difference real or just luck?',
 plain:'An A/B test compares two versions (A and B). A hypothesis test tells you whether the difference you saw is big enough that it’s unlikely to be random chance.',
 anim:{type:'chart',kind:'bell',mu:0,sd:1,
  steps:[
   {say:'An online shop tests two checkout pages. B converts slightly better than A. Is B truly better, or did we get lucky?'},
   {say:'Start with the <b>null hypothesis (H₀)</b>: “there is no real difference”. This curve shows the differences we’d expect from pure chance if H₀ were true.'},
   {shade:[-1.96,1.96],say:'95% of chance results land in the shaded middle. That’s the zone of “could easily be luck”.'},
   {shade:[-1.96,1.96],ref:[{v:2.4,t:'Our result'}],say:'Our observed difference lands at z = 2.4, outside the shaded zone. Results this extreme happen less than 5% of the time by chance.'},
   {shade:[-1.96,1.96],ref:[{v:2.4,t:'p ≈ 0.016'}],say:'The <b>p-value</b> ≈ 0.016: if there were truly no difference, we’d see a result this big only 1.6% of the time. Below our 0.05 threshold, we call it <b>statistically significant</b>.'},
   {shade:[-1.96,1.96],ref:[{v:0.92,t:'Groups A vs B: p ≈ 0.36',c:'var(--teal)'}],say:'In our exam practice data, method B averages 4 marks higher than A, but p ≈ 0.36. That’s well inside the luck zone: <b>not significant</b>. More data might change that.'}]},
 theory:`<h4>The steps of any test</h4><ol><li>State H₀ (no difference) and H₁ (there is a difference).</li><li>Choose a significance level α, usually 0.05.</li><li>Collect data, ideally from a randomised experiment.</li><li>Compute the test statistic and p-value (e.g. a t-test: <code>=T.TEST(A, B, 2, 3)</code>).</li><li>If p < α, reject H₀. Otherwise, you <i>don’t have enough evidence</i> (which is not the same as proving there’s no difference).</li></ol>
<h4>What p-values are not</h4><ul><li>Not the probability that H₀ is true</li><li>Not a measure of how big or important the effect is. Always report the size of the difference too</li></ul>
<h4>Confidence intervals</h4><p>A 95% confidence interval gives a range of plausible values for the true effect, e.g. “B lifts conversion by 0.4 to 2.1 percentage points”. If the interval includes 0, the result isn’t significant.</p>
<h4>A/B test checklist</h4><ul><li>Randomly assign users; change one thing at a time</li><li>Decide the sample size and duration before starting, and don’t stop early when it “looks good”</li><li>Watch out for running many tests at once (some will be “significant” by luck)</li></ul>`,
 remember:['H₀ = no difference. p < 0.05 → reject H₀.','Not significant ≠ proven equal.','Report the effect size and confidence interval, not just p.']},

{t:'Simple linear regression', at:'Predicting a score from study hours',
 plain:'Regression draws the best straight line through your data, giving you an equation you can use to predict one number from another.',
 anim:{type:'chart',kind:'scatter',xMax:12,yMax:100,pts:_SC.map(r=>[r[2],r[4]]),xl:'hours studied →',yl:'score',fmt:'1',
  steps:[
   {say:'Back to hours vs scores. Correlation told us they’re strongly related. Regression tells us <i>by how much</i>.'},
   {trend:true,say:'The <b>least-squares line</b> is the one that minimises the total squared vertical distance from every dot to the line.'},
   {trend:true,note:'score ≈ 37.0 + 4.03 × hours',say:'Its equation: <b>score ≈ 37.0 + 4.03 × hours</b>. The <b>slope</b> says each extra hour is worth about 4 marks; the <b>intercept</b> (37) is the predicted score at 0 hours.'},
   {trend:true,note:'8 hours → about 69',say:'Prediction: a student who studies 8 hours is expected to score about 37.0 + 4.03 × 8 ≈ <b>69</b>. Real students vary around the line. Those gaps are <b>residuals</b>.'},
   {trend:true,note:'R² ≈ 0.75',say:'<b>R² ≈ 0.75</b>: hours explain about 75% of the variation in scores. The rest is everything else: sleep, prior knowledge, luck.'},
   {trend:true,note:'Don’t predict far outside the data',say:'Careful: the data only covers 1–12 hours. Predicting 30 hours of study would give 158 marks, which is impossible. Never <b>extrapolate</b> far beyond your data.'}]},
 theory:`<h4>In a spreadsheet</h4><ul><li>Slope: <code>=SLOPE(scores, hours)</code> · Intercept: <code>=INTERCEPT(scores, hours)</code></li><li>R²: <code>=RSQ(scores, hours)</code></li><li>Prediction: <code>=FORECAST.LINEAR(8, scores, hours)</code> (Sheets: <code>=FORECAST(8, scores, hours)</code>)</li><li>Or add a trendline to a scatter chart and tick “Show equation” and “Show R²”.</li></ul>
<h4>Where analysts use it</h4><p>Estimating how price affects demand, how ad spend relates to sales, simple forecasting of trends. More advanced versions (multiple regression) use several inputs at once.</p>
<h4>Regression is still correlation</h4><p>A slope of 4 marks per hour describes the relationship in this data. It doesn’t prove that forcing someone to study an extra hour will add exactly 4 marks.</p>`,
 remember:['y = intercept + slope × x.','R² = share of variation explained.','Don’t extrapolate beyond your data.']}
],
ex:[
{t:'Mean, median and mode in practice', time:'40 min', tool:'Google Sheets', data:'scores',
 tasks:['Load Exam scores. Calculate the mean, median and mode of <b>score</b>.','Do the same for <b>hours_studied</b>.','Use MODE.MULT on score. Why do you get more than one answer?','In one sentence: which measure best describes a “typical” score, and why?'],
 hint:'MODE.MULT must be entered so it can spill into several cells (in Sheets it spills automatically).',
 sol:`<p>Score: mean <b>63.3</b>, median <b>65</b>, modes <b>65, 66 and 67</b> (each appears 3 times, so the data is multimodal). Hours: mean <b>6.53</b>, median <b>6.75</b>. The mean and median are close, so either works; the median is slightly safer because the scores lean a little to the left.</p>`},
{t:'Measuring spread by group', time:'40 min', tool:'Google Sheets', data:'scores',
 tasks:['Calculate the range, variance (VAR.S) and standard deviation (STDEV.S) of score.','Calculate the mean and SD of score separately for group A and group B (use AVERAGEIF and a FILTER, or a pivot table).','Which group is more consistent? Explain using SD.','Calculate the coefficient of variation (SD ÷ mean) for each group.'],
 hint:'Sheets: =STDEV.S(FILTER(E2:E41, B2:B41="A")). Excel 365 supports FILTER too.',
 sol:`<p>Range = 94 − 35 = <b>59</b>; variance ≈ <b>210.8</b>; SD ≈ <b>14.5</b>. Group A: mean <b>61.2</b>, SD <b>16.5</b> (CV ≈ 0.27). Group B: mean <b>65.45</b>, SD <b>12.3</b> (CV ≈ 0.19). <b>Group B is more consistent</b>: its scores sit closer to its average.</p>`},
{t:'Quartiles, outliers and a histogram', time:'45 min', tool:'Google Sheets', data:'scores',
 tasks:['Find Q1, Q2 and Q3 of score with QUARTILE.INC. Calculate the IQR.','Calculate the lower and upper outlier fences. Are there any outliers?','Create a histogram of scores (bin size 10). Describe its shape.','What percentile is a score of 80? (Use PERCENTRANK.INC.)'],
 sol:`<p>Q1 = <b>50.75</b>, median = <b>65</b>, Q3 = <b>72.25</b>, IQR = <b>21.5</b>. Fences: 50.75 − 32.25 = <b>18.5</b> and 72.25 + 32.25 = <b>104.5</b>, so <b>no outliers</b>. The histogram is roughly bell-shaped, slightly heavier on the left. A score of 80 is at about the 87th percentile (PERCENTRANK.INC returns 0.871).</p>`},
{t:'z-scores and the 68–95 rule', time:'40 min', tool:'Google Sheets', data:'scores',
 tasks:['Add a column <b>z</b> = STANDARDIZE(score, mean, sd) using absolute references.','Which student has the highest z-score? What is it?','Count how many students are within 1 SD of the mean, and within 2 SDs. Compare with 68% and 95%.','Is any |z| above 3?'],
 hint:'Within 1 SD: =COUNTIFS(z_range,">=-1",z_range,"<=1").',
 sol:`<p>Top student <b>S19</b> (score 94): z ≈ <b>2.11</b>. Within 1 SD: <b>26 of 40 = 65%</b> (close to 68%). Within 2 SDs: <b>38 of 40 = 95%</b>. No |z| exceeds 3. The data behaves roughly normally.</p>`},
{t:'Correlation and regression', time:'50 min', tool:'Google Sheets', data:'scores',
 tasks:['Calculate CORREL(hours_studied, score) and CORREL(attendance_pct, score).','Make a scatter chart of hours vs score. Add a trendline with equation and R².','Use SLOPE and INTERCEPT to write the regression equation. Predict the score for 5 and 8 hours.','Write one sentence on what the attendance result means, and one caution about causation.'],
 sol:`<p>r(hours, score) ≈ <b>0.87</b> (strong positive); r(attendance, score) ≈ <b>0.05</b> (none). Equation: <b>score ≈ 37.0 + 4.03 × hours</b>, R² ≈ <b>0.75</b>. Predictions: 5 h → ≈ <b>57</b>, 8 h → ≈ <b>69</b>. Attendance shows no linear link to score in this sample; and even the hours link could be partly due to motivated students both studying more and scoring higher (a confounder).</p>`},
{t:'Probability from counts', time:'35 min', tool:'Google Sheets', data:'scores',
 tasks:['What is P(score ≥ 70) for all students?','What is P(score ≥ 70 | group A) and P(score ≥ 70 | group B)?','What is P(hours ≥ 8)? And P(score ≥ 70 | hours ≥ 8)?','Build a 2×2 contingency table: hours ≥ 8 (yes/no) × score ≥ 70 (yes/no).'],
 hint:'Use COUNTIFS for the top part and COUNTIF for the “given” group.',
 sol:`<p>P(score ≥ 70) = 11/40 = <b>27.5%</b>. P(≥70 | A) = 6/20 = <b>30%</b>; P(≥70 | B) = 5/20 = <b>25%</b>. P(hours ≥ 8) = 14/40 = <b>35%</b>; P(score ≥ 70 | hours ≥ 8) = 10/14 ≈ <b>71%</b>. Studying 8+ hours is linked to a much higher chance of scoring 70+.</p>`},
{t:'Run a simple A/B test', time:'45 min', tool:'Google Sheets', data:'scores',
 tasks:['Treat group A and B as two teaching methods. Write H₀ and H₁.','Calculate each group’s mean and the difference.','Run =T.TEST(A_scores, B_scores, 2, 3) to get the p-value.','Is the difference significant at α = 0.05? Write a two-sentence conclusion for a school principal.'],
 sol:`<p>H₀: both methods give the same average score. H₁: the averages differ. Means: B = <b>65.45</b>, A = <b>61.2</b>, a difference of <b>4.25</b> marks. p ≈ <b>0.36</b>, which is > 0.05, so <b>not significant</b>. Conclusion: “Method B’s students scored about 4 marks higher on average, but with 20 students per group this gap could easily be chance. We’d need a larger trial before switching methods.”</p>`}
],
project:{title:'Exam performance report', time:'4–5 hours', level:'Beginner',
 brief:'Act as an analyst for a school. Use statistics to explain how students performed, what drives scores, and whether a new teaching method works.',
 data:['Practice dataset: <b>Exam scores</b>','Optional bigger dataset: search Kaggle for “student performance”'],
 deliver:['A Google Sheet with all calculations','4 charts: histogram, box plots by group, scatter with trendline, bar of group means','A one-page report with findings, limits and a recommendation'],
 steps:['Describe the data: count, mean, median, SD, quartiles.','Show the distribution and comment on its shape.','Compare groups A and B: means, SDs, box plots, t-test.','Analyse study hours vs score with correlation and regression.','Write limitations: sample size, confounders, no randomisation.','Recommend next steps (e.g. a larger randomised trial).'],
 stretch:'Repeat the analysis on a larger Kaggle dataset and compare conclusions.'},
res:[
 {n:'Khan Academy: Statistics and probability',u:'https://www.khanacademy.org/math/statistics-probability',d:'Free, gentle video lessons and practice for every topic in this module.',cert:'Free'},
 {n:'Seeing Theory (Brown University)',u:'https://seeing-theory.brown.edu',d:'Beautiful interactive visual introduction to probability and statistics.',cert:'Free'},
 {n:'OpenIntro Statistics (free textbook)',u:'https://www.openintro.org/book/os/',d:'A respected free statistics textbook with exercises.',cert:'Free'},
 {n:'Kaggle Learn',u:'https://www.kaggle.com/learn',d:'Later, apply these ideas in Python with free certificate courses.',cert:'Free certificate'}],
quiz:[
 {q:'House prices in a city are right-skewed. Which “typical price” should you report?',o:['Mean','Median','Mode','Maximum'],a:1,why:'Skewed data drags the mean toward the tail; the median stays representative.'},
 {q:'Two delivery teams both average 30 minutes. Team X has SD 2 min, Team Y has SD 12 min. What does this tell you?',o:['Team Y is faster','Team X is more consistent','Both are equally reliable','Team X has more deliveries'],a:1,why:'A smaller SD means times cluster closely around the average.'},
 {q:'A score has z = −1.5. What does that mean?',o:['It’s 1.5 points below average','It’s 1.5 standard deviations below the mean','It’s in the bottom 1.5%','It’s an outlier'],a:1,why:'z counts standard deviations from the mean; negative means below.'},
 {q:'An A/B test gives p = 0.30. The best conclusion is…',o:['B is 30% better','The versions are proven identical','There isn’t enough evidence of a real difference','A is better'],a:2,why:'p > 0.05 means the difference could easily be chance; it doesn’t prove they’re equal.'},
 {q:'Cities with more hospitals have more deaths. Why shouldn’t you conclude hospitals cause deaths?',o:['The correlation is negative','City population is a confounder driving both','Hospitals are categorical','The sample is too large'],a:1,why:'Bigger cities have both more hospitals and more deaths: population is the hidden third factor.'}]
});
