---
title: "Thermistors, LDRs and potential dividers"
description: "Thermistors, LDRs and potential dividers: Cambridge O Level Physics (5054) Topic 4, Lesson 9, specification 4.3.3: 1–3. Notes, worked examples and practice questions."
course: cambridge-o-level-physics-5054
unit: 1
chapter: 4
chapterTitle: "electricity and magnetism"
order: 9
specRange: "4.3.3: 1–3"
kind: lesson
minutes: 8
---
<p><strong>Today you will learn to:</strong></p>
<ul><li>describe how NTC thermistors and LDRs behave</li><li>explain their use as input sensors</li><li>describe a variable potential divider</li><li>use R₁ / R₂ = V₁ / V₂</li></ul>
<div class="callout callout-note"><p class="callout-title">BEFORE YOU START</p><p>You should know series circuits (Lesson 7).</p></div>
<div class="callout callout-think"><p class="callout-title">THINK FIRST</p><p>A street lamp switches itself on as it gets dark.</p><p><strong>How does the circuit know it is dark?</strong></p></div>
<h2><strong>1. Sensors</strong></h2>
<div class="table-wrap"><table><tr><th><strong>Component</strong></th><th><strong>When</strong></th><th><strong>Resistance</strong></th></tr><tr><td>NTC thermistor</td><td>temperature rises</td><td>falls</td></tr><tr><td>light-dependent resistor (LDR)</td><td>light gets brighter</td><td>falls</td></tr></table></div>
<div class="callout callout-think"><p class="callout-title">QUICK CHECK</p><p><strong>1.</strong> It gets dark. What happens to the resistance of an LDR?</p></div>
<h2><strong>2. The potential divider</strong></h2>
<p><img src="@@/notes/c534a53c4d97f0f9.webp" loading="lazy" width="1400" height="821" alt="Diagram"></p>
<p>Figure 1: Two resistors in series share the supply p.d.</p>
<div class="callout callout-formula"><p><math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><mrow><msub><mrow><mi>R</mi></mrow><mrow><mn>1</mn></mrow></msub></mrow><mrow><msub><mrow><mi>R</mi></mrow><mrow><mn>2</mn></mrow></msub></mrow></mfrac><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><msub><mrow><mi>V</mi></mrow><mrow><mn>1</mn></mrow></msub></mrow><mrow><msub><mrow><mi>V</mi></mrow><mrow><mn>2</mn></mrow></msub></mrow></mfrac></math></p><p>The larger resistance takes the larger share of the p.d.</p></div>
<p>A <strong>variable potential divider</strong> (potentiometer) has a sliding contact, so the output can be changed smoothly from 0 to the full supply p.d.</p>
<h2><strong>3. Sensing circuits</strong></h2>
<p>Put a sensor in place of one resistor. When its resistance changes, the <strong>output p.d. changes</strong>, and this can switch a lamp, buzzer or relay.</p>
<div class="table-wrap"><table><tr><th><strong>Output taken across</strong></th><th><strong>It gets dark</strong></th><th><strong>It gets hot</strong></th></tr><tr><td>the sensor</td><td>output rises (LDR)</td><td>output falls (thermistor)</td></tr><tr><td>the fixed resistor</td><td>output falls (LDR)</td><td>output rises (thermistor)</td></tr></table></div>
<div class="callout callout-think"><p class="callout-title">QUICK CHECK</p><p><strong>2.</strong> 2 kΩ and 4 kΩ are in series across 6 V. What is the p.d. across the 4 kΩ?</p></div>
<h2><strong>Worked Examples</strong></h2>
<h3><strong>Worked Example 1 (Level 1: Basic): sharing</strong></h3>
<p>12 V is across 100 Ω and 200 Ω in series. Find the p.d. across the 100 Ω.</p>
<div class="table-wrap"><table><tr><th><strong>Given</strong></th><th>12 V<br>100 Ω, 200 Ω</th></tr><tr><td><strong>Required</strong></td><td>V₁</td></tr><tr><td><strong>Equation / idea</strong></td><td>V₁ / V₂ = R₁ / R₂</td></tr><tr><td><strong>Substitution and calculation</strong></td><td>shares are 1 : 2<br>V₁ = 12 ÷ 3 = 4.0</td></tr></table></div>
<div class="answer"><p><strong>Ans:</strong> 4.0 V</p></div>
<h3><strong>Worked Example 2 (Level 2: Intermediate): finding R</strong></h3>
<p>A 9.0 V supply is across R and a 1.0 kΩ resistor. The p.d. across R is 6.0 V. Find R.</p>
<div class="table-wrap"><table><tr><th><strong>Given</strong></th><th>9.0 V<br>1.0 kΩ<br>V = 6.0 V across R</th></tr><tr><td><strong>Required</strong></td><td>R</td></tr><tr><td><strong>Equation / idea</strong></td><td>R / 1.0 = V_R / V_1</td></tr><tr><td><strong>Substitution and calculation</strong></td><td>p.d. across 1.0 kΩ = 3.0 V<br>R = 1.0 × 6.0 ÷ 3.0 = 2.0</td></tr></table></div>
<div class="answer"><p><strong>Ans:</strong> 2.0 kΩ</p></div>
<h3><strong>Worked Example 3 (Level 3: Advanced): fire alarm</strong></h3>
<p>A thermistor and fixed resistor form a divider. A buzzer across the fixed resistor sounds when it gets hot. Explain.</p>
<div class="table-wrap"><table><tr><th><strong>Given</strong></th><th>buzzer across fixed resistor</th></tr><tr><td><strong>Required</strong></td><td>explanation</td></tr><tr><td><strong>Equation / idea</strong></td><td>thermistor resistance falls</td></tr><tr><td><strong>Substitution and calculation</strong></td><td>the thermistor resistance falls<br>it takes a smaller share of the p.d.<br>the fixed resistor takes a larger share</td></tr></table></div>
<div class="answer"><p><strong>Ans:</strong> the p.d. across the buzzer rises and it sounds</p></div>
<h2><strong>Back to the Think First question</strong></h2>
<p>An <strong>LDR</strong> in a potential divider changes resistance in the dark, which changes the p.d. that switches the lamp.</p>
<h2><strong>Common Misconceptions</strong></h2>
<div class="table-wrap"><table><tr><th><strong>Students often think</strong></th><th><strong>The correct physics</strong></th></tr><tr><td>Thermistor resistance rises when hot.</td><td>NTC: it falls.</td></tr><tr><td>LDR resistance rises in light.</td><td>It falls.</td></tr><tr><td>Both resistors get the same p.d.</td><td>Only if they are equal.</td></tr><tr><td>Sensors make electricity.</td><td>They only change resistance.</td></tr></table></div>
<h2><strong>Exam Technique: Command Words</strong></h2>
<div class="table-wrap"><table><tr><th><strong>Command word and question</strong></th><th><strong>A good answer</strong></th><th><strong>Why it scores</strong></th></tr><tr><td><strong>State</strong> the effect of light.</td><td>resistance of the LDR decreases</td><td>Direction.</td></tr><tr><td><strong>Explain</strong> the output change.</td><td>resistance, share of p.d., output</td><td>Three links.</td></tr><tr><td><strong>Calculate</strong> V.</td><td>V₁ = V × R₁ ÷ (R₁ + R₂)</td><td>Fraction.</td></tr><tr><td><strong>Name</strong> the component.</td><td>thermistor / LDR</td><td>Exact name.</td></tr></table></div>
<h2><strong>Summary</strong></h2>
<div class="table-wrap"><table><tr><th><strong>Idea</strong></th><th><strong>Remember</strong></th></tr><tr><td>thermistor</td><td>hot: R falls</td></tr><tr><td>LDR</td><td>bright: R falls</td></tr><tr><td>divider</td><td>p.d. shared as resistance</td></tr></table></div>
<h2><strong>Independent Practice (original questions)</strong></h2>
<p>Original questions written in the exam style. They are not past-paper questions.</p>
<h3><strong>Paper 1 style</strong></h3>
<p><strong>1.</strong>  The temperature of an NTC thermistor falls. Its resistance<strong>	(1)</strong></p>
<ul class="options"><li><strong>A</strong>  falls</li><li><strong>B</strong>  rises</li><li><strong>C</strong>  stays the same</li><li><strong>D</strong>  becomes zero</li></ul>
<h3><strong>Paper 2 style</strong></h3>
<p><strong>2.</strong>  An LDR and a 5.0 kΩ resistor are in series across 6.0 V. In bright light the LDR is 1.0 kΩ.</p>
<p>(a) Calculate the p.d. across the LDR.<strong>	(2)</strong></p>
<p>(b) State and explain what happens to this p.d. in the dark.<strong>	(2)</strong></p>
<h3><strong>Challenge</strong></h3>
<p><strong>3.</strong>  A potential divider must give 2.0 V from a 12 V supply. The lower resistor is 1.0 kΩ.</p>
<p>(a) Calculate the upper resistance.<strong>	(3)</strong></p>
<h3><strong>Homework</strong></h3>
<p><strong>1.</strong>  Name one sensor in your home and say what it detects.</p>
<h2><strong>Past Paper Questions (2023 to 2024)</strong></h2>
<p>Real Cambridge 5054 questions on this lesson, shown as printed. They are grouped by paper. Try them first, then check the solutions.</p>
<h3><strong>Paper 1 (Multiple Choice)</strong></h3>
<p><strong>Question 1</strong>   (May/June 2023, Paper 11, Q30)   |   Direct question<strong>	(1)</strong></p>
<p><img src="@@/notes/e928711c23eb6b72.webp" loading="lazy" width="1334" height="856" alt="Diagram"></p>
<p><strong>Question 2</strong>   (May/June 2023, Paper 12, Q30)   |   Challenge question<strong>	(1)</strong></p>
<p><img src="@@/notes/78917db3726bf70f.webp" loading="lazy" width="1333" height="995" alt="Diagram"></p>
<p><strong>Question 3</strong>   (May/June 2024, Paper 11, Q32)   |   Application question<strong>	(1)</strong></p>
<p><img src="@@/notes/a44c3079755a03e2.webp" loading="lazy" width="1330" height="1200" alt="Diagram"></p>
<h3><strong>Paper 2 (Theory)</strong></h3>
<p><strong>Question 4</strong>   (Oct/Nov 2023, Paper 22, Q7)   |   Integrated question<strong>	(7)</strong></p>
<p><img src="@@/notes/f6ab1bc39116bf86.webp" loading="lazy" width="1400" height="1995" alt="Diagram"></p>
<p><strong>Question 5</strong>   (May/June 2024, Paper 22, Q6)   |   Integrated question<strong>	(9)</strong></p>
<p><img src="@@/notes/d476ffb16abab285.webp" loading="lazy" width="1400" height="1909" alt="Diagram"></p>
<p><img src="@@/notes/94a6ff9fd983a60f.webp" loading="lazy" width="1400" height="1000" alt="Diagram"></p>
<h3><strong>Paper 4 (Alternative to Practical). Paper 3 uses the same skills.</strong></h3>
<p><strong>Question 6</strong>   (May/June 2023, Paper 41, Q2)   |   Practical question<strong>	(10)</strong></p>
<p><img src="@@/notes/406a706cd09d1a98.webp" loading="lazy" width="1400" height="1809" alt="Diagram"></p>
<p><img src="@@/notes/1993186dba607c86.webp" loading="lazy" width="1400" height="1274" alt="Diagram"></p>
<p><img src="@@/notes/616c1144153b0169.webp" loading="lazy" width="1400" height="1922" alt="Diagram"></p>
<p><img src="@@/notes/9f293844361b9909.webp" loading="lazy" width="1400" height="1946" alt="Diagram"></p>
<h2><strong>WORKED SOLUTIONS &amp; EXPLANATIONS</strong></h2>
<details class="markscheme"><summary>Show solutions</summary><div>
<p>Mark-by-mark answers to every question in this lesson   |   ✓ = 1 mark</p>
</div></details>
<details class="markscheme"><summary>Quick Check answers</summary><div>
<p><strong>1.</strong>  It <strong>increases</strong>.</p>
<p><strong>2.</strong>  6 × 4 ÷ 6 = <strong>4 V</strong>.</p>
</div></details>
<details class="markscheme"><summary>Paper 1 past-paper questions</summary><div>
<p><strong>1.  C ✓</strong>   The output is half of 6.0 V, so the two resistances are <strong>equal</strong>: 10 000 Ω.</p>
<p><strong>2.  B ✓</strong>   Increasing R raises the resistance of the lower part, so <strong>V₂ increases</strong> and <strong>V₁ decreases</strong>.</p>
<p><strong>3.  B ✓</strong>   In the dark the LDR takes a <strong>larger p.d.</strong>; the lamp must be across the LDR: B.</p>
</div></details>
<details class="markscheme"><summary>Question 4</summary><div>
<p><strong>(a)</strong>  A thermistor symbol (a resistor with a bent line through it) drawn between T₁ and T₂.&nbsp;✓</p>
<p><img src="@@/notes/4d538d81b048c77c.webp" loading="lazy" width="1080" height="660" alt="Diagram"></p>
<p><strong>(b)(i)</strong>  The voltmeter is across R.</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>I</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><mi>V</mi></mrow><mrow><mi>R</mi></mrow></mfrac><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><mn>0.40</mn></mrow><mrow><mn>2.5</mn></mrow></mfrac></math>   ✓</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>I</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>0.16</mn><mspace width="0.25em"></mspace><mi>A</mi></math>   ✓</p>
<p><strong>(b)(ii)</strong>  Use the p.d. and current for R.</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>P</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mtext>VI</mtext><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>0.40</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><mn>0.16</mn></math>   ✓</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>P</mi><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>0.064</mn><mspace width="0.25em"></mspace><mi>W</mi></math>   ✓</p>
<p><strong>(c)</strong>  The resistance of the thermistor <strong>decreases</strong>.&nbsp;✓</p>
<p>The current increases, so the p.d. across R and the <strong>voltmeter reading increase</strong>.&nbsp;✓</p>
</div></details>
<details class="markscheme"><summary>Question 5</summary><div>
<p><strong>(a)</strong>  The current in a conductor is <strong>directly proportional to the potential difference</strong> across it,&nbsp;✓</p>
<p>provided the <strong>temperature stays constant</strong>.&nbsp;✓</p>
<p><strong>(b)</strong>  Each line is <strong>straight and passes through the origin</strong>, so at each light level I is proportional to V.&nbsp;✓</p>
<p><strong>(c)</strong>  Take the values at 8.0 V.</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mrow><mi>R</mi></mrow><mrow><mtext>off</mtext></mrow></msub><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><mn>8.0</mn></mrow><mrow><mn>0.060</mn></mrow></mfrac><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>130</mn><mspace width="0.25em"></mspace><mi>Ω</mi><mspace width="0.25em"></mspace><mo>,</mo><mspace width="0.25em"></mspace><msub><mrow><mi>R</mi></mrow><mrow><mtext>on</mtext></mrow></msub><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><mn>8.0</mn></mrow><mrow><mn>0.10</mn></mrow></mfrac><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>80</mn><mspace width="0.25em"></mspace><mi>Ω</mi></math>   ✓</p>
<p>So light <strong>lowers the resistance</strong> of the LDR.&nbsp;✓</p>
<p><strong>(d)(i)</strong>  It is a series circuit, so the current is the same: <strong>0.050 A</strong>.&nbsp;✓</p>
<p><strong>(d)(ii)</strong>  The p.d. across the fixed resistor is found from V = IR.</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mrow><mi>V</mi></mrow><mrow><mi>R</mi></mrow></msub><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>0.050</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><mn>240</mn></math>   ✓</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mrow><mi>V</mi></mrow><mrow><mi>R</mi></mrow></msub><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>12</mn><mspace width="0.25em"></mspace><mi>V</mi></math>   ✓</p>
<p>From the graph, the LDR needs 4.0 V for 0.050 A with the lamp on.</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mi>e</mi><mo>.</mo><mi>m</mi><mo>.</mo><mi>f</mi><mo>.</mo><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>12</mn><mspace width="0.25em"></mspace><mo>+</mo><mspace width="0.25em"></mspace><mn>4.0</mn><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>16</mn><mspace width="0.25em"></mspace><mi>V</mi></math>   ✓</p>
</div></details>
<details class="markscheme"><summary>Question 6</summary><div>
<p><strong>(a)</strong>  Battery of <strong>three cells</strong>, switch, resistor and thermistor all <strong>in series</strong>.&nbsp;✓</p>
<p>Correct symbols for the switch, resistor and <strong>thermistor</strong>.&nbsp;✓</p>
<p><strong>Voltmeter across the thermistor</strong>.&nbsp;✓</p>
<p><img src="@@/notes/49394487a7848619.webp" loading="lazy" width="1080" height="660" alt="Diagram"></p>
<p><strong>(b)</strong>  V<sub>W</sub> = <strong>2.0 V</strong>&nbsp;✓</p>
<p><strong>(c)</strong>  V<sub>C</sub> = <strong>2.9 V</strong>&nbsp;✓</p>
<p><strong>(d)(i)</strong>  Change in voltage divided by change in temperature.</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mrow><mtext>ΔV</mtext></mrow><mrow><mtext>AV</mtext></mrow></msub><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><msub><mrow><mi>V</mi></mrow><mrow><mi>C</mi></mrow></msub><mspace width="0.25em"></mspace><mo>−</mo><mspace width="0.25em"></mspace><msub><mrow><mi>V</mi></mrow><mrow><mi>W</mi></mrow></msub></mrow><mrow><msub><mrow><mi>T</mi></mrow><mrow><mi>W</mi></mrow></msub><mspace width="0.25em"></mspace><mo>−</mo><mspace width="0.25em"></mspace><msub><mrow><mi>T</mi></mrow><mrow><mi>C</mi></mrow></msub></mrow></mfrac><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mfrac><mrow><mn>2.9</mn><mspace width="0.25em"></mspace><mo>−</mo><mspace width="0.25em"></mspace><mn>2.0</mn></mrow><mrow><mn>20</mn><mspace width="0.25em"></mspace><mo>−</mo><mspace width="0.25em"></mspace><mn>0</mn></mrow></mfrac><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>0.045</mn></math>   ✓</p>
<p>Unit: <strong>V/°C</strong>.&nbsp;✓</p>
<p><strong>(d)(ii)</strong>  Body temperature is 37 °C, which is 17 °C above room temperature. The voltage falls as the thermistor warms.</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mrow><mi>V</mi></mrow><mrow><mtext>PB</mtext></mrow></msub><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>2.0</mn><mspace width="0.25em"></mspace><mo>−</mo><mspace width="0.25em"></mspace><mn>17</mn><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><mn>0.045</mn><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>1.2</mn><mspace width="0.25em"></mspace><mi>V</mi></math>   ✓</p>
<p><strong>(d)(iii)</strong>  Compare 0.80 V with 1.2 V.</p>
<p><math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><mrow><mn>1.2</mn><mspace width="0.25em"></mspace><mo>−</mo><mspace width="0.25em"></mspace><mn>0.80</mn></mrow><mrow><mn>1.2</mn></mrow></mfrac><mspace width="0.25em"></mspace><mo>×</mo><mspace width="0.25em"></mspace><mn>100</mn><mo>%</mo><mspace width="0.25em"></mspace><mo>=</mo><mspace width="0.25em"></mspace><mn>33</mn><mo>%</mo></math>   ✓</p>
<p>This is more than 10%, so V<sub>PB</sub> and V<sub>AB</sub> are <strong>not equal</strong> within experimental accuracy.&nbsp;✓</p>
</div></details>
<details class="markscheme"><summary>Practice questions</summary><div>
<p><strong>1.</strong>  <strong>B</strong> ✓  It rises.</p>
<p><strong>2.</strong>  (a) V = 6.0 × 1.0 ÷ 6.0 ✓</p>
<p>V = <strong>1.0 V</strong> ✓</p>
<p><strong>(b)</strong>  The LDR resistance rises ✓</p>
<p>so the p.d. across it <strong>increases</strong>. ✓</p>
</div></details>
<details class="markscheme"><summary>Challenge</summary><div>
<p><strong>3.</strong>  (a) p.d. across upper = 10 V ✓</p>
<p>R ÷ 1.0 = 10 ÷ 2.0 ✓</p>
<p>R = <strong>5.0 kΩ</strong> ✓</p>
</div></details>
